import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const remoteLimiters = new Map<string, Ratelimit>();
let remoteRedis: Redis | null = null;
let warnedAboutLocalFallback = false;

export class RateLimitUnavailableError extends Error {
  constructor(cause: unknown) {
    super("The shared rate-limit service is unavailable.", { cause });
    this.name = "RateLimitUnavailableError";
  }
}

function getRemoteRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url && !token) return null;
  if (!url || !token) {
    throw new RateLimitUnavailableError(
      new Error("Set both UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN."),
    );
  }
  try {
    remoteRedis ??= new Redis({ url, token });
  } catch (error: unknown) {
    throw new RateLimitUnavailableError(error);
  }
  return remoteRedis;
}

function getRemoteLimiter(redis: Redis, limit: number, windowMs: number): Ratelimit {
  const key = `${limit}:${windowMs}`;
  let limiter = remoteLimiters.get(key);
  if (!limiter) {
    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(limit, `${Math.ceil(windowMs / 1000)} s`),
      prefix: "rj-automation:rate-limit",
      analytics: false,
    });
    remoteLimiters.set(key, limiter);
  }
  return limiter;
}

function isLocallyRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    if (buckets.size >= 5000) {
      for (const [bucketKey, bucket] of buckets) {
        if (bucket.resetAt <= now) buckets.delete(bucketKey);
      }
    }
    if (buckets.size >= 5000) return true;

    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  current.count += 1;
  return current.count > limit;
}

export async function isRateLimited(key: string, limit: number, windowMs: number): Promise<boolean> {
  const redis = getRemoteRedis();
  if (!redis) {
    if (process.env.NODE_ENV === "production" && !warnedAboutLocalFallback) {
      console.warn("Upstash is not configured; rate limits are local to each server instance.");
      warnedAboutLocalFallback = true;
    }
    return isLocallyRateLimited(key, limit, windowMs);
  }

  try {
    const result = await getRemoteLimiter(redis, limit, windowMs).limit(key);
    return !result.success;
  } catch (error: unknown) {
    throw new RateLimitUnavailableError(error);
  }
}

export function requestAddress(request: Request): string {
  const realAddress = request.headers.get("x-real-ip")?.trim();
  if (realAddress) return realAddress;

  const forwardedAddresses = request.headers.get("x-forwarded-for")?.split(",");
  const nearestForwardedAddress = forwardedAddresses?.at(-1)?.trim();
  return nearestForwardedAddress || "unknown";
}
