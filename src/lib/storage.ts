import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";

export class ImageUploadError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "ImageUploadError";
  }
}

const imageTypes = new Map([
  ["image/jpeg", { extension: "jpg", signature: (data: Buffer) => data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff }],
  ["image/png", { extension: "png", signature: (data: Buffer) => data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) }],
  ["image/webp", { extension: "webp", signature: (data: Buffer) => data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP" }],
  ["image/gif", { extension: "gif", signature: (data: Buffer) => ["GIF87a", "GIF89a"].includes(data.toString("ascii", 0, 6)) }],
]);

export async function saveUploadedImage(file: File): Promise<string> {
  if (file.size < 1 || file.size > 5 * 1024 * 1024) {
    throw new ImageUploadError("Choose an image smaller than 5 MB.", 413);
  }
  const type = imageTypes.get(file.type);
  if (!type) throw new ImageUploadError("Use a JPEG, PNG, WebP, or GIF image.", 400);

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!type.signature(bytes)) {
    throw new ImageUploadError("The file contents do not match a supported image format.", 400);
  }

  const filename = `${randomUUID()}.${type.extension}`;
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  const hasBlobAuthentication = Boolean(
    blobToken || (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
  );

  if (hasBlobAuthentication) {
    try {
      const blob = await put(`projects/${filename}`, file, {
        access: "public",
        addRandomSuffix: true,
        cacheControlMaxAge: 60 * 60 * 24 * 365,
        ...(blobToken ? { token: blobToken } : {}),
      });
      return blob.url;
    } catch (error: unknown) {
      console.error("Vercel Blob image upload failed.", error);
      throw new ImageUploadError(
        "Vercel Blob could not store the image. Check the Blob store configuration and try again.",
        502,
      );
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new ImageUploadError(
      "Configure Vercel Blob before uploading images in production.",
      503,
    );
  }

  const directory = join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  try {
    await writeFile(join(directory, filename), bytes, { flag: "wx" });
  } catch (error: unknown) {
    console.error("Local image upload failed.", error);
    throw new ImageUploadError("The local image could not be saved.", 500);
  }
  return `/uploads/${filename}`;
}
