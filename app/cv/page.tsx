"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  Printer,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cvConfig, cvProfile } from "@/lib/cv-data";
import { cvPageCopy } from "@/lib/copy";

function CvSectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-[var(--border-subtle)] pb-2 font-display text-base font-semibold tracking-tight text-balance text-[var(--text-primary)] print:border-[#CFD8D3] print:text-sm print:text-[#111815]">
      {children}
    </h2>
  );
}

export default function CvPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] print:bg-white print:text-[#111815]"
    >
      <div className="no-print mx-auto flex max-w-[56rem] flex-wrap items-center justify-between gap-3 px-4 pt-6 pb-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{cvPageCopy.backToPortfolio}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{cvPageCopy.printButton}</span>
          </button>

          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            download={cvConfig.downloadFilename}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:text-[#09131C]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{cvPageCopy.downloadButton}</span>
          </a>
        </div>
      </div>

      <article className="mx-auto max-w-[56rem] px-4 pb-16 sm:px-6 print:max-w-none print:px-0 print:pb-0">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0">
          <header className="border-b border-[var(--border-subtle)] pb-6 print:border-[#CFD8D3] print:pb-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="font-display text-2xl font-bold tracking-tight text-balance text-[var(--text-primary)] sm:text-3xl print:text-2xl print:text-[#111815]">
                {cvProfile.name}
              </h1>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] print:text-[11px] print:text-[#4E5D57]">
                {cvPageCopy.updatedPrefix} {cvConfig.lastUpdated}
              </span>
            </div>

            <p className="mt-1.5 text-base font-medium text-pretty text-[var(--accent-primary)] print:text-sm print:text-[#0F4C81]">
              {cvProfile.headline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-[var(--text-secondary)] print:mt-2.5 print:text-[11px] print:text-[#37443F]">
              <span>{cvProfile.location}</span>
              <a
                href={`mailto:${cvProfile.email}`}
                className="inline-flex items-center gap-1.5 underline decoration-[var(--border-control)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{cvProfile.email}</span>
              </a>
              <a
                href={cvProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[var(--border-control)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <FaLinkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>linkedin.com/in/sowmikshovon</span>
              </a>
              <a
                href={cvProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[var(--border-control)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <FaGithub className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>github.com/sowmikshovon</span>
              </a>
            </div>
          </header>

          <div className="mt-7 space-y-7 print:mt-5 print:space-y-5">
            <section aria-labelledby="cv-summary-heading">
              <CvSectionTitle>
                <span id="cv-summary-heading">{cvPageCopy.sections.summary}</span>
              </CvSectionTitle>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] text-pretty print:max-w-none print:text-xs print:text-[#37443F]">
                {cvProfile.summary}
              </p>
            </section>

            <section aria-labelledby="cv-competencies-heading">
              <CvSectionTitle>
                <span id="cv-competencies-heading">
                  {cvPageCopy.sections.competencies}
                </span>
              </CvSectionTitle>
              <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
                {cvProfile.coreCompetencies.map((item) => (
                  <li
                    key={item}
                    className="border-t border-[var(--border-subtle)] pt-2.5 text-sm leading-snug text-[var(--text-primary)] text-pretty print:border-[#CFD8D3] print:pt-1.5 print:text-xs print:text-[#111815]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cv-experience-heading">
              <CvSectionTitle>
                <span id="cv-experience-heading">
                  {cvPageCopy.sections.experience}
                </span>
              </CvSectionTitle>
              <div className="mt-3 space-y-4">
                {cvProfile.experience.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.company}`}
                    className="border-b border-[var(--border-subtle)] pb-4 last:border-b-0 last:pb-0 print:border-[#CFD8D3]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-semibold text-balance text-[var(--text-primary)] print:text-sm print:text-[#111815]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[var(--text-secondary)] print:text-xs print:text-[#37443F]">
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] print:text-[11px] print:text-[#4E5D57]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] print:text-xs print:text-[#37443F]">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="text-pretty">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-projects-heading">
              <CvSectionTitle>
                <span id="cv-projects-heading">
                  {cvPageCopy.sections.projects}
                </span>
              </CvSectionTitle>
              <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 print:grid-cols-2 print:gap-4">
                {cvProfile.featuredProjects.map((project) => (
                  <div
                    key={project.title}
                    className="flex flex-col border-t border-[var(--border-subtle)] pt-3.5 print:break-inside-avoid print:border-[#CFD8D3] print:pt-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--border-control)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] print:text-[#111815] print:no-underline"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 print:hidden"
                          aria-hidden="true"
                        />
                      </a>
                      <span className="font-sans text-xs font-medium text-[var(--accent-tint-ink)] print:text-[11px] print:text-[#0F4C81]">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] text-pretty print:text-xs print:text-[#37443F]">
                      {project.description}
                    </p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)] print:border-[#CFD8D3] print:bg-white print:text-[11px] print:text-[#37443F]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-education-heading">
              <CvSectionTitle>
                <span id="cv-education-heading">
                  {cvPageCopy.sections.education}
                </span>
              </CvSectionTitle>
              <div className="mt-3 space-y-3.5">
                {cvProfile.education.map((edu) => (
                  <div
                    key={`${edu.title}-${edu.institution}`}
                    className="border-b border-[var(--border-subtle)] pb-3.5 last:border-b-0 last:pb-0 print:break-inside-avoid print:border-[#CFD8D3]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-semibold text-balance text-[var(--text-primary)] print:text-[#111815]">
                          {edu.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] print:text-xs print:text-[#37443F]">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] print:text-[11px] print:text-[#4E5D57]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)] text-pretty print:text-xs print:text-[#37443F]">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-skills-heading">
              <CvSectionTitle>
                <span id="cv-skills-heading">{cvPageCopy.sections.skills}</span>
              </CvSectionTitle>
              <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 print:grid-cols-2 print:gap-3">
                {Object.entries(cvProfile.skillCategories).map(
                  ([category, skills]) => (
                    <div
                      key={category}
                      className="border-t border-[var(--border-subtle)] pt-3 print:break-inside-avoid print:border-[#CFD8D3] print:pt-2"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-balance text-[var(--text-primary)] print:text-[#111815]">
                          {category}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] print:text-[11px] print:text-[#4E5D57]">
                          {skills.length}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] text-pretty print:text-xs print:text-[#37443F]">
                        {skills.join(", ")}
                      </p>
                    </div>
                  )
                )}
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
