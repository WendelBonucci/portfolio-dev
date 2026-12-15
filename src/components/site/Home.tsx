import Image from "next/image";
import Link from "next/link";
import { basePath, localized, profile, type Locale } from "@/data/profile";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import LoadingScreen from "./LoadingScreen";

export default function Home({ locale }: { locale: Locale }) {
  const t = localized[locale], pt = locale === "pt", base = basePath(locale);
  const featured = projects.filter((p) => p.featured), others = projects.filter((p) => !p.featured);
  return <main id="main-content">
    <LoadingScreen locale={locale} />
    <section className="hero-ambient relative overflow-hidden">
      <div className="container-site grid items-center gap-12 py-16 md:grid-cols-[1.25fr_.75fr] md:py-24 lg:py-28">
        <div data-reveal="up">
          <p className="eyebrow flex items-center gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-accent"/>{t.availability}</p>
          <p className="mt-6 text-base font-semibold text-muted">{profile.name} <span className="text-accent">/</span> {t.role}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-.05em] sm:text-6xl lg:text-7xl">{t.headline}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#projects" className="btn btn-primary">{t.projects} <span aria-hidden="true">↗</span></Link>
            <Link href={profile.resume} download className="btn btn-secondary">{t.resume} <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="mt-7 flex gap-6 text-sm font-medium text-muted">
            <Link href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">GitHub ↗</Link>
            <Link href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn ↗</Link>
          </div>
        </div>
        <div data-reveal="scale" data-reveal-delay="2" className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative overflow-hidden rounded-2xl bg-surface p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-background"><Image src="/dev.png" alt={profile.name} fill preload sizes="(max-width: 768px) 380px, 420px" className="object-cover" /></div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-4 pb-2"><span className="font-bold">{profile.name}</span><span className="text-xs text-accent">Software / Web / AI</span></div>
          </div>
        </div>
      </div>
    </section>
    <section id="about" className="container-site section-space grid gap-8 md:grid-cols-[.8fr_1.2fr]">
      <div data-reveal="up"><p className="eyebrow">{pt ? "Perfil profissional" : "Professional profile"}</p><h2 className="section-title mt-3">{pt ? "Além do código." : "Beyond the code."}</h2></div>
      <div data-reveal="up" data-reveal-delay="1" className="space-y-4 text-base leading-relaxed text-muted sm:text-lg"><p>{t.about}</p><p>{t.aboutExtra}</p></div>
    </section>
    <section id="projects" className="bg-[#141414]">
      <div className="container-site section-space">
        <p data-reveal="soft" className="eyebrow">{pt ? "Portfólio selecionado" : "Selected work"}</p>
        <h2 data-reveal="up" className="section-title mt-3">{pt ? "Projetos em destaque" : "Featured projects"}</h2>
        <p data-reveal="soft" data-reveal-delay="1" className="mt-4 max-w-2xl text-muted">{pt ? "Aplicações, interfaces e soluções digitais. Conheça a proposta e as tecnologias de cada projeto." : "Applications, interfaces and digital solutions. Explore the purpose and technologies behind each project."}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((project, index) => <ProjectCard key={project.slug} project={project} locale={locale} delay={index % 3}/>)}</div>
        <h3 data-reveal="up" className="mt-14 text-2xl font-bold">{pt ? "Mais projetos" : "More projects"}</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{others.map((project, index) => <ProjectCard key={project.slug} project={project} locale={locale} delay={index % 3}/>)}</div>
      </div>
    </section>
    <section id="skills" className="container-site section-space">
      <p data-reveal="soft" className="eyebrow">{pt ? "Stack tecnológica" : "Technology stack"}</p><h2 data-reveal="up" className="section-title mt-3">{pt ? "Competências" : "Skills"}</h2>
      <p data-reveal="soft" className="mt-4 text-muted">{pt ? "Tecnologias utilizadas em projetos, experiências e estudos. O nível de domínio varia conforme a ferramenta." : "Technologies used across projects, work and studies. Proficiency varies by tool."}</p>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{t.skills.map(([name, items], index) => <article key={name} data-reveal="up" data-reveal-delay={index % 4} className="panel motion-card p-6"><h3 className="font-bold text-accent">{name}</h3><ul className="mt-5 flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-lg bg-surface-raised px-3 py-2 text-sm">{item}</li>)}</ul></article>)}</div>
    </section>
    <section id="experience" className="bg-[#141414]">
      <div className="container-site section-space grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div data-reveal="up"><p className="eyebrow">{pt ? "Experiência e formação" : "Experience and education"}</p><h2 className="section-title mt-3">{pt ? "Minha trajetória" : "My journey"}</h2><p className="mt-4 text-muted">{pt ? "Desenvolvimento, sistemas empresariais e aprendizado contínuo." : "Development, business systems and continuous learning."}</p></div>
        <ol className="space-y-4">{t.experience.map(([date, title, description], index) => <li key={title} data-reveal="up" data-reveal-delay={index % 3} className="panel motion-card p-6"><p className="text-xs font-bold uppercase tracking-wider text-accent">{date}</p><h3 className="mt-2 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{description}</p></li>)}</ol>
      </div>
    </section>
    <section id="services" className="container-site section-space">
      <p data-reveal="soft" className="eyebrow">{pt ? "Soluções" : "Solutions"}</p><h2 data-reveal="up" className="section-title mt-3">{pt ? "Como posso contribuir" : "How I can help"}</h2>
      <div className="mt-9 grid gap-4 md:grid-cols-3">{t.services.map(([title, description], index) => <article key={title} data-reveal="up" data-reveal-delay={index % 3} className="panel motion-card p-7"><span className="text-sm font-bold text-accent">0{index + 1} /</span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-muted">{description}</p></article>)}</div>
      <div data-reveal="scale" className="mt-12 flex flex-col gap-6 rounded-2xl bg-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div><h2 className="text-2xl font-bold">{pt ? "Vamos construir algo relevante?" : "Let's build something meaningful."}</h2><p className="mt-2 text-muted">{pt ? "Aberto a oportunidades profissionais, parcerias e projetos." : "Open to professional opportunities, partnerships and projects."}</p></div>
        <Link href={base + "/contact"} className="btn btn-primary shrink-0">{pt ? "Entrar em contato" : "Get in touch"} ↗</Link>
      </div>
    </section>
  </main>;
}
