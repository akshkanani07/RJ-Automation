import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { encodeBase32, verifyTotpCode } from "../src/lib/totp";
import { isRateLimited } from "../src/lib/rate-limit";
import { passwordChangeSchema } from "../src/lib/admin-password-schema";

const rfcTotpSecret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";

test("Base32 encoding creates the expected authenticator-compatible secret", () => {
  assert.equal(encodeBase32(Buffer.from("foo")), "MZXW6");
});

test("TOTP accepts the current code and one adjacent 30-second step", () => {
  assert.equal(verifyTotpCode(rfcTotpSecret, "287082", 59_000), true);
  assert.equal(verifyTotpCode(rfcTotpSecret, "287082", 60_000), true);
  assert.equal(verifyTotpCode(rfcTotpSecret, "287082", 90_000), false);
  assert.equal(verifyTotpCode(rfcTotpSecret, "000000", 59_000), false);
});

test("local rate limits reject requests after the configured threshold", async () => {
  const key = `unit-test:${randomUUID()}`;
  assert.equal(await isRateLimited(key, 1, 60_000), false);
  assert.equal(await isRateLimited(key, 1, 60_000), true);
});

test("owner password changes require at least 12 new-password characters", () => {
  const currentPassword = "current-password";
  assert.equal(passwordChangeSchema.safeParse({
    currentPassword,
    newPassword: "short",
  }).success, false);
  assert.equal(passwordChangeSchema.safeParse({
    currentPassword,
    newPassword: "long-enough-12",
  }).success, true);
});
