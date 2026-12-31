"use client";

import React from "react";

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

function iso(u: number, v: number, w = 0): [number, number] {
  return [
    Number(((u - v) * COS30).toFixed(1)),
    Number(((u + v) * SIN30 - w).toFixed(1)),
  ];
}

function pts(coords: [number, number][]): string {
  return coords.map(([x, y]) => `${x},${y}`).join(" ");
}

function MonoCube({
  u,
  v,
  w = 0,
  du,
  dv,
  dw,
  top = "#262626",
  left = "#141414",
  right = "#0a0a0a",
  stroke = "rgba(255,255,255,0.12)",
}: {
  u: number;
  v: number;
  w?: number;
  du: number;
  dv: number;
  dw: number;
  top?: string;
  left?: string;
  right?: string;
  stroke?: string;
}) {
  const t0 = iso(u, v, w + dw);
  const t1 = iso(u + du, v, w + dw);
  const t2 = iso(u + du, v + dv, w + dw);
  const t3 = iso(u, v + dv, w + dw);
  const b1 = iso(u + du, v, w);
  const b2 = iso(u + du, v + dv, w);
  const b3 = iso(u, v + dv, w);

  return (
    <g stroke={stroke} strokeWidth="0.8">
      <polygon points={pts([t3, t2, b2, b3])} fill={left} />
      <polygon points={pts([t2, t1, b1, b2])} fill={right} />
      <polygon points={pts([t0, t1, t2, t3])} fill={top} />
    </g>
  );
}

export function HeroIsometricScene({ compact = false }: { compact?: boolean }) {
  // Architectural monochrome 3D stepped-cubes lattice matching Armory hero backdrop
  const blocks: { u: number; v: number; dw: number; highlight?: boolean }[] = [
    { u: 40, v: 40, dw: 55 },
    { u: 110, v: 40, dw: 120, highlight: true },
    { u: 180, v: 40, dw: 82 },
    { u: 250, v: 40, dw: 165 },
    { u: 40, v: 110, dw: 90 },
    { u: 110, v: 110, dw: 210, highlight: true },
    { u: 180, v: 110, dw: 138 },
    { u: 250, v: 110, dw: 96 },
    { u: 320, v: 110, dw: 60 },
    { u: 110, v: 180, dw: 145 },
    { u: 180, v: 180, dw: 265, highlight: true },
    { u: 250, v: 180, dw: 190 },
    { u: 320, v: 180, dw: 112 },
    { u: 180, v: 250, dw: 155 },
    { u: 250, v: 250, dw: 295, highlight: true },
    { u: 320, v: 250, dw: 180 },
    { u: 390, v: 250, dw: 95 },
    { u: 250, v: 320, dw: 130 },
    { u: 320, v: 320, dw: 220, highlight: true },
    { u: 390, v: 320, dw: 120 },
  ];

  return (
    <svg
      viewBox={compact ? "-240 -140 620 480" : "-360 -210 920 620"}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: 0.9,
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="armoryHeroGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(6,6,6,0)" />
        </radialGradient>
      </defs>
      <rect x="-500" y="-400" width="1600" height="1200" fill="url(#armoryHeroGlow)" />
      {blocks.map((b, idx) => (
        <g
          key={idx}
          className={b.highlight ? "iso-hover-bob" : undefined}
          style={b.highlight ? { ["--t" as string]: `${(idx % 5) * 0.7}s` } : undefined}
        >
          <MonoCube
            u={b.u}
            v={b.v}
            w={0}
            du={66}
            dv={66}
            dw={b.dw}
            top={b.highlight ? "#3a3a3a" : "#1c1c1c"}
            left={b.highlight ? "#1f1f1f" : "#101010"}
            right="#080808"
            stroke={b.highlight ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.08)"}
          />
          {b.highlight && (
            <MonoCube
              u={b.u + 16}
              v={b.v + 16}
              w={b.dw}
              du={34}
              dv={34}
              dw={8}
              top="#ffffff"
              left="#b8b8b8"
              right="#707070"
              stroke="rgba(255,255,255,0.4)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}
