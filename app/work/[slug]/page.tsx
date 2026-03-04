import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
  getAdjacentCaseStudies,
} from "@/lib/mdx";
import { CaseStudyHero } from "@/components/case-study-hero";
import { mdxComponents } from "@/components/mdx-components";

export function generateStaticParams() {
  const studies = getAllCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Not Found" };
  }

  return {
    title: study.frontmatter.title,
    description: study.frontmatter.summary,
    openGraph: {
      title: study.frontmatter.title,
      description: study.frontmatter.summary,
      images: [study.frontmatter.thumbnail],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(slug);

  return (
    <article>
      <CaseStudyHero frontmatter={study.frontmatter} />

      {/* MDX Content */}
      <div className="mx-auto w-full max-w-3xl px-6 py-16">
        <div className="prose prose-lg max-w-none">
          <MDXRemote source={study.content} components={mdxComponents} />
        </div>
      </div>

      {/* Previous / Next navigation */}
      <div className="border-t border-border">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 md:grid-cols-2">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="flex items-center gap-3 border-b border-border px-6 py-8 transition-colors hover:bg-card md:border-b-0 md:border-r"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Previous
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {prev.frontmatter.title}
                </p>
              </div>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="flex items-center justify-end gap-3 px-6 py-8 text-right transition-colors hover:bg-card"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Next
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {next.frontmatter.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}
        </div>
      </div>
    </article>
  );
}
