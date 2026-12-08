import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { requestAddress, isRateLimited } from "@/lib/rate-limit";
import { saveUploadedImage } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!await getAdminSession()) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  if (isRateLimited(`admin-upload:${requestAddress(request)}`, 20, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Upload limit reached. Try again later." }, { status: 429 });
  }
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 5 * 1024 * 1024 + 128 * 1024) {
    return NextResponse.json({ error: "Choose an image smaller than 5 MB." }, { status: 413 });
  }
  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  try {
    const url = await saveUploadedImage(file);
    return NextResponse.json({ success: true, url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The image could not be uploaded.";
    const status = message.startsWith("Local image uploads are disabled") ? 501 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
