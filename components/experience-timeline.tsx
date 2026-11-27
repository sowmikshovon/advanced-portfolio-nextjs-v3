"use client";

import React from "react";
import { BookOpen, Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { educationData, type EducationEntryType } from "@/lib/data";
import { educationCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";

const entryStyles: Record<
  EducationEntryType,
  { badgeClass: string; Icon: typeof Briefcase }
> = {
  work: {
    badgeClass:
      "border-[var(--border-subtle)] bg-[var(--status-tint)] text-[var(--status-tint-ink)]",
    Icon: Briefcase,
  },
  education: {
    badgeClass:
      "border-[var(--border-subtle)] bg-[var(--accent-tint)] text-[var(--accent-tint-ink)]",
    Icon: GraduationCap,
  },
  learning: {
    badgeClass:
      "border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]",
    Icon: BookOpen,
  },
};

export default function ExperienceTimeline() {
  const { ref } = useSectionInView("Education", 0.15);

  return (
    <section
      ref={ref}
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 pt-20 sm:pt-28"
    >
      <SectionHeading id="education-heading">
        {educationCopy.heading}
      </SectionHeading>

      <ol className="border-t border-[var(--border-subtle)]">
        {educationData.map((item) => {
          const { badgeClass, Icon } = entryStyles[item.entryType];
          const typeLabel = educationCopy.typeLabels[item.entryType];

          return (
            <li
              key={`${item.title}-${item.date}`}
              className="grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] py-6 sm:grid-cols-[200px_1fr] sm:gap-8"
            >
              <div className="flex flex-col items-start gap-2">
                <time className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {item.date}
                </time>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-sans text-xs font-medium ${badgeClass}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{typeLabel}</span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-balance text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                  {item.location}
                </p>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] text-pretty sm:text-base">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
