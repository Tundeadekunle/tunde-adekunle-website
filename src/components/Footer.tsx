"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { BrandSignature } from "./BrandLogo";
import { SERVICES, SITE } from "@/lib/data";

export function Footer() {
  const [lagosTime, setLagosTime] = useState("12:00");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setLagosTime(formatted);
      } catch {
        setLagosTime("12:00");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer style={{ background: "var(--dark-foot)", color: "#f3f1f8", marginTop: 96, position: "relative" }}>
      <div className="awning awning--foot" aria-hidden="true" />

      <div className="wrap" style={{ paddingTop: 56, paddingBottom: 42 }}>
        {/* Top Row: Signature + Live Lagos Status Box */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 44,
          }}
        >
          <Link href="/" aria-label={SITE.fullName}>
            <BrandSignature dark compact />
          </Link>

          <div
            className="mono"
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              border: "1px solid rgba(169,147,255,0.28)",
              background: "rgba(118,87,255,0.06)",
              boxShadow: "0 0 30px -10px rgba(118,87,255,0.3)",
              fontSize: 11.5,
              lineHeight: 1.8,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#ffffff", fontWeight: 700 }}>
              <span className="led-dot" />
              OPEN · BOOKING NOW
            </div>
            <div style={{ color: "#9e9ab0" }}>
              MON TO SAT · LAGOS <strong style={{ color: "#ffffff" }}>{lagosTime}</strong> GMT+1
            </div>
            <div style={{ color: "#9e9ab0" }}>REPLIES IN UNDER 24H</div>
          </div>
        </div>

        {/* Big Headline + Email */}
        <div style={{ marginBottom: 60 }}>
          <h2
            className="display-h1"
            style={{
              fontSize: "clamp(42px, 6.4vw, 88px)",
              color: "#ffffff",
              marginBottom: 24,
            }}
          >
            Let&apos;s build <span className="accent-lilac">yours.</span>
          </h2>
          <a
            href={`mailto:${SITE.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontSize: "clamp(20px, 2.3vw, 30px)",
              fontWeight: 700,
              color: "#ffffff",
              paddingBottom: 10,
              borderBottom: "2px solid rgba(169,147,255,0.45)",
              transition: "border-color 0.2s ease",
            }}
          >
            {SITE.email}
            <ArrowUpRight size={22} color="#a993ff" />
          </a>
        </div>

        {/* 3 Link Columns */}
        <div
          className="grid-3"
          style={{
            paddingBottom: 48,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "#7f7a90",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              PAGES
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 11, fontSize: 15, color: "#d5d1e3" }}>
              {[
                { href: "/work", label: "Work" },
                { href: "/services", label: "Services" },
                { href: "/industries", label: "Industries" },
                { href: "/partners", label: "Partners" },
                { href: "/website-check", label: "Website check" },
                { href: "/about", label: "About" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} style={{ transition: "color 0.15s ease" }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "#7f7a90",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              SERVICES
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 11, fontSize: 15, color: "#d5d1e3" }}>
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`}>{svc.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "#7f7a90",
                textTransform: "uppercase",
                marginBottom: 18,
              }}
            >
              HIRE OR FOLLOW
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 11, fontSize: 15, color: "#d5d1e3" }}>
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    {s.label} <ArrowUpRight size={14} color="#8f8aa2" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          className="mono"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            paddingTop: 26,
            fontSize: 12.5,
            color: "#8b869b",
          }}
        >
          <span>© 2026 {SITE.fullName}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <Link href="/contact" style={{ color: "#d5d1e3" }}>
              Book a 30-min call
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{
                background: "transparent",
                border: "none",
                color: "#d5d1e3",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12.5,
              }}
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
