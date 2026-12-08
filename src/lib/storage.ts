import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const imageTypes = new Map([
  ["image/jpeg", { extension: "jpg", signature: (data: Buffer) => data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff }],
  ["image/png", { extension: "png", signature: (data: Buffer) => data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) }],
  ["image/webp", { extension: "webp", signature: (data: Buffer) => data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP" }],
  ["image/gif", { extension: "gif", signature: (data: Buffer) => ["GIF87a", "GIF89a"].includes(data.toString("ascii", 0, 6)) }],
]);

export async function saveUploadedImage(file: File): Promise<string> {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Local image uploads are disabled in production. Configure a persistent Cloudinary-compatible storage adapter.");
  }
  if (file.size < 1 || file.size > 5 * 1024 * 1024) {
    throw new Error("Choose an image smaller than 5 MB.");
  }
  const type = imageTypes.get(file.type);
  if (!type) throw new Error("Use a JPEG, PNG, WebP, or GIF image.");

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!type.signature(bytes)) throw new Error("The file contents do not match a supported image format.");

  const filename = `${randomUUID()}.${type.extension}`;
  const directory = join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, filename), bytes, { flag: "wx" });
  return `/uploads/${filename}`;
}
