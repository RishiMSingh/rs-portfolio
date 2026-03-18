"use client";

import { getResearch } from "@/lib/content";

export default function ResearchPage() {
  const research = getResearch();

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Research</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Papers, preprints, replications, and datasets.
      </p>
      <div className="mt-10 space-y-8">
        {research.map((entry) => (
          <section
            key={entry.title + entry.year}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h2 className="text-lg font-semibold">{entry.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {entry.authors} · {entry.venue} · {entry.year}
            </p>
            <p className="mt-3 text-muted-foreground">{entry.summary}</p>
            {(entry.link || entry.code) && (
              <div className="mt-3 flex gap-4">
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    PDF
                  </a>
                )}
                {entry.code && (
                  <a
                    href={entry.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    Code
                  </a>
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
