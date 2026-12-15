import Link from "next/link";
import { basePath, homePath, type Locale } from "@/data/profile";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectCard";

export default function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const pt = locale === "pt";
  return <main id="main-content" className="container-site max-w-4xl py-14 sm:py-20">
    <Link href={homePath(locale) + "#projects"} className="text-sm font-semibold text-accent hover:underline">← {pt ? "Todos os projetos" : "All projects"}</Link>
    <p data-reveal="soft" className="eyebrow mt-10">{project.category[locale]}</p>
    <h1 data-reveal="up" data-reveal-delay="1" className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">{project.name}</h1>
    <p data-reveal="up" data-reveal-delay="2" className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.summary[locale]}</p>
    {project.status && <p className="mt-3 text-sm text-accent">{project.status[locale]}</p>}
    <div data-reveal="up" data-reveal-delay="3" className="mt-7 flex flex-wrap gap-3">{project.demo && <Link href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{pt ? "Acessar demonstração" : "Open live site"} ↗</Link>}{project.source && <Link href={project.source} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub ↗</Link>}</div>
    <div data-reveal="scale" className="mt-9 rounded-xl overflow-hidden"><ProjectVisual project={project} large /></div>
    <section data-reveal="up" className="mt-12"><h2 className="text-2xl font-bold">{pt ? "Sobre o projeto" : "About the project"}</h2><p className="mt-4 leading-relaxed text-muted">{project.detail[locale]}</p></section>
    <section className="mt-10 grid gap-6 md:grid-cols-2"><div data-reveal="up" className="panel p-6"><h2 className="text-lg font-bold">{pt ? "Principais características" : "Key features"}</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-muted">{project.features[locale].map((feature) => <li key={feature}>{feature}</li>)}</ul></div><div data-reveal="up" className="panel p-6"><h2 className="text-lg font-bold">{pt ? "Tecnologias" : "Technologies"}</h2><div className="mt-4 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="rounded-lg bg-surface-raised px-3 py-2 text-sm">{tech}</span>)}</div></div></section>
    <Link href={basePath(locale) + "/contact"} className="btn btn-secondary mt-10">{pt ? "Conversar sobre um projeto" : "Discuss a project"} ↗</Link>
  </main>;
}
