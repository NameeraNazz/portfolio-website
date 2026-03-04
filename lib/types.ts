export interface CaseStudyFrontmatter {
  title: string;
  summary: string;
  role: string;
  team: string;
  timeline: string;
  tools: string[];
  thumbnail: string;
  order: number;
  published: boolean;
}

export interface CaseStudy {
  slug: string;
  frontmatter: CaseStudyFrontmatter;
  content: string;
}

export interface ResumeExperience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
