import { notFound } from "next/navigation";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { certifications } from "@/data/certifications";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { getDictionary, isValidLocale } from "@/lib/i18n";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <>
      <HeroSection locale={locale} dict={dict} />
      <AboutSection dict={dict} />
      <SkillsSection dict={dict} />
      <ProjectsSection locale={locale} dict={dict} projects={projects} />
      <ExperienceSection
        locale={locale}
        dict={dict}
        experiences={experiences}
        certifications={certifications}
      />
      <ProcessSection dict={dict} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
