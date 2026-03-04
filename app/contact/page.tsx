import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/config";
import { Mail } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nameera Naz for design collaborations, freelance projects, or just to say hello.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        {/* Left column — info */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Contact
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground md:text-5xl text-balance">
              {"Let's work together"}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Have a project in mind or just want to chat about design? I would
              love to hear from you.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4">
            <Link
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-3 text-foreground transition-colors hover:text-muted-foreground"
            >
              <Mail className="h-5 w-5" />
              <span className="text-sm">{siteConfig.email}</span>
            </Link>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Social
            </p>
            <div className="flex gap-4">
              {Object.entries(siteConfig.socials).map(([name, url]) => (
                <Link
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm capitalize text-muted-foreground transition-colors hover:text-foreground"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — form */}
        <div className="rounded-xl border border-border bg-card p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
