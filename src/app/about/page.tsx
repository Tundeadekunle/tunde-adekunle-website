import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";
import { LanyardBadge } from "@/components/LanyardBadge";
import { StampOrderForm } from "@/components/StampOrderForm";

const STAMPS = [
  { label: "NEXT.JS EXPERT", color: "var(--violet)", rotate: -2.5 },
  { label: "QUICK RESPONDER", color: "#111114", rotate: 2 },
  { label: "CODE + NO-CODE", color: "var(--violet-deep)", rotate: -1.8 },
  { label: "WORLDWIDE", color: "#111114", rotate: 2.8 },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "One person, start to finish",
    body: "You never get handed off from a sales lead to a junior contractor. The person on the kickoff call is the person designing your Figma and writing every line of production code.",
  },
  {
    num: "02",
    title: "Fixed price before we start",
    body: "No vague hourly estimates or surprise scope creep. You know the exact investment, deliverables, and launch date on day one.",
  },
  {
    num: "03",
    title: "Design that actually ships fast",
    body: "I design with browser physics, Core Web Vitals, and responsive breakpoints in mind — so the live site feels even better than the mockup.",
  },
  {
    num: "04",
    title: "Async clarity over endless calls",
    body: "Short Loom walkthroughs, live staging URLs, and under-24-hour replies keep momentum high across Lagos, London, New York, and San Francisco.",
  },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 126 }}>
      {/* Hero with Draggable ID Badge */}
      <section className="wrap" style={{ marginBottom: 80 }}>
        <div className="grid-about">
          <LanyardBadge />

          <div>
            <div className="plate" style={{ marginBottom: 20 }}>
              <b>ABOUT</b>
              <span>{SITE.fullName.toUpperCase()}</span>
            </div>

            <h1 className="display-h1" style={{ marginBottom: 20 }}>
              Hi, I&apos;m {SITE.firstName}.
              <br />
              <span className="accent-text">I design,</span>
              <br />
              <span className="accent-text">build &amp; ship.</span>
            </h1>

            <p className="lede" style={{ marginBottom: 18 }}>
              Web designer and developer in {SITE.location}. I design and build fast, conversion-focused websites, web apps and brands for founders worldwide.
            </p>

            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "var(--ink-2)", maxWidth: "60ch", margin: "0 0 28px" }}>
              I&apos;m {SITE.fullName}, a designer and engineer based in Lagos. I create interactive, high-performance websites with visually engaging, conversion-driven design, and I take the whole build: brand, website, CMS, ecommerce and the automations behind it. Working across Next.js, React, Framer, and Webflow, I&apos;ve shipped sites for SaaS startups, fintech and real-estate brands, studios, fashion labels, and agencies.
            </p>

            {/* 4 Tilted Stamp Badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 28 }}>
              {STAMPS.map((st) => (
                <span
                  key={st.label}
                  className="mono"
                  style={{
                    padding: "8px 16px",
                    borderRadius: 10,
                    border: `2px solid ${st.color}`,
                    color: st.color,
                    fontSize: 11.5,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    transform: `rotate(${st.rotate}deg)`,
                    display: "inline-block",
                    background: "#ffffff",
                  }}
                >
                  {st.label}
                </span>
              ))}
            </div>

            {/* Social Strip */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted)" }}>
                FIND ME ELSEWHERE
              </span>
              {SITE.socials.map((s) => (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontWeight: 700, fontSize: 14.5, color: "var(--ink)" }}
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Blocks */}
      <section className="wrap" style={{ marginBottom: 80 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 18,
          }}
        >
          {[
            { num: "36+", title: "Projects shipped", sub: "Across 9+ industries worldwide" },
            { num: "7", title: "Core services", sub: "From brand mark to full-stack web apps" },
            { num: "24h", title: "Max reply time", sub: "Clear async updates Mon to Sat" },
            { num: "30 days", title: "Free support", sub: "Included after every single launch" },
          ].map((kpi) => (
            <div
              key={kpi.title}
              style={{
                background: "#ffffff",
                borderRadius: 22,
                padding: 26,
                border: "1px solid rgba(20,20,20,0.07)",
                boxShadow: "var(--sh-sm)",
              }}
            >
              <div className="display-h2" style={{ color: "var(--violet)", marginBottom: 8 }}>
                {kpi.num}
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{kpi.title}</div>
              <div style={{ fontSize: 13.5, color: "var(--muted)" }}>{kpi.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 01 How I Work */}
      <section className="wrap" style={{ marginBottom: 56 }}>
        <div className="plate" style={{ marginBottom: 18 }}>
          <b>01</b>
          <span>HOW I WORK</span>
        </div>
        <h2 className="display-h2" style={{ marginBottom: 32 }}>
          Built for founders who <span className="accent-text">value speed.</span>
        </h2>

        <div className="grid-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p.num}
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: 30,
                border: "1px solid rgba(20,20,20,0.07)",
                boxShadow: "var(--sh-sm)",
              }}
            >
              <div className="mono" style={{ fontSize: 12, fontWeight: 800, color: "var(--violet)", marginBottom: 12 }}>
                {p.num}
              </div>
              <h3 className="display-h3" style={{ fontSize: 23, marginBottom: 10 }}>
                {p.title}
              </h3>
              <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-2)" }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <Link href="/work" className="btn btn--paper">
            See everything I&apos;ve shipped <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <StampOrderForm />
    </div>
  );
}
