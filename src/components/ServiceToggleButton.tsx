"use client";

import React from "react";
import { Check, Plus } from "lucide-react";
import { useProjectList } from "./ProjectListContext";

export function ServiceToggleButton({ serviceId }: { serviceId: string }) {
  const { hasService, toggleService } = useProjectList();
  const added = hasService(serviceId);

  return (
    <button
      type="button"
      onClick={() => toggleService(serviceId)}
      className={added ? "btn btn--ink" : "btn btn--paper"}
    >
      {added ? (
        <>
          Added to my project <Check size={16} />
        </>
      ) : (
        <>
          <Plus size={16} /> Add to my project
        </>
      )}
    </button>
  );
}
