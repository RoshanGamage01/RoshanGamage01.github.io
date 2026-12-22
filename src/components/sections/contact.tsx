import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { contact, socialLinks } from "@/content/profile";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const hasEmail = Boolean(contact.email);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-border/60"
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:py-28",
          hasEmail && "lg:grid-cols-[0.9fr_1.1fr]"
        )}
      >
        <Reveal>
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s connect"
              description="Reach out on GitHub or LinkedIn — the best places to follow the work and start a conversation."
            />
            <h2 id="contact-heading" className="sr-only">
              Contact
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg" }), "justify-center")}
              >
                <GithubIcon className="size-4" data-icon="inline-start" />
                GitHub
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "justify-center"
                )}
              >
                <LinkedinIcon className="size-4" data-icon="inline-start" />
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        {hasEmail ? (
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border/80 bg-card/40 p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
