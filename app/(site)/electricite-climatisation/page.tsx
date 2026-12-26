import { permanentRedirect } from "next/navigation";
import { routes } from "@/lib/site";

export default function TechnicalPage() {
  permanentRedirect(routes.services + "#electricite");
}
