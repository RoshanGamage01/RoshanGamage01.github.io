import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  getProject,
  getPublishedProjects,
  siteConfig,
} from "@/content/profile";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: `${project.name} · ${siteConfig.name}`,
      description: project.summary,
      images: ["/og.svg"],
    },
  };
}

const statusLabel = {
  live: "Live",
  "open-source": "Open source",
  placeholder: "Draft",
} as const;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <Link
        href="/#projects"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "mb-8 -ml-2 w-fit"
        )}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Back to projects
      </Link>

      <header className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant={project.isPlaceholder ? "outline" : "secondary"}
            className={project.isPlaceholder ? "border-dashed" : undefined}
          >
            {statusLabel[project.status]}
          </Badge>
          {project.featured && !project.isPlaceholder ? (
            <Badge variant="outline">Featured</Badge>
          ) : null}
        </div>
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">
          {project.name}
        </h1>
        <p className="text-lg text-primary">{project.tagline}</p>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Live demo
              <ExternalLinkIcon data-icon="inline-end" />
            </a>
          ) : null}
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <GithubIcon data-icon="inline-start" />
              GitHub
            </a>
          ) : null}
        </div>
      </header>

      <Separator className="my-10" />

      <section className="flex flex-col gap-8" aria-label="Case study">
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-2xl font-semibold">Problem</h2>
          <p className="leading-relaxed text-muted-foreground">
            {project.caseStudy.problem}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-2xl font-semibold">Approach</h2>
          <p className="leading-relaxed text-muted-foreground">
            {project.caseStudy.approach}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-2xl font-semibold">Outcome</h2>
          <p className="leading-relaxed text-muted-foreground">
            {project.caseStudy.outcome}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-2xl font-semibold">Details</h2>
          <ul className="flex flex-col gap-3">
            {project.caseStudy.details.map((detail) => (
              <li
                key={detail}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground md:text-base"
              >
                <span
                  aria-hidden
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-2xl font-semibold">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <Separator className="my-10" />

      <div className="flex flex-wrap gap-3">
        <Link href="/#projects" className={cn(buttonVariants({ variant: "outline" }))}>
          All projects
        </Link>
        <Link href="/#contact" className={cn(buttonVariants())}>
          Discuss a similar build
        </Link>
      </div>
    </article>
  );
}
