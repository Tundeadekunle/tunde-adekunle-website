import React from "react";
import type { BlogPost } from "@/lib/data";
import { Barcode } from "./Barcode";

export function BlogCardCover({ post }: { post: BlogPost }) {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 18,
        background: `linear-gradient(135deg, #2d2552 0%, ${post.accent} 100%)`,
        aspectRatio: "16 / 10",
        padding: 18,
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Tilted Thermal Tag Top-Right */}
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 12,
          width: 96,
          background: "#ffffff",
          color: "#111114",
          padding: "7px 8px 6px",
          transform: "rotate(5deg)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          fontFamily: "var(--f-mono)",
          zIndex: 4,
          borderRadius: 2,
        }}
      >
        <div style={{ fontSize: 6.5, color: "var(--muted)", marginBottom: 2 }}>{post.date}</div>
        <div style={{ fontWeight: 800, fontSize: 9, textTransform: "uppercase", marginBottom: 4 }}>
          {post.category}
        </div>
        <Barcode height={12} />
      </div>

      {/* Main Mock Window */}
      <div
        style={{
          width: "82%",
          height: "82%",
          background: "#ffffff",
          borderRadius: 10,
          boxShadow: "0 18px 36px rgba(0,0,0,0.3)",
          padding: "10px 12px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", gap: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f87171" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#fbbf24" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--f-display)",
              fontWeight: 800,
              fontSize: 13.5,
              lineHeight: 1.15,
              color: "#111114",
              marginBottom: 6,
            }}
          >
            {post.title.slice(0, 44)}
            {post.title.length > 44 ? "…" : ""}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <span style={{ height: 6, width: "42%", borderRadius: 999, background: "var(--violet-soft)" }} />
            <span style={{ height: 6, width: "26%", borderRadius: 999, background: "#eceaf4" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          <span style={{ height: 22, borderRadius: 6, background: "#f4f2fa" }} />
          <span style={{ height: 22, borderRadius: 6, background: "#ede9fe" }} />
          <span style={{ height: 22, borderRadius: 6, background: "#f4f2fa" }} />
        </div>
      </div>

      {/* Overlapping Secondary Dark Card */}
      <div
        style={{
          position: "absolute",
          right: 14,
          bottom: 14,
          width: "44%",
          height: "46%",
          borderRadius: 9,
          background: "#13121a",
          border: "1px solid rgba(255,255,255,0.14)",
          padding: 10,
          color: "#ffffff",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 12px 28px rgba(0,0,0,0.4)",
        }}
      >
        <span className="mono" style={{ fontSize: 7.5, color: "#a993ff" }}>
          {post.readTime}
        </span>
        <span style={{ fontSize: 9.5, fontWeight: 700, lineHeight: 1.25 }}>
          Real benchmarks &amp; launch notes
        </span>
      </div>
    </div>
  );
}
