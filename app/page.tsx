"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { TypingEffect } from "@/components/ui/typing-effect";
import { getFeaturedProjects } from "@/lib/content";
import { ProjectCard } from "@/components/project/project-card";

const HERO_TAGLINE =
  "Applied Machine Learning Engineer developing production AI systems, from LLM-based RAG pipelines and agentic workflows to computer vision and predictive modeling.";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="mb-16">
        <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:gap-12">
          <div className="flex-1">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Rishi Singh</h1>
            <p className="mt-2 text-xl text-primary font-medium">Applied Machine Learning Engineer</p>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground min-h-[4.5rem]">
              <TypingEffect text={HERO_TAGLINE} speed={52} deleteSpeed={40} holdMs={2800} className="inline" />
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/projects">See my work</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
          <div className="shrink-0 -mt-8 flex justify-center sm:justify-end">
            <Image
              src="/rishi-singh-hero.png"
              alt="Rishi Singh — Applied Machine Learning Engineer"
              width={1020}
              height={1536}
              className="h-auto max-h-[min(420px,55vh)] w-auto max-w-[min(100%,280px)] object-contain sm:max-w-[320px] border-0"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Featured projects</h2>
        <p className="mt-2 text-muted-foreground">End-to-end ML systems from data to deployment.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </div>
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/projects">View all projects</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
