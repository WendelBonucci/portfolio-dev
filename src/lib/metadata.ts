import type { Metadata } from "next";
import { basePath, localized, siteUrl, type Locale } from "@/data/profile";
export function siteMetadata(locale: Locale): Metadata {
  const pt = locale === "pt";
  return { metadataBase: new URL(siteUrl), title: { default: "Wendell Bonucci", template: "%s | Wendell Bonucci" }, description: localized[locale].intro, applicationName: "Wendell Bonucci", authors: [{ name: "Wendell Bonucci", url: siteUrl }], icons: { icon: "/logoHeader.png" }, robots: { index: true, follow: true }, openGraph: { title: "Wendell Bonucci", description: localized[locale].intro, siteName: "Wendell Bonucci", locale: pt ? "pt_BR" : "en_US", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Wendell Bonucci — Software Developer" }] }, twitter: { card: "summary_large_image", images: ["/opengraph-image"] } };
}
export function pageMetadata(locale: Locale, path: string, title: string, description: string = localized[locale].intro): Metadata {
  const canonical = basePath(locale) + path || "/";
  return { title: path ? title : { absolute: title }, description, alternates: { canonical, languages: { "pt-BR": path || "/", en: "/en" + path, "x-default": path || "/" } }, openGraph: { title, description, url: canonical, siteName: "Wendell Bonucci", locale: locale === "pt" ? "pt_BR" : "en_US", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Wendell Bonucci — Software Developer" }] }, twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] } };
}
