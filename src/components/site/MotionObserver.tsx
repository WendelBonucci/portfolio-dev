"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root || !("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    let observer: IntersectionObserver | undefined;
    let introObserver: MutationObserver | undefined;
    let timeout: number | undefined;

    function reset() {
      observer?.disconnect();
      introObserver?.disconnect();
      if (timeout !== undefined) window.clearTimeout(timeout);
      for (const node of nodes) delete node.dataset.revealState;
    }

    function start() {
      introObserver?.disconnect();
      if (timeout !== undefined) window.clearTimeout(timeout);
      if (media.matches) return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealState = "shown";
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0, rootMargin: "0px 0px -28px 0px" });
      for (const node of nodes) observer.observe(node);
    }

    function setup() {
      reset();
      if (media.matches) return;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 0) { node.dataset.revealState = "shown"; continue; }
        node.dataset.revealState = "pending";
      }
      if (root?.querySelector(".intro-loading")) {
        introObserver = new MutationObserver(() => { if (!root?.querySelector(".intro-loading")) start(); });
        introObserver.observe(root, { childList: true, subtree: true });
        timeout = window.setTimeout(start, 1300);
      } else start();
    }

    setup();
    media.addEventListener("change", setup);
    return () => { reset(); media.removeEventListener("change", setup); };
  }, [pathname]);

  return null;
}
