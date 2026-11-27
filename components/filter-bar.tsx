"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

type FilterBarProps<T extends string> = {
  ariaLabel: string;
  options: readonly T[];
  active: T;
  counts: Record<T, number>;
  layoutId: string;
  onSelect: (option: T) => void;
};

export default function FilterBar<T extends string>({
  ariaLabel,
  options,
  active,
  counts,
  layoutId,
  onSelect,
}: FilterBarProps<T>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="mb-8 flex flex-wrap items-center gap-2.5"
    >
      {options.map((filter) => {
        const isActive = active === filter;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(filter)}
            className={`relative inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
              isActive
                ? "border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--accent-tint-ink)]"
                : "border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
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
  );
}
