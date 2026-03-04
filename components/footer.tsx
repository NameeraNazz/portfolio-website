import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <p className="text-sm text-muted-foreground">
          {"© "}{new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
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
    </footer>
  );
}
