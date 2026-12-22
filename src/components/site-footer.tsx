import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig, socialLinks } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-md flex-col gap-2">
            <p className="font-heading text-lg font-semibold">{siteConfig.name}</p>
            <p className="text-sm text-muted-foreground">{siteConfig.roleLine}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              <GithubIcon className="size-4" aria-hidden />
              GitHub
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              <LinkedinIcon className="size-4" aria-hidden />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Based in{" "}
            {siteConfig.location}.
          </p>
          <p>
            <Link href="/#projects" className="underline-offset-4 hover:underline">
              View projects
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
