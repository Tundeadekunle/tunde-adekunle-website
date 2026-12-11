"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SERVICES, SITE } from "@/lib/data";
import { useProjectList } from "@/components/ProjectListContext";
import { Barcode } from "@/components/Barcode";
import { FaqPrinter } from "@/components/FaqPrinter";

const BUDGETS = ["Under $2k", "$2k to $5k", "$5k to $10k", "$10k+", "Not sure yet"];
const LAUNCHES = ["ASAP", "Within a month", "2 to 3 months", "I'm flexible"];

export default function ContactPage() {
  const { selectedServices, subtotal, estimatedDelivery, toggleService, hasService, clearServices } =
    useProjectList();

  const [somethingElse, setSomethingElse] = useState(false);
  const [budget, setBudget] = useState("");
  const [launch, setLaunch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 42 }}>
        <div className="plate" style={{ marginBottom: 20 }}>
          <b>CONTACT</b>
          <span>START A PROJECT</span>
        </div>
        <h1 className="display-h1" style={{ marginBottom: 16 }}>
          What are we <span className="accent-text">making?</span>
        </h1>
        <p className="lede">
          Pick what you need and tell me a little about it. Your project summary builds as you go, and you&apos;ll get a fixed quote back within a day.
        </p>
      </section>

      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="grid-contact">
          {/* Left 4-Step Brief Card */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "var(--r-xl)",
              padding: "clamp(26px, 4vw, 44px)",
              border: "1px solid rgba(20,20,20,0.07)",
              boxShadow: "var(--sh-md)",
            }}
          >
            {submitted ? (
              <div style={{ paddingBlock: 24 }}>
                <div
                  className="animate-stamp mono"
                  style={{
                    display: "inline-block",
                    padding: "10px 20px",
                    borderRadius: 12,
                    border: "3px solid var(--violet)",
                    color: "var(--violet-deep)",
                    fontWeight: 800,
                    fontSize: 15,
                    letterSpacing: "0.1em",
                    marginBottom: 24,
                  }}
                >
                  BRIEF RECEIVED · REPLY IN &lt; 24H
                </div>
                <h2 className="display-h2" style={{ marginBottom: 14 }}>
                  Got it, {name}.
                </h2>
                <p className="lede" style={{ marginBottom: 28 }}>
                  Thanks for sending your brief! I&apos;ve logged your project summary and will reply to{" "}
                  <strong>{email}</strong> within 24 hours with a fixed-price proposal and timeline.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn--paper"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                      setBudget("");
                      setLaunch("");
                      setSomethingElse(false);
                      clearServices();
                    }}
                  >
                    Send another brief
                  </button>
                  <a href={`mailto:${SITE.email}`} className="btn">
                    Email directly <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 36 }}>
                {/* Step 01 */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span
                      className="mono"
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "#111114",
                        color: "#ffffff",
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      01
                    </span>
                    <h2 className="display-h3" style={{ fontSize: 22 }}>
                      What do you need?
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {SERVICES.map((svc) => {
                      const active = hasService(svc.id);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => toggleService(svc.id)}
                          style={{
                            padding: "11px 16px",
                            borderRadius: 999,
                            border: active
                              ? "1.5px solid var(--violet)"
                              : "1.5px solid rgba(20,20,20,0.08)",
                            background: active ? "var(--violet)" : "var(--bg)",
                            color: active ? "#ffffff" : "var(--ink)",
                            fontSize: 14,
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            transition: "all 0.14s ease",
                          }}
                        >
                          {active && <Check size={14} strokeWidth={3} />}
                          <span>{svc.name}</span>
                          <span
                            className="mono"
                            style={{ fontSize: 11, opacity: active ? 0.88 : 0.6 }}
                          >
                            {svc.priceLabel}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setSomethingElse((v) => !v)}
                      style={{
                        padding: "11px 16px",
                        borderRadius: 999,
                        border: somethingElse
                          ? "1.5px solid var(--violet)"
                          : "1.5px solid rgba(20,20,20,0.08)",
                        background: somethingElse ? "var(--violet)" : "var(--bg)",
                        color: somethingElse ? "#ffffff" : "var(--ink)",
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Something else
                    </button>
                  </div>
                </div>

                {/* Step 02 */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span
                      className="mono"
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "#111114",
                        color: "#ffffff",
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      02
                    </span>
                    <h2 className="display-h3" style={{ fontSize: 22 }}>
                      Budget
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {BUDGETS.map((b) => {
                      const active = budget === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(active ? "" : b)}
                          style={{
                            padding: "10px 18px",
                            borderRadius: 999,
                            border: active
                              ? "1.5px solid #111114"
                              : "1.5px solid rgba(20,20,20,0.08)",
                            background: active ? "#111114" : "var(--bg)",
                            color: active ? "#ffffff" : "var(--ink)",
                            fontSize: 14,
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 03 */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span
                      className="mono"
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "#111114",
                        color: "#ffffff",
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      03
                    </span>
                    <h2 className="display-h3" style={{ fontSize: 22 }}>
                      When should it launch?
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {LAUNCHES.map((l) => {
                      const active = launch === l;
                      return (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setLaunch(active ? "" : l)}
                          style={{
                            padding: "10px 18px",
                            borderRadius: 999,
                            border: active
                              ? "1.5px solid #111114"
                              : "1.5px solid rgba(20,20,20,0.08)",
                            background: active ? "#111114" : "var(--bg)",
                            color: active ? "#ffffff" : "var(--ink)",
                            fontSize: 14,
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {l}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 04 */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span
                      className="mono"
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "#111114",
                        color: "#ffffff",
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      04
                    </span>
                    <h2 className="display-h3" style={{ fontSize: 22 }}>
                      Who&apos;s asking?
                    </h2>
                  </div>

                  <div className="grid-2" style={{ gap: 14, marginBottom: 14 }}>
                    <label style={{ display: "grid", gap: 6 }}>
                      <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                        YOUR NAME *
                      </span>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        style={{
                          height: 48,
                          borderRadius: 14,
                          border: "1.5px solid rgba(20,20,20,0.1)",
                          background: "var(--bg)",
                          padding: "0 16px",
                          fontSize: 15,
                        }}
                      />
                    </label>
                    <label style={{ display: "grid", gap: 6 }}>
                      <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                        EMAIL ADDRESS *
                      </span>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        style={{
                          height: 48,
                          borderRadius: 14,
                          border: "1.5px solid rgba(20,20,20,0.1)",
                          background: "var(--bg)",
                          padding: "0 16px",
                          fontSize: 15,
                        }}
                      />
                    </label>
                  </div>

                  <label style={{ display: "grid", gap: 6, marginBottom: 22 }}>
                    <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                      PROJECT DETAILS
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me what you're building, any links or references, and what success looks like..."
                      style={{
                        borderRadius: 14,
                        border: "1.5px solid rgba(20,20,20,0.1)",
                        background: "var(--bg)",
                        padding: 16,
                        fontSize: 15,
                        resize: "vertical",
                      }}
                    />
                  </label>

                  <button type="submit" className="btn">
                    Send project brief <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Live Sticky Thermal Brief Receipt */}
          <div style={{ position: "sticky", top: 96 }}>
            <div className="receipt-wrap" style={{ transform: "rotate(1.1deg)", marginBottom: 28 }}>
              <div className="receipt">
                <div style={{ textAlign: "center", marginBottom: 10 }}>
                  <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.08em" }}>
                    {SITE.fullName.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>Project brief for you</div>
                </div>

                <hr className="receipt-hr" />

                {selectedServices.length === 0 && !somethingElse ? (
                  <div style={{ textAlign: "center", paddingBlock: 12, color: "var(--muted)", fontSize: 12 }}>
                    Pick services on the left ←
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
                    {selectedServices.map((s) => (
                      <div key={s.id} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <span>1 {s.name}</span>
                        <strong>${s.price.toLocaleString()}</strong>
                      </div>
                    ))}
                    {somethingElse && (
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <span>1 Custom scope</span>
                        <strong>TBD</strong>
                      </div>
                    )}
                  </div>
                )}

                <hr className="receipt-hr" />

                <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
                    <span>SUBTOTAL</span>
                    <span>{subtotal > 0 ? `from $${subtotal.toLocaleString()}` : "$0"}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                    <span>EST. DELIVERY</span>
                    <span>{estimatedDelivery}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                    <span>BUDGET</span>
                    <span>{budget || "-"}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                    <span>LAUNCH</span>
                    <span>{launch || "-"}</span>
                  </div>
                </div>

                <hr className="receipt-hr" />

                <div style={{ textAlign: "center", fontWeight: 800, fontSize: 11.5, marginBottom: 12 }}>
                  QUOTE BACK IN &lt; 24H
                </div>

                <Barcode height={34} />
              </div>
            </div>

            <div style={{ paddingInline: 8 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 12 }}>
                RATHER TALK?
              </div>
              <a
                href={`mailto:${SITE.email}?subject=30-min%20Project%20Call`}
                className="btn btn--paper btn--sm"
                style={{ marginBottom: 16 }}
              >
                Book a 30-min call <ArrowUpRight size={14} />
              </a>
              <div>
                <a
                  href={`mailto:${SITE.email}`}
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    textDecoration: "underline",
                    textUnderlineOffset: 4,
                  }}
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqPrinter sectionNum="FAQ" />
    </div>
  );
}
