import type { Metadata } from "next";
import { cloudinaryImageUrl } from "./cloudinary";
import { siteName } from "./site";

export function serviceMetadata(
  title: string,
  description: string,
  path: string,
  photo: { src: string; alt: string; local?: boolean },
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      locale: "fr_MA",
      type: "website",
      url: path,
      images: [{ url: photo.local ? photo.src : cloudinaryImageUrl(photo.src, 1200, "jpg"), alt: photo.alt }],
    },
  };
}
