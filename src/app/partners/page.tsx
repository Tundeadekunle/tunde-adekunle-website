import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Barcode } from "@/components/Barcode";
import { FaqPrinter } from "@/components/FaqPrinter";

const PARTNER_FAQS = [
  {
    q: "Will my client ever know I partnered with you?",
    a: "Never. Zero credits in the footer, zero metadata footprints, and I build directly inside your agency's Framer, Webflow, or GitHub workspace under NDA.",
  },
  {
    q: "How do you price agency builds?",
    a: "Fixed price upfront based on your Figma file or brief — so you can price your client with healthy margin before you even pitch.",
  },
  {
    q: "How quickly can you start?",
    a: "Most agency builds kick off within 3 to 5 business days of approving the Figma handoff.",
  },
];

export default function PartnersPage() {
  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 72 }}>
        <div className="mono" style={{ fontSize: 11.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 20 }}>
          <Link href="/" style={{ color: "var(--violet-deep)", fontWeight: 700 }}>
            HOME
          </Link>{" "}
          / PARTNERS
        </div>

        <div className="grid-hero">
          <div>
            <div className="plate" style={{ marginBottom: 20 }}>
              <b>FOR AGENCIES</b>
              <span>WHITE-LABEL BUILDS</span>
            </div>

            <h1 className="display-h1" style={{ marginBottom: 20 }}>
              Your agency&apos;s
              <br />
              <span className="accent-text">build partner.</span>
            </h1>

            <p className="lede" style={{ marginBottom: 28 }}>
              You win the client and own the design. I build it in your name, set up the CMS and hand it back ready to launch, at a fixed price you know before you pitch.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link href="/contact" className="btn">
                Send a brief <ArrowRight size={16} />
              </Link>
              <Link href="/work" className="btn btn--paper">
                See partner work
              </Link>
            </div>
          </div>

          {/* Right White-Label Work Order Receipt */}
          <div className="receipt-wrap" style={{ maxWidth: 380, marginInline: "auto", width: "100%" }}>
            <div className="receipt">
              <div style={{ textAlign: "center", marginBottom: 10 }}>
                <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.1em" }}>WORK ORDER</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>White-label build</div>
              </div>

              <hr className="receipt-hr" />

              <div style={{ display: "grid", gap: 7, fontSize: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>CLIENT</span>
                  <strong>YOUR AGENCY</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "var(--muted)" }}>BUILT BY</span>
                  <span
                    aria-label="Redacted"
                    style={{
                      display: "inline-block",
                      width: 82,
                      height: 15,
                      borderRadius: 3,
                      background: "#35333c",
                    }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>CREDITS IN BUILD</span>
                  <strong>NONE</strong>
                </div>
              </div>

              <hr className="receipt-hr" />

              <div style={{ display: "grid", gap: 7, fontSize: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>PLATFORM</span>
                  <span>NEXT.JS / FRAMER / WEBFLOW</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>CMS SET UP</span>
                  <span>INCL.</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>HANDOVER VIDEO</span>
                  <span>INCL.</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>PROGRESS LINKS</span>
                  <span>INCL.</span>
                </div>
              </div>

              <hr className="receipt-hr" />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ color: "var(--muted)" }}>PRICE</span>
                <strong>FIXED, UPFRONT</strong>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ color: "var(--muted)" }}>STATUS</span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 8,
                    border: "2px solid var(--violet)",
                    color: "var(--violet-deep)",
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: "0.1em",
                    transform: "rotate(-4deg)",
                  }}
                >
                  WHITE LABEL
                </span>
              </div>

              <Barcode height={34} />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Agency Workflow */}
      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="plate" style={{ marginBottom: 18 }}>
          <b>PROCESS</b>
          <span>HOW IT WORKS</span>
        </div>
        <h2 className="display-h2" style={{ marginBottom: 30 }}>
          Brief in, finished site out
        </h2>

        <div className="grid-3">
          {[
            {
              step: "STEP 01",
              title: "Send the brief",
              desc: "Share the approved Figma or brief, the deadline and the platform. I reply within 24 hours with a fixed price and schedule before any work starts.",
            },
            {
              step: "STEP 02",
              title: "I build it in your name",
              desc: "I build to your design system and naming conventions inside your workspace. You get clean staging links to review at each milestone.",
            },
            {
              step: "STEP 03",
              title: "You hand it over",
              desc: "You get a finished, QA-tested build plus a short unbranded handover video. You present it as your team's work and keep the client.",
            },
          ].map((c) => (
            <div
              key={c.step}
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: 28,
                border: "1px solid rgba(20,20,20,0.07)",
                boxShadow: "var(--sh-sm)",
              }}
            >
              <div className="mono" style={{ fontSize: 11, fontWeight: 800, color: "var(--violet)", marginBottom: 10 }}>
                {c.step}
              </div>
              <h3 className="display-h3" style={{ fontSize: 23, marginBottom: 10 }}>
                {c.title}
              </h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "var(--ink-2)" }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FaqPrinter items={PARTNER_FAQS} showPlate={false} allowCustom={false} />
    </div>
  );
}
