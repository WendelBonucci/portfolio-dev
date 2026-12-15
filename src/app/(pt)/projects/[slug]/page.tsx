import { notFound } from "next/navigation";
import ProjectDetail from "@/components/site/ProjectDetail";
import { findProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const project = findProject(slug); if (!project) notFound(); return pageMetadata("pt", "/projects/" + slug, project.name, project.summary.pt); }
export default async function Page({ params }: Props) { const project = findProject((await params).slug); if (!project) notFound(); return <ProjectDetail project={project} locale="pt"/>; }
