import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Technical posts on ML systems and project write-ups.
      </p>
      <div className="mt-10">
        <Link
          href="/blog/first-trimester-ultrasound-cnn"
          className="block rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted/30"
        >
          <h2 className="text-lg font-semibold">
            Teaching a ResNet to judge first-trimester CRL scans
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Long-form write-up: NHS dataset (900 balanced CRL frames), ResNet50 transfer learning, segmented vs
            non-segmented ablations, backbone comparisons, ~87% accuracy, and the clinical web app.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">AII 2021 · ~12 min read</p>
        </Link>
      </div>
    </div>
  );
}
