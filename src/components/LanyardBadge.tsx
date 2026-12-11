"use client";

import React, { useState, useRef } from "react";
import { Barcode } from "./Barcode";
import { SITE } from "@/lib/data";

export function LanyardBadge() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    startRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = Math.max(-70, Math.min(70, e.clientX - startRef.current.x));
    const dy = Math.max(-35, Math.min(45, e.clientY - startRef.current.y));
    setOffset({ x: dx, y: dy });
  };

  const onPointerUp = () => {
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  const rotate = -3.2 + offset.x * 0.14;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", userSelect: "none" }}>
      {/* Lanyard Strap + Card */}
      <div
        className={!dragging ? "animate-sway" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          cursor: dragging ? "grabbing" : "grab",
          touchAction: "none",
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotate}deg)`,
          transition: dragging ? "none" : "transform 0.65s cubic-bezier(0.22, 1.4, 0.36, 1)",
        }}
      >
        {/* Purple Woven Lanyard Ribbon */}
        <div
          style={{
            width: 34,
            height: 112,
            background: "linear-gradient(180deg, #6b48ff 0%, #7657ff 100%)",
            borderRadius: "4px 4px 0 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxShadow: "0 10px 24px -10px rgba(118,87,255,0.55)",
          }}
        >
          <span
            className="mono"
            style={{
              color: "rgba(255,255,255,0.92)",
              fontSize: 8.5,
              fontWeight: 700,
              letterSpacing: "0.2em",
              writingMode: "vertical-rl",
              whiteSpace: "nowrap",
            }}
          >
            {SITE.fullName.toUpperCase()} · DESIGN
          </span>
        </div>

        {/* Metal Clip */}
        <div
          style={{
            width: 24,
            height: 22,
            borderRadius: 6,
            border: "3px solid #c9c5d4",
            background: "linear-gradient(180deg, #f5f4f8 0%, #d2cedb 100%)",
            marginTop: -6,
            marginBottom: -12,
            zIndex: 4,
            boxShadow: "0 4px 8px rgba(0,0,0,0.18)",
          }}
        />

        {/* Plastic ID Badge */}
        <div
          style={{
            width: 288,
            background: "#ffffff",
            borderRadius: 22,
            overflow: "hidden",
            border: "1px solid rgba(20,20,20,0.08)",
            boxShadow: "0 26px 54px -20px rgba(24,18,45,0.32)",
            position: "relative",
          }}
        >
          {/* Black Header Bar */}
          <div
            style={{
              background: "#121116",
              color: "#ffffff",
              padding: "20px 18px 14px",
              textAlign: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 44,
                height: 7,
                borderRadius: 999,
                background: "var(--bg)",
                margin: "0 auto 10px",
              }}
            />
            <div
              className="mono"
              style={{
                fontSize: 10.5,
                letterSpacing: "0.18em",
                color: "#d6d2e4",
              }}
            >
              {SITE.role.toUpperCase()}
            </div>
          </div>

          {/* Photo + Holographic Sticker */}
          <div style={{ padding: "16px 18px 18px" }}>
            <div style={{ position: "relative", marginBottom: 14 }}>
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  aspectRatio: "1 / 0.96",
                  background: "#1d1d26",
                }}
              >
                <img
                  src="/images/tunde-adekunle.jpeg"
                  alt={SITE.fullName}
                  draggable={false}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Holographic Expert Sticker */}
              <div
                className="mono"
                style={{
                  position: "absolute",
                  right: -6,
                  bottom: 14,
                  width: 66,
                  height: 66,
                  borderRadius: "50%",
                  background:
                    "conic-gradient(from 40deg, #e7e1ff, #bae6fd, #fef08a, #fbcfe8, #c4b5fd, #e7e1ff)",
                  border: "2px solid #ffffff",
                  boxShadow: "0 8px 18px rgba(0,0,0,0.22)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  fontSize: 8.5,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "#111114",
                  transform: "rotate(10deg)",
                }}
              >
                <span>NEXT.JS</span>
                <span>EXPERT ✓</span>
              </div>
            </div>

            {/* Cursive Signature */}
            <div style={{ marginBottom: 10 }}>
              <div
                className="script"
                style={{
                  fontSize: 34,
                  color: "var(--violet)",
                  lineHeight: 0.85,
                }}
              >
                {SITE.firstName}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "var(--violet-deep)",
                  marginTop: 4,
                }}
              >
                Head of everything
              </div>
            </div>

            {/* Metadata rows */}
            <div
              className="mono"
              style={{
                borderTop: "1px dashed rgba(20,20,20,0.16)",
                paddingTop: 10,
                marginBottom: 12,
                display: "grid",
                gap: 5,
                fontSize: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--muted)" }}>DEPT</span>
                <strong>DESIGN · BUILD · AUTOMATE</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--muted)" }}>ID</span>
                <strong>{SITE.badgeId}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--muted)" }}>SINCE</span>
                <strong>2022</strong>
              </div>
            </div>

            <Barcode height={26} />
          </div>
        </div>
      </div>

      <div
        className="mono"
        style={{
          marginTop: 16,
          fontSize: 10.5,
          letterSpacing: "0.14em",
          color: "var(--muted)",
        }}
      >
        ← DRAG THE BADGE →
      </div>
    </div>
  );
}
