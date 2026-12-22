"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownIcon } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { MonogramAvatar } from "@/components/monogram-avatar";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { siteConfig, socialLinks } from "@/content/profile";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animate = mounted && !reduce;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col justify-center gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-8 lg:max-w-3xl">
          <motion.div
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <MonogramAvatar size="lg" />
            <Badge variant="secondary" className="rounded-md px-3 py-1 text-xs">
              {siteConfig.location}
            </Badge>
          </motion.div>

          <motion.div
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <p className="text-sm font-medium tracking-[0.22em] text-primary uppercase">
              Portfolio
            </p>
            <h1
              id="hero-heading"
              className="font-heading text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
            >
              <span className="text-gradient">{siteConfig.name}</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
              {siteConfig.roleLine}
            </p>
            <p className="max-w-xl text-sm text-muted-foreground md:text-base">
              Selected public work from GitHub — open-source tools, apps and
              experiments.
            </p>
          </motion.div>

          <motion.div
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="/#projects"
              className={cn(buttonVariants({ size: "lg" }), "justify-center")}
            >
              View projects
            </Link>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "justify-center"
              )}
            >
              <GithubIcon className="size-4" data-icon="inline-start" />
              GitHub
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "justify-center"
              )}
            >
              <LinkedinIcon className="size-4" data-icon="inline-start" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {animate ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute top-24 right-0 hidden h-72 w-72 rounded-full border border-primary/20 lg:block"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-8 rounded-full border border-dashed border-primary/30" />
            <div className="absolute inset-16 rounded-full bg-primary/10 blur-2xl" />
          </motion.div>
        ) : null}

        <a
          href="#projects"
          className="group inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Scroll to projects
          <ArrowDownIcon className="size-4 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
