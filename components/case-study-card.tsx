import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const { slug, frontmatter } = study;

  return (
    <Link
      href={`/work/${slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-foreground/20 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={frontmatter.thumbnail}
          alt={frontmatter.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold leading-tight text-foreground text-balance">
            {frontmatter.title}
          </h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {frontmatter.summary}
        </p>
        <p className="mt-auto pt-3 text-xs font-medium text-muted-foreground">
          {frontmatter.role}
        </p>
      </div>
    </Link>
  );
}
