import Image from "next/image";
import Link from "next/link";
import { basePath, type Locale } from "@/data/profile";
import type { Project } from "@/data/projects";

export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  return <div className={"relative overflow-hidden bg-olive-deep " + (large ? "aspect-[16/9] rounded-xl" : "aspect-[16/9]")}>
    {project.image ? <Image src={project.image} alt={project.name} fill sizes={large ? "(max-width: 768px) 100vw, 960px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"} className="object-cover object-top" /> :
      <div className="hero-grid flex h-full flex-col justify-center gap-4 p-6 text-white sm:p-9">
        <div className="w-fit rounded-md border border-accent/40 px-3 py-1 text-xs font-bold text-accent">WEB + AI</div>
        <div className="text-3xl font-bold tracking-tight sm:text-4xl">{project.name}</div>
        <div aria-hidden="true" className="flex gap-2"><span className="h-1 w-16 rounded-full bg-accent"/><span className="h-1 w-8 rounded-full bg-accent/30"/></div>
      </div>}
  </div>;
}

export default function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const pt = locale === "pt";
  return <article className="panel flex h-full flex-col overflow-hidden transition-colors hover:border-accent/50">
    <ProjectVisual project={project} />
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <p className="text-xs font-medium text-accent">{project.category[locale]}</p>
      <h3 className="mt-2 text-xl font-bold">{project.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary[locale]}</p>
      {project.status && <p className="mt-3 text-xs text-muted">{project.status[locale]}</p>}
      <div className="mt-4 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="rounded border border-white/15 px-2 py-1 text-xs text-muted">{tech}</span>)}</div>
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-sm font-semibold">
        <Link href={basePath(locale) + "/projects/" + project.slug} className="text-accent hover:underline">{pt ? "Ver projeto" : "View project"} <span aria-hidden="true">↗</span></Link>
        {project.demo && <Link href={project.demo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">{pt ? "Site" : "Live site"} ↗</Link>}
      </div>
    </div>
  </article>;
}
