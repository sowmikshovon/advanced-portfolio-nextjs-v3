"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { projectsData, type ProjectCategory } from "@/lib/data";
import { projectsCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.15);
  const { projectCategory, setProjectCategory } = useActiveSectionContext();
  const shouldReduceMotion = useReducedMotion();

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

      <div
        role="group"
        aria-label={projectsCopy.filterAriaLabel}
        className="mb-8 flex flex-wrap items-center gap-2.5"
      >
        {projectsCopy.filters.map((filter) => {
          const isActive = projectCategory === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setProjectCategory(filter)}
              className={`relative inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                isActive
                  ? "border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--accent-tint-ink)]"
                  : "border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[7px] bg-[var(--accent-tint)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{filter}</span>
              <span
                className={`relative z-10 font-mono text-xs tabular-nums ${
                  isActive
                    ? "text-[var(--accent-tint-ink)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {counts[filter]}
              </span>
            </button>
          );
        })}
      </div>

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
