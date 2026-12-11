import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES, PROJECTS } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";
import { StampOrderForm } from "@/components/StampOrderForm";

export default function IndustriesPage() {
  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="mono" style={{ fontSize: 11.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 20 }}>
          <Link href="/" style={{ color: "var(--violet-deep)", fontWeight: 700 }}>
            HOME
          </Link>{" "}
          / INDUSTRIES
        </div>

        <h1 className="display-h1" style={{ marginBottom: 18 }}>
          Built for
          <br />
          <span className="accent-text">your industry.</span>
        </h1>
        <p className="lede">
          Every industry has its own way of winning trust. Pick yours to see what I have built for businesses like it, the problems I solve first and the services that fit.
        </p>
      </section>

      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="grid-2">
          {INDUSTRIES.map((ind) => {
            const featured = PROJECTS.find((p) => p.slug === ind.featuredSlug) || PROJECTS[0];
            return (
              <div
                key={ind.slug}
                style={{
                  background: "#ffffff",
                  borderRadius: 26,
                  padding: 28,
                  border: "1px solid rgba(20,20,20,0.07)",
                  boxShadow: "var(--sh-md)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <div>
                  <div
                    className="mono"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      color: "var(--muted)",
                      marginBottom: 12,
                    }}
                  >
                    <span>{ind.num} · {ind.name.toUpperCase()}</span>
                    <span>{ind.count} PROJECTS</span>
                  </div>

                  <h2 className="display-h3" style={{ fontSize: 28, marginBottom: 8 }}>
                    {ind.name}
                  </h2>
                  <p style={{ margin: "0 0 20px", fontSize: 15, color: "var(--ink-2)" }}>
                    {ind.summary}
                  </p>

                  <div style={{ marginBottom: 18 }}>
                    <ProjectMockup project={featured} />
                  </div>

                  <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6, fontSize: 14, color: "var(--ink-2)" }}>
                    {ind.problems.map((prob) => (
                      <li key={prob}>{prob}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 10 }}>
                  <Link href={`/work?industry=${ind.slug}`} className="btn btn--sm">
                    See {ind.count} projects <ArrowRight size={14} />
                  </Link>
                  <Link href="/contact" className="btn btn--paper btn--sm">
                    Start one like it
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <StampOrderForm />
    </div>
  );
}
