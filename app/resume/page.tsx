import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional experience, education, and skills of Nameera Naz, Senior Product Designer.",
};

const experience = [
  {
    company: "Acme Corp",
    url: "https://acme.com",
    role: "Senior Product Designer",
    period: "2023 — Present",
    description:
      "Leading design for the core product platform, working cross-functionally with engineering and product teams. Established the design system and led a checkout redesign that reduced drop-off by 34%.",
    skills: ["Figma", "Design Systems", "User Research", "Prototyping"],
  },
  {
    company: "DesignCo Studio",
    url: "https://designco.com",
    role: "Product Designer",
    period: "2021 — 2023",
    description:
      "Designed end-to-end experiences for B2B SaaS products. Led user research initiatives and created high-fidelity prototypes for usability testing across multiple product verticals.",
    skills: ["Figma", "Maze", "Hotjar", "Framer"],
  },
  {
    company: "StartupXYZ",
    url: "https://startupxyz.com",
    role: "UX Designer",
    period: "2019 — 2021",
    description:
      "First design hire. Built the product design function from the ground up, creating user flows, wireframes, and visual designs for a consumer mobile app with 50K+ active users.",
    skills: ["Sketch", "InVision", "UserTesting", "Zeplin"],
  },
];

const education = [
  {
    institution: "National Institute of Design",
    degree: "Master of Design — Interaction Design",
    period: "2017 — 2019",
  },
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Fine Arts — Visual Communication",
    period: "2013 — 2017",
  },
];

const skillCategories = [
  {
    name: "Design",
    skills: [
      "Product Design",
      "Interaction Design",
      "Visual Design",
      "Design Systems",
      "Responsive Design",
    ],
  },
  {
    name: "Research",
    skills: [
      "User Interviews",
      "Usability Testing",
      "A/B Testing",
      "Surveys",
      "Competitive Analysis",
    ],
  },
  {
    name: "Tools",
    skills: ["Figma", "Framer", "Maze", "Hotjar", "Notion", "Miro"],
  },
  {
    name: "Other",
    skills: [
      "HTML/CSS",
      "Tailwind CSS",
      "Design Tokens",
      "Accessibility (WCAG)",
      "Agile/Scrum",
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20">
      {/* Header */}
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Resume
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Experience & Skills
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            A summary of my professional journey in product design.
          </p>
        </div>
        <Link
          href="/resume.pdf"
          target="_blank"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </Link>
      </div>

      {/* Experience */}
      <section className="mb-16">
        <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Experience
        </h2>
        <div className="flex flex-col gap-0">
          {experience.map((job, i) => (
            <div
              key={i}
              className="grid gap-4 border-t border-border py-8 md:grid-cols-[200px_1fr]"
            >
              <div className="text-sm text-muted-foreground">{job.period}</div>
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {job.role}
                  </h3>
                  <Link
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {job.company}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-16">
        <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Education
        </h2>
        <div className="flex flex-col gap-0">
          {education.map((edu, i) => (
            <div
              key={i}
              className="grid gap-4 border-t border-border py-8 md:grid-cols-[200px_1fr]"
            >
              <div className="text-sm text-muted-foreground">{edu.period}</div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {edu.degree}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Skills
        </h2>
        <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.name}>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                {category.name}
              </h3>
              <ul className="flex flex-col gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
