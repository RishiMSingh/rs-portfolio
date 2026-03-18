"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RAGDiagram } from "@/components/sections/rag-diagram";
import type { Project } from "@/lib/content";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <article>
        <Link href="/projects" className="text-sm text-muted-foreground hover:text-primary mb-6 inline-block">
          ← Back to projects
        </Link>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-2 text-lg text-primary">{project.subtitle}</p>
        <p className="mt-4 text-muted-foreground">{project.date}</p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Problem</h2>
          <p className="mt-2 text-muted-foreground">{project.problem}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Solution</h2>
          <p className="mt-2 text-muted-foreground">{project.solution}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Methodology</h2>
          <p className="mt-2 text-muted-foreground">{project.methodology}</p>
          {project.slug === "medrag" && (
            <div className="mt-4">
              <RAGDiagram />
            </div>
          )}
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Challenges & tradeoffs</h2>
          <p className="mt-2 text-muted-foreground">{project.challenges}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Impact</h2>
          <p className="mt-2 text-muted-foreground">{project.impact}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Tech stack</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-muted px-3 py-1 text-sm font-mono text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          {project.links.github && (
            <Button asChild variant="outline">
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </Button>
          )}
          {project.links.demo && (
            <Button asChild>
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                Live demo
              </a>
            </Button>
          )}
          {project.links.blog && (
            <Button asChild variant="ghost">
              <a href={project.links.blog} target="_blank" rel="noopener noreferrer">
                Blog post
              </a>
            </Button>
          )}
        </div>
      </article>
    </div>
  );
}
