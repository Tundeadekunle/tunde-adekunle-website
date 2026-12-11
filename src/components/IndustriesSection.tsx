"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INDUSTRIES, PROJECTS } from "@/lib/data";
import { MonogramMark } from "./BrandLogo";
import { Barcode } from "./Barcode";
import { ProjectMockup } from "./ProjectMockup";

export function IndustriesSection() {
  const [activeSlug, setActiveSlug] = useState(INDUSTRIES[0].slug);

  const activeIndustry = INDUSTRIES.find((i) => i.slug === activeSlug) || INDUSTRIES[0];
  const featuredProject =
    PROJECTS.find((p) => p.slug === activeIndustry.featuredSlug) || PROJECTS[0];
  const matchedProjects = activeIndustry.projectSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalCount = INDUSTRIES.reduce((acc, i) => acc + i.count, 0);

  return (
    <section style={{ paddingBlock: "64px 88px" }}>
      <div className="wrap">
        <div style={{ marginBottom: 42 }}>
          <div className="plate" style={{ marginBottom: 18 }}>
            <b>03</b>
            <span>INDUSTRIES</span>
          </div>
          <h2 className="display-h2" style={{ marginBottom: 12 }}>
            Built for <span className="accent-text">your industry.</span>
          </h2>
          <p className="lede">
            Every industry has its own way of winning trust. Pick yours to see what I&apos;ve built and what I solve first.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(290px, 370px) minmax(0, 1fr)",
            gap: "clamp(24px, 4vw, 44px)",
            alignItems: "start",
          }}
          className="ind-grid"
        >
          {/* Left Thermal Receipt Industry Selector */}
          <div className="receipt-wrap">
            <div className="receipt" style={{ padding: "26px 20px 28px" }}>
              <div style={{ textAlign: "center", marginBottom: 12 }}>
                <MonogramMark size={24} />
                <div style={{ fontWeight: 800, fontSize: 13.5, letterSpacing: "0.1em", marginTop: 6 }}>
                  INDUSTRY GUIDE
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>
                  {INDUSTRIES.length} industries · {totalCount} projects
                </div>
              </div>

              <hr className="receipt-hr" />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  color: "var(--muted)",
                  letterSpacing: "0.08em",
                  marginBottom: 8,
                  paddingInline: 8,
                }}
              >
                <span>NO. INDUSTRY</span>
                <span>QTY</span>
              </div>

              <div style={{ display: "grid", gap: 3 }}>
                {INDUSTRIES.map((ind) => {
                  const active = ind.slug === activeIndustry.slug;
                  return (
                    <button
                      key={ind.slug}
                      type="button"
                      onClick={() => setActiveSlug(ind.slug)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        width: "100%",
                        padding: "9px 10px",
                        borderRadius: 8,
                        border: "none",
                        background: active ? "#111114" : "transparent",
                        color: active ? "#ffffff" : "var(--ink)",
                        fontFamily: "var(--f-mono)",
                        fontSize: 12,
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "background 0.14s ease",
                      }}
                    >
                      <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                        <span style={{ opacity: active ? 0.65 : 0.45 }}>{ind.num}</span>
                        <span style={{ fontWeight: active ? 700 : 500 }}>{ind.name}</span>
                      </span>
                      <span style={{ fontWeight: 700, opacity: active ? 1 : 0.72 }}>
                        ×{String(ind.count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <hr className="receipt-hr" />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 800,
                  fontSize: 12.5,
                  marginBottom: 14,
                }}
              >
                <span>Total</span>
                <span>{totalCount} projects</span>
              </div>

              <div style={{ textAlign: "center", fontSize: 11.5, color: "var(--muted)", marginBottom: 14 }}>
                Not on the list?{" "}
                <Link href="/contact" style={{ color: "var(--violet-deep)", fontWeight: 700 }}>
                  I&apos;ll build it anyway →
                </Link>
              </div>

              <Barcode height={34} />
            </div>
          </div>

          {/* Right Table Detail Card */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "var(--r-xl)",
              padding: "clamp(24px, 4vw, 40px)",
              border: "1px solid rgba(20,20,20,0.08)",
              boxShadow: "var(--sh-lg)",
              position: "relative",
            }}
          >
            {/* Top Meta */}
            <div
              className="mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                letterSpacing: "0.1em",
                color: "var(--muted)",
                paddingBottom: 14,
                borderBottom: "1px dashed rgba(20,20,20,0.14)",
                marginBottom: 22,
              }}
            >
              <span>TABLE {activeIndustry.num}</span>
              <span>{activeIndustry.count} PROJECTS</span>
            </div>

            <h3 className="display-h2" style={{ fontSize: "clamp(28px, 3.2vw, 42px)", marginBottom: 10 }}>
              {activeIndustry.name}
            </h3>
            <p className="lede" style={{ fontSize: 16.5, marginBottom: 26 }}>
              {activeIndustry.summary}
            </p>

            {/* Showcase Preview */}
            <div style={{ marginBottom: 24 }}>
              <ProjectMockup project={featuredProject} size="large" />
            </div>

            {/* Project Rows */}
            <div style={{ marginBottom: 26 }}>
              {matchedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 4px",
                    borderBottom: "1px solid rgba(20,20,20,0.08)",
                    gap: 12,
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{proj.title}</span>
                  <span
                    className="mono"
                    style={{
                      fontSize: 11.5,
                      color: "var(--muted)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {proj.isConcept ? `CONCEPT · ${proj.year}` : proj.year}
                    <ArrowUpRight size={14} color="var(--ink)" />
                  </span>
                </Link>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href={`/work?industry=${activeIndustry.slug}`} className="btn">
                See all {activeIndustry.count} projects <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn btn--paper">
                Start one like it
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 960px) {
          .ind-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
