"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/section-heading";
import {
  skillCategories,
  skillsData,
  type SkillCategory,
} from "@/lib/data";
import { skillsCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";

export default function Skills() {
  const { ref } = useSectionInView("Skills", 0.3);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillCategory
  >("All");
  const shouldReduceMotion = useReducedMotion();

  const counts = useMemo(() => {
    const tally: Record<"All" | SkillCategory, number> = {
      All: skillsData.length,
      "Cloud & DevOps": skillCategories["Cloud & DevOps"].length,
      "QA & Test Automation": skillCategories["QA & Test Automation"].length,
      "Backend & Databases": skillCategories["Backend & Databases"].length,
      "Frontend & Product": skillCategories["Frontend & Product"].length,
    };
    return tally;
  }, []);

  const visibleEntries = useMemo(() => {
    const entries = Object.entries(skillCategories) as [
      SkillCategory,
      readonly string[],
    ][];
    if (selectedCategory === "All") {
      return entries;
    }
    return entries.filter(([category]) => category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 pt-20 sm:pt-28"
    >
      <SectionHeading id="skills-heading">
        {skillsCopy.heading}
      </SectionHeading>

      <div
        role="group"
        aria-label={skillsCopy.filterAriaLabel}
        className="mb-8 flex flex-wrap items-center gap-2.5"
      >
        {skillsCopy.filters.map((filter) => {
          const isActive = selectedCategory === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(filter)}
              className={`relative inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                isActive
                  ? "border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--accent-tint-ink)]"
                  : "border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeSkillFilter"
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

      <div
        className={
          selectedCategory === "All"
            ? "grid grid-cols-1 gap-5 text-left md:grid-cols-2"
            : "grid grid-cols-1 text-left"
        }
      >
        {visibleEntries.map(([category, skills]) => (
          <div
            key={category}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {category}
              </h3>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {skills.length} {skillsCopy.domainCountUnit}
              </span>
            </div>

            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label={`${category} skills`}
            >
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1.5 font-mono text-sm text-[var(--text-primary)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
