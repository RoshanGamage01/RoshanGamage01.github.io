import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { hasPublishedSkills, skills } from "@/content/profile";

export function SkillsSection() {
  if (!hasPublishedSkills()) return null;

  const groups = [
    { title: "Product & systems", items: skills.product },
    { title: "Engineering", items: skills.engineering },
    { title: "Domains", items: skills.research },
    { title: "Additional", items: skills.additional },
  ].filter((group) => group.items.length > 0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-border/60 bg-muted/20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Skills & stack"
            title="Tools and focus areas"
            description="Confirmed skills drawn from shipped and public work."
          />
          <h2 id="skills-heading" className="sr-only">
            Skills and tech stack
          </h2>
        </Reveal>

        <Stagger className="grid gap-8 md:grid-cols-2">
          {groups.map((group) => (
            <StaggerItem key={group.title}>
              <div className="flex flex-col gap-4">
                <h3 className="font-heading text-lg font-semibold">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
