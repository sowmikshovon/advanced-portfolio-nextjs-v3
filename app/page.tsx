import React from "react";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import ExperienceTimeline from "@/components/experience-timeline";
import Contact from "@/components/contact";
import ProjectFilterContextProvider from "@/context/project-filter-context";

export default function Home() {
  return (
    <ProjectFilterContextProvider>
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[72rem] flex-col px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8"
      >
        <Hero />
        <About />
        <Projects />
        <Skills />
        <ExperienceTimeline />
        <Contact />
      </main>
    </ProjectFilterContextProvider>
  );
}
