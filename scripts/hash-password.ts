import bcrypt from "bcryptjs";
import { stdin, stdout } from "node:process";

function readHidden(prompt: string): Promise<string> {
  if (!stdin.isTTY) return Promise.reject(new Error("Run this command in an interactive terminal."));
  return new Promise((resolve, reject) => {
    let value = "";
    stdout.write(prompt);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (chunk: string) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          stdout.write("\n");
          reject(new Error("Password hashing cancelled."));
          return;
        }
        if (character === "\r" || character === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          stdout.write("\n");
          resolve(value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = value.slice(0, -1);
        } else if (character >= " ") {
          value += character;
        }
      }
    };
    stdin.on("data", onData);
  });
}

async function main() {
  try {
    const password = await readHidden("Owner password (minimum 12 characters): ");
    if (password.length < 12) {
      throw new Error("Choose a password with at least 12 characters.");
    }
    const hash = await bcrypt.hash(password, 12);
    console.log(`ADMIN_PASSWORD_HASH=${hash.replace(/\$/g, "\\$")}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Could not hash password.");
    process.exitCode = 1;
  }
}

void main();
