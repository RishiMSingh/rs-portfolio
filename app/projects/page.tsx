"use client";

import { getProjects } from "@/lib/content";
import { ProjectCard } from "@/components/project/project-card";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        End-to-end ML systems: RAG, agents, and computer vision.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
