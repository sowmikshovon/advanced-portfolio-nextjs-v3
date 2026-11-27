"use client";

import React, { useMemo } from "react";
import FilterBar from "@/components/filter-bar";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { projectsData, type ProjectCategory } from "@/lib/data";
import { projectsCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";
import { useProjectFilterContext } from "@/context/project-filter-context";

export default function Projects() {
  const { ref } = useSectionInView("Projects");
  const { projectCategory, setProjectCategory } = useProjectFilterContext();

  const counts = useMemo(() => {
    const tally: Record<"All" | ProjectCategory, number> = {
      All: projectsData.length,
      "Cloud & DevOps": 0,
      "QA & Backend": 0,
      "Full-Stack & IoT": 0,
    };

    for (const project of projectsData) {
      tally[project.category] += 1;
    }

    return tally;
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectCategory === "All") {
      return projectsData;
    }
    return projectsData.filter(
      (project) => project.category === projectCategory
    );
  }, [projectCategory]);

  return (
    <section
      ref={ref}
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 pt-20 sm:pt-28"
    >
      <SectionHeading id="projects-heading">
        {projectsCopy.heading}
      </SectionHeading>

      <FilterBar
        ariaLabel={projectsCopy.filterAriaLabel}
        options={projectsCopy.filters}
        active={projectCategory}
        counts={counts}
        layoutId="activeProjectFilter"
        onSelect={setProjectCategory}
      />

      {filteredProjects.length === 0 ? (
        <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
          {projectsCopy.emptyMessage}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
