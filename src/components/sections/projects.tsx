import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getPublishedProjects } from "@/content/profile";
import { cn } from "@/lib/utils";

const statusLabel = {
  live: "Live",
  "open-source": "Open source",
  placeholder: "Draft",
} as const;

export function ProjectsSection() {
  const published = getPublishedProjects();
  const featured = published.filter((p) => p.featured);
  const more = published.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-border/60"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected public work"
            description="Case studies drawn from public GitHub READMEs."
          />
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
        </Reveal>

        <Stagger className="grid gap-6 lg:grid-cols-2">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <article className="group flex h-full flex-col gap-5 rounded-2xl border border-border/80 bg-card/40 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{statusLabel[project.status]}</Badge>
                  {project.stack.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-2xl font-semibold">
                    {project.name}
                  </h3>
                  <p className="text-sm text-primary">{project.tagline}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    {project.summary}
                  </p>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  {project.highlights.slice(0, 4).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "group/link inline-flex"
                    )}
                  >
                    Read case study
                    <ArrowUpRightIcon
                      data-icon="inline-end"
                      className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {more.length > 0 ? (
          <Reveal>
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-xl font-semibold">More on GitHub</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {more.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-border/70 p-5 transition-colors hover:border-primary/40 hover:bg-muted/40"
                  >
                    <div className="flex flex-col gap-1">
                      <p className="font-heading text-lg font-semibold">
                        {project.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {project.tagline}
                      </p>
                    </div>
                    <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
