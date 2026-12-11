"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { ProjectMockup } from "./ProjectMockup";

export function WorkRailSection() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 400, behavior: "smooth" });
  };

  const featured = PROJECTS.slice(0, 10);

  return (
    <section style={{ paddingBlock: "40px 76px", overflow: "hidden" }}>
      <div className="wrap" style={{ marginBottom: 38 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div>
            <div className="plate" style={{ marginBottom: 18 }}>
              <b>02</b>
              <span>SELECTED WORK</span>
            </div>
            <h2 className="display-h2">Fresh off the rail.</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
            <p className="lede" style={{ maxWidth: "38ch", fontSize: 16 }}>
              Every ticket is a real project: the brief, what got built, and what it did for the business.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Link
                href="/work"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 700,
                  fontSize: 15,
                  paddingBottom: 4,
                  borderBottom: "1.5px solid var(--ink)",
                }}
              >
                All {PROJECTS.length} projects <ArrowRight size={15} />
              </Link>

              <div style={{ display: "inline-flex", gap: 6 }}>
                <button
                  type="button"
                  onClick={() => scrollRail(-1)}
                  aria-label="Scroll work rail left"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid rgba(20,20,20,0.12)",
                    background: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(1)}
                  aria-label="Scroll work rail right"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid rgba(20,20,20,0.12)",
                    background: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brushed Steel Kitchen Order Rail */}
      <div className="order-rail-bar" aria-hidden="true" />

      {/* Hanging Order Tickets */}
      <div ref={railRef} className="rail-scroller">
        {featured.map((project, idx) => {
          const tilt = idx % 3 === 0 ? -1.4 : idx % 3 === 1 ? 1.1 : -0.6;
          return (
            <div
              key={project.slug}
              style={{
                flex: "0 0 336px",
                position: "relative",
                paddingTop: 12,
                scrollSnapAlign: "start",
              }}
            >
              <div className="rail-clip" aria-hidden="true" />
              <Link
                href={`/work/${project.slug}`}
                style={{
                  display: "block",
                  transform: `rotate(${tilt}deg)`,
                  transformOrigin: "top center",
                  transition: "transform 0.28s var(--ease-out)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "rotate(0deg) translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `rotate(${tilt}deg)`;
                }}
              >
                <div className="receipt-wrap">
                  <div className="receipt receipt--bottom-only" style={{ padding: "24px 20px 26px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 10.5,
                        color: "var(--muted)",
                        letterSpacing: "0.06em",
                        marginBottom: 4,
                      }}
                    >
                      <span>PROJECT #{project.num}</span>
                      <span>
                        {project.isConcept ? `CONCEPT · ${project.year}` : project.year}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 10,
                        color: "var(--muted)",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        marginBottom: 10,
                      }}
                    >
                      {project.types.slice(0, 2).join(" / ")}
                    </div>

                    <h3
                      className="display-h3"
                      style={{
                        fontSize: 27,
                        marginBottom: 14,
                        color: "var(--ink)",
                      }}
                    >
                      {project.title}
                    </h3>

                    <div style={{ marginBottom: 16 }}>
                      <ProjectMockup project={project} />
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 5,
                        fontSize: 11.5,
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: "grid", gridTemplateColumns: "68px 1fr", gap: 8 }}>
                        <span style={{ color: "var(--muted)" }}>{project.clientLabel}</span>
                        <span style={{ color: "var(--ink)" }}>{project.clientName}</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "68px 1fr", gap: 8 }}>
                        <span style={{ color: "var(--muted)" }}>Made</span>
                        <span style={{ color: "var(--ink)" }}>{project.made}</span>
                      </div>
                      {project.readyIn && (
                        <div style={{ display: "grid", gridTemplateColumns: "68px 1fr", gap: 8 }}>
                          <span style={{ color: "var(--muted)" }}>Ready in</span>
                          <span style={{ color: "var(--ink)" }}>{project.readyIn}</span>
                        </div>
                      )}
                    </div>

                    <hr className="receipt-hr" />

                    <div style={{ fontSize: 10, letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 5 }}>
                      SHIPPED
                    </div>
                    <p
                      style={{
                        fontFamily: "var(--f-sans)",
                        fontSize: 13.5,
                        fontWeight: 600,
                        lineHeight: 1.45,
                        color: "var(--ink)",
                        margin: "0 0 14px",
                        minHeight: 40,
                      }}
                    >
                      {project.shippedLine}
                    </p>

                    <span
                      style={{
                        fontFamily: "var(--f-sans)",
                        fontSize: 13.5,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        color: "var(--ink)",
                      }}
                    >
                      View project <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Ticket #11: Your project goes here */}
        <div
          style={{
            flex: "0 0 330px",
            position: "relative",
            paddingTop: 12,
            scrollSnapAlign: "start",
          }}
        >
          <div className="rail-clip" aria-hidden="true" />
          <div className="receipt-wrap" style={{ transform: "rotate(1.2deg)", transformOrigin: "top center" }}>
            <div
              className="receipt receipt--bottom-only"
              style={{
                padding: "28px 22px 30px",
                background: "#111114",
                color: "#ffffff",
                minHeight: 460,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "#9c97b0", marginBottom: 14 }}>
                  <span>PROJECT #11</span>
                  <span>OPEN SLOT</span>
                </div>
                <h3 className="display-h3" style={{ fontSize: 30, color: "#ffffff", marginBottom: 14 }}>
                  Your project goes <span className="accent-lilac">here.</span>
                </h3>
                <p style={{ fontFamily: "var(--f-sans)", fontSize: 14.5, lineHeight: 1.6, color: "#b6b2c6" }}>
                  Have a launch, redesign, or web app in mind? Tell me what you need and get a fixed quote back within 24 hours.
                </p>
              </div>

              <div>
                <Link href="/contact" className="btn" style={{ width: "100%" }}>
                  Start a project <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
