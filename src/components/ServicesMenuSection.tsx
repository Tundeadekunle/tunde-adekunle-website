"use client";

import React from "react";
import Link from "next/link";
import { Plus, Check, ArrowRight, X } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { useProjectList } from "./ProjectListContext";

export function ServicesMenuSection({ compactHeading = false }: { compactHeading?: boolean }) {
  const { selectedServices, subtotal, estimatedDelivery, toggleService, hasService, removeService } =
    useProjectList();

  return (
    <section id="services" style={{ paddingBlock: compactHeading ? "32px 64px" : "68px 80px" }}>
      <div className="wrap">
        <div className="dark-card">
          {/* Header */}
          <div style={{ marginBottom: 38 }}>
            <div className="plate plate--dark" style={{ marginBottom: 18 }}>
              <b>01</b>
              <span>SERVICES</span>
            </div>
            <h2 className="display-h2" style={{ color: "#ffffff", marginBottom: 14 }}>
              Pick what you
              <br />
              need. <span className="accent-lilac">I&apos;ll build it.</span>
            </h2>
            <p className="lede" style={{ color: "#a8a3b8", maxWidth: "46ch" }}>
              Honest starting prices and timelines. Add what you need to build a live quote estimate.
            </p>
          </div>

          <div className="grid-services">
            {/* Left Service Menu */}
            <div>
              {SERVICES.map((svc) => {
                const added = hasService(svc.id);
                return (
                  <div key={svc.id} className="service-row">
                    <span
                      className="mono"
                      style={{
                        fontSize: 12,
                        color: "#736e82",
                        paddingTop: 6,
                      }}
                    >
                      {svc.num}
                    </span>

                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: 6,
                        }}
                      >
                        <Link
                          href={`/services/${svc.slug}`}
                          style={{
                            fontFamily: "var(--f-display)",
                            fontWeight: 800,
                            fontSize: "clamp(20px, 2.1vw, 26px)",
                            color: "#ffffff",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {svc.name}
                        </Link>
                        <span className="service-leader" aria-hidden="true" />
                        <span
                          className="mono"
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#a993ff",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {svc.priceLabel}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: 14,
                          marginTop: 10,
                        }}
                      >
                        <div style={{ fontSize: 14.5, color: "#9e99ae" }}>
                          {svc.shortDesc}{" "}
                          <span className="mono" style={{ fontSize: 11.5, color: "#6e697d" }}>
                            · {svc.timeline}
                          </span>
                        </div>

                        <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                          <Link
                            href={`/services/${svc.slug}`}
                            className="mono"
                            style={{
                              fontSize: 11.5,
                              color: "#a8a3b8",
                              textDecoration: "underline",
                              textUnderlineOffset: 4,
                            }}
                          >
                            Details
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleService(svc.id)}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 8,
                              padding: "6px 14px 6px 6px",
                              borderRadius: 999,
                              border: added
                                ? "1px solid rgba(169,147,255,0.65)"
                                : "1px solid rgba(255,255,255,0.12)",
                              background: added ? "rgba(118,87,255,0.22)" : "rgba(255,255,255,0.06)",
                              color: "#ffffff",
                              fontWeight: 700,
                              fontSize: 13.5,
                              cursor: "pointer",
                              transition: "all 0.16s ease",
                            }}
                          >
                            <span
                              style={{
                                width: 26,
                                height: 26,
                                borderRadius: "50%",
                                background: added ? "#22c55e" : "var(--violet)",
                                color: "#ffffff",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              {added ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
                            </span>
                            {added ? "Added" : "Add"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sticky Right Quote Estimate Receipt */}
            <div style={{ position: "sticky", top: 96 }}>
              <div className="receipt-wrap">
                <div className="receipt">
                  <div style={{ textAlign: "center", marginBottom: 14 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.08em" }}>
                      YOUR PROJECT
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: 12 }}>Quote estimate</div>
                  </div>

                  <hr className="receipt-hr" />

                  {selectedServices.length === 0 ? (
                    <div
                      style={{
                        textAlign: "center",
                        padding: "16px 6px",
                        color: "var(--muted)",
                        fontSize: 12.5,
                      }}
                    >
                      Nothing yet. Add a service ←
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 9, paddingBlock: 4 }}>
                      {selectedServices.map((svc) => (
                        <div
                          key={svc.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            fontSize: 12,
                          }}
                        >
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <button
                              type="button"
                              onClick={() => removeService(svc.id)}
                              aria-label={`Remove ${svc.name}`}
                              style={{
                                width: 18,
                                height: 18,
                                borderRadius: "50%",
                                border: "1px solid rgba(20,20,20,0.16)",
                                background: "transparent",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                color: "var(--muted)",
                                padding: 0,
                              }}
                            >
                              <X size={10} />
                            </button>
                            <span>1 {svc.name}</span>
                          </span>
                          <span style={{ fontWeight: 700 }}>${svc.price.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <hr className="receipt-hr" />

                  <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
                      <span>SUBTOTAL</span>
                      <span>
                        {subtotal > 0 ? `from $${subtotal.toLocaleString()}` : "$0"}
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                      <span>EST. DELIVERY</span>
                      <span>{estimatedDelivery}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                      <span>SUPPORT</span>
                      <span>30 DAYS FREE</span>
                    </div>
                  </div>

                  <hr className="receipt-hr" />

                  <p
                    style={{
                      margin: "0 0 18px",
                      fontSize: 11.5,
                      color: "var(--muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    Starting prices. You get a fixed quote before any work starts.
                  </p>

                  <Link href="/contact" className="btn btn--ink" style={{ width: "100%" }}>
                    Start this project <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
