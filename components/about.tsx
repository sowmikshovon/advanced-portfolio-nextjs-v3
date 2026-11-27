"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { aboutCopy } from "@/lib/copy";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About", 0.35);

  return (
    <section
      ref={ref}
      id="about"
      className="scroll-mt-24 pt-20 sm:pt-28"
    >
      <SectionHeading>{aboutCopy.heading}</SectionHeading>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 md:p-8">
        <div className="w-full space-y-4 text-sm leading-[1.7] text-[var(--text-secondary)] text-justify hyphens-auto [text-align-last:left] [overflow-wrap:break-word] sm:text-base sm:leading-[1.75]">
          {aboutCopy.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
