import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { CaseStudy, CaseStudyFrontmatter } from "./types";

const contentDir = path.join(process.cwd(), "content");

export function getAllCaseStudies(): CaseStudy[] {
  const workDir = path.join(contentDir, "work");

  if (!fs.existsSync(workDir)) {
    return [];
  }

  const files = fs.readdirSync(workDir).filter((f) => f.endsWith(".mdx"));

  const studies = files
    .map((filename) => {
      const filePath = path.join(workDir, filename);
      const fileContents = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContents);

      return {
        slug: filename.replace(".mdx", ""),
        frontmatter: data as CaseStudyFrontmatter,
        content,
      };
    })
    .filter((study) => study.frontmatter.published)
    .sort((a, b) => a.frontmatter.order - b.frontmatter.order);

  return studies;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const filePath = path.join(contentDir, "work", `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    frontmatter: data as CaseStudyFrontmatter,
    content,
  };
}

export function getContentFile(filename: string): {
  data: Record<string, unknown>;
  content: string;
} {
  const filePath = path.join(contentDir, filename);

  if (!fs.existsSync(filePath)) {
    return { data: {}, content: "" };
  }

  const fileContents = fs.readFileSync(filePath, "utf-8");
  return matter(fileContents);
}

export function getAdjacentCaseStudies(
  currentSlug: string
): { prev: CaseStudy | null; next: CaseStudy | null } {
  const allStudies = getAllCaseStudies();
  const currentIndex = allStudies.findIndex((s) => s.slug === currentSlug);

  return {
    prev: currentIndex > 0 ? allStudies[currentIndex - 1] : null,
    next:
      currentIndex < allStudies.length - 1
        ? allStudies[currentIndex + 1]
        : null,
  };
}
