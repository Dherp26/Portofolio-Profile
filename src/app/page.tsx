import { NavBar } from "@/components/nav-bar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Timeline } from "@/components/sections/timeline";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Achievements } from "@/components/sections/achievements";
import { Learning } from "@/components/sections/learning";
import { Certifications } from "@/components/sections/certifications";
import { GithubActivity } from "@/components/sections/github-activity";
import { Writing } from "@/components/sections/writing";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <NavBar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <TechStack />
        <Achievements />
        <Learning />
        <Certifications />
        <GithubActivity />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
