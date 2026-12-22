import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedInsights } from "@/content/profile";

export function InsightsSection() {
  const posts = getPublishedInsights();
  if (posts.length === 0) return null;

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="scroll-mt-24 border-t border-border/60 bg-muted/20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Insights"
            title="Notes from the work"
            description="Writing and notes from shipping software."
          />
          <h2 id="insights-heading" className="sr-only">
            Insights
          </h2>
        </Reveal>

        <Stagger className="grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <article className="flex h-full flex-col gap-3 rounded-2xl border border-border p-5">
                <time className="text-xs text-muted-foreground">{post.date}</time>
                <h3 className="font-heading text-lg font-semibold leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <Link
                  href="/insights"
                  className="mt-auto text-sm text-primary underline-offset-4 hover:underline"
                >
                  Insights index
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
