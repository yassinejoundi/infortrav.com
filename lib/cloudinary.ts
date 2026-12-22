import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";

export const cloudinaryConfig = { cloud: { cloudName: "c1mi4xfv" } };

export function cloudinaryPublicId(source: string) {
  return `infortrav-site/${source.replace(/^\/+/, "").replace(/\.[^.]+$/, "")}`;
}

export function cloudinaryImageUrl(source: string, width?: number, format: "auto" | "jpg" | "png" = "auto") {
  return getCldImageUrl({
    src: cloudinaryPublicId(source),
    ...(width ? { width } : {}),
    format,
    quality: "auto",
  }, cloudinaryConfig);
}

export function cloudinaryVideoUrl(source: string) {
  return getCldVideoUrl({
    src: cloudinaryPublicId(source),
    format: "mp4",
    quality: "auto",
  }, cloudinaryConfig);
}
