"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X, Search, Folder, Users } from "lucide-react";
import { BrandSignature } from "./BrandLogo";
import { SERVICES, SITE } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isServicesActive =
    pathname.startsWith("/services") ||
    pathname.startsWith("/industries") ||
    pathname.startsWith("/partners") ||
    pathname.startsWith("/website-check");

  return (
    <header className="nav-outer" ref={navRef}>
      <nav className="nav-bar" aria-label="Main navigation">
        <Link href="/" aria-label={`${SITE.fullName} Home`} style={{ display: "inline-flex", alignItems: "center" }}>
          <BrandSignature />
        </Link>

        {/* Desktop Links */}
        <div className="nav-links nav-desktop-only">
          <button
            type="button"
            className={`nav-link ${isServicesActive || megaOpen ? "nav-link--active" : ""}`}
            onClick={() => setMegaOpen((v) => !v)}
            aria-expanded={megaOpen}
          >
            Services
            <ChevronDown
              size={15}
              style={{
                transform: megaOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.18s ease",
              }}
            />
          </button>
          <Link
            href="/work"
            className={`nav-link ${pathname.startsWith("/work") ? "nav-link--active" : ""}`}
          >
            Work
          </Link>
          <Link
            href="/about"
            className={`nav-link ${pathname === "/about" ? "nav-link--active" : ""}`}
          >
            About
          </Link>
          <Link
            href="/blog"
            className={`nav-link ${pathname.startsWith("/blog") ? "nav-link--active" : ""}`}
          >
            Blog
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="nav-desktop-only" style={{ alignItems: "center", gap: 10 }}>
          <Link href="/contact" className="btn btn--sm">
            Start a project
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="nav-mobile-only" style={{ alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              background: "#111114",
              color: "#ffffff",
              border: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Desktop Services Mega-Dropdown */}
      {megaOpen && (
        <div
          className="animate-mega"
          style={{
            pointerEvents: "auto",
            maxWidth: 880,
            margin: "12px auto 0",
            background: "#ffffff",
            borderRadius: 28,
            padding: 16,
            border: "1px solid rgba(20,20,20,0.08)",
            boxShadow: "0 28px 60px -18px rgba(17,15,30,0.24)",
            display: "grid",
            gridTemplateColumns: "1.45fr 0.85fr",
            gap: 16,
          }}
        >
          {/* Left column */}
          <div style={{ padding: "12px 14px 10px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                WHAT I BUILD
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px 24px",
                }}
              >
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "8px 10px",
                      borderRadius: 12,
                      transition: "background 0.14s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <span style={{ fontWeight: 700, fontSize: 14.5, color: "var(--ink)" }}>
                      {svc.name}
                    </span>
                    <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)", whiteSpace: "nowrap" }}>
                      {svc.priceLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 20,
                paddingTop: 18,
                marginTop: 14,
                borderTop: "1px solid rgba(20,20,20,0.07)",
                fontSize: 13.5,
                fontWeight: 700,
                color: "var(--violet-deep)",
              }}
            >
              <Link href="/services" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                All services and prices <ArrowRight size={13} />
              </Link>
              <Link href="/industries" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                By industry <ArrowRight size={13} />
              </Link>
              <Link href="/partners" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                For agencies <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right Promo Card */}
          <div
            style={{
              background:
                "radial-gradient(circle at 85% 92%, rgba(118,87,255,0.45), transparent 55%), #111016",
              borderRadius: 20,
              padding: "22px 22px 20px",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div>
              <div
                className="mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  color: "#c8c4d6",
                  marginBottom: 14,
                }}
              >
                <span className="led-dot" />
                FREE TOOL
              </div>
              <div
                className="display-h3"
                style={{ fontSize: 23, color: "#ffffff", marginBottom: 10 }}
              >
                How does your website score?
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#b6b2c4" }}>
                21 checks, your Google preview and the fixes worth most. 15 seconds, no sign-up.
              </p>
            </div>
            <div>
              <Link href="/website-check" className="btn btn--sm">
                Check my site <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="animate-mega nav-mobile-only"
          style={{
            pointerEvents: "auto",
            marginTop: 10,
            background: "#ffffff",
            borderRadius: 26,
            padding: 20,
            border: "1px solid rgba(20,20,20,0.08)",
            boxShadow: "0 24px 50px -16px rgba(17,15,30,0.28)",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { href: "/services", label: "Services" },
              { href: "/work", label: "Work" },
              { href: "/about", label: "About" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact" },
            ].map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  fontFamily: "var(--f-display)",
                  fontWeight: 800,
                  fontSize: 28,
                  letterSpacing: "-0.02em",
                  padding: "10px 4px",
                  borderBottom: idx < 4 ? "1px solid rgba(20,20,20,0.08)" : "none",
                  color: pathname === item.href ? "var(--violet)" : "var(--ink)",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Link
              href="/website-check"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 16px",
                borderRadius: 14,
                background: "var(--violet-soft)",
                color: "var(--violet-deep)",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <Search size={16} /> Free website check
            </Link>
            <Link
              href="/industries"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 16px",
                borderRadius: 14,
                background: "var(--violet-soft)",
                color: "var(--violet-deep)",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <Folder size={16} /> By industry
            </Link>
            <Link
              href="/partners"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 16px",
                borderRadius: 14,
                background: "var(--violet-soft)",
                color: "var(--violet-deep)",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              <Users size={16} /> For agencies
            </Link>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 4 }}>
            {SITE.socials.map((s) => (
              <a
                key={s.short}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "var(--bg)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
