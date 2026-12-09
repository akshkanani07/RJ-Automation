import "dotenv/config";
import { randomBytes } from "node:crypto";
import * as qrcodeTerminal from "qrcode-terminal";
import { encodeBase32 } from "../src/lib/totp";

const issuer = "RJ Automation";
const account = process.env.ADMIN_LOGIN?.trim() || "owner";
const secret = encodeBase32(randomBytes(20));
const label = encodeURIComponent(`${issuer}:${account}`);
const uri = `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;

console.log("Scan this QR code with Google Authenticator or another TOTP app:");
qrcodeTerminal.generate(uri, { small: true });
console.log("\notpauth URL (contains the TOTP secret):");
console.log(uri);
console.log("\nAdd this value to your deployment environment as ADMIN_TOTP_SECRET:");
console.log(`ADMIN_TOTP_SECRET=${secret}`);
console.log("\nKeep the secret private. TOTP will remain disabled until ADMIN_TOTP_SECRET is configured.");
