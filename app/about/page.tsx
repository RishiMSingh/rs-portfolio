import { ExperienceTimeline } from "@/components/sections/experience-timeline";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        I&apos;m Rishi Singh, a Software Engineer (Applied ML) with experience building machine learning
        solutions across finance and healthcare. Strong background in NLP and computer vision, with a proven
        ability to translate business problems into scalable AI systems.
      </p>
      <div className="mt-8 space-y-10">
        <section>
          <h2 className="text-xl font-semibold">Work experience</h2>
          <div className="mt-6">
            <ExperienceTimeline />
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Education</h2>
          <div className="mt-2 space-y-3 text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Stevens Institute of Technology</span> — Hoboken,
              NJ · May 2023
              <br />
              M.S. in Machine Learning · GPA: 3.84/4.00
              <br />
              <span className="text-sm">
                Relevant courses: AI, Deep Learning, Big Data Technologies, Statistical ML.
              </span>
            </p>
            <p>
              <span className="font-medium text-foreground">Nottingham Trent University</span> — Nottingham, UK ·
              June 2021
              <br />
              B.S. in Computer Science · GPA: 3.83/4.00
            </p>
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Focus areas</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
            <li>Retrieval-augmented generation (RAG) and document QA</li>
            <li>Multi-agent systems and orchestration</li>
            <li>Computer vision and satellite/geospatial ML</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {["NLP", "RAG", "PyTorch", "LangChain", "Python", "AWS", "Docker"].map((s) => (
              <span key={s} className="rounded-md bg-muted px-3 py-1 text-sm text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
