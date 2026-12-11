import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BLOG_POSTS, MARQUEE_ITEMS, REVIEWS, SITE } from "@/lib/data";
import { HeroTicketPrinter } from "@/components/HeroTicketPrinter";
import { ServicesMenuSection } from "@/components/ServicesMenuSection";
import { WorkRailSection } from "@/components/WorkRailSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { BrandBoardSection } from "@/components/BrandBoardSection";
import { ProcessSection } from "@/components/ProcessSection";
import { LanyardBadge } from "@/components/LanyardBadge";
import { BlogCardCover } from "@/components/BlogCardCover";
import { FaqPrinter } from "@/components/FaqPrinter";
import { StampOrderForm } from "@/components/StampOrderForm";

const HERO_AVATARS = [
  { initials: "AJ", bg: "#2e4057" },
  { initials: "CW", bg: "#1d4ed8" },
  { initials: "NG", bg: "#4c1d95" },
  { initials: "SR", bg: "#0f766e" },
  { initials: "LK", bg: "#b45309" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO + SCALLOPED AWNING */}
      <section style={{ position: "relative", paddingBottom: 72 }}>
        <div className="awning" aria-hidden="true" />

        <div className="wrap" style={{ paddingTop: "clamp(48px, 6.5vw, 84px)" }}>
          <div className="grid-hero">
            {/* Left Copy */}
            <div>
              <div className="plate" style={{ marginBottom: 24 }}>
                <b>{SITE.role}</b>
                <span>{SITE.roleSub}</span>
              </div>

              <h1 className="display-h1" style={{ marginBottom: 24 }}>
                <span style={{ display: "block" }}>Websites, brands</span>
                <span style={{ display: "block" }}>&amp; apps, designed,</span>
                <span className="accent-text" style={{ display: "block" }}>
                  built and launched.
                </span>
              </h1>

              <p className="lede" style={{ marginBottom: 30 }}>
                I&apos;m {SITE.firstName}, a web designer and developer in {SITE.location}. Tell me what you need. I design it, build it and ship it for founders worldwide. One person from the first call to launch day.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 34 }}>
                <Link href="/contact" className="btn">
                  Start a project <ArrowRight size={16} />
                </Link>
                <a href="#services" className="btn btn--paper">
                  See services
                </a>
              </div>

              {/* Client Avatars Trust Strip */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {HERO_AVATARS.map((av, idx) => (
                    <span
                      key={av.initials}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: av.bg,
                        color: "#ffffff",
                        border: "2.5px solid var(--bg)",
                        marginLeft: idx === 0 ? 0 : -10,
                        fontSize: 11.5,
                        fontWeight: 800,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {av.initials}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.45, color: "var(--ink-2)" }}>
                  <div>
                    Trusted by startups &amp; agencies like <strong>IDEO</strong>,{" "}
                    <strong>StudioDuo</strong>, <strong>IDS</strong>, <strong>Swiftlyr</strong> and more
                  </div>
                  <div style={{ color: "var(--muted)" }}>
                    Hire me directly or on{" "}
                    <a
                      href={SITE.socials[3].href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "var(--ink)", fontWeight: 700, textDecoration: "underline" }}
                    >
                      Upwork
                    </a>{" "}
                    ·{" "}
                    <a
                      href={SITE.socials[2].href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "var(--ink)", fontWeight: 700, textDecoration: "underline" }}
                    >
                      Contra
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Ticket Printer */}
            <div>
              <HeroTicketPrinter />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE TICKER BAND */}
      <div
        className="marquee-wrap"
        style={{
          background: "#111114",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          height: 62,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          className="mono"
          style={{
            background: "var(--violet)",
            color: "#ffffff",
            height: "100%",
            padding: "0 22px",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.1em",
            whiteSpace: "nowrap",
            zIndex: 3,
            flexShrink: 0,
          }}
        >
          <span className="led-dot" style={{ width: 8, height: 8 }} />
          WHAT I BUILD
        </div>

        <div style={{ overflow: "hidden", flex: 1 }}>
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 24,
                  paddingRight: 24,
                  fontFamily: "var(--f-display)",
                  fontWeight: 700,
                  fontSize: 17.5,
                  letterSpacing: "-0.01em",
                  color: "#f2f0f8",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{item}</span>
                <span style={{ color: "var(--lilac)", fontSize: 10 }}>●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 01 SERVICES & LIVE QUOTE RECEIPT */}
      <ServicesMenuSection />

      {/* 4. 02 SELECTED WORK HORIZONTAL RAIL */}
      <WorkRailSection />

      {/* 5. 03 INDUSTRIES RECEIPT MATRIX */}
      <IndustriesSection />

      {/* 6. 04 BRAND + WEBSITE DARK SHOWCASE */}
      <BrandBoardSection />

      {/* 7. 05 PROCESS 5-STEP TIMELINE */}
      <ProcessSection />

      {/* 8. 06 ABOUT / DRAGGABLE LANYARD ID BADGE */}
      <section style={{ paddingBlock: "56px 84px" }}>
        <div className="wrap">
          <div className="grid-about">
            <LanyardBadge />

            <div>
              <div className="plate" style={{ marginBottom: 20 }}>
                <b>06</b>
                <span>ABOUT {SITE.fullName.toUpperCase()}</span>
              </div>

              <h2 className="display-h2" style={{ marginBottom: 18 }}>
                Hi, I&apos;m {SITE.firstName}.
                <br />
                <span className="accent-text">I design, build &amp; ship.</span>
              </h2>

              <p className="lede" style={{ marginBottom: 18 }}>
                I&apos;m a creative developer based in {SITE.location}. I pair sharp visual craft with production engineering — taking projects from initial brand mark and Figma layout straight to deployed Next.js, Framer, Webflow, or Shopify builds.
              </p>

              <p style={{ color: "var(--ink-2)", fontSize: 16, lineHeight: 1.7, maxWidth: "56ch", margin: "0 0 28px" }}>
                Founders and agencies work with me because they get one dedicated person who understands positioning, builds crisp interfaces, and ships fast without handoff headaches.
              </p>

              {/* 4 KPI Metrics */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(115px, 1fr))",
                  gap: 14,
                  marginBottom: 28,
                }}
              >
                {[
                  { value: "36+", label: "Projects shipped" },
                  { value: "15+", label: "Global startups" },
                  { value: "< 24h", label: "Avg reply time" },
                  { value: "30 days", label: "Free support" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: "16px 14px",
                      border: "1px solid rgba(20,20,20,0.07)",
                      boxShadow: "var(--sh-sm)",
                    }}
                  >
                    <div className="display-h3" style={{ fontSize: 26, color: "var(--ink)" }}>
                      {stat.value}
                    </div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--muted)", marginTop: 4 }}>
                      {stat.label.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <Link href="/about" className="btn btn--paper">
                  More about me <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="btn">
                  Start a project <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 07 REVIEWS — PERFORATED COMMENT CARDS */}
      <section style={{ paddingBlock: "48px 80px" }}>
        <div className="wrap">
          <div style={{ marginBottom: 40 }}>
            <div className="plate" style={{ marginBottom: 18 }}>
              <b>07</b>
              <span>REVIEWS</span>
            </div>
            <h2 className="display-h2">
              Stamped by <span className="accent-text">clients.</span>
            </h2>
          </div>

          <div className="grid-3">
            {REVIEWS.map((rev) => (
              <article
                key={rev.num}
                className="perf-card"
                style={{
                  padding: "28px 24px 24px",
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
                      fontSize: 10.5,
                      letterSpacing: "0.1em",
                      color: "var(--muted)",
                      paddingBottom: 12,
                      borderBottom: "1px dashed rgba(20,20,20,0.14)",
                      marginBottom: 16,
                    }}
                  >
                    <span>COMMENT CARD</span>
                    <span>NO. {rev.num}</span>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--f-display)",
                      fontWeight: 800,
                      fontSize: 19,
                      marginBottom: 10,
                    }}
                  >
                    How did we do?
                  </div>

                  {/* Rating Checkboxes */}
                  <div
                    className="mono"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontSize: 10.5,
                      color: "var(--muted)",
                      marginBottom: 18,
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 13, height: 13, borderRadius: 3, border: "1px solid #c5c1d0" }} />
                      OKAY
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 13, height: 13, borderRadius: 3, border: "1px solid #c5c1d0" }} />
                      GOOD
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--ink)", fontWeight: 800 }}>
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 4,
                          background: "var(--violet)",
                          color: "#ffffff",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                      EXCELLENT
                    </span>
                  </div>

                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: "var(--ink-2)" }}>
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    paddingTop: 16,
                    borderTop: "1px solid rgba(20,20,20,0.07)",
                  }}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: rev.avatarBg,
                      color: "#ffffff",
                      fontWeight: 800,
                      fontSize: 13,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {rev.initials}
                  </span>
                  <div style={{ fontSize: 13 }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span className="mono" style={{ fontSize: 10, color: "var(--muted)", width: 34 }}>
                        NAME
                      </span>
                      <strong>{rev.name}</strong>
                    </div>
                    <div style={{ display: "flex", gap: 8, color: "var(--ink-2)" }}>
                      <span className="mono" style={{ fontSize: 10, color: "var(--muted)", width: 34 }}>
                        FROM
                      </span>
                      <span>{rev.role}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. 08 FROM THE BLOG */}
      <section style={{ paddingBlock: "56px 56px" }}>
        <div className="wrap">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 24,
              marginBottom: 40,
            }}
          >
            <div>
              <div className="plate" style={{ marginBottom: 18 }}>
                <b>08</b>
                <span>FROM THE BLOG</span>
              </div>
              <h2 className="display-h2">
                Guides before
                <br />
                <span className="accent-text">you build</span>.
              </h2>
            </div>

            <div>
              <p className="lede" style={{ maxWidth: "36ch", fontSize: 16, marginBottom: 14 }}>
                Costs, platforms, timelines and SEO, answered from real projects.
              </p>
              <Link
                href="/blog"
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
                All articles <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="grid-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{
                  background: "#ffffff",
                  borderRadius: 24,
                  padding: 14,
                  border: "1px solid rgba(20,20,20,0.06)",
                  boxShadow: "var(--sh-md)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div>
                  <BlogCardCover post={post} />

                  <div style={{ padding: "16px 8px 4px" }}>
                    <div
                      className="mono"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 10.5,
                        letterSpacing: "0.08em",
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ color: "var(--violet)", fontWeight: 700 }}>
                        {post.category.toUpperCase()}
                      </span>
                      <span style={{ color: "var(--muted)" }}>{post.readTime}</span>
                    </div>

                    <h3
                      className="display-h3"
                      style={{ fontSize: 20, lineHeight: 1.2, marginBottom: 10, color: "var(--ink)" }}
                    >
                      {post.title}
                    </h3>

                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)" }}>
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div
                  className="mono"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 8px 4px",
                    borderTop: "1px solid rgba(20,20,20,0.06)",
                    fontSize: 11,
                    color: "var(--muted)",
                  }}
                >
                  <span>{post.date}</span>
                  <span style={{ color: "var(--ink)", fontWeight: 700 }}>READ →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. 09 FAQ INTERACTIVE PRINTER */}
      <FaqPrinter />

      {/* 12. 10 STAMP ORDER FORM CTA */}
      <StampOrderForm />
    </>
  );
}
