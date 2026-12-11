"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, INDUSTRIES } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";
import { StampOrderForm } from "@/components/StampOrderForm";

const ALL_TYPES = [
  "Everything",
  "Web App",
  "Landing Page",
  "Multipage Website",
  "Ecommerce",
  "Branding",
  "Portfolio",
  "SaaS",
  "No-code Build",
];

function WorkCatalogInner() {
  const searchParams = useSearchParams();
  const initialIndustry = searchParams.get("industry") || "all";

  const [selectedType, setSelectedType] = useState("Everything");
  const [selectedIndustry, setSelectedIndustry] = useState(initialIndustry);

  useEffect(() => {
    const ind = searchParams.get("industry");
    if (ind) setSelectedIndustry(ind);
  }, [searchParams]);

  const filtered = PROJECTS.filter((p) => {
    const typeOk = selectedType === "Everything" || p.types.includes(selectedType);
    const indOk = selectedIndustry === "all" || p.industrySlug === selectedIndustry;
    return typeOk && indOk;
  });

  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 44 }}>
        <div className="plate" style={{ marginBottom: 20 }}>
          <b>{PROJECTS.length}</b>
          <span>PROJECTS SHIPPED</span>
        </div>

        <h1 className="display-h1" style={{ marginBottom: 16 }}>
          Everything <span className="accent-text">I&apos;ve shipped.</span>
        </h1>
        <p className="lede" style={{ marginBottom: 34 }}>
          SaaS sites, studio portfolios, stores, directories and web apps. Every one designed, built and launched end to end.
        </p>

        {/* Type Filter Row */}
        <div style={{ marginBottom: 14 }}>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 8 }}>
            TYPE
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ALL_TYPES.map((type) => {
              const count =
                type === "Everything"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.types.includes(type)).length;
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  style={{
                    padding: "8px 15px",
                    borderRadius: 999,
                    border: active ? "1px solid var(--violet)" : "1px solid rgba(20,20,20,0.08)",
                    background: active ? "var(--violet)" : "#ffffff",
                    color: active ? "#ffffff" : "var(--ink)",
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>{type}</span>
                  <span className="mono" style={{ fontSize: 11, opacity: active ? 0.85 : 0.55 }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Industry Filter Row */}
        <div>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 8 }}>
            INDUSTRY
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button
              type="button"
              onClick={() => setSelectedIndustry("all")}
              style={{
                padding: "7px 14px",
                borderRadius: 999,
                border: selectedIndustry === "all" ? "1px solid #111114" : "1px solid rgba(20,20,20,0.08)",
                background: selectedIndustry === "all" ? "#111114" : "#ffffff",
                color: selectedIndustry === "all" ? "#ffffff" : "var(--ink)",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              All industries
            </button>
            {INDUSTRIES.map((ind) => {
              const active = selectedIndustry === ind.slug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setSelectedIndustry(ind.slug)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 999,
                    border: active ? "1px solid #111114" : "1px solid rgba(20,20,20,0.08)",
                    background: active ? "#111114" : "#ffffff",
                    color: active ? "#ffffff" : "var(--ink)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {ind.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filtered Grid */}
      <section className="wrap" style={{ marginBottom: 48 }}>
        {filtered.length === 0 ? (
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: 48,
              textAlign: "center",
              border: "1px solid rgba(20,20,20,0.08)",
            }}
          >
            <h3 className="display-h3" style={{ marginBottom: 8 }}>
              No matching projects in this combination.
            </h3>
            <p style={{ color: "var(--muted)", marginBottom: 20 }}>
              Reset filters to explore all shipped work.
            </p>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => {
                setSelectedType("Everything");
                setSelectedIndustry("all");
              }}
            >
              Show everything
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                style={{ display: "block" }}
              >
                <div className="receipt-wrap">
                  <div className="receipt" style={{ padding: "24px 20px 26px", height: "100%" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 10.5,
                        color: "var(--muted)",
                        marginBottom: 4,
                      }}
                    >
                      <span>{project.industry.toUpperCase()}</span>
                      <span>{project.isConcept ? `CONCEPT · ${project.year}` : project.year}</span>
                    </div>

                    <h2 className="display-h3" style={{ fontSize: 24, marginBottom: 14 }}>
                      {project.title}
                    </h2>

                    <div style={{ marginBottom: 16 }}>
                      <ProjectMockup project={project} />
                    </div>

                    <p
                      style={{
                        fontFamily: "var(--f-sans)",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--ink)",
                        lineHeight: 1.5,
                        margin: "0 0 14px",
                      }}
                    >
                      {project.shippedLine}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingTop: 12,
                        borderTop: "1px dashed rgba(20,20,20,0.16)",
                        fontFamily: "var(--f-sans)",
                        fontSize: 13.5,
                        fontWeight: 700,
                      }}
                    >
                      <span>View project</span>
                      <ArrowUpRight size={15} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <StampOrderForm />
    </div>
  );
}

export default function WorkPage() {
  return (
    <Suspense fallback={<div style={{ paddingTop: 140, textAlign: "center" }}>Loading work…</div>}>
      <WorkCatalogInner />
    </Suspense>
  );
}
