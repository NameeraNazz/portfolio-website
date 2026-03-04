import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllCaseStudies } from "@/lib/mdx";
import { siteConfig } from "@/lib/config";
import { CaseStudyCard } from "@/components/case-study-card";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-20 md:pt-28 lg:pt-36">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            {siteConfig.title}
          </p>
          <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            I craft digital experiences that people love to use.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {siteConfig.description}
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View my work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                Selected work
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                Case Studies
              </h2>
            </div>
            <Link
              href="/work"
              className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>

          {caseStudies.length === 0 && (
            <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
              <p className="text-muted-foreground">
                Case studies coming soon. Check back later.
              </p>
            </div>
          )}

          <div className="mt-8 flex justify-center md:hidden">
            <Link
              href="/work"
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              View all work
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-20 text-center">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-card-foreground md:text-4xl text-balance">
            {"Let's work together"}
          </h2>
          <p className="max-w-lg text-muted-foreground">
            If you would like to discuss a project or just say hi, I am always
            open to chat.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Contact me
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
