"use client";

const steps = ["Query", "Retriever", "Context", "LLM"];

export function RAGDiagram() {
  return (
    <div className="rounded-xl border border-border bg-card p-6" aria-label="RAG pipeline diagram">
      <p className="text-sm font-medium text-muted-foreground mb-4">RAG pipeline (simplified)</p>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2 sm:gap-4">
            <span className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary border border-primary/20">
              {step}
            </span>
            {i < steps.length - 1 && <span className="text-muted-foreground hidden sm:inline">→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
