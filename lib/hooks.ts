import { useEffect, useRef } from "react";
import { useActiveSectionActions } from "@/context/active-section-context";
import type { SectionName } from "./types";

export function useSectionInView(sectionName: SectionName) {
  const ref = useRef<HTMLElement | null>(null);
  const { setActiveSection, getTimeOfLastClick } = useActiveSectionActions();

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && Date.now() - getTimeOfLastClick() > 1000) {
          setActiveSection(sectionName);
        }
      },
      {
        threshold: 0,
        rootMargin: "-40% 0px -55% 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionName, setActiveSection, getTimeOfLastClick]);

  return {
    ref,
  };
}
