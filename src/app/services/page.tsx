import React from "react";
import { ServicesMenuSection } from "@/components/ServicesMenuSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqPrinter } from "@/components/FaqPrinter";

export default function ServicesPage() {
  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 16 }}>
        <div className="plate" style={{ marginBottom: 20 }}>
          <b>SERVICES</b>
          <span>TRANSPARENT PRICING</span>
        </div>
        <h1 className="display-h1" style={{ marginBottom: 16 }}>
          Web design &amp; development,
          <br />
          <span className="accent-text">start to finish.</span>
        </h1>
        <p className="lede">
          Pick one service or bundle several together. Your live quote receipt updates as you go — and every project starts with a fixed upfront proposal.
        </p>
      </section>

      <ServicesMenuSection compactHeading />
      <ProcessSection sectionNum="02" />
      <FaqPrinter sectionNum="03" />
    </div>
  );
}
