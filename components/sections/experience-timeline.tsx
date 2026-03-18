"use client";

import { getExperience } from "@/lib/content";

export function ExperienceTimeline() {
  const experience = getExperience();

  return (
    <div className="relative">
      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" aria-hidden />
      <ul className="space-y-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="relative flex gap-6">
            <span
              className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background"
              aria-hidden
            />
            <div className="flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-foreground">
                  {job.title} · {job.company}
                </h3>
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {job.start} – {job.end}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{job.location}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {job.highlights.map((highlight, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-primary mt-1.5 shrink-0">●</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
