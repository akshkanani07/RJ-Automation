import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { clearAdminPasswordOverride } from "../src/lib/admin-credentials";
import { prisma } from "../src/lib/prisma";

async function main() {
  if (!stdin.isTTY || !stdout.isTTY) {
    throw new Error("Run npm run reset-password in an interactive terminal.");
  }
  if (!process.env.DATABASE_URL) {
    throw new Error("Set DATABASE_URL to the owner database before resetting the password override.");
  }

  const prompt = createInterface({ input: stdin, output: stdout });
  try {
    const confirmation = await prompt.question(
      "This clears the database password override and returns login to ADMIN_PASSWORD_HASH. Type RESET to continue: ",
    );
    if (confirmation !== "RESET") {
      console.log("Password reset cancelled.");
      return;
    }

    const cleared = await clearAdminPasswordOverride();
    console.log(cleared > 0
      ? "The database password override was cleared. Existing sessions are invalidated; sign in with ADMIN_PASSWORD_HASH."
      : "No database password override was present. Sign in with ADMIN_PASSWORD_HASH.");
  } finally {
    prompt.close();
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Could not reset the password override.");
  process.exitCode = 1;
});
