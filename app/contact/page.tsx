import { Mail, Github, Linkedin, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const RESUME_URL =
  "https://drive.google.com/file/d/13fckBdxk87hQsw4cHCNuErPn_jIxgdJr/view?usp=sharing";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Let&apos;s talk — open to ML Engineer and Applied Scientist roles.
      </p>
      <div className="mt-10 flex flex-col gap-6">
        <a
          href="mailto:rishimanjotsingh@gmail.com"
          className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
        >
          <Mail className="h-6 w-6 text-primary" />
          <div>
            <p className="font-medium">Email</p>
            <p className="text-sm text-muted-foreground">rishimanjotsingh@gmail.com</p>
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/rishimsingh/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
        >
          <Linkedin className="h-6 w-6 text-primary" />
          <div>
            <p className="font-medium">LinkedIn</p>
            <p className="text-sm text-muted-foreground">Connect on LinkedIn</p>
          </div>
        </a>
        <a
          href="https://github.com/RishiMSingh"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
        >
          <Github className="h-6 w-6 text-primary" />
          <div>
            <p className="font-medium">GitHub</p>
            <p className="text-sm text-muted-foreground">View repositories</p>
          </div>
        </a>
        <Button asChild size="lg">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <FileDown className="h-5 w-5" />
            View resume / CV
          </a>
        </Button>
      </div>
    </div>
  );
}
