import { createHmac, timingSafeEqual } from "node:crypto";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const PERIOD_SECONDS = 30;
const CODE_DIGITS = 6;

function decodeBase32(secret: string): Buffer | null {
  const normalized = secret.trim().replace(/=+$/, "").toUpperCase();
  if (normalized.length < 16 || !/^[A-Z2-7]+$/.test(normalized)) return null;

  let accumulator = 0;
  let bitsInAccumulator = 0;
  const bytes: number[] = [];
  for (const character of normalized) {
    const value = BASE32_ALPHABET.indexOf(character);
    if (value < 0) return null;
    accumulator = (accumulator << 5) | value;
    bitsInAccumulator += 5;
    if (bitsInAccumulator >= 8) {
      bitsInAccumulator -= 8;
      bytes.push((accumulator >>> bitsInAccumulator) & 0xff);
    }
  }
  return Buffer.from(bytes);
}

export function isValidTotpSecret(secret: string): boolean {
  return decodeBase32(secret) !== null;
}

export function encodeBase32(input: Uint8Array): string {
  let accumulator = 0;
  let bitsInAccumulator = 0;
  let encoded = "";
  for (const byte of input) {
    accumulator = (accumulator << 8) | byte;
    bitsInAccumulator += 8;
    while (bitsInAccumulator >= 5) {
      bitsInAccumulator -= 5;
      encoded += BASE32_ALPHABET[(accumulator >>> bitsInAccumulator) & 0x1f];
    }
  }
  if (bitsInAccumulator > 0) {
    encoded += BASE32_ALPHABET[(accumulator << (5 - bitsInAccumulator)) & 0x1f];
  }
  return encoded;
}

function codeAt(secret: Buffer, counter: number): string {
  const counterBuffer = Buffer.alloc(8);
  counterBuffer.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac("sha1", secret).update(counterBuffer).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const binaryCode =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);
  return String(binaryCode % 10 ** CODE_DIGITS).padStart(CODE_DIGITS, "0");
}

export function verifyTotpCode(secret: string, code: string, nowMs = Date.now()): boolean {
  const key = decodeBase32(secret);
  if (!key || !/^\d{6}$/.test(code) || !Number.isFinite(nowMs) || nowMs < 0) return false;

  const currentCounter = Math.floor(nowMs / 1000 / PERIOD_SECONDS);
  const supplied = Buffer.from(code);
  for (const offset of [-1, 0, 1]) {
    const candidate = Buffer.from(codeAt(key, currentCounter + offset));
    if (timingSafeEqual(supplied, candidate)) return true;
  }
  return false;
}
