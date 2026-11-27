import React from "react";
import clsx from "clsx";

type SectionHeadingProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
};

export default function SectionHeading({
  children,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={clsx(
        "font-display text-[clamp(1.625rem,2.6vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)] text-balance mb-6 sm:mb-8",
        className
      )}
    >
      {children}
    </h2>
  );
}
