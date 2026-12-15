import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/data/profile";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/contact", "/privacy", ...projects.map((p) => "/projects/" + p.slug)];
  return paths.flatMap((path) => [{ url: siteUrl + (path || "/"), alternates: { languages: { "pt-BR": siteUrl + (path || "/"), en: siteUrl + "/en" + path } } }, { url: siteUrl + "/en" + path, alternates: { languages: { "pt-BR": siteUrl + (path || "/"), en: siteUrl + "/en" + path } } }]);
}
