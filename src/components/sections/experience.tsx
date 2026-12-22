import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedExperience } from "@/content/profile";

export function ExperienceSection() {
  const items = getPublishedExperience();
  if (items.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-border/60"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Timeline"
            description="Roles and education confirmed for publication."
          />
          <h2 id="experience-heading" className="sr-only">
            Experience timeline
          </h2>
        </Reveal>

        <Stagger className="relative flex flex-col gap-0 border-l border-border/80 pl-6 md:pl-8">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <article className="relative pb-10 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-[1.9rem] size-3 rounded-full border-2 border-background bg-primary md:-left-[2.4rem]"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-primary">
                    {item.organisation} · {item.period}
                  </p>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
