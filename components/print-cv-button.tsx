"use client";

import React from "react";
import { Printer } from "lucide-react";
import { cvPageCopy } from "@/lib/copy";

export default function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-control)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
    >
      <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{cvPageCopy.printButton}</span>
    </button>
  );
}
