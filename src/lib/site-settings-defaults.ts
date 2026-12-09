import { site } from "@/lib/site";

export type PublicSiteSettings = {
  email: string;
  phone: string;
  location: string;
  workingHours: string;
  aboutCopy: string;
};

export type SiteSettingsRecord = {
  contactEmail: string | null;
  phone: string | null;
  location: string | null;
  workingHours: string | null;
  aboutCopy: string | null;
};

export const defaultPublicSiteSettings: PublicSiteSettings = {
  email: site.email,
  phone: site.phone,
  location: site.location,
  workingHours: site.workingHours,
  aboutCopy: site.aboutCopy,
};

function valueOrDefault(value: string | null | undefined, fallback: string): string {
  return value?.trim() ? value : fallback;
}

export function resolvePublicSiteSettings(
  record: SiteSettingsRecord | null,
): PublicSiteSettings {
  if (!record) return defaultPublicSiteSettings;
  return {
    email: valueOrDefault(record.contactEmail, defaultPublicSiteSettings.email),
    phone: valueOrDefault(record.phone, defaultPublicSiteSettings.phone),
    location: valueOrDefault(record.location, defaultPublicSiteSettings.location),
    workingHours: valueOrDefault(record.workingHours, defaultPublicSiteSettings.workingHours),
    aboutCopy: valueOrDefault(record.aboutCopy, defaultPublicSiteSettings.aboutCopy),
  };
}
