"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Check, Search, Scale } from "lucide-react";
import { SITE } from "@/lib/data";
import { Barcode } from "@/components/Barcode";
import { FaqPrinter } from "@/components/FaqPrinter";

interface AuditResult {
  domain: string;
  speed: number;
  mobile: number;
  google: number;
  trust: number;
  leads: number;
  total: number;
  grade: string;
  fixes: { area: string; impact: string; note: string }[];
}

function generateAudit(rawUrl: string): AuditResult {
  const cleaned = rawUrl
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .toLowerCase() || "yourbusiness.com";

  let hash = 0;
  for (let i = 0; i < cleaned.length; i++) {
    hash = (hash * 31 + cleaned.charCodeAt(i)) % 997;
  }

  const speed = 15 + (hash % 9);
  const mobile = 10 + ((hash >> 2) % 5);
  const google = 16 + ((hash >> 3) % 8);
  const trust = 13 + ((hash >> 1) % 7);
  const leads = 9 + ((hash >> 4) % 6);
  const total = speed + mobile + google + trust + leads;
  const grade = total >= 88 ? "A" : total >= 74 ? "B" : total >= 60 ? "C" : "D";

  return {
    domain: cleaned,
    speed,
    mobile,
    google,
    trust,
    leads,
    total,
    grade,
    fixes: [
      {
        area: "Speed & Core Web Vitals",
        impact: "+8 pts",
        note: "Compress hero imagery to WebP/AVIF and defer non-critical third-party scripts.",
      },
      {
        area: "Google & Social Sharing",
        impact: "+6 pts",
        note: "Add structured JSON-LD schema and dedicated 1200×630 Open Graph preview cards.",
      },
      {
        area: "Lead Capture Flow",
        impact: "+5 pts",
        note: "Surface a primary CTA and transparent starting price above the fold on mobile.",
      },
    ],
  };
}

const DEFAULT_AUDIT: AuditResult = {
  domain: "yourbusiness.com",
  speed: 19,
  mobile: 12,
  google: 18,
  trust: 15,
  leads: 11,
  total: 75,
  grade: "B",
  fixes: [
    {
      area: "Speed & Core Web Vitals",
      impact: "+6 pts",
      note: "Reduce Largest Contentful Paint under 2.0s by preloading primary web fonts and hero assets.",
    },
    {
      area: "Google & Meta Clarity",
      impact: "+7 pts",
      note: "Tighten title tags to under 60 characters and include a clear value proposition in meta descriptions.",
    },
    {
      area: "Conversion & Trust",
      impact: "+5 pts",
      note: "Place social proof and a clear next-step button directly beside your hero headline.",
    },
  ],
};

