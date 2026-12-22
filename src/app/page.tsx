import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  InsightsSection,
  ProjectsSection,
  ServicesSection,
  SkillsSection,
  TestimonialsSection,
} from "@/components/sections";
import {
  getPublishedExperience,
  getPublishedInsights,
  getPublishedServices,
  getPublishedTestimonials,
  hasPublishedSkills,
} from "@/content/profile";

export default function HomePage() {
  const showServices = getPublishedServices().length > 0;
  const showSkills = hasPublishedSkills();
  const showExperience = getPublishedExperience().length > 0;
  const showTestimonials = getPublishedTestimonials().length > 0;
  const showInsights = getPublishedInsights().length > 0;

  return (
    <>
      <HeroSection />
      <AboutSection />
      {showServices ? <ServicesSection /> : null}
      <ProjectsSection />
      {showSkills ? <SkillsSection /> : null}
      {showExperience ? <ExperienceSection /> : null}
      {showTestimonials ? <TestimonialsSection /> : null}
      {showInsights ? <InsightsSection /> : null}
      <ContactSection />
    </>
  );
}
