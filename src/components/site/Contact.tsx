import Link from "next/link";
import { basePath, profile, type Locale } from "@/data/profile";
import ContactForm from "./ContactForm";
export default function Contact({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const serverMode = process.env.CONTACT_SERVER_MODE === "true";
  return <main id="main-content" className="container-site section-space grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
    <div><p className="eyebrow">{pt ? "Contato" : "Contact"}</p><h1 className="section-title mt-4">{pt ? "Vamos conversar." : "Let's talk."}</h1><p className="mt-5 text-lg leading-relaxed text-muted">{pt ? "Estou aberto a oportunidades profissionais, parcerias e propostas de desenvolvimento. Conte um pouco sobre o que você precisa." : "I am open to professional opportunities, partnerships and development proposals. Tell me a little about what you need."}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn ↗</Link><Link href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub ↗</Link></div>
      <p className="mt-7 text-sm leading-relaxed text-muted">{pt ? "Os dados enviados serão utilizados para responder ao seu contato. Consulte a " : "Submitted data is used to respond to your inquiry. Read the "}<Link href={basePath(locale) + "/privacy"} className="text-accent underline">{pt ? "política de privacidade" : "privacy policy"}</Link>.</p>
    </div><ContactForm locale={locale} serverMode={serverMode}/>
  </main>;
}
