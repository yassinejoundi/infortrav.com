import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import { routes, siteName } from "@/lib/site";

export function BrandLink({ current = false }: { current?: boolean }) {
  return (
    <Link
      href={routes.home}
      className="brand-link"
      aria-label={siteName + " – Accueil"}
      aria-current={current ? "page" : undefined}
    >
      <CldImage config={cloudinaryConfig} src={cloudinaryPublicId("/marque/infor-trav.png")} alt="" width={859} height={234} />
    </Link>
  );
}
