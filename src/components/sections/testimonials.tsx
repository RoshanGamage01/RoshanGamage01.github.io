import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedTestimonials } from "@/content/profile";

export function TestimonialsSection() {
  const items = getPublishedTestimonials();
  if (items.length === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 border-t border-border/60"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="What collaborators say"
            description="Quotes from real clients and partners."
          />
          <h2 id="testimonials-heading" className="sr-only">
            Testimonials
          </h2>
        </Reveal>

        <Stagger className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-6">
                <blockquote className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-auto flex flex-col gap-0.5 text-sm">
                  <span className="font-medium text-foreground">{item.name}</span>
                  <span className="text-muted-foreground">
                    {item.role}, {item.organisation}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
