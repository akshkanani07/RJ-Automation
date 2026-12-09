import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { requestAddress, isRateLimited, RateLimitUnavailableError } from "@/lib/rate-limit";
import { ImageUploadError, saveUploadedImage } from "@/lib/storage";
import { isSameOriginRequest } from "@/lib/request-security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This upload request could not be verified." }, { status: 403 });
  }
  if (!await getAdminSession()) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  try {
    if (await isRateLimited(`admin-upload:${requestAddress(request)}`, 20, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Upload limit reached. Try again later." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error("Could not check the image upload rate limit.", error);
    return NextResponse.json({ error: "Image uploads are temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 5 * 1024 * 1024 + 128 * 1024) {
    return NextResponse.json({ error: "Choose an image smaller than 5 MB." }, { status: 413 });
  }
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Choose a valid image file to upload." }, { status: 400 });
  }
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  try {
    const url = await saveUploadedImage(file);
    return NextResponse.json({ success: true, url });
  } catch (error) {
    if (error instanceof ImageUploadError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Unexpected image upload failure.", error);
    return NextResponse.json({ error: "The image could not be uploaded." }, { status: 500 });
  }
}
