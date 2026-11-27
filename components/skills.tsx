"use client";

import React, { useMemo, useState } from "react";
import FilterBar from "@/components/filter-bar";
import SectionHeading from "@/components/section-heading";
import {
  skillCategories,
  skillsData,
  type SkillCategory,
} from "@/lib/data";
import { skillsCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";

export default function Skills() {
  const { ref } = useSectionInView("Skills");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillCategory
  >("All");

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

      <FilterBar
        ariaLabel={skillsCopy.filterAriaLabel}
        options={skillsCopy.filters}
        active={selectedCategory}
        counts={counts}
        layoutId="activeSkillFilter"
        onSelect={setSelectedCategory}
      />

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
