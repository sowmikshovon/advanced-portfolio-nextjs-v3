"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { headerCopy } from "@/lib/copy";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "light"
          ? headerCopy.themeToggleToDark
          : headerCopy.themeToggleToLight
      }
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
    >
      <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
      <Sun
        className="hidden h-[18px] w-[18px] dark:block"
        aria-hidden="true"
      />
    </button>
  );
}
