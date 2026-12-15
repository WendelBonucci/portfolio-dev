import Link from "next/link";
import { FiArrowDown, FiMail } from "react-icons/fi";
import { basePath, profile, type Locale } from "@/data/profile";
import ContactForm from "./ContactForm";

export default function Contact({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const serverMode = process.env.CONTACT_SERVER_MODE === "true";

  return <main id="main-content">
    <section className="hero-ambient relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-xl rounded-full bg-accent/[.045] blur-[100px]"/>
      <div className="container-site flex min-h-[min(580px,75svh)] flex-col items-center justify-center py-20 text-center sm:py-28">
        <p data-reveal="soft" className="eyebrow inline-flex items-center gap-2"><FiMail aria-hidden="true" size={16}/>{pt ? "Contato profissional" : "Professional contact"}</p>
        <h1 data-reveal="up" data-reveal-delay="1" className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-.05em] sm:text-6xl lg:text-7xl">{pt ? "Vamos construir algo" : "Let's build something"} <span className="text-accent">{pt ? "relevante." : "meaningful."}</span></h1>
        <p data-reveal="up" data-reveal-delay="2" className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{pt ? "Estou aberto a oportunidades profissionais, parcerias e projetos de desenvolvimento. Conte sua ideia e vamos conversar sobre como transformá-la em realidade." : "I am open to professional opportunities, partnerships and software projects. Share your idea and let's discuss how to turn it into reality."}</p>
        <div data-reveal="up" data-reveal-delay="3" className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="#contact-form" className="btn btn-primary">{pt ? "Enviar mensagem" : "Send a message"} <FiArrowDown aria-hidden="true" size={17}/></Link>
          <Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
    <section id="contact-form" className="bg-[#141414]">
      <div className="container-site section-space grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div data-reveal="up">
          <p className="eyebrow">{pt ? "Entre em contato" : "Get in touch"}</p>
          <h2 className="section-title mt-4">{pt ? "Vamos conversar." : "Let's talk."}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{pt ? "Envie sua mensagem pelo formulário ou conecte-se comigo nas redes profissionais." : "Send me a message using the form or connect with me on professional networks."}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn ↗</Link><Link href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub ↗</Link></div>
          <p className="mt-7 text-sm leading-relaxed text-muted">{pt ? "Os dados enviados serão utilizados para responder ao seu contato. Consulte a " : "Submitted data is used to respond to your inquiry. Read the "}<Link href={basePath(locale) + "/privacy"} className="text-accent underline">{pt ? "política de privacidade" : "privacy policy"}</Link>.</p>
        </div>
        <div data-reveal="scale" data-reveal-delay="1"><ContactForm locale={locale} serverMode={serverMode}/></div>
      </div>
    </section>
  </main>;
}
