"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { basePath, homePath, localized, type Locale } from "@/data/profile";

export default function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = localized[locale];
  const base = basePath(locale);
  const home = homePath(locale);
  const ids = ["about", "projects", "skills", "experience"];
  const translated = locale === "pt" ? (pathname === "/" ? "/en" : "/en" + pathname) : (pathname.slice(3) || "/");
  const links = ids.map((id, i) => ({ href: home + "#" + id, label: t.nav[i] }));
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
      <div className="container-site flex min-h-18 items-center justify-between gap-4">
        <Link href={home} onClick={() => setOpen(false)} aria-label="Wendell Bonucci — home" className="flex items-center gap-3 font-bold">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg border border-accent/40 bg-accent/10 text-accent tracking-tight">WB.</span>
          <span className="hidden sm:inline">Wendell Bonucci</span>
        </Link>
        <nav aria-label={locale === "pt" ? "Navegação principal" : "Main navigation"} className="hidden items-center gap-6 lg:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-sm text-muted hover:text-accent">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={translated} hrefLang={locale === "pt" ? "en" : "pt-BR"} className="btn btn-secondary !min-h-10 !px-3" aria-label={locale === "pt" ? "Switch to English" : "Mudar para português"}>{locale === "pt" ? "EN" : "PT"}</Link>
          <Link href={base + "/contact"} className="btn btn-primary hidden sm:inline-flex !min-h-10">{t.contact}</Link>
          <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={locale === "pt" ? "Menu de navegação" : "Navigation menu"} onClick={() => setOpen(!open)} className="btn btn-secondary !min-h-10 !px-3 lg:hidden">{open ? "✕" : "☰"}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label={locale === "pt" ? "Menu móvel" : "Mobile navigation"} className="container-site grid gap-1 pb-4 lg:hidden">
        {links.map((link) => <Link onClick={() => setOpen(false)} key={link.href} href={link.href} className="rounded-lg p-3 text-muted hover:bg-white/5 hover:text-white">{link.label}</Link>)}
        <Link onClick={() => setOpen(false)} href={base + "/contact"} className="btn btn-primary">{t.contact}</Link>
      </nav>}
    </header>
  );
}
