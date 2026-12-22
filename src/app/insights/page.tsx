import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedInsights, siteConfig } from "@/content/profile";

export const metadata: Metadata = {
  title: "Insights",
  description: `Notes and essays from ${siteConfig.name}.`,
};

export default function InsightsPage() {
  const posts = getPublishedInsights();
  if (posts.length === 0) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <header className="mb-10 flex flex-col gap-3">
        <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
          Insights
        </p>
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">
          Notes from the work
        </h1>
      </header>

      <ul className="flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.slug} className="rounded-2xl border border-border p-5">
            <time className="text-xs text-muted-foreground">{post.date}</time>
            <h2 className="mt-2 font-heading text-xl font-semibold">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-muted-foreground">
        <Link href="/" className="text-primary underline-offset-4 hover:underline">
          ← Back home
        </Link>
      </p>
    </div>
  );
}
