"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { SERVICES, type ServiceItem } from "@/lib/data";

interface ProjectListContextValue {
  selectedIds: string[];
  toggleService: (id: string) => void;
  addService: (id: string) => void;
  removeService: (id: string) => void;
  hasService: (id: string) => boolean;
  clearServices: () => void;
  selectedServices: ServiceItem[];
  subtotal: number;
  estimatedDelivery: string;
}

const STORAGE_KEY = "tunde_project_list_v1";

const ProjectListContext = createContext<ProjectListContextValue | null>(null);

export function ProjectListProvider({ children }: { children: React.ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSelectedIds(parsed.filter((x) => typeof x === "string"));
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // ignore storage errors
    }
  }, [selectedIds, hydrated]);

  const toggleService = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const addService = useCallback((id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeService = useCallback((id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const hasService = useCallback(
    (id: string) => selectedIds.includes(id),
    [selectedIds]
  );

  const clearServices = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const selectedServices = SERVICES.filter((s) => selectedIds.includes(s.id));
  const subtotal = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const estimatedDelivery = (() => {
    if (selectedServices.length === 0) return "-";
    if (selectedServices.length === 1) return selectedServices[0].shortDelivery;
    const minWeeks = Math.max(
      2,
      Math.round(selectedServices.reduce((acc, s) => acc + s.minWeeks, 0) * 0.75)
    );
    const maxWeeks = Math.min(
      14,
      Math.round(selectedServices.reduce((acc, s) => acc + s.maxWeeks, 0) * 0.75)
    );
    return `${minWeeks} to ${Math.max(minWeeks + 1, maxWeeks)} wks`;
  })();

  return (
    <ProjectListContext.Provider
      value={{
        selectedIds,
        toggleService,
        addService,
        removeService,
        hasService,
        clearServices,
        selectedServices,
        subtotal,
        estimatedDelivery,
      }}
    >
      {children}
    </ProjectListContext.Provider>
  );
}

export function useProjectList() {
  const ctx = useContext(ProjectListContext);
  if (!ctx) {
    throw new Error("useProjectList must be used within ProjectListProvider");
  }
  return ctx;
}
