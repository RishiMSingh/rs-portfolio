"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/content";

export function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">
          <Link href={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription>{project.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-2">{project.solution}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted px-2 py-0.5 text-xs font-mono text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button asChild size="sm" variant="ghost">
          <Link href={`/projects/${project.slug}`}>{featured ? "Deep dive" : "View"}</Link>
        </Button>
        {project.links.github && (
          <Button asChild size="sm" variant="ghost">
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
