import Image from "next/image";

export function ProjectPhoto({
  photo,
  sizes,
  className = "",
  eager = false,
}: {
  photo: { src: string; alt: string };
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={"project-photo " + className}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </div>
  );
}
