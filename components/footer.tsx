import React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { cvConfig } from "@/lib/data";
import { footerCopy, heroCopy } from "@/lib/copy";

export default function Footer() {
  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-[72rem] flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <Link
              href="/cv"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)] hover:underline"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {footerCopy.webCvLabel}
            </Link>
            <a
              href="/api/cv"
              target="_blank"
              rel="noopener noreferrer"
              download={cvConfig.downloadFilename}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)] hover:underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {footerCopy.downloadCvLabel}
            </a>
            <a
              href={heroCopy.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)] hover:underline"
            >
              {footerCopy.githubLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={heroCopy.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)] hover:underline"
            >
              {footerCopy.linkedinLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {footerCopy.copyright}
          </p>
        </div>

        <p className="max-w-[72ch] text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          <span className="font-semibold text-[var(--text-secondary)]">
            {footerCopy.techNoteLabel}
          </span>{" "}
          {footerCopy.techNoteBody}
        </p>
      </div>
    </footer>
  );
}
