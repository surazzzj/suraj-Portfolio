import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CreativeSide } from "@/components/sections/CreativeSide";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { PROFILE } from "@/data/profile";
import { hasResumeFile } from "@/lib/resume";

export default function HomePage() {
  const resumeExists = hasResumeFile(PROFILE.resumeFileName);

  return (
    <>
      <Hero hasResume={resumeExists} />
      <TechMarquee />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <CreativeSide />
      <Contact hasResume={resumeExists} />
    </>
  );
}
