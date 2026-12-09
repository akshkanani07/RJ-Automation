import { site } from "@/lib/site";
import { siteStatsSchema, type SiteStat } from "@/lib/site-settings-schema";

export type PublicSiteSettings = {
  email: string;
  phone: string;
  location: string;
  workingHours: string;
  aboutCopy: string;
  founderName: string;
  founderRole: string;
  stats: SiteStat[];
};

export type SiteSettingsRecord = {
  contactEmail: string | null;
  phone: string | null;
  location: string | null;
  workingHours: string | null;
  aboutCopy: string | null;
  founderName: string | null;
  founderRole: string | null;
  stats: unknown;
};

export const defaultPublicSiteSettings: PublicSiteSettings = {
  email: site.email,
  phone: site.phone,
  location: site.location,
  workingHours: site.workingHours,
  aboutCopy: site.aboutCopy,
  founderName: site.founderName,
  founderRole: site.founderRole,
  stats: site.stats.map((stat) => ({ ...stat })),
};

function valueOrDefault(value: string | null | undefined, fallback: string): string {
  return value?.trim() ? value : fallback;
}

export function resolvePublicSiteSettings(
  record: SiteSettingsRecord | null,
): PublicSiteSettings {
  if (!record) return defaultPublicSiteSettings;
  const parsedStats = siteStatsSchema.safeParse(record.stats);
  return {
    email: valueOrDefault(record.contactEmail, defaultPublicSiteSettings.email),
    phone: valueOrDefault(record.phone, defaultPublicSiteSettings.phone),
    location: valueOrDefault(record.location, defaultPublicSiteSettings.location),
    workingHours: valueOrDefault(record.workingHours, defaultPublicSiteSettings.workingHours),
    aboutCopy: valueOrDefault(record.aboutCopy, defaultPublicSiteSettings.aboutCopy),
    founderName: valueOrDefault(record.founderName, defaultPublicSiteSettings.founderName),
    founderRole: valueOrDefault(record.founderRole, defaultPublicSiteSettings.founderRole),
    stats: parsedStats.success ? parsedStats.data : defaultPublicSiteSettings.stats.map((stat) => ({ ...stat })),
  };
}
