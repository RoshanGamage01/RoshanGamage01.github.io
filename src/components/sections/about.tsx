import { MonogramAvatar } from "@/components/monogram-avatar";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { about, siteConfig } from "@/content/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-border/60"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-6">
            <MonogramAvatar size="xl" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="About"
              title={about.headline}
              description={`Based in ${siteConfig.location}.`}
            />
            <div id="about-heading" className="sr-only">
              About {siteConfig.name}
            </div>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {about.personalNote ? <p>{about.personalNote}</p> : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
