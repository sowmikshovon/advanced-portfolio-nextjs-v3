"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { ProjectCategory } from "@/lib/data";

type ProjectFilter = "All" | ProjectCategory;

type ProjectFilterContextType = {
  projectCategory: ProjectFilter;
  setProjectCategory: React.Dispatch<React.SetStateAction<ProjectFilter>>;
};

const ProjectFilterContext = createContext<ProjectFilterContextType | null>(
  null
);

export default function ProjectFilterContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [projectCategory, setProjectCategory] = useState<ProjectFilter>("All");
  const value = useMemo(
    () => ({ projectCategory, setProjectCategory }),
    [projectCategory]
  );

  return (
    <ProjectFilterContext.Provider value={value}>
      {children}
    </ProjectFilterContext.Provider>
  );
}

export function useProjectFilterContext(): ProjectFilterContextType {
  const context = useContext(ProjectFilterContext);
  if (context === null) {
    throw new Error(
      "useProjectFilterContext must be used within a ProjectFilterContextProvider"
    );
  }
  return context;
}
