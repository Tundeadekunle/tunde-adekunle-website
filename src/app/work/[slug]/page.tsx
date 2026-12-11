import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Barcode } from "@/components/Barcode";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const nextProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div style={{ paddingTop: 122 }}>
      <div className="wrap">
        <Link
          href="/work"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 14,
            fontWeight: 700,
            color: "var(--ink-2)",
            marginBottom: 32,
          }}
        >
          <ArrowLeft size={15} /> All work
        </Link>

        {/* Top Split: Title + Order Slip */}
        <div
          className="grid-services"
          style={{ alignItems: "start", marginBottom: 46 }}
        >
          <div>
            <div
              className="mono"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 10,
                fontSize: 11.5,
                letterSpacing: "0.08em",
                color: "var(--muted)",
                marginBottom: 16,
              }}
            >
              <span>NO. {project.num}</span>
              <span>·</span>
              {project.isConcept && (
                <>
                  <span
                    style={{
                      background: "var(--violet-soft)",
                      color: "var(--violet-deep)",
                      padding: "3px 9px",
                      borderRadius: 6,
                      fontWeight: 700,
                    }}
                  >
                    CONCEPT
                  </span>
                  <span>·</span>
                </>
              )}
              <span>{project.industry.toUpperCase()}</span>
            </div>

            <h1 className="display-h1" style={{ marginBottom: 16 }}>
              {project.title}
            </h1>

            <div
              style={{
                fontWeight: 700,
                fontSize: 19,
                color: "var(--ink)",
                marginBottom: 10,
              }}
            >
              {project.subtitle}
            </div>

            <p className="lede" style={{ fontSize: 17 }}>
              {project.shippedLine}
            </p>
          </div>

          {/* Right Order Receipt Slip */}
          <div className="receipt-wrap">
            <div className="receipt">
              <div style={{ textAlign: "center", fontWeight: 800, fontSize: 13.5, letterSpacing: "0.08em" }}>
                ORDER #{project.num}
              </div>

              <hr className="receipt-hr" />

              <div style={{ display: "grid", gap: 8, fontSize: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "74px 1fr", gap: 8 }}>
                  <span style={{ color: "var(--muted)" }}>{project.clientLabel}</span>
                  <strong>{project.clientName}</strong>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "74px 1fr", gap: 8 }}>
                  <span style={{ color: "var(--muted)" }}>Made</span>
                  <span>{project.made}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "74px 1fr", gap: 8 }}>
                  <span style={{ color: "var(--muted)" }}>Year</span>
                  <span>{project.year}</span>
                </div>
                {project.readyIn && (
                  <div style={{ display: "grid", gridTemplateColumns: "74px 1fr", gap: 8 }}>
                    <span style={{ color: "var(--muted)" }}>Timeline</span>
                    <span>{project.readyIn}</span>
                  </div>
                )}
              </div>

              <hr className="receipt-hr" />

              <div style={{ textAlign: "center", fontWeight: 700, fontSize: 12, marginBottom: 14 }}>
                ** SHIPPED **
              </div>

              <Link href="/contact" className="btn btn--sm" style={{ width: "100%", marginBottom: 14 }}>
                Build something like this <ChevronRight size={15} />
              </Link>

              <Barcode height={28} />
            </div>
          </div>
        </div>

        {/* Showcase Frame */}
        <div style={{ marginBottom: 56 }}>
          <ProjectMockup project={project} size="large" />
        </div>

        {/* At a glance 3-column breakdown */}
        <div style={{ marginBottom: 72 }}>
          <div className="plate" style={{ marginBottom: 18 }}>
            <b>CASE NOTES</b>
            <span>AT A GLANCE</span>
          </div>
          <div className="grid-3">
            {[
              { label: "01 BRIEF", text: project.brief },
              { label: "02 DIRECTION", text: project.direction },
              { label: "03 SHIPPED", text: project.outcome },
            ].map((block) => (
              <div
                key={block.label}
                style={{
                  background: "#ffffff",
                  borderRadius: 22,
                  padding: 28,
                  border: "1px solid rgba(20,20,20,0.07)",
                  boxShadow: "var(--sh-sm)",
                }}
              >
                <div className="mono" style={{ fontSize: 11, color: "var(--violet)", fontWeight: 700, marginBottom: 12 }}>
                  {block.label}
                </div>
                <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-2)" }}>
                  {block.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Website Check Banner */}
        <div className="dark-card" style={{ marginBottom: 72, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--lilac)", letterSpacing: "0.1em", marginBottom: 8 }}>
              FREE TOOL · 21 CHECKS
            </div>
            <h2 className="display-h3" style={{ color: "#ffffff", fontSize: "clamp(24px, 3vw, 34px)", marginBottom: 8 }}>
              Curious how your current website scores?
            </h2>
            <p style={{ margin: 0, color: "#a8a3b8", maxWidth: "48ch" }}>
              Paste your URL for an instant score out of 100, Google preview, and top fixes in 15 seconds.
            </p>
          </div>
          <Link href="/website-check" className="btn">
            Check my site <ArrowRight size={15} />
          </Link>
        </div>

        {/* More work */}
        <div>
          <h2 className="display-h3" style={{ marginBottom: 24 }}>
            More off the rail
          </h2>
          <div className="grid-3">
            {nextProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                style={{
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: 16,
                  border: "1px solid rgba(20,20,20,0.07)",
                  boxShadow: "var(--sh-sm)",
                }}
              >
                <ProjectMockup project={p} />
                <div style={{ paddingTop: 14 }}>
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                    PROJECT #{p.num} · {p.industry.toUpperCase()}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 19, marginTop: 4 }}>{p.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
