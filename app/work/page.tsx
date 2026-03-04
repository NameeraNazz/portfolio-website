import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/mdx";
import { CaseStudyCard } from "@/components/case-study-card";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies showcasing product design work across various industries.",
};

export default function WorkPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="mb-12">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Portfolio
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground md:text-5xl">
          Selected Work
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          A collection of case studies from my experience designing digital
          products.
        </p>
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
    </div>
  );
}
