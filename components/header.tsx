"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { links } from "@/lib/data";
import { headerCopy } from "@/lib/copy";
import { useActiveSectionContext } from "@/context/active-section-context";
import ThemeSwitch from "./theme-switch";

export default function Header() {
  const pathname = usePathname();
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomePage = pathname === "/";
  const isCvPage = pathname === "/cv";

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[72rem] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setActiveSection("Home");
            setTimeOfLastClick(Date.now());
            setMobileMenuOpen(false);
          }}
          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-display text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] sm:text-base"
        >
          <span className="md:hidden">{headerCopy.shortWordmark}</span>
          <span className="hidden md:inline">{headerCopy.wordmark}</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label={headerCopy.navAriaLabel}
            className="hidden items-center md:flex"
          >
            <ul className="flex flex-nowrap items-center gap-1">
              {links.map((link) => {
                const isActive = isHomePage && activeSection === link.name;
                const href = isHomePage ? link.hash : `/${link.hash}`;

                return (
                  <li key={link.hash} className="shrink-0">
                    <Link
                      href={href}
                      onClick={() => {
                        setActiveSection(link.name);
                        setTimeOfLastClick(Date.now());
                      }}
                      className={clsx(
                        "relative inline-flex min-h-11 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors",
                        isActive
                          ? "text-[var(--accent-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-x-2 bottom-1.5 h-0.5 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}

              <li className="shrink-0">
                <Link
                  href="/cv"
                  className={clsx(
                    "relative inline-flex min-h-11 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors",
                    isCvPage
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {headerCopy.cvLinkLabel}
                  {isCvPage && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-2 bottom-1.5 h-0.5 rounded-full bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 md:hidden">
            <Link
              href="/cv"
              onClick={() => setMobileMenuOpen(false)}
              className={clsx(
                "inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-sm font-medium transition-colors",
                isCvPage
                  ? "bg-[var(--accent-tint)] text-[var(--accent-tint-ink)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              )}
            >
              {headerCopy.cvLinkLabel}
            </Link>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
            >
              {mobileMenuOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>

          <ThemeSwitch />
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile section navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = isHomePage && activeSection === link.name;
              const href = isHomePage ? link.hash : `/${link.hash}`;

              return (
                <li key={link.hash}>
                  <Link
                    href={href}
                    onClick={() => {
                      setActiveSection(link.name);
                      setTimeOfLastClick(Date.now());
                      setMobileMenuOpen(false);
                    }}
                    className={clsx(
                      "flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[var(--accent-tint)] text-[var(--accent-tint-ink)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
