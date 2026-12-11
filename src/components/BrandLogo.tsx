import React from "react";

export function MonogramTile({ size = 38 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: "linear-gradient(155deg, #866bff 0%, #7657ff 55%, #5b3ce8 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28), 0 4px 10px -4px rgba(118,87,255,0.55)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 28 28" fill="none">
        <path
          d="M5.5 8.5C9.5 6.8 17.5 6.2 22.8 7.6M15.4 7.8C13.6 12.4 11.4 17.8 9.2 22.2C11.5 21.8 14.2 20.6 16.4 19.2"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function MonogramMark({
  size = 28,
  color = "#111111",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
      style={{ display: "inline-block" }}
    >
      <path
        d="M5 9.5C11 6.8 22 6 31 8.2M18.8 8.2C16.2 14.4 13.4 21 10.6 26.8C13.8 26.2 17.8 24.4 21.2 22.4"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandSignature({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? 8 : 12,
        lineHeight: 1,
      }}
    >
      {!compact && <MonogramTile size={38} />}
      {!compact && (
        <span
          style={{
            width: 1,
            height: 22,
            background: dark ? "rgba(255,255,255,0.16)" : "rgba(20,20,20,0.12)",
          }}
        />
      )}
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          position: "relative",
          paddingRight: 4,
        }}
      >
        <span
          className="script"
          style={{
            fontSize: dark ? 44 : 28,
            color: dark ? "#8d75ff" : "var(--violet)",
            lineHeight: 0.72,
            letterSpacing: "0.01em",
            transform: "rotate(-4deg)",
            display: "inline-block",
          }}
        >
          Tunde
        </span>
        <span
          className="mono"
          style={{
            fontSize: dark ? 11 : 8.5,
            fontWeight: 600,
            letterSpacing: "0.26em",
            color: dark ? "#c8c4d6" : "#2e2b36",
            marginLeft: dark ? 44 : 24,
            marginTop: dark ? -4 : -2,
          }}
        >
          ADEKUNLE
        </span>
      </span>
    </span>
  );
}
