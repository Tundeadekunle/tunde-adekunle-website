import React from "react";

const BARS = [
  2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 3, 1, 2,
  1, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3,
  1, 2, 1, 1, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2,
];

export function Barcode({
  height = 38,
  color = "#141414",
}: {
  height?: number;
  color?: string;
}) {
  let x = 0;
  const rects: { x: number; w: number }[] = [];
  BARS.forEach((w, idx) => {
    if (idx % 2 === 0) {
      rects.push({ x, w });
    }
    x += w + 0.9;
  });

  return (
    <svg
      viewBox={`0 0 ${Math.ceil(x)} ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={0} width={r.w} height={height} fill={color} />
      ))}
    </svg>
  );
}
