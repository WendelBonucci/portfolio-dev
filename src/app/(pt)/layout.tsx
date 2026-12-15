import type { ReactNode } from "react";
import Shell from "@/components/site/Shell";
import { siteMetadata } from "@/lib/metadata";
import "../globals.css";
export const metadata = siteMetadata("pt");
export default function Layout({ children }: { children: ReactNode }) { return <Shell locale="pt">{children}</Shell>; }
