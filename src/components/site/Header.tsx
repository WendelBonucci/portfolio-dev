"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { basePath, homePath, localized, type Locale } from "@/data/profile";

export default function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const t = localized[locale];
  const base = basePath(locale);
  const home = homePath(locale);
  const pt = locale === "pt";
  const ids = ["about", "projects", "skills", "experience"];
  const translated = pt ? (pathname === "/" ? "/en" : "/en" + pathname) : (pathname.slice(3) || "/");
  const links = ids.map((id, i) => ({ href: home + "#" + id, label: t.nav[i] }));

  function closeMenu() {
    drawer.current?.close();
    setOpen(false);
  }

  function openMenu() {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    if (drawer.current && !drawer.current.open) {
      drawer.current.showModal();
      setOpen(true);
    }
  }

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (media.matches) drawer.current?.close(); };
    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
      <div className="container-site flex min-h-18 items-center justify-between gap-4">
        <Link href={home} onClick={closeMenu} aria-label="Wendell Bonucci — home" className="flex items-center gap-3 font-bold">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg border border-accent/40 bg-olive-deep text-accent tracking-tight">WB.</span>
          <span className="hidden sm:inline">Wendell Bonucci</span>
        </Link>
        <nav aria-label={pt ? "Navegação principal" : "Main navigation"} className="hidden items-center gap-6 lg:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-sm text-muted hover:text-accent">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={translated} hrefLang={pt ? "en" : "pt-BR"} className="btn btn-secondary header-language-desktop !min-h-10 !px-3" aria-label={pt ? "Switch to English" : "Mudar para português"}>{pt ? "EN" : "PT"}</Link>
          <Link href={base + "/contact"} className="btn btn-primary header-contact-desktop !min-h-10">{t.contact}</Link>
          <button type="button" aria-expanded={open} aria-haspopup="dialog" aria-controls="mobile-nav" aria-label={pt ? "Abrir menu de navegação" : "Open navigation menu"} onClick={openMenu} className="btn btn-secondary header-menu-trigger !min-h-10 !px-3">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
      <dialog ref={drawer} id="mobile-nav" aria-labelledby="mobile-nav-title" className="header-drawer" onClose={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeMenu(); } }}>
        <div className="flex min-h-full flex-col gap-6 p-6">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <span id="mobile-nav-title" className="eyebrow">{pt ? "Navegação" : "Navigation"}</span>
            <button type="button" onClick={closeMenu} aria-label={pt ? "Fechar menu" : "Close menu"} className="btn btn-secondary !min-h-10 !px-3">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
          </div>
          <nav aria-label={pt ? "Menu móvel" : "Mobile navigation"} className="grid gap-2">
            {links.map((link) => <Link onClick={closeMenu} key={link.href} href={link.href} className="rounded-lg border border-transparent px-4 py-3 text-muted transition-colors hover:border-accent/20 hover:bg-accent/5 hover:text-accent">{link.label}</Link>)}
          </nav>
          <div className="mt-auto grid gap-3 border-t border-white/10 pt-6">
            <Link onClick={closeMenu} href={base + "/contact"} className="btn btn-primary">{t.contact}</Link>
            <Link onClick={closeMenu} href={translated} hrefLang={pt ? "en" : "pt-BR"} className="btn btn-secondary">{pt ? "English (EN)" : "Português (PT)"}</Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
