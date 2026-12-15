import Contact from "@/components/site/Contact";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("pt", "/contact", "Contato");
export default function Page() { return <Contact locale="pt"/>; }
