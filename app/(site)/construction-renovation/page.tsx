import { permanentRedirect } from "next/navigation";
import { routes } from "@/lib/site";

export default function BuildingPage() {
  permanentRedirect(routes.services + "#construction");
}
