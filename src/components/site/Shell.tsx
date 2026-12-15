import type { ReactNode } from "react";
import Link from "next/link";
import { basePath, homePath, localized, profile, type Locale } from "@/data/profile";
import Header from "./Header";
import MotionObserver from "./MotionObserver";

export default function Shell({ children, locale }: { children: ReactNode; locale: Locale }) {
  const t = localized[locale], base = basePath(locale), home = homePath(locale);
  const pt = locale === "pt";
  return <html lang={pt ? "pt-BR" : "en"}>
    <body className="min-h-screen flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-primary">{t.skip}</a>
      <Header locale={locale} />
      <MotionObserver />
      <div className="flex-1">{children}</div>
      <footer className="bg-[#141414] py-10">
        <div className="container-site flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div><Link href={home} className="font-bold text-xl">WB<span className="text-accent">.</span> Wendell Bonucci</Link><p className="mt-2 text-sm text-muted">{t.role}</p></div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
            <Link href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">GitHub</Link>
            <Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn</Link>
            <Link href={base + "/contact"} className="hover:text-accent">{t.contact}</Link>
            <Link href={base + "/privacy"} className="hover:text-accent">{pt ? "Privacidade" : "Privacy"}</Link>
          </div>
        </div>
        <div className="container-site mt-8 pt-5 text-xs text-muted">© Wendell Bonucci · {pt ? "Design e desenvolvimento próprios." : "Designed and developed by Wendell."}</div>
      </footer>
    </body>
  </html>;
}
