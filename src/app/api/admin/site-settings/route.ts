import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { publicSiteSettingsSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

export async function PUT(request: Request) {
  const denied = await authorizeAdminMutation(request, "admin-site-settings", 20);
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Public settings need a configured PostgreSQL database." }, { status: 503 });
  }
  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = publicSiteSettingsSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the public site fields." }, { status: 400 });
  }

  const data = {
    contactEmail: parsed.data.email || null,
    phone: parsed.data.phone,
    location: parsed.data.location,
    workingHours: parsed.data.workingHours,
    aboutCopy: parsed.data.aboutCopy,
    founderName: parsed.data.founderName,
    founderRole: parsed.data.founderRole,
    stats: parsed.data.stats,
    packages: parsed.data.packages,
  };
  try {
    await prisma.siteSettings.upsert({
      where: { id: "public" },
      create: { id: "public", ...data },
      update: data,
    });
    for (const path of ["/", "/about", "/contact", "/terms", "/privacy", "/services"]) revalidatePath(path);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not save public site settings.", error);
    return NextResponse.json({ error: "Public site settings could not be saved." }, { status: 500 });
  }
}
