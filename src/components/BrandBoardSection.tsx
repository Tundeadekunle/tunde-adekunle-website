"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { BRAND_BOARDS, PROJECTS } from "@/lib/data";
import { useProjectList } from "./ProjectListContext";
import { ProjectMockup } from "./ProjectMockup";

export function BrandBoardSection() {
  const [selectedId, setSelectedId] = useState(BRAND_BOARDS[0].id);
  const [viewMode, setViewMode] = useState<"brand" | "website">("brand");
  const { hasService, toggleService } = useProjectList();

  const active = BRAND_BOARDS.find((b) => b.id === selectedId) || BRAND_BOARDS[0];
  const linkedProject = PROJECTS.find((p) => p.slug === active.slug) || PROJECTS[1];
  const brandingAdded = hasService("branding");
  const [c1, c2, c3] = active.swatches;

  return (
    <section
      style={{
        background: "#111114",
        color: "#f3f1f8",
        paddingBlock: "88px 80px",
      }}
    >
      <div className="wrap">
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 46,
          }}
        >
          <div>
            <div className="plate plate--dark" style={{ marginBottom: 18 }}>
              <b>04</b>
              <span>BRAND + WEBSITE</span>
            </div>
            <h2 className="display-h2" style={{ color: "#ffffff" }}>
              One person.
              <br />
              <span className="accent-lilac">Brand to build.</span>
            </h2>
          </div>
          <p className="lede" style={{ color: "#a49fb5", maxWidth: "44ch" }}>
            Need the logo, color system, and guidelines before the website? I design the identity and ship the site together so nothing gets lost in translation.
          </p>
        </div>

        {/* Interactive Board Grid */}
        <div className="grid-brand-board" style={{ marginBottom: 56 }}>
          {/* Left Selector Tabs with 3 Pantone Swatches */}
          <div style={{ display: "grid", gap: 10 }}>
            {BRAND_BOARDS.map((brand) => {
              const isSelected = brand.id === active.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setSelectedId(brand.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "12px 14px",
                    borderRadius: 16,
                    border: isSelected
                      ? "1px solid rgba(169,147,255,0.55)"
                      : "1px solid rgba(255,255,255,0.08)",
                    background: isSelected ? "rgba(118,87,255,0.16)" : "rgba(255,255,255,0.03)",
                    color: "#ffffff",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.16s ease",
                  }}
                >
                  {/* 3 Overlapping Pantone Chips */}
                  <div
                    aria-hidden="true"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      width: 48,
                      height: 36,
                      position: "relative",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 34,
                        borderRadius: 6,
                        background: brand.swatches[0],
                        transform: "rotate(-8deg)",
                        position: "absolute",
                        left: 0,
                        border: "1px solid rgba(255,255,255,0.18)",
                      }}
                    />
                    <span
                      style={{
                        width: 22,
                        height: 34,
                        borderRadius: 6,
                        background: brand.swatches[1],
                        position: "absolute",
                        left: 12,
                        border: "1px solid rgba(255,255,255,0.18)",
                      }}
                    />
                    <span
                      style={{
                        width: 22,
                        height: 34,
                        borderRadius: 6,
                        background: brand.swatches[2],
                        transform: "rotate(7deg)",
                        position: "absolute",
                        left: 24,
                        border: "1px solid rgba(20,20,20,0.15)",
                      }}
                    />
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#ffffff" }}>
                      {brand.name}
                    </div>
                    <div className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", color: "#8e89a0", marginTop: 2 }}>
                      BRAND + SITE
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Visual Board */}
          <div>
            {viewMode === "brand" ? (
              <div
                style={{
                  background: "#f8f9fb",
                  color: "#111114",
                  borderRadius: 24,
                  padding: 18,
                  display: "grid",
                  gap: 14,
                  boxShadow: "0 24px 60px -20px rgba(0,0,0,0.65)",
                }}
              >
                {/* Top Row: Hero Logo Lockup + Monochrome Variants */}
                <div className="grid-2" style={{ gap: 14 }}>
                  <div
                    style={{
                      background: `radial-gradient(circle at 20% 20%, ${c1}33, ${c2} 70%)`,
                      color: "#ffffff",
                      borderRadius: 16,
                      padding: "36px 28px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      minHeight: 190,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                      <span
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: c1,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--f-display)",
                          fontWeight: 900,
                          fontSize: 22,
                          color: "#ffffff",
                        }}
                      >
                        {active.name.slice(0, 1)}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--f-display)",
                          fontWeight: 800,
                          fontSize: "clamp(24px, 2.5vw, 34px)",
                          letterSpacing: "-0.025em",
                        }}
                      >
                        {active.name}
                      </span>
                    </div>
                    <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.18em", opacity: 0.78 }}>
                      {active.tagline}
                    </div>
                  </div>

                  {/* Lockup Variants */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div
                      style={{
                        background: "#ffffff",
                        borderRadius: 14,
                        padding: 16,
                        border: "1px solid rgba(20,20,20,0.06)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>01 PRIMARY</span>
                      <div style={{ fontWeight: 800, fontSize: 18, color: c1 }}>{active.name}</div>
                    </div>
                    <div
                      style={{
                        background: "#111114",
                        color: "#ffffff",
                        borderRadius: 14,
                        padding: 16,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <span className="mono" style={{ fontSize: 9, color: "#8e89a0" }}>02 DARK MONO</span>
                      <div style={{ fontWeight: 800, fontSize: 18 }}>{active.name}</div>
                    </div>
                    <div
                      style={{
                        background: "#ffffff",
                        borderRadius: 14,
                        padding: 16,
                        border: "1px solid rgba(20,20,20,0.06)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>03 APP ICON</span>
                      <div style={{ display: "flex", gap: 8 }}>
                        {[c1, c2, "#111114"].map((bg, i) => (
                          <span
                            key={i}
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: 8,
                              background: bg,
                              color: "#ffffff",
                              fontWeight: 900,
                              fontSize: 13,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {active.name.slice(0, 1)}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#ffffff",
                        borderRadius: 14,
                        padding: 16,
                        border: "1px solid rgba(20,20,20,0.06)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>04 TYPOGRAPHY</span>
                      <div>
                        <div style={{ fontFamily: "var(--f-display)", fontWeight: 900, fontSize: 28, lineHeight: 1 }}>
                          Aa
                        </div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{active.fontName}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Palette Swatches + Concept Notes */}
                <div className="grid-2" style={{ gap: 14 }}>
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: 16,
                      border: "1px solid rgba(20,20,20,0.06)",
                    }}
                  >
                    <div className="mono" style={{ fontSize: 9.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 12 }}>
                      COLOR PALETTE
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                      {[
                        { label: "Primary", hex: c1 },
                        { label: "Deep", hex: c2 },
                        { label: "Surface", hex: c3 },
                      ].map((sw) => (
                        <div key={sw.label}>
                          <div
                            style={{
                              height: 54,
                              borderRadius: 10,
                              background: sw.hex,
                              border: "1px solid rgba(20,20,20,0.08)",
                              marginBottom: 6,
                            }}
                          />
                          <div style={{ fontWeight: 700, fontSize: 11.5 }}>{sw.label}</div>
                          <div className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                            {sw.hex.toUpperCase()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      background: c2,
                      color: "#ffffff",
                      borderRadius: 16,
                      padding: 18,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div className="mono" style={{ fontSize: 9.5, letterSpacing: "0.12em", opacity: 0.72 }}>
                      LOGO MARK CONCEPT
                    </div>
                    <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                      {active.conceptNotes.map((note, idx) => (
                        <div key={note} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                          <span
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: c1,
                              flexShrink: 0,
                            }}
                          />
                          <span style={{ opacity: 0.92 }}>
                            0{idx + 1} · {note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ borderRadius: 24, overflow: "hidden" }}>
                <ProjectMockup project={linkedProject} size="large" />
              </div>
            )}

            {/* Toggle + Case Study Row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                marginTop: 20,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: 5,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setViewMode("brand")}
                  className="mono"
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    background: viewMode === "brand" ? "var(--violet)" : "transparent",
                    color: viewMode === "brand" ? "#ffffff" : "#b2adc2",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  01 Brand
                </button>
                <span style={{ color: "#68637a", fontSize: 12 }}>→</span>
                <button
                  type="button"
                  onClick={() => setViewMode("website")}
                  className="mono"
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    background: viewMode === "website" ? "var(--violet)" : "transparent",
                    color: viewMode === "website" ? "#ffffff" : "#b2adc2",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  02 Website
                </button>
              </div>

              <Link
                href={active.slug === "about" ? "/about" : `/work/${active.slug}`}
                style={{
                  fontWeight: 700,
                  fontSize: 14.5,
                  color: "#ffffff",
                  paddingBottom: 4,
                  borderBottom: "1.5px solid rgba(255,255,255,0.45)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {active.name} case study <ArrowRight size={14} />
              </Link>
            </div>

            <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: "#aba6bc", maxWidth: "62ch" }}>
              {viewMode === "brand" ? active.brandDesc : active.websiteDesc}
            </p>
          </div>
        </div>

        {/* Bottom Serrated Thermal Action Banner */}
        <div className="receipt-wrap">
          <div
            className="receipt"
            style={{
              padding: "32px clamp(22px, 4vw, 44px)",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr) auto",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--violet)", fontWeight: 700, marginBottom: 6 }}>
                BRAND + WEBSITE
              </div>
              <div className="display-h3" style={{ fontSize: "clamp(22px, 2.4vw, 30px)", color: "var(--ink)" }}>
                Launch with an identity built to scale.
              </div>
            </div>

            <div className="mono" style={{ display: "grid", gap: 8, fontSize: 11.5 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                <span>LOGO, COLOUR &amp; TYPE SYSTEM</span>
                <strong>INCL.</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                <span>BRAND GUIDELINES + SOCIAL KIT</span>
                <strong>INCL.</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                <span>STARTING FROM</span>
                <strong style={{ color: "var(--violet-deep)" }}>$800</strong>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button
                type="button"
                onClick={() => toggleService("branding")}
                className={brandingAdded ? "btn btn--ink" : "btn"}
              >
                {brandingAdded ? (
                  <>
                    <Check size={16} /> Branding added
                  </>
                ) : (
                  <>
                    <Plus size={16} /> Add branding to my project
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 980px) {
          .receipt {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
