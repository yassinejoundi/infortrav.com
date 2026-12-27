import type { MetadataRoute } from "next";
import { routes, siteUrl } from "@/lib/site";
import { serviceHref, services } from "@/lib/services";

const publicRoutes = [
  routes.home,
  routes.services,
  ...services.map(({ id }) => serviceHref(id)),
  routes.work,
  routes.about,
  routes.contact,
  routes.legalNotice,
  routes.privacy,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
