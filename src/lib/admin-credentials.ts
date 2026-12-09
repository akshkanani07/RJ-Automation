import { prisma } from "./prisma";

const OWNER_CREDENTIAL_ID = "owner";

export type AdminPasswordState = {
  passwordHash: string;
  passwordVersion: number;
  hasDatabaseOverride: boolean;
};

export async function getAdminPasswordState(): Promise<AdminPasswordState> {
  const fallbackHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  if (!process.env.DATABASE_URL) {
    return { passwordHash: fallbackHash, passwordVersion: 0, hasDatabaseOverride: false };
  }

  const credential = await prisma.adminCredential.findUnique({
    where: { id: OWNER_CREDENTIAL_ID },
    select: { passwordHash: true, sessionVersion: true },
  });
  return {
    passwordHash: credential?.passwordHash ?? fallbackHash,
    passwordVersion: credential?.sessionVersion ?? 0,
    hasDatabaseOverride: Boolean(credential?.passwordHash),
  };
}

export async function getAdminPasswordVersion(): Promise<number> {
  if (!process.env.DATABASE_URL) return 0;
  const credential = await prisma.adminCredential.findUnique({
    where: { id: OWNER_CREDENTIAL_ID },
    select: { sessionVersion: true },
  });
  return credential?.sessionVersion ?? 0;
}

export async function saveAdminPasswordHash(passwordHash: string): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to save an owner password override.");
  }
  await prisma.adminCredential.upsert({
    where: { id: OWNER_CREDENTIAL_ID },
    create: { id: OWNER_CREDENTIAL_ID, passwordHash, sessionVersion: 1 },
    update: { passwordHash, sessionVersion: { increment: 1 } },
  });
}

export async function clearAdminPasswordOverride(): Promise<number> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to reset the owner password override.");
  }
  const result = await prisma.adminCredential.updateMany({
    where: { id: OWNER_CREDENTIAL_ID },
    data: { passwordHash: null, sessionVersion: { increment: 1 } },
  });
  return result.count;
}
