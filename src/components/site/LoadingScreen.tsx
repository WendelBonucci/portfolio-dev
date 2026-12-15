"use client";
import { useEffect, useState } from "react";
import { HiOutlineTerminal } from "react-icons/hi";
import type { Locale } from "@/data/profile";

let introPlayed = false;

export default function LoadingScreen({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(() => !introPlayed);
  useEffect(() => {
    if (!visible) return;
    const finish = () => { introPlayed = true; setVisible(false); };
    const timer = window.setTimeout(finish, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return <div aria-hidden="true" className="intro-loading fixed inset-0 z-[9999] flex items-center justify-center bg-background">
    <div className="relative flex flex-col items-center gap-10 px-6 text-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl"/>
        <HiOutlineTerminal className="intro-loading-icon relative text-6xl text-accent drop-shadow-[0_0_22px_#00baff66] sm:text-7xl"/>
      </div>
      <div className="flex flex-col items-center gap-5">
        <div><p className="text-xs font-bold uppercase tracking-[.32em] text-white">{locale === "pt" ? "Iniciando ambiente" : "Initializing environment"}</p><p className="mt-3 font-mono text-[10px] uppercase tracking-[.2em] text-accent">Wendell Bonucci / Dev Engine</p></div>
        <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10"><div className="intro-loading-bar h-full rounded-full bg-accent"/></div>
      </div>
    </div>
  </div>;
}
