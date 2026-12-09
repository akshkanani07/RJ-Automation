import { site } from "@/lib/site";
import { sitePackagesSchema, siteStatsSchema, type SitePackage, type SiteStat } from "@/lib/site-settings-schema";

export type PublicSiteSettings = {
  email: string;
  phone: string;
  location: string;
  workingHours: string;
  aboutCopy: string;
  founderName: string;
  founderRole: string;
  stats: SiteStat[];
  packages: SitePackage[];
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
  packages: unknown;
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
  packages: [],
};

function valueOrDefault(value: string | null | undefined, fallback: string): string {
  return value?.trim() ? value : fallback;
}

export function resolvePublicSiteSettings(
  record: SiteSettingsRecord | null,
): PublicSiteSettings {
  if (!record) return defaultPublicSiteSettings;
  const parsedStats = siteStatsSchema.safeParse(record.stats);
  const parsedPackages = sitePackagesSchema.safeParse(record.packages);
  return {
    email: valueOrDefault(record.contactEmail, defaultPublicSiteSettings.email),
    phone: valueOrDefault(record.phone, defaultPublicSiteSettings.phone),
    location: valueOrDefault(record.location, defaultPublicSiteSettings.location),
    workingHours: valueOrDefault(record.workingHours, defaultPublicSiteSettings.workingHours),
    aboutCopy: valueOrDefault(record.aboutCopy, defaultPublicSiteSettings.aboutCopy),
    founderName: valueOrDefault(record.founderName, defaultPublicSiteSettings.founderName),
    founderRole: valueOrDefault(record.founderRole, defaultPublicSiteSettings.founderRole),
    stats: parsedStats.success ? parsedStats.data : defaultPublicSiteSettings.stats.map((stat) => ({ ...stat })),
    packages: parsedPackages.success ? parsedPackages.data : [],
  };
}
