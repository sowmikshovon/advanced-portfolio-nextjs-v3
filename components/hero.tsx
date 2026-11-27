"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { cvConfig } from "@/lib/data";
import { domainPillars, heroCopy, type DomainPillar } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionActions } from "@/context/active-section-context";
import { useProjectFilterContext } from "@/context/project-filter-context";

export default function Hero() {
  const { ref } = useSectionInView("Home");
  const { setActiveSection, markNavClick } = useActiveSectionActions();
  const { setProjectCategory } = useProjectFilterContext();
  const prefersReducedMotion = useReducedMotion();

  const handlePillarClick = useCallback(
    (pillar: DomainPillar) => {
      markNavClick();
      if (pillar.filterCategory) {
        setProjectCategory(pillar.filterCategory);
        setActiveSection("Projects");
      } else {
        setActiveSection("Education");
      }

      const targetId = pillar.targetHash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion, setActiveSection, setProjectCategory, markNavClick]
  );

  return (
    <section
      ref={ref}
      id="home"
      className="scroll-mt-24 pt-8 sm:pt-12"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px] lg:items-start lg:gap-10">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--status-tint)] px-3 py-1.5 text-xs font-medium text-[var(--status-tint-ink)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-secondary)]"
              aria-hidden="true"
            />
            <span>{heroCopy.statusBadge}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] text-balance">
            {heroCopy.name}
          </h1>

          <p className="mt-3 font-display text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {heroCopy.roleTitle}
          </p>

          <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)] text-pretty">
            {heroCopy.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                markNavClick();
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-primary-hover)] dark:text-[#09131C]"
            >
              <span>{heroCopy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/cv"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{heroCopy.webCvCta}</span>
            </Link>

            <a
              href="/api/cv"
              target="_blank"
              rel="noopener noreferrer"
              download={cvConfig.downloadFilename}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{heroCopy.downloadCvCta}</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={heroCopy.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={heroCopy.linkedinLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={heroCopy.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={heroCopy.githubLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        <figure className="w-full max-w-[280px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface-muted)]">
            <Image
              src="/Untitled-3.jpg"
              alt={heroCopy.portraitAlt}
              fill
              priority
              sizes="280px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-2.5 border-t border-[var(--border-subtle)] px-1 pt-2.5 pb-1">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {heroCopy.portraitLocation}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {heroCopy.portraitDegree}
            </p>
          </figcaption>
        </figure>
      </div>

      <div
        role="group"
        aria-label={heroCopy.matrixAriaLabel}
        className="mt-10 grid grid-cols-1 gap-px border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-4"
      >
        {domainPillars.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => handlePillarClick(pillar)}
            className="group flex min-h-11 flex-col justify-between bg-[var(--bg-surface)] p-5 text-left transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:relative focus-visible:z-10"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-display text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                {pillar.title}
              </span>
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pillar.description}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
