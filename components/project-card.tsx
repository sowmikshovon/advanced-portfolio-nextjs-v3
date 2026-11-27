"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { ProjectItem } from "@/lib/data";
import { projectsCopy } from "@/lib/copy";

type ProjectCardProps = {
  project: ProjectItem;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, category, description, tags, imageUrl, githubUrl, liveUrl } =
    project;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-control)] hover:shadow-md motion-safe:hover:-translate-y-0.5">
      <a
        href={liveUrl ?? githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${projectsCopy.previewAriaPrefix} ${title}`}
        className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-2.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-primary)]"
      >
        <div className="h-full w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <Image
            src={imageUrl}
            alt={`${title} preview`}
            sizes="(max-width: 768px) 94vw, 540px"
            className="h-full w-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:brightness-95 motion-safe:group-hover:scale-[1.02]"
          />
        </div>
      </a>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="inline-flex w-fit items-center rounded-md border border-[var(--border-subtle)] bg-[var(--accent-tint)] px-2.5 py-1 font-sans text-xs font-medium text-[var(--accent-tint-ink)]">
          {category}
        </span>

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-balance text-[var(--text-primary)]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] text-pretty sm:text-base">
          {description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label="Technologies used"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} ${projectsCopy.githubAriaSuffix}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{projectsCopy.githubLabel}</span>
          </a>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} ${projectsCopy.liveAriaSuffix}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:text-[#09131C]"
            >
              <span>{projectsCopy.liveDemoLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
