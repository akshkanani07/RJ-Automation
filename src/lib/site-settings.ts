import "server-only";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { defaultPublicSiteSettings, resolvePublicSiteSettings } from "@/lib/site-settings-defaults";
import type { PublicSiteSettings } from "@/lib/site-settings-defaults";

export type { PublicSiteSettings } from "@/lib/site-settings-defaults";

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  if (!process.env.DATABASE_URL) return defaultPublicSiteSettings;
  await connection();
  try {
    const record = await prisma.siteSettings.findUnique({
      where: { id: "public" },
      select: {
        contactEmail: true,
        phone: true,
        location: true,
        workingHours: true,
        aboutCopy: true,
        founderName: true,
        founderRole: true,
        stats: true,
        packages: true,
      },
    });
    return resolvePublicSiteSettings(record);
  } catch (error: unknown) {
    console.error("Could not load public site settings; using site defaults.", error);
    return defaultPublicSiteSettings;
  }
}
