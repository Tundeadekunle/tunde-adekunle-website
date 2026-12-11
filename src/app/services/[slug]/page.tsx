import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PROJECTS, SERVICES } from "@/lib/data";
import { Barcode } from "@/components/Barcode";
import { ServiceToggleButton } from "@/components/ServiceToggleButton";
import { ProjectMockup } from "@/components/ProjectMockup";
import { FaqPrinter } from "@/components/FaqPrinter";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
  const relatedProjects = PROJECTS.slice(0, 3);

  return (
    <div style={{ paddingTop: 122 }}>
      <div className="wrap">
        {/* Breadcrumb */}
        <div className="mono" style={{ fontSize: 11.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 24 }}>
          <Link href="/services" style={{ color: "var(--violet-deep)", fontWeight: 700 }}>
            SERVICES
          </Link>{" "}
          / {service.name.toUpperCase()}
        </div>

        {/* Hero 2-Column with Sticky What's Included Receipt */}
        <div className="grid-services" style={{ marginBottom: 64 }}>
          <div>
            <h1 className="display-h1" style={{ marginBottom: 16 }}>
              {service.heroTitle}
            </h1>
            <div
              style={{
                fontFamily: "var(--f-display)",
                fontWeight: 800,
                fontSize: "clamp(19px, 2vw, 24px)",
                color: "var(--violet)",
                marginBottom: 16,
              }}
            >
              {service.tagline}
            </div>
            <p className="lede" style={{ marginBottom: 28 }}>
              {service.heroDesc}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 46 }}>
              <Link href="/contact" className="btn">
                Start a project <ArrowRight size={16} />
              </Link>
              <ServiceToggleButton serviceId={service.id} />
            </div>

            {/* Ideal For */}
            <div style={{ marginBottom: 44 }}>
              <div className="plate" style={{ marginBottom: 16 }}>
                <b>IDEAL FOR</b>
                <span>WHO THIS IS FOR</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {service.idealFor.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 999,
                      background: "#ffffff",
                      border: "1px solid rgba(20,20,20,0.08)",
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* What You Get */}
            <div style={{ marginBottom: 40 }}>
              <h2 className="display-h3" style={{ marginBottom: 14 }}>
                What you get
              </h2>
              <div style={{ display: "grid", gap: 14 }}>
                {service.whatYouGet.map((p) => (
                  <p key={p} style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "var(--ink-2)" }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* How I Build It */}
            <div>
              <h2 className="display-h3" style={{ marginBottom: 14 }}>
                How it works
              </h2>
              <div style={{ display: "grid", gap: 12 }}>
                {service.howIBuild.map((step, i) => (
                  <div
                    key={step}
                    style={{
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: "16px 20px",
                      border: "1px solid rgba(20,20,20,0.07)",
                      display: "flex",
                      gap: 14,
                      alignItems: "baseline",
                    }}
                  >
                    <span className="mono" style={{ color: "var(--violet)", fontWeight: 800, fontSize: 12 }}>
                      0{i + 1}
                    </span>
                    <span style={{ fontSize: 15.5, color: "var(--ink)" }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky What's Included Receipt */}
          <div style={{ position: "sticky", top: 96 }}>
            <div className="receipt-wrap">
              <div className="receipt">
                <div style={{ textAlign: "center", marginBottom: 12 }}>
                  <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.08em" }}>
                    {service.name.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>What&apos;s included</div>
                </div>

                <hr className="receipt-hr" />

                <div style={{ display: "grid", gap: 8, fontSize: 12 }}>
                  {service.included.map((item) => (
                    <div key={item} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                      <span>1 {item}</span>
                      <span>✓</span>
                    </div>
                  ))}
                </div>

                <hr className="receipt-hr" />

                <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
                    <span>STARTING PRICE</span>
                    <span>${service.price.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                    <span>TYPICAL TIMELINE</span>
                    <span>{service.shortDelivery.replace("wks", "weeks")}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)" }}>
                    <span>SUPPORT</span>
                    <span>30 DAYS FREE</span>
                  </div>
                </div>

                <hr className="receipt-hr" />
                <Barcode height={34} />
              </div>
            </div>
          </div>
        </div>

        {/* Built Examples */}
        <div style={{ marginBottom: 40 }}>
          <h2 className="display-h3" style={{ marginBottom: 22 }}>
            Recent builds
          </h2>
          <div className="grid-3">
            {relatedProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                style={{
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: 16,
                  border: "1px solid rgba(20,20,20,0.07)",
                  boxShadow: "var(--sh-sm)",
                }}
              >
                <ProjectMockup project={p} />
                <div style={{ marginTop: 12, fontWeight: 800, fontSize: 18 }}>{p.title}</div>
                <div style={{ fontSize: 13.5, color: "var(--ink-2)", marginTop: 4 }}>{p.shippedLine}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <FaqPrinter items={service.faq} showPlate={false} allowCustom={false} />

      {/* Other Services */}
      <section className="wrap" style={{ paddingTop: 24 }}>
        <h2 className="display-h3" style={{ marginBottom: 20 }}>
          Other services
        </h2>
        <div className="grid-3">
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: 22,
                border: "1px solid rgba(20,20,20,0.07)",
                boxShadow: "var(--sh-sm)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div className="mono" style={{ fontSize: 11, color: "var(--violet)", fontWeight: 700 }}>
                  {s.num} · {s.priceLabel.toUpperCase()}
                </div>
                <div style={{ fontWeight: 800, fontSize: 19, marginTop: 6 }}>{s.name}</div>
                <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--ink-2)" }}>{s.shortDesc}</p>
              </div>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--violet-deep)" }}>
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
