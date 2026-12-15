import Privacy from "@/components/site/Privacy";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("en", "/privacy", "Privacy policy");
export default function Page() { return <Privacy locale="en"/>; }
