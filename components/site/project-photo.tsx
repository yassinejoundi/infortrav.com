import Image from "next/image";
import { CldImage } from "next-cloudinary";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";

export function ProjectPhoto({
  photo,
  sizes,
  className = "",
  eager = false,
}: {
  photo: { src: string; alt: string; local?: boolean };
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={"project-photo " + className}>
      {photo.local ? (
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={eager} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} />
      ) : (
        <CldImage
          config={cloudinaryConfig}
          src={cloudinaryPublicId(photo.src)}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={eager}
          loading={eager ? undefined : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      )}
    </div>
  );
}
