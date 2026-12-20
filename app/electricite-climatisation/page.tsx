import type { Metadata } from "next";
import { ServicePage } from "@/components/site/service-page";
import { routes } from "@/lib/site";
import { serviceGroups } from "@/lib/services";
import { photos } from "@/lib/work";

const description = "Présentez vos besoins en électricité ou en climatisation pour votre bâtiment.";

export const metadata: Metadata = {
  title: serviceGroups[1].title,
  description,
  alternates: { canonical: routes.technical },
};

export default function TechnicalPage() {
  return (
    <ServicePage
      group={serviceGroups[1]}
      description={description}
      examples={{ climatisation: { id: "climatisation-toiture", photo: photos.outdoor } }}
    />
  );
}
