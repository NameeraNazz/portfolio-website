import Image from "next/image";
import type { CaseStudyFrontmatter } from "@/lib/types";

interface CaseStudyHeroProps {
  frontmatter: CaseStudyFrontmatter;
}

export function CaseStudyHero({ frontmatter }: CaseStudyHeroProps) {
  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 md:pt-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Case Study
          </p>
          <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
            {frontmatter.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            {frontmatter.summary}
          </p>
        </div>

        {/* Metadata */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 md:grid-cols-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Role
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {frontmatter.role}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Team
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {frontmatter.team}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Timeline
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {frontmatter.timeline}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Tools
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {frontmatter.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-muted">
          <Image
            src={frontmatter.thumbnail}
            alt={frontmatter.title}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
        </div>
      </div>
    </div>
  );
}
