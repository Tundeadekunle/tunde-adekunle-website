"use client";

import React, { useState, useEffect } from "react";
import { Printer } from "lucide-react";
import { MonogramMark } from "./BrandLogo";
import { Barcode } from "./Barcode";
import { SITE } from "@/lib/data";

const TICKET_VARIANTS = [
  {
    items: [
      { label: "1 Strategy & sitemap", value: "incl." },
      { label: "1 UI design in Figma", value: "incl." },
      { label: "1 Next.js / Framer build", value: "incl." },
      { label: "1 CMS + handover video", value: "incl." },
      { label: "1 30 days of support", value: "FREE" },
    ],
    delivery: "3-6 WKS",
    revisions: "2 ROUNDS",
    returns: "YES",
  },
  {
    items: [
      { label: "1 Brand mark & palette", value: "incl." },
      { label: "1 Conversion copy polish", value: "incl." },
      { label: "1 Custom motion & SEO", value: "incl." },
      { label: "1 Mobile QA & speed", value: "incl." },
      { label: "1 30 days of support", value: "FREE" },
    ],
    delivery: "2-4 WKS",
    revisions: "2 ROUNDS",
    returns: "ALWAYS",
  },
  {
    items: [
      { label: "1 Product UX & flows", value: "incl." },
      { label: "1 Next.js + TypeScript", value: "incl." },
      { label: "1 Auth, DB & Stripe", value: "incl." },
      { label: "1 Weekly live staging", value: "incl." },
      { label: "1 30 days of support", value: "FREE" },
    ],
    delivery: "4-8 WKS",
    revisions: "ITERATIVE",
    returns: "100%",
  },
];

export function HeroTicketPrinter() {
  const [orderNo, setOrderNo] = useState(186);
  const [animKey, setAnimKey] = useState(0);
  const [timestamp, setTimestamp] = useState("11/12/26 12:55");

  useEffect(() => {
    const updateStamp = () => {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const yy = String(now.getFullYear()).slice(-2);
      const hh = String(now.getHours()).padStart(2, "0");
      const min = String(now.getMinutes()).padStart(2, "0");
      setTimestamp(`${dd}/${mm}/${yy} ${hh}:${min}`);
    };
    updateStamp();
  }, [orderNo]);

  const variant = TICKET_VARIANTS[(orderNo - 186) % TICKET_VARIANTS.length];

  const handlePrint = () => {
    setOrderNo((n) => n + 1);
    setAnimKey((k) => k + 1);
  };

  return (
    <div style={{ width: "100%", maxWidth: 390, marginInline: "auto" }}>
      {/* Printer Machine Head */}
      <div
        className="printer-head"
        onClick={handlePrint}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handlePrint();
          }
        }}
        aria-label="Tap to print a fresh project ticket"
        style={{ cursor: "pointer" }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div
            className="mono"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 11.5,
              letterSpacing: "0.1em",
              color: "#9f9bb0",
            }}
          >
            <span className="led-dot" />
            <span>{SITE.hardwareCode} · TICKET PRINTER</span>
          </div>

          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "linear-gradient(180deg, #866bff 0%, #7657ff 100%)",
              boxShadow: "0 0 0 4px rgba(118,87,255,0.22), inset 0 1px 0 rgba(255,255,255,0.3)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              flexShrink: 0,
            }}
          >
            <Printer size={18} />
          </span>
        </div>

        <div className="printer-slot" />
      </div>

      {/* Receipt Emerging From Slot */}
      <div
        style={{
          overflow: "hidden",
          marginTop: -6,
          paddingInline: 22,
          paddingBottom: 14,
        }}
      >
        <div key={animKey} className="receipt-wrap animate-print">
          <div className="receipt receipt--bottom-only" style={{ paddingTop: 22 }}>
            <div style={{ textAlign: "center", marginBottom: 14 }}>
              <div style={{ marginBottom: 4 }}>
                <MonogramMark size={26} color="#111111" />
              </div>
              <div style={{ fontWeight: 700, fontSize: 14.5, letterSpacing: "0.08em" }}>
                {SITE.fullName.toUpperCase()}
              </div>
              <div style={{ color: "var(--muted)", fontSize: 11.5, marginTop: 2 }}>
                Design · Build · Automate
              </div>
              <div style={{ color: "var(--muted)", fontSize: 11 }}>{SITE.locationShort}</div>
            </div>

            <hr className="receipt-hr" />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11.5,
                color: "var(--ink-2)",
              }}
            >
              <span>ORDER #{String(orderNo).padStart(4, "0")}</span>
              <span>{timestamp}</span>
            </div>

            <hr className="receipt-hr" />

            <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
              {variant.items.map((item) => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: item.value === "FREE" ? 700 : 500 }}>{item.value}</span>
                </div>
              ))}
            </div>

            <hr className="receipt-hr" />

            <div style={{ display: "grid", gap: 5, fontSize: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                <span>DELIVERY</span>
                <span>{variant.delivery}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                <span>REVISIONS</span>
                <span>{variant.revisions}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                <span>COMES BACK FOR MORE</span>
                <span>{variant.returns}</span>
              </div>
            </div>

            <hr className="receipt-hr" />

            <div style={{ textAlign: "center", fontWeight: 700, fontSize: 12, marginBottom: 12 }}>
              ** THANK YOU! **
            </div>

            <Barcode height={38} />
          </div>
        </div>
      </div>

      <div
        className="mono"
        style={{
          textAlign: "center",
          fontSize: 11,
          letterSpacing: "0.1em",
          color: "var(--muted)",
          marginTop: 4,
        }}
      >
        ↑ TAP THE PRINTER FOR A FRESH TICKET
      </div>
    </div>
  );
}
