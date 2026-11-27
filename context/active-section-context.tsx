"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { SectionName } from "@/lib/types";

type ActiveSectionContextProviderProps = {
  children: React.ReactNode;
};

type ActiveSectionActionsContextType = {
  setActiveSection: React.Dispatch<React.SetStateAction<SectionName>>;
  markNavClick: () => void;
  getTimeOfLastClick: () => number;
};

const ActiveSectionStateContext = createContext<SectionName | null>(null);
const ActiveSectionActionsContext =
  createContext<ActiveSectionActionsContextType | null>(null);

export default function ActiveSectionContextProvider({
  children,
}: ActiveSectionContextProviderProps) {
  const [activeSection, setActiveSection] = useState<SectionName>("Home");
  const timeOfLastClickRef = useRef(0);

  const markNavClick = useCallback(() => {
    timeOfLastClickRef.current = Date.now();
  }, []);

  const getTimeOfLastClick = useCallback(() => timeOfLastClickRef.current, []);

  const actions = useMemo(
    () => ({
      setActiveSection,
      markNavClick,
      getTimeOfLastClick,
    }),
    [markNavClick, getTimeOfLastClick]
  );

  return (
    <ActiveSectionActionsContext.Provider value={actions}>
      <ActiveSectionStateContext.Provider value={activeSection}>
        {children}
      </ActiveSectionStateContext.Provider>
    </ActiveSectionActionsContext.Provider>
  );
}

export function useActiveSection(): SectionName {
  const context = useContext(ActiveSectionStateContext);
  if (context === null) {
    throw new Error(
      "useActiveSection must be used within an ActiveSectionContextProvider"
    );
  }
  return context;
}

export function useActiveSectionActions(): ActiveSectionActionsContextType {
  const context = useContext(ActiveSectionActionsContext);
  if (context === null) {
    throw new Error(
      "useActiveSectionActions must be used within an ActiveSectionContextProvider"
    );
  }
  return context;
}
