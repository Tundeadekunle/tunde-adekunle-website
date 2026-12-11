"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ReceiptText } from "lucide-react";
import { useProjectList } from "./ProjectListContext";

export function FloatingPill() {
  const pathname = usePathname();
  const { selectedServices, subtotal } = useProjectList();

  if (selectedServices.length === 0 || pathname === "/contact") {
    return null;
  }

  return (
    <div className="cart-pill animate-pill" role="region" aria-label="Selected services summary">
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "var(--violet)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          flexShrink: 0,
        }}
      >
        <ReceiptText size={16} />
      </span>
      <span style={{ paddingRight: 4, whiteSpace: "nowrap" }}>
        <strong>{selectedServices.length}</strong> on your list · from ${subtotal.toLocaleString()}
      </span>
      <Link href="/contact" className="cart-pill-cta">
        Continue <ArrowRight size={14} />
      </Link>
    </div>
  );
}