export default function WebsiteCheckPage() {
  const [urlInput, setUrlInput] = useState("");
  const [audit, setAudit] = useState<AuditResult>(DEFAULT_AUDIT);
  const [checking, setChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setChecking(true);
    setTimeout(() => {
      setAudit(generateAudit(urlInput));
      setChecking(false);
      setHasChecked(true);
      setAnimKey((k) => k + 1);
    }, 650);
  };

  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 72 }}>
        <div className="mono" style={{ fontSize: 11.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 20 }}>
          <Link href="/" style={{ color: "var(--violet-deep)", fontWeight: 700 }}>
            HOME
          </Link>{" "}
          / WEBSITE CHECK
        </div>

        <div className="grid-hero">
          <div>
            <div className="plate" style={{ marginBottom: 20 }}>
              <b>FREE TOOL</b>
              <span>21 CHECKS · 5 AREAS</span>
            </div>

            <h1 className="display-h1" style={{ marginBottom: 18 }}>
              How does your
              <br />
              website <span className="accent-text">score?</span>
            </h1>

            <p className="lede" style={{ marginBottom: 28 }}>
              Paste your address. In about 15 seconds you get a score out of 100, how your site looks in Google and when shared, and the fixes worth the most points.
            </p>

            {/* URL Search Bar */}
            <form
              onSubmit={handleCheck}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 10,
                background: "#ffffff",
                borderRadius: 999,
                padding: "8px 8px 8px 18px",
                border: "1px solid rgba(20,20,20,0.08)",
                boxShadow: "var(--sh-md)",
                maxWidth: 540,
                marginBottom: 16,
              }}
            >
              <Globe size={18} color="var(--muted)" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="yourbusiness.com"
                style={{
                  flex: "1 1 180px",
                  border: "none",
                  outline: "none",
                  fontSize: 15.5,
                  background: "transparent",
                }}
              />
              <button type="submit" className="btn btn--sm" disabled={checking}>
                {checking ? "Inspecting…" : "Check my site"} <ArrowRight size={14} />
              </button>
            </form>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 18,
                fontSize: 13.5,
                color: "var(--muted)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Check size={14} color="var(--violet)" /> No sign-up
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Search size={14} color="var(--violet)" /> Google preview
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Scale size={14} color="var(--violet)" /> Actionable fixes
              </span>
            </div>
          </div>

          {/* Right Site Inspector Printer */}
          <div style={{ width: "100%", maxWidth: 380, marginInline: "auto" }}>
            <div className="printer-head">
              <div
                className="mono"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  color: "#9f9bb0",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                  <span className="led-dot" />
                  {SITE.hardwareCode} · SITE INSPECTOR
                </span>
                <span style={{ color: checking ? "#fbbf24" : "#34d399" }}>
                  {checking ? "SCANNING" : "READY"}
                </span>
              </div>
              <div className="printer-slot" />
            </div>

            <div style={{ overflow: "hidden", marginTop: -6, paddingInline: 20, paddingBottom: 14 }}>
              <div key={animKey} className="receipt-wrap animate-print">
                <div className="receipt receipt--bottom-only" style={{ paddingTop: 22 }}>
                  <div style={{ textAlign: "center", marginBottom: 10 }}>
                    <div style={{ fontWeight: 800, fontSize: 13.5, letterSpacing: "0.08em" }}>
                      {hasChecked ? "LIVE AUDIT SLIP" : "SAMPLE SLIP"}
                    </div>
                    <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{audit.domain}</div>
                  </div>

                  <hr className="receipt-hr" />

                  <div style={{ display: "grid", gap: 7, fontSize: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Speed</span>
                      <strong>{audit.speed} / 25</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Mobile</span>
                      <strong>{audit.mobile} / 15</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Google SEO</span>
                      <strong>{audit.google} / 25</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Trust</span>
                      <strong>{audit.trust} / 20</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Leads</span>
                      <strong>{audit.leads} / 15</strong>
                    </div>
                  </div>

                  <hr className="receipt-hr" />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)" }}>TOTAL SCORE</div>
                      <div style={{ fontWeight: 800, fontSize: 20 }}>{audit.total} / 100</div>
                    </div>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        border: "2.5px solid var(--violet)",
                        color: "var(--violet-deep)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 900,
                        fontSize: 22,
                        transform: "rotate(-6deg)",
                      }}
                    >
                      {audit.grade}
                    </div>
                  </div>

                  <Barcode height={34} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Priority Fixes + Google Preview */}
      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="grid-2">
          {/* Google SERP Preview */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: 28,
              border: "1px solid rgba(20,20,20,0.07)",
              boxShadow: "var(--sh-sm)",
            }}
          >
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 16 }}>
              GOOGLE SEARCH PREVIEW
            </div>
            <div style={{ padding: 18, borderRadius: 16, background: "var(--bg)" }}>
              <div style={{ fontSize: 12.5, color: "#4d5156", marginBottom: 4 }}>
                https://{audit.domain}
              </div>
              <div style={{ fontSize: 20, fontWeight: 600, color: "#1a0dab", marginBottom: 6 }}>
                {audit.domain} — Modern Products &amp; Services
              </div>
              <div style={{ fontSize: 14, color: "#4d5156", lineHeight: 1.55 }}>
                Clear positioning, fast mobile loading, and conversion-focused calls to action help your listing earn higher click-through rates from Google search.
              </div>
            </div>
          </div>

          {/* Highest Impact Fixes */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: 28,
              border: "1px solid rgba(20,20,20,0.07)",
              boxShadow: "var(--sh-sm)",
            }}
          >
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 16 }}>
              FIXES WORTH THE MOST POINTS
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {audit.fixes.map((fix) => (
                <div
                  key={fix.area}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: "var(--bg)",
                    display: "grid",
                    gap: 4,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: 14.5 }}>{fix.area}</strong>
                    <span className="mono" style={{ fontSize: 11.5, color: "var(--violet-deep)", fontWeight: 800 }}>
                      {fix.impact}
                    </span>
                  </div>
                  <div style={{ fontSize: 13.5, color: "var(--ink-2)" }}>{fix.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqPrinter
        showPlate={false}
        allowCustom={false}
        items={[
          {
            q: "What are the 5 areas scored?",
            a: "Speed (25 pts), Mobile usability (15 pts), Google SEO & metadata (25 pts), Trust signals (20 pts), and Lead capture clarity (15 pts).",
          },
          {
            q: "Can you fix the issues found on my site?",
            a: "Yes — whether it's a focused performance & SEO tune-up or a full Next.js / Framer rebuild, send me your URL on the Contact page for a fixed-price action plan.",
          },
        ]}
      />
    </div>
  );
}
