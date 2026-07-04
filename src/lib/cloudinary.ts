import { v2 as cloudinary } from "cloudinary";

export function isCloudinaryConfigured(): boolean {
  return !!(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

export function getCloudinary() {
  if (!isCloudinaryConfigured()) return null;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

export async function uploadToCloudinary(
  buffer: Buffer,
  folder = "shiraz",
): Promise<string> {
  const cld = getCloudinary();
  if (!cld) throw new Error("CLOUDINARY_NOT_CONFIGURED");

  return new Promise((resolve, reject) => {
    cld.uploader
      .upload_stream({ folder, resource_type: "image" }, (err, result) => {
        if (err || !result?.secure_url) reject(err ?? new Error("Upload failed"));
        else resolve(result.secure_url);
      })
      .end(buffer);
  });
}
