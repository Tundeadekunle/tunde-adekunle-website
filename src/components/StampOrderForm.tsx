"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, SITE } from "@/lib/data";
import { useProjectList } from "./ProjectListContext";

export function StampOrderForm() {
  const { hasService, toggleService, selectedIds } = useProjectList();
  const [notSure, setNotSure] = useState(false);

  const isApproved = selectedIds.length > 0 || notSure;

  const items = [
    ...SERVICES.map((s) => ({
      id: s.id,
      name: s.name,
      price: s.priceLabel.toUpperCase(),
      checked: hasService(s.id),
      onToggle: () => toggleService(s.id),
    })),
    {
      id: "not-sure",
      name: "Not sure yet",
      price: "LET'S TALK",
      checked: notSure,
      onToggle: () => setNotSure((v) => !v),
    },
  ];

  return (
    <section style={{ paddingBlock: "44px 20px" }}>
      <div className="wrap">
        <div
          className="lined-paper"
          style={{
            padding: "clamp(28px, 4.5vw, 52px) clamp(24px, 5vw, 56px) clamp(28px, 4.5vw, 48px) clamp(24px, 7.5vw, 96px)",
          }}
        >
          {/* Left Binder Punch Holes (desktop) */}
          <div
            aria-hidden="true"
            className="nav-desktop-only"
            style={{
              position: "absolute",
              left: 20,
              top: "24%",
              bottom: "24%",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {[0, 1, 2].map((hole) => (
              <span
                key={hole}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: "var(--bg)",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.16)",
                }}
              />
            ))}
          </div>

          {/* Top Meta Row */}
          <div
            className="mono"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              fontSize: 11.5,
              letterSpacing: "0.1em",
              color: "var(--muted)",
              marginBottom: 18,
            }}
          >
            <span>ORDER FORM · NO. 0047</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span className="led-dot" />
              BOOKING NOW · REPLIES IN 24H
            </span>
          </div>

          {/* Heading */}
          <h2 className="display-h2" style={{ marginBottom: 32 }}>
            Tick what you
            <br />
            need. <span className="accent-text">I&apos;ll stamp it.</span>
          </h2>

          {/* Checkboxes + Stamp Area */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.55fr) minmax(200px, 260px)",
              gap: 28,
              alignItems: "center",
              marginBottom: 36,
            }}
            className="stamp-grid"
          >
            <div className="grid-2" style={{ gap: "16px 32px" }}>
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onToggle}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    background: "transparent",
                    border: "none",
                    padding: "4px 0",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        border: item.checked ? "2px solid var(--violet)" : "2px solid #2b2833",
                        background: item.checked ? "var(--violet)" : "transparent",
                        color: "#ffffff",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.14s ease",
                      }}
                    >
                      {item.checked && <Check size={15} strokeWidth={3} />}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>
                      {item.name}
                    </span>
                  </span>

                  <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)", whiteSpace: "nowrap" }}>
                    {item.price}
                  </span>
                </button>
              ))}
            </div>

            {/* Rubber Stamp */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              {isApproved ? (
                <div
                  key="approved"
                  className="animate-stamp mono"
                  style={{
                    padding: "14px 22px",
                    borderRadius: 14,
                    border: "3px solid var(--off)",
                    color: "var(--off)",
                    textAlign: "center",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    background: "rgba(255,107,87,0.06)",
                    boxShadow: "inset 0 0 0 2px rgba(255,107,87,0.22)",
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 18, lineHeight: 1.1 }}>APPROVED</div>
                  <div style={{ fontSize: 10, fontWeight: 700, marginTop: 4 }}>READY TO START</div>
                </div>
              ) : (
                <div
                  className="mono"
                  style={{
                    padding: "16px 24px",
                    borderRadius: 14,
                    border: "1.5px dashed rgba(20,20,20,0.22)",
                    color: "#989288",
                    textAlign: "center",
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    transform: "rotate(-7deg)",
                    lineHeight: 1.5,
                  }}
                >
                  AWAITING
                  <br />
                  YOUR ORDER
                </div>
              )}
            </div>
          </div>

          {/* Bottom Action & Signature Row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link href="/contact" className="btn">
                Start a project <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn btn--paper">
                Book a 30-min call
              </Link>
            </div>

            <div style={{ display: "inline-flex", alignItems: "baseline", gap: 12 }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--muted)" }}>
                SIGNED
              </span>
              <span
                className="script"
                style={{
                  fontSize: 30,
                  color: "var(--violet)",
                  borderBottom: "1.5px solid #2b2833",
                  paddingInline: 14,
                  lineHeight: 1,
                }}
              >
                {SITE.signature}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .stamp-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
