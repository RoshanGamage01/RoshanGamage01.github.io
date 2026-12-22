import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedServices } from "@/content/profile";

export function ServicesSection() {
  const items = getPublishedServices();
  if (items.length === 0) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-border/60 bg-muted/20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            title="How I can help"
            description="Ways of working — confirmed positioning only."
          />
          <h2 id="services-heading" className="sr-only">
            Services
          </h2>
        </Reveal>

        <Stagger className="grid gap-6 md:grid-cols-2">
          {items.map((service, index) => (
            <StaggerItem key={service.title}>
              <article className="group flex h-full flex-col gap-4 border-l border-primary/40 py-2 pl-5 transition-colors hover:border-primary">
                <p className="font-mono text-xs tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-xl font-semibold md:text-2xl">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {service.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
