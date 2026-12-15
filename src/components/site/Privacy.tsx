import Link from "next/link";
import { basePath, type Locale } from "@/data/profile";
export default function Privacy({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const sections = pt ? [
    ["Dados coletados", "O formulário solicita nome, e-mail e mensagem. Esses dados são usados para responder a solicitações profissionais. Evite incluir informações sensíveis ou desnecessárias."],
    ["Serviços de terceiros", "O site utiliza serviços de hospedagem e EmailJS para processar mensagens. Links externos, como GitHub, LinkedIn e demonstrações de projetos, estão sujeitos às políticas dos respectivos serviços."],
    ["Retenção e segurança", "Mensagens são mantidas pelo tempo necessário para responder à solicitação e cumprir obrigações aplicáveis. O site adota medidas técnicas de proteção, sem garantir segurança absoluta."],
    ["Seus direitos", "Você pode solicitar informações, correção ou exclusão dos dados pessoais relacionados ao contato, conforme a legislação aplicável, inclusive a LGPD."]
  ] : [
    ["Data collected", "The contact form requests your name, email and message. These details are used to respond to professional inquiries. Avoid including sensitive or unnecessary information."],
    ["Third-party services", "The website uses hosting services and EmailJS to process messages. External links, including GitHub, LinkedIn and project demonstrations, are subject to their respective privacy policies."],
    ["Retention and security", "Messages are kept for as long as necessary to respond to inquiries and meet applicable obligations. Technical safeguards are used, but absolute security cannot be guaranteed."],
    ["Your rights", "You may request information, correction or deletion of personal data related to your inquiry under applicable law, including Brazil's LGPD."]
  ];
  return <main id="main-content" className="container-site max-w-3xl section-space"><p data-reveal="soft" className="eyebrow">{pt ? "Transparência" : "Transparency"}</p><h1 data-reveal="up" className="section-title mt-3">{pt ? "Política de privacidade" : "Privacy policy"}</h1><div className="mt-9 space-y-8">{sections.map(([title, description]) => <section key={title} data-reveal="up"><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 leading-relaxed text-muted">{description}</p></section>)}</div><Link href={basePath(locale) + "/contact"} className="btn btn-secondary mt-10">{pt ? "Entrar em contato" : "Get in touch"}</Link></main>;
}
