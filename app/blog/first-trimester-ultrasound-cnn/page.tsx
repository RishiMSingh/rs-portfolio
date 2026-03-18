import Link from "next/link";

export const metadata = {
  title: "Deep CNNs for first-trimester CRL ultrasound quality (AII 2021) | Rishi Singh",
  description:
    "ResNet50 transfer learning on 900 NHS CRL images: binary quality classification, segmentation ablations, architecture comparisons, and a clinical-facing web tool.",
};

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-24">
      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export default function UltrasoundCNNBlogPost() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href="/blog" className="mb-8 inline-block text-sm text-muted-foreground hover:text-primary">
        ← Back to blog
      </Link>

      <article>
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Research · Medical imaging · Deep learning</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.25rem] lg:leading-tight">
          Teaching a ResNet to judge first-trimester CRL scans: when transfer learning meets obstetric ultrasound
        </h1>
        <p className="mt-4 text-muted-foreground">
          <span className="text-foreground/90">Rishi Singh</span> (first author) · Mufti Mahmud · Luis Yovera
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          AII 2021 · <em>Applied Intelligence and Informatics</em> · Springer LNAI vol. 1435 · pp. 92–105 · First online
          26 July 2021
        </p>

        <aside className="mt-8 rounded-xl border border-border bg-muted/40 p-5 text-sm leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">TL;DR</strong> — We treat{" "}
          <strong className="text-foreground">11–13⁺⁶ week CRL fetal ultrasound</strong> as a{" "}
          <strong className="text-foreground">binary quality classification</strong> problem (correct vs incorrect views
          for dating). A <strong className="text-foreground">ResNet50</strong> model fine-tuned on{" "}
          <strong className="text-foreground">900 balanced NHS images</strong> reaches about{" "}
          <strong className="text-foreground">87% accuracy</strong> on train/validation/test. We also compare{" "}
          <strong className="text-foreground">segmented vs raw images</strong>, stack ResNet50 against other CNN backbones,
          and ship a <strong className="text-foreground">small web app</strong> so practitioners can probe the model.
        </aside>

        <Section id="why" title="Why this problem is harder than it sounds">
          <p>
            In early pregnancy, <strong className="text-foreground">crown–rump length (CRL)</strong> is one of the main
            ways clinicians estimate gestational age. Get the plane wrong—fetus too oblique, end-points misidentified,
            gain settings off—and the same biometric can imply different dates. That matters downstream: growth restriction,
            screening windows, and decision timing all sit on top of a reliable GA estimate.
          </p>
          <p>
            The uncomfortable truth is <strong className="text-foreground">inter-observer variation</strong>: two
            experienced sonographers can disagree on whether a frame is “good enough” to measure. That’s exactly the kind
            of fuzzy, high-stakes visual judgment where <strong className="text-foreground">supervised deep learning</strong>{" "}
            can act as a consistency prior—not replacing expertise, but flagging frames that likely won’t support reliable
            CRL-based dating.
          </p>
        </Section>

        <Section id="task" title="Problem formulation: a clean binary target">
          <p>
            We don’t regress GA directly from pixels (that’s a different pipeline). Instead, we ask a simpler question
            first: <strong className="text-foreground">Is this CRL view acceptable for measurement?</strong> Labels come
            from clinical judgment: <strong className="text-foreground">450 “correct”</strong> and{" "}
            <strong className="text-foreground">450 “incorrect”</strong> frames from real{" "}
            <strong className="text-foreground">NHS first-trimester CRL acquisitions</strong>—900 images total, perfectly
            balanced for class prior.
          </p>
          <p>
            That framing is pragmatic: it mirrors how sonographers already gatekeep measurements, and it gives the network
            a discriminative signal without needing dense segmentation masks as training targets (though we later revisit
            segmentation as a <em>preprocessing</em> knob).
          </p>
        </Section>

        <Section id="model" title="Architecture: ResNet50 and why residual networks fit ultrasound">
          <p>
            We start from <strong className="text-foreground">ResNet50</strong> pretrained on large-scale natural images and
            fine-tune end-to-end for our binary head. The paper leans on ResNet’s{" "}
            <strong className="text-foreground">skip (residual) connections</strong>: they stabilize optimization when you
            stack many convolutional blocks, which matters when your dataset is orders of magnitude smaller than ImageNet.
          </p>
          <p>
            In ML terms, this is classic <strong className="text-foreground">transfer learning</strong>: low-level filters
            (edges, textures) transfer surprisingly well; higher layers adapt to speckle, acoustic shadows, and the
            sausage-shaped CRL profile. We tune task-specific <strong className="text-foreground">hyperparameters</strong>{" "}
            (learning schedule, regularization, input resolution—see the PDF for the full table) rather than hand-engineering
            features.
          </p>
        </Section>

        <Section id="experiments" title="What we actually ran: more than one forward pass">
          <p>
            A single accuracy number rarely tells the whole story. In this project we explicitly probe:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-1 marker:text-primary">
            <li>
              <strong className="text-foreground">Segmented vs non-segmented inputs.</strong> We preprocess some images to
              isolate the region of interest (ROI) versus feeding full B-mode frames. That ablation answers whether a crude
              segmentation front-end helps the classifier—or whether ResNet50 already learns ROI attention implicitly.
            </li>
            <li>
              <strong className="text-foreground">Backbone comparisons.</strong> ResNet50 is stacked against other
              contemporary CNN architectures (details and curves in the paper). The goal isn’t to crown a single winner for
              all ultrasound tasks, but to show ResNet50 is a strong, reproducible baseline for this CRL QC setting.
            </li>
            <li>
              <strong className="text-foreground">Train / validation / test reporting.</strong> We hold out data properly and
              report performance across splits so the headline metric isn’t a training-set mirage.
            </li>
          </ul>
        </Section>

        <Section id="results" title="Results: ~87% accuracy and how to read it">
          <p>
            On our NHS CRL dataset, the fine-tuned ResNet50 family of models achieves roughly{" "}
            <strong className="text-foreground">87% accuracy</strong> on <strong className="text-foreground">training</strong>
            , <strong className="text-foreground">validation</strong>, and <strong className="text-foreground">test</strong>{" "}
            splits—as reported in the proceedings and README. That’s strong for a two-way QC task with real-world speckle
            noise and sonographer variability baked into the labels.
          </p>
          <p>
            As an ML engineer reading this today, I’d still ask: <em>What’s the calibration?</em>{" "}
            <em>External validation on another hospital?</em> <em>Error analysis on false positives?</em> Those are the next
            steps from “conference paper” to “device-grade.” The contribution here is a documented pipeline, public code,
            and evidence that off-the-shelf deep nets plus careful labeling can match human-level consistency on this binary
            decision—enough to justify sonographer-assist tooling and trainee feedback loops.
          </p>
        </Section>

        <Section id="deployment" title="From Jupyter to the clinic hallway: the web app">
          <p>
            Models that live only in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">.ipynb</code>{" "}
            files don’t change practice. We built a small <strong className="text-foreground">web application</strong> that
            lets fetal medicine staff upload a frame and compare predictions under{" "}
            <strong className="text-foreground">segmented vs non-segmented ResNet50</strong> variants—making the
            preprocessing ablation tangible for non-research users.
          </p>
          <p>
            That’s the right instinct for medical ML: expose uncertainty, let experts stress-test on their own cases, and
            keep the human in the loop for any clinical decision.
          </p>
        </Section>

        <Section id="takeaways" title="Takeaways if you’re building similar systems">
          <ol className="list-inside list-decimal space-y-3 pl-1 marker:font-semibold marker:text-primary">
            <li>
              <strong className="text-foreground">Align the label with the workflow.</strong> “Correct CRL plane” is closer
              to deployment than a vague “quality score.”
            </li>
            <li>
              <strong className="text-foreground">Balance classes when n is modest.</strong> 450/450 avoids a lazy majority
              classifier and makes accuracy interpretable.
            </li>
            <li>
              <strong className="text-foreground">Ablate preprocessing before chasing novel architectures.</strong>
              Segmentation vs raw frames is cheap science with high insight per GPU-hour.
            </li>
            <li>
              <strong className="text-foreground">Ship a thin UI early.</strong> Clinician feedback will beat another 0.5%
              on validation in the long run.
            </li>
          </ol>
        </Section>

        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Read the paper & code</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li>
              <a
                href="/papers/singh-2021-ultrasound-cnn-classification.pdf"
                className="font-medium text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Full paper (PDF)
              </a>
              <span className="text-muted-foreground"> — Springer LNAI</span>
            </li>
            <li>
              <a
                href="https://doi.org/10.1007/978-3-030-82269-9_8"
                className="font-medium text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                DOI: 10.1007/978-3-030-82269-9_8
              </a>
            </li>
            <li>
              <a
                href="https://github.com/RishiMSingh/Classification-of-ultrasound-images-using-CNN"
                className="font-medium text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub: Classification-of-ultrasound-images-using-CNN
              </a>
            </li>
            <li>
              <Link href="/research" className="font-medium text-primary hover:underline">
                Research page (citation)
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}
