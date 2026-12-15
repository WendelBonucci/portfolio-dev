import Contact from "@/components/site/Contact";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("en", "/contact", "Contact");
export default function Page() { return <Contact locale="en"/>; }
