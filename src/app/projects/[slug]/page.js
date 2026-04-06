import ProjectDetail from "./ProjectDetail";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) return { title: "Project Not Found" };
    return {
        title: `${project.title} — Anurag Gupta`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    // Get other projects for "More Projects" section
    const otherProjects = projects.filter((p) => p.slug !== slug).slice(0, 2);

    return <ProjectDetail project={project} otherProjects={otherProjects} />;
}
