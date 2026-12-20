import Image from "next/image";
import Link from "next/link";
import { routes, siteName } from "@/lib/site";

export function BrandLink({ current = false }: { current?: boolean }) {
  return (
    <Link
      href={routes.home}
      className="brand-link"
      aria-label={siteName + " – Accueil"}
      aria-current={current ? "page" : undefined}
    >
      <Image src="/marque/infor-trav.png" alt="" width={859} height={234} unoptimized />
    </Link>
  );
}
