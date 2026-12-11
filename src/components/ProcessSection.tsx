"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";

export function ProcessSection({ sectionNum = "05" }: { sectionNum?: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx];

  return (
    <section style={{ paddingBlock: "88px 72px" }}>
      <div className="wrap" style={{ textAlign: "center" }}>
        <div className="plate" style={{ marginBottom: 18 }}>
          <b>{sectionNum}</b>
          <span>PROCESS</span>
        </div>

        <h2 className="display-h2" style={{ marginBottom: 56 }}>
          From brief
          <br />
          to <span className="accent-text">launch.</span>
        </h2>

        {/* Interactive 5-Node Horizontal Progress Track */}
        <div
          style={{
            position: "relative",
            maxWidth: 920,
            margin: "0 auto 44px",
            paddingTop: 42,
          }}
        >
          {/* Base rail line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "8%",
              right: "8%",
              top: 53,
              height: 4,
              borderRadius: 999,
              background: "rgba(118,87,255,0.14)",
            }}
          />
          {/* Active filled line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "8%",
              width: `${(activeIdx / (PROCESS_STEPS.length - 1)) * 84}%`,
              top: 53,
              height: 4,
              borderRadius: 999,
              background: "var(--violet)",
              transition: "width 0.35s var(--ease-out)",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              position: "relative",
              zIndex: 2,
            }}
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isCurrent = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <button
                  key={step.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    position: "relative",
                    padding: 0,
                  }}
                >
                  {/* Floating YOUR PROJECT badge above current step */}
                  {isCurrent && (
                    <span
                      className="mono"
                      style={{
                        position: "absolute",
                        top: -40,
                        whiteSpace: "nowrap",
                        padding: "5px 11px",
                        borderRadius: 999,
                        background: "#111114",
                        color: "#ffffff",
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
                      }}
                    >
                      <span className="led-dot" style={{ width: 7, height: 7 }} />
                      YOUR PROJECT
                    </span>
                  )}

                  {/* Circle Node */}
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: isCurrent
                        ? "#ffffff"
                        : isPast
                        ? "var(--violet)"
                        : "#ffffff",
                      border: isCurrent
                        ? "5px solid var(--violet)"
                        : isPast
                        ? "2px solid var(--violet)"
                        : "2px solid rgba(20,20,20,0.14)",
                      boxShadow: isCurrent ? "0 0 0 6px rgba(118,87,255,0.16)" : "none",
                      transition: "all 0.22s ease",
                    }}
                  />

                  <span
                    className="mono"
                    style={{
                      fontSize: 11,
                      fontWeight: isCurrent ? 800 : 600,
                      letterSpacing: "0.1em",
                      color: isCurrent ? "var(--ink)" : "var(--muted)",
                    }}
                  >
                    {step.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Card */}
        <div
          key={current.step}
          style={{
            maxWidth: 680,
            margin: "0 auto",
            background: "#ffffff",
            borderRadius: "var(--r-lg)",
            padding: "clamp(26px, 4vw, 40px)",
            textAlign: "left",
            border: "1px solid rgba(20,20,20,0.06)",
            boxShadow: "var(--sh-lg)",
            position: "relative",
          }}
        >
          {/* Tilted Violet Day Stamp */}
          <div
            className="mono"
            style={{
              position: "absolute",
              top: 24,
              right: 26,
              padding: "6px 14px",
              borderRadius: 10,
              border: "2px solid var(--violet)",
              color: "var(--violet-deep)",
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.1em",
              transform: "rotate(-6deg)",
              background: "rgba(118,87,255,0.05)",
            }}
          >
            {current.stamp}
          </div>

          <div
            className="mono"
            style={{
              fontSize: 11.5,
              letterSpacing: "0.12em",
              color: "var(--muted)",
              marginBottom: 14,
            }}
          >
            STEP {current.step} / {PROCESS_STEPS.length} · {current.code}
          </div>

          <h3 className="display-h2" style={{ fontSize: "clamp(26px, 3vw, 38px)", marginBottom: 14, paddingRight: 100 }}>
            {current.title}
          </h3>

          <p className="lede" style={{ fontSize: 16.5, marginBottom: 22 }}>
            {current.description}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              paddingTop: 18,
              borderTop: "1px dashed rgba(20,20,20,0.14)",
            }}
          >
            <span className="mono" style={{ fontSize: 11.5, color: "var(--violet-deep)", fontWeight: 700 }}>
              OUTCOME · {current.deliverable.toUpperCase()}
            </span>

            <div style={{ display: "inline-flex", gap: 8 }}>
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous step"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,20,20,0.12)",
                  background: "#ffffff",
                  opacity: activeIdx === 0 ? 0.4 : 1,
                  cursor: activeIdx === 0 ? "not-allowed" : "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                disabled={activeIdx === PROCESS_STEPS.length - 1}
                onClick={() => setActiveIdx((i) => Math.min(PROCESS_STEPS.length - 1, i + 1))}
                aria-label="Next step"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,20,20,0.12)",
                  background: "#111114",
                  color: "#ffffff",
                  opacity: activeIdx === PROCESS_STEPS.length - 1 ? 0.4 : 1,
                  cursor: activeIdx === PROCESS_STEPS.length - 1 ? "not-allowed" : "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
