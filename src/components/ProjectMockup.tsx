import React from "react";
import type { ProjectItem } from "@/lib/data";
import { Barcode } from "./Barcode";

export function ProjectMockup({
  project,
  size = "card",
}: {
  project: ProjectItem;
  size?: "card" | "large";
}) {
  const isDark = project.uiTheme === "dark";
  const [primary, secondary, soft] = project.palette;
  const isLarge = size === "large";

  return (
    <div
      style={{
        position: "relative",
        borderRadius: isLarge ? 24 : 14,
        background: `radial-gradient(circle at 80% 15%, ${primary}cc, ${project.accentBg} 72%)`,
        padding: isLarge ? "34px 28px 26px" : "18px 14px 14px",
        overflow: "hidden",
        aspectRatio: isLarge ? "16 / 10" : "16 / 10.6",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-start",
      }}
    >
      {/* Subtle dotted grid overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: isLarge ? "18px 18px" : "12px 12px",
          opacity: 0.45,
          pointerEvents: "none",
        }}
      />

      {/* Tilted mini thermal corner tag */}
      <div
        style={{
          position: "absolute",
          top: isLarge ? 14 : 6,
          right: isLarge ? 18 : 8,
          width: isLarge ? 132 : 72,
          background: "#ffffff",
          color: "#111111",
          padding: isLarge ? "10px 10px 8px" : "5px 6px 4px",
          transform: "rotate(5deg)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.22)",
          fontFamily: "var(--f-mono)",
          zIndex: 4,
          borderRadius: 2,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: isLarge ? 8 : 5,
            color: "#6b6870",
            marginBottom: isLarge ? 4 : 2,
          }}
        >
          <span>NO. {project.num}</span>
          <span>{project.year}</span>
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: isLarge ? 11 : 6.5,
            textTransform: "uppercase",
            letterSpacing: "0.02em",
            lineHeight: 1.1,
            marginBottom: isLarge ? 6 : 3,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {project.title}
        </div>
        <Barcode height={isLarge ? 14 : 7} />
      </div>

      {/* Desktop Browser Frame */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "84%",
          height: "92%",
          borderRadius: isLarge ? 14 : 9,
          background: isDark ? "#0d1117" : "#ffffff",
          color: isDark ? "#f8fafc" : "#0f172a",
          boxShadow: "0 18px 40px -12px rgba(0,0,0,0.42)",
          border: isDark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(15,23,42,0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isLarge ? "10px 14px" : "6px 8px",
            borderBottom: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.06)",
          }}
        >
          <div style={{ display: "flex", gap: isLarge ? 6 : 4 }}>
            <span style={{ width: isLarge ? 8 : 5, height: isLarge ? 8 : 5, borderRadius: "50%", background: "#f87171" }} />
            <span style={{ width: isLarge ? 8 : 5, height: isLarge ? 8 : 5, borderRadius: "50%", background: "#fbbf24" }} />
            <span style={{ width: isLarge ? 8 : 5, height: isLarge ? 8 : 5, borderRadius: "50%", background: "#34d399" }} />
          </div>
          <span
            style={{
              fontSize: isLarge ? 10 : 6,
              fontWeight: 700,
              opacity: 0.72,
              fontFamily: "var(--f-sans)",
            }}
          >
            {project.title}
          </span>
          <span
            style={{
              padding: isLarge ? "3px 8px" : "1.5px 5px",
              borderRadius: 999,
              background: primary,
              color: "#ffffff",
              fontSize: isLarge ? 8.5 : 5,
              fontWeight: 700,
            }}
          >
            Start
          </span>
        </div>

        {/* Hero inside browser */}
        <div
          style={{
            flex: 1,
            padding: isLarge ? "24px 26px 18px" : "12px 12px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            background: isDark
              ? `radial-gradient(circle at 50% 0%, ${primary}38, transparent 62%)`
              : `radial-gradient(circle at 50% 0%, ${soft}, transparent 68%)`,
          }}
        >
          <span
            className="mono"
            style={{
              display: "inline-block",
              padding: isLarge ? "3px 10px" : "1.5px 6px",
              borderRadius: 999,
              background: isDark ? "rgba(255,255,255,0.1)" : soft,
              color: isDark ? "#e2e8f0" : secondary,
              fontSize: isLarge ? 9 : 5.5,
              fontWeight: 700,
              letterSpacing: "0.06em",
              marginBottom: isLarge ? 12 : 6,
            }}
          >
            {project.badgeText}
          </span>

          <div
            style={{
              fontFamily: "var(--f-display)",
              fontWeight: 800,
              fontSize: isLarge ? 26 : 11.5,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              maxWidth: "20ch",
              marginBottom: isLarge ? 10 : 5,
            }}
          >
            {project.headline}
          </div>

          <div
            style={{
              fontSize: isLarge ? 11.5 : 6,
              lineHeight: 1.4,
              opacity: 0.72,
              maxWidth: "36ch",
              marginBottom: isLarge ? 14 : 7,
            }}
          >
            {project.subheadline}
          </div>

          <div style={{ display: "flex", gap: isLarge ? 8 : 4 }}>
            <span
              style={{
                padding: isLarge ? "6px 14px" : "3px 7px",
                borderRadius: 999,
                background: primary,
                color: "#ffffff",
                fontSize: isLarge ? 10 : 5.5,
                fontWeight: 700,
              }}
            >
              Get started
            </span>
            <span
              style={{
                padding: isLarge ? "6px 12px" : "3px 6px",
                borderRadius: 999,
                border: isDark ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(15,23,42,0.14)",
                fontSize: isLarge ? 10 : 5.5,
                fontWeight: 600,
              }}
            >
              Live demo
            </span>
          </div>

          {/* Mini metrics bar */}
          <div
            style={{
              marginTop: isLarge ? 18 : 8,
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: isLarge ? 8 : 4,
            }}
          >
            {project.metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  padding: isLarge ? "8px 6px" : "4px 3px",
                  borderRadius: isLarge ? 8 : 4,
                  background: isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.04)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontWeight: 800, fontSize: isLarge ? 12 : 6, color: isDark ? "#ffffff" : secondary }}>
                  {m.value}
                </div>
                <div style={{ fontSize: isLarge ? 8.5 : 4.5, opacity: 0.65 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Phone Frame */}
      <div
        style={{
          position: "absolute",
          right: isLarge ? 26 : 12,
          bottom: isLarge ? 20 : 10,
          zIndex: 3,
          width: isLarge ? "24%" : "26%",
          height: isLarge ? "66%" : "68%",
          borderRadius: isLarge ? 18 : 11,
          background: isDark ? "#0a0d12" : "#ffffff",
          color: isDark ? "#f8fafc" : "#0f172a",
          border: isLarge ? "3px solid #141418" : "2px solid #141418",
          boxShadow: "0 16px 32px rgba(0,0,0,0.45)",
          padding: isLarge ? "10px 10px 8px" : "6px 5px 5px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: isLarge ? 30 : 16,
            height: isLarge ? 4 : 2.5,
            borderRadius: 999,
            background: "#141418",
            margin: "0 auto",
          }}
        />
        <div>
          <div
            style={{
              fontFamily: "var(--f-display)",
              fontWeight: 800,
              fontSize: isLarge ? 11.5 : 6,
              lineHeight: 1.15,
              marginBottom: isLarge ? 6 : 3,
            }}
          >
            {project.headline}
          </div>
          <span
            style={{
              display: "inline-block",
              padding: isLarge ? "4px 9px" : "2px 5px",
              borderRadius: 999,
              background: primary,
              color: "#ffffff",
              fontSize: isLarge ? 8 : 4.5,
              fontWeight: 700,
            }}
          >
            Explore
          </span>
        </div>
        <div
          style={{
            height: isLarge ? 32 : 16,
            borderRadius: isLarge ? 8 : 4,
            background: isDark ? `${primary}35` : soft,
          }}
        />
      </div>
    </div>
  );
}
