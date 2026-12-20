import type { Metadata } from "next";
import { ServicePage } from "@/components/site/service-page";
import { routes } from "@/lib/site";
import { serviceGroups } from "@/lib/services";
import { photos } from "@/lib/work";

const description = "Découvrez les travaux de construction, de rénovation et de finition proposés par INFOR TRAV.";

export const metadata: Metadata = {
  title: serviceGroups[0].title,
  description,
  alternates: { canonical: routes.building },
};

export default function BuildingPage() {
  return (
    <ServicePage
      group={serviceGroups[0]}
      description={description}
      examples={{
        construction: { id: "fondations", photo: photos.foundations },
        finitions: { id: "habillage-facade", photo: photos.facade },
      }}
    />
  );
}
