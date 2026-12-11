"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME_FAQS, FAQ_PROMPTS, answerCustomFaq } from "@/lib/data";
import { MonogramMark } from "./BrandLogo";
import { Barcode } from "./Barcode";

interface FaqItem {
  code?: string;
  q: string;
  a: string;
}

export function FaqPrinter({
  items = HOME_FAQS,
  sectionNum = "09",
  showPlate = true,
  allowCustom = true,
}: {
  items?: FaqItem[];
  sectionNum?: string;
  showPlate?: boolean;
  allowCustom?: boolean;
}) {
  const normalized = items.map((item, idx) => ({
    code: item.code || `Q-0${idx + 1}`,
    q: item.q,
    a: item.a,
  }));

  const [activeCode, setActiveCode] = useState(normalized[0]?.code || "Q-01");
  const [activeQ, setActiveQ] = useState(normalized[0]?.q || "");
  const [activeA, setActiveA] = useState(normalized[0]?.a || "");
  const [customInput, setCustomInput] = useState("");
  const [animKey, setAnimKey] = useState(0);

  const selectFaq = (code: string, q: string, a: string) => {
    setActiveCode(code);
    setActiveQ(q);
    setActiveA(a);
    setAnimKey((k) => k + 1);
  };

  const askCustom = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const customCode = `Q-0${normalized.length + 1}`;
    setActiveCode(customCode);
    setActiveQ(trimmed);
    setActiveA(answerCustomFaq(trimmed));
    setCustomInput("");
    setAnimKey((k) => k + 1);
  };

  return (
    <section style={{ paddingBlock: "76px 64px" }}>
      <div className="wrap">
        {/* Heading Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 42,
          }}
        >
          <div>
            {showPlate && (
              <div className="plate" style={{ marginBottom: 18 }}>
                <b>{sectionNum}</b>
                <span>FAQ</span>
              </div>
            )}
            <h2 className="display-h2">
              Take a number.
              <br />
              <span className="accent-text">Get an answer.</span>
            </h2>
          </div>

          <p className="lede" style={{ maxWidth: "42ch", fontSize: 16 }}>
            Pull a ticket for the question on your mind and the answer prints right away.
            {allowCustom
              ? ` Don't see yours? Type it into Q-0${normalized.length + 1} and the printer will answer from what it knows about me.`
              : ""}
          </p>
        </div>

        {/* 2-Column Interactive Printer */}
        <div className="grid-faq">
          {/* Left Ticket Dispenser */}
          <div>
            <div className="faq-dispenser-top">
              <span>PLEASE TAKE A NUMBER</span>
              <span
                style={{
                  width: 34,
                  height: 7,
                  borderRadius: 999,
                  background: "rgba(0,0,0,0.22)",
                }}
              />
            </div>

            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
              {normalized.map((item) => {
                const isActive = activeCode === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`faq-ticket-btn ${isActive ? "faq-ticket-btn--active" : ""}`}
                    onClick={() => selectFaq(item.code, item.q, item.a)}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: isActive ? "#a993ff" : "var(--violet)",
                        borderRight: isActive
                          ? "1px dashed rgba(255,255,255,0.2)"
                          : "1px dashed rgba(20,20,20,0.16)",
                        paddingRight: 12,
                      }}
                    >
                      {item.code}
                    </span>

                    <span style={{ fontWeight: 700, fontSize: 15.5 }}>{item.q}</span>

                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: isActive ? "var(--violet)" : "var(--bg)",
                        color: isActive ? "#ffffff" : "var(--ink)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isActive ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
                    </span>
                  </button>
                );
              })}
            </div>

            {allowCustom && (
              <div
                style={{
                  marginTop: 18,
                  padding: 18,
                  borderRadius: 20,
                  border: "1.5px dashed rgba(20,20,20,0.16)",
                  background: "rgba(255,255,255,0.55)",
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.1em",
                    color: "var(--muted)",
                    marginBottom: 10,
                  }}
                >
                  Q-0{normalized.length + 1} · ASK YOUR OWN
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    askCustom(customInput);
                  }}
                  style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
                >
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Ask anything about working with me..."
                    style={{
                      flex: "1 1 220px",
                      height: 44,
                      borderRadius: 12,
                      border: "1px solid rgba(20,20,20,0.1)",
                      background: "#ffffff",
                      padding: "0 14px",
                      fontSize: 14.5,
                      outline: "none",
                    }}
                  />
                  <button type="submit" className="btn btn--sm">
                    Ask <ArrowRight size={14} />
                  </button>
                </form>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 12 }}>
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--muted)" }}>
                    TRY
                  </span>
                  {FAQ_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => askCustom(prompt)}
                      style={{
                        border: "1px solid rgba(20,20,20,0.08)",
                        background: "#ffffff",
                        borderRadius: 999,
                        padding: "5px 12px",
                        fontSize: 12.5,
                        fontWeight: 500,
                        color: "var(--ink-2)",
                        cursor: "pointer",
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right LED Now Serving + Answer Printer */}
          <div style={{ position: "sticky", top: 96 }}>
            <div className="now-serving" style={{ marginBottom: 14 }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "#9c97b0" }}>
                NOW SERVING
              </span>
              <span className="now-serving-num">{activeCode}</span>
            </div>

            <div className="printer-head" style={{ padding: "14px 18px 12px" }}>
              <div
                className="mono"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  color: "#9f9bb0",
                }}
              >
                <span className="led-dot" />
                ANSWER PRINTER
              </div>
              <div className="printer-slot" />
            </div>

            <div style={{ overflow: "hidden", marginTop: -6, paddingInline: 20, paddingBottom: 12 }}>
              <div key={animKey} className="receipt-wrap animate-print">
                <div className="receipt receipt--bottom-only" style={{ paddingTop: 20 }}>
                  <div style={{ textAlign: "center", marginBottom: 8 }}>
                    <MonogramMark size={24} />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      color: "var(--muted)",
                      marginBottom: 14,
                    }}
                  >
                    <span>{activeCode}</span>
                    <span>ANSWERED</span>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--f-sans)",
                      fontWeight: 800,
                      fontSize: 16.5,
                      color: "var(--ink)",
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {activeQ}
                  </div>

                  <p
                    style={{
                      fontFamily: "var(--f-sans)",
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: "var(--ink-2)",
                      margin: "0 0 16px",
                    }}
                  >
                    {activeA}
                  </p>

                  <hr className="receipt-hr" />

                  <div style={{ marginBottom: 14 }}>
                    <Link
                      href="/contact"
                      style={{
                        fontFamily: "var(--f-sans)",
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: "var(--violet-deep)",
                      }}
                    >
                      Still curious? Ask me directly →
                    </Link>
                  </div>

                  <Barcode height={34} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
