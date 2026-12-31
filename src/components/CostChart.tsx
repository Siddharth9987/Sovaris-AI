"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CurrencyCode, MonthlyRow, formatMoney } from "@/lib/costs";

export function CostChart({
  series,
  currency,
  breakeven,
  title = "Cumulative Spend Over Time",
  dark = true,
}: {
  series: MonthlyRow[];
  currency: CurrencyCode;
  breakeven: number | null;
  title?: string;
  dark?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [scanIdx, setScanIdx] = useState<number>(0);

  // Sample 13 clean evenly spaced milestone columns across the horizon
  const columns = useMemo(() => {
    if (series.length <= 13) return series;
    const steps = 12;
    const maxM = series[series.length - 1].month;
    const picked: MonthlyRow[] = [];
    for (let i = 0; i <= steps; i++) {
      const targetM = Math.round((i / steps) * maxM);
      const found = series.find((r) => r.month === targetM) ?? series[series.length - 1];
      picked.push(found);
    }
    return picked;
  }, [series]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Live continuous moving telemetry scanner across the 3D columns
  useEffect(() => {
    if (hoverIdx !== null || columns.length === 0) return;
    const id = window.setInterval(() => {
      setScanIdx((prev) => (prev + 1) % columns.length);
    }, 900);
    return () => window.clearInterval(id);
  }, [hoverIdx, columns.length]);

  const activeIdx = hoverIdx !== null ? hoverIdx : scanIdx % Math.max(1, columns.length);
  const activePoint = columns[activeIdx] ?? series[series.length - 1];

  const width = 880;
  const height = 340;
  const padL = 84;
  const padR = 52;
  const padT = 44;
  const padB = 54;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const baseY = padT + plotH;

  // 3D Isometric extrusion offsets (front -> back depth)
  const dx3d = 16;
  const dy3d = -11;
  const colW = Math.min(28, Math.max(16, (plotW / Math.max(1, columns.length)) * 0.42));

  const maxHorizon = Math.max(1, series[series.length - 1]?.month ?? 60);
  const maxSpend = Math.max(
    1,
    ...series.map((r) => Math.max(r.sovarisCumulative, r.otherCumulative))
  );

  const xOf = (m: number) => padL + (m / maxHorizon) * plotW;
  const yOf = (val: number) => baseY - (val / maxSpend) * plotH;

  const sovarisRibbonTop = series
    .map((r, i) => `${i === 0 ? "M" : "L"} ${xOf(r.month).toFixed(1)} ${yOf(r.sovarisCumulative).toFixed(1)}`)
    .join(" ");
  const sovarisRibbonBack = series
    .map((r, i) => `${i === 0 ? "M" : "L"} ${(xOf(r.month) + dx3d * 0.7).toFixed(1)} ${(yOf(r.sovarisCumulative) + dy3d * 0.7).toFixed(1)}`)
    .join(" ");
  const sovarisRibbonFace =
    series.length > 1
      ? `${sovarisRibbonTop} L ${series
          .slice()
          .reverse()
          .map((r) => `${(xOf(r.month) + dx3d * 0.7).toFixed(1)} ${(yOf(r.sovarisCumulative) + dy3d * 0.7).toFixed(1)}`)
          .join(" L ")} Z`
      : "";

  const otherLine = series
    .map((r, i) => `${i === 0 ? "M" : "L"} ${(xOf(r.month) + dx3d).toFixed(1)} ${(yOf(r.otherCumulative) + dy3d).toFixed(1)}`)
    .join(" ");

  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  const beRow =
    breakeven !== null && breakeven <= maxHorizon
      ? series.find((r) => r.month === breakeven) ?? null
      : null;

  const fg = dark ? "#ffffff" : "#060606";
  const fgMuted = dark ? "rgba(255,255,255,0.48)" : "rgba(6,6,6,0.48)";
  const gridStroke = dark ? "rgba(255,255,255,0.08)" : "rgba(6,6,6,0.08)";
  const floorFill = dark ? "rgba(255,255,255,0.03)" : "rgba(6,6,6,0.035)";

  return (
    <div
      ref={containerRef}
      style={{
        background: dark ? "var(--dark-surface)" : "var(--white)",
        border: `1px solid ${dark ? "var(--line-dark-strong)" : "var(--line-light-strong)"}`,
        padding: 20,
        display: "grid",
        gap: 14,
      }}
    >
      {/* Top Header + Live Telemetry Readout */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: fg,
              display: "inline-block",
            }}
            className="arm-3d-pulse"
          />
          <span className="a-mono-sm" style={{ color: fg }}>
            {title}
          </span>
        </div>

        {/* Live Moving Telemetry Pill */}
        {activePoint && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
              border: `1px solid ${dark ? "var(--line-dark-strong)" : "var(--line-light-strong)"}`,
              background: dark ? "var(--dark)" : "var(--light)",
              padding: "6px 12px",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
            }}
          >
            <span style={{ color: fg }}>M{activePoint.month}</span>
            <span style={{ color: fg }}>SOVARIS: {formatMoney(activePoint.sovarisCumulative, currency)}</span>
            <span style={{ color: fgMuted }}>OTHERS: {formatMoney(activePoint.otherCumulative, currency)}</span>
            <span style={{ color: fg, fontWeight: 600 }}>
              {activePoint.netSavings >= 0 ? "SAVED" : "NET"}: {formatMoney(activePoint.netSavings, currency)}
            </span>
          </div>
        )}
      </div>

      {/* 3D Animated Isometric SVG Stage */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto", overflow: "visible" }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={`sov3dFront-${dark ? "d" : "l"}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fg} stopOpacity={dark ? "0.95" : "0.92"} />
            <stop offset="100%" stopColor={fg} stopOpacity={dark ? "0.28" : "0.52"} />
          </linearGradient>
          <linearGradient id={`sov3dSide-${dark ? "d" : "l"}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fg} stopOpacity={dark ? "0.55" : "0.65"} />
            <stop offset="100%" stopColor={fg} stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {/* 3D Perspective Floor Plane */}
        <polygon
          points={`${padL},${baseY} ${padL + plotW},${baseY} ${padL + plotW + dx3d + colW},${baseY + dy3d} ${padL + dx3d},${baseY + dy3d}`}
          fill={floorFill}
          stroke={gridStroke}
          strokeWidth="1"
        />

        {/* Back-plane Horizontal Gridlines (offset by 3D depth) */}
        {yTicks.map((t) => {
          const val = maxSpend * t;
          const y = yOf(val);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={padL + dx3d}
                y2={y + dy3d}
                stroke={gridStroke}
                strokeWidth="1"
              />
              <line
                x1={padL + dx3d}
                y1={y + dy3d}
                x2={padL + plotW + dx3d + colW}
                y2={y + dy3d}
                stroke={gridStroke}
                strokeWidth="1"
              />
              <text
                x={padL - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fill={fgMuted}
              >
                {formatMoney(val, currency)}
              </text>
            </g>
          );
        })}

        {/* Back Row: Other Providers 3D Wireframe / Translucent Extruded Pillars */}
        {columns.map((row, i) => {
          const cx = xOf(row.month) + dx3d;
          const by = baseY + dy3d;
          const targetTopY = yOf(row.otherCumulative) + dy3d;
          const topY = inView ? targetTopY : by;
          const h = Math.max(0, by - topY);
          const isActive = i === activeIdx;
          const w = colW * 0.82;
          const dX = 10;
          const dY = -7;

          const fillFront = dark
            ? isActive
              ? "rgba(255,255,255,0.22)"
              : "rgba(255,255,255,0.08)"
            : isActive
            ? "rgba(6,6,6,0.20)"
            : "rgba(6,6,6,0.07)";
          const fillTop = dark
            ? isActive
              ? "rgba(255,255,255,0.34)"
              : "rgba(255,255,255,0.14)"
            : isActive
            ? "rgba(6,6,6,0.28)"
            : "rgba(6,6,6,0.12)";
          const strokeC = dark
            ? isActive
              ? "rgba(255,255,255,0.65)"
              : "rgba(255,255,255,0.2)"
            : isActive
            ? "rgba(6,6,6,0.65)"
            : "rgba(6,6,6,0.2)";

          return (
            <g
              key={`other-${row.month}`}
              style={{
                transition: `all 0.65s var(--ease-lux) ${i * 35}ms`,
              }}
            >
              {h > 1 && (
                <>
                  {/* Front face */}
                  <rect
                    x={cx}
                    y={topY}
                    width={w}
                    height={h}
                    fill={fillFront}
                    stroke={strokeC}
                    strokeWidth="0.9"
                  />
                  {/* Right 3D face */}
                  <polygon
                    points={`${cx + w},${topY} ${cx + w + dX},${topY + dY} ${cx + w + dX},${by + dY} ${cx + w},${by}`}
                    fill={fillFront}
                    stroke={strokeC}
                    strokeWidth="0.9"
                  />
                  {/* Top 3D face */}
                  <polygon
                    points={`${cx},${topY} ${cx + dX},${topY + dY} ${cx + w + dX},${topY + dY} ${cx + w},${topY}`}
                    fill={fillTop}
                    stroke={strokeC}
                    strokeWidth="0.9"
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Dashed 3D trajectory for Other Providers */}
        <path
          d={otherLine}
          fill="none"
          stroke={fgMuted}
          strokeWidth="1.6"
          className="arm-flow-path"
        />

        {/* Front Row: Sovaris Solid 3D Extruded Columns */}
        {columns.map((row, i) => {
          const cx = xOf(row.month) - colW * 0.45;
          const by = baseY;
          const targetTopY = yOf(row.sovarisCumulative);
          const topY = inView ? targetTopY : by;
          const h = Math.max(2, by - topY);
          const isActive = i === activeIdx;
          const dX = 10;
          const dY = -7;

          return (
            <g
              key={`sov-${row.month}`}
              style={{
                cursor: "pointer",
                transition: `all 0.65s var(--ease-lux) ${i * 35}ms`,
              }}
              onMouseEnter={() => setHoverIdx(i)}
            >
              {/* Invisible wide hit target for smooth scrubbing */}
              <rect x={cx - 8} y={padT} width={colW + 24} height={plotH} fill="transparent" />

              {/* Front face */}
              <rect
                x={cx}
                y={topY}
                width={colW}
                height={h}
                fill={`url(#sov3dFront-${dark ? "d" : "l"})`}
                stroke={isActive ? fg : "transparent"}
                strokeWidth="1.2"
                opacity={isActive ? 1 : 0.78}
              />
              {/* Right 3D face */}
              <polygon
                points={`${cx + colW},${topY} ${cx + colW + dX},${topY + dY} ${cx + colW + dX},${by + dY} ${cx + colW},${by}`}
                fill={`url(#sov3dSide-${dark ? "d" : "l"})`}
                opacity={isActive ? 1 : 0.82}
              />
              {/* Top glowing cap */}
              <polygon
                points={`${cx},${topY} ${cx + dX},${topY + dY} ${cx + colW + dX},${topY + dY} ${cx + colW},${topY}`}
                fill={fg}
                opacity={isActive ? 1 : 0.85}
              />

              {/* X-axis tick label */}
              <text
                x={cx + colW * 0.5}
                y={baseY + 22}
                textAnchor="middle"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fill={isActive ? fg : fgMuted}
                fontWeight={isActive ? "600" : "400"}
              >
                M{row.month}
              </text>
            </g>
          );
        })}

        {/* 3D Extruded Ribbon along Sovaris Tops */}
        {sovarisRibbonFace && (
          <path d={sovarisRibbonFace} fill={fg} fillOpacity={dark ? "0.14" : "0.1"} />
        )}
        <path d={sovarisRibbonBack} fill="none" stroke={fgMuted} strokeWidth="1" />
        <path d={sovarisRibbonTop} fill="none" stroke={fg} strokeWidth="2.2" />

        {/* Live Vertical Scanner Beam at activeIdx */}
        {activePoint && (
          <g pointerEvents="none">
            <line
              x1={xOf(activePoint.month)}
              y1={padT - 8}
              x2={xOf(activePoint.month)}
              y2={baseY}
              stroke={fg}
              strokeWidth="1"
              strokeDasharray="3 4"
              opacity="0.55"
            />
            <circle cx={xOf(activePoint.month)} cy={yOf(activePoint.sovarisCumulative)} r="4" fill={fg} />
          </g>
        )}

        {/* Pulsing 3D Break-Even Beacon */}
        {beRow && (
          <g pointerEvents="none">
            <line
              x1={xOf(beRow.month)}
              y1={padT}
              x2={xOf(beRow.month)}
              y2={baseY}
              stroke={fg}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle
              cx={xOf(beRow.month)}
              cy={yOf(beRow.sovarisCumulative)}
              r="11"
              fill="none"
              stroke={fg}
              strokeWidth="1.4"
              className="arm-beacon-ring"
            />
            <circle cx={xOf(beRow.month)} cy={yOf(beRow.sovarisCumulative)} r="5.5" fill={fg} />
            <rect
              x={Math.min(width - padR - 125, xOf(beRow.month) + 10)}
              y={padT + 2}
              width="116"
              height="20"
              fill={fg}
            />
            <text
              x={Math.min(width - padR - 125, xOf(beRow.month) + 10) + 58}
              y={padT + 15}
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill={dark ? "#060606" : "#ffffff"}
              fontWeight="600"
            >
              BREAK-EVEN M{beRow.month}
            </text>
          </g>
        )}
      </svg>

      {/* Bottom Legend */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          borderTop: `1px solid ${gridStroke}`,
          paddingTop: 10,
        }}
      >
        <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <span className="a-mono-sm" style={{ color: fg, display: "inline-flex", alignItems: "center", gap: 7 }}>
            <i style={{ width: 10, height: 10, background: fg, display: "inline-block" }} />
            Sovaris 3D Cumulative Spend
          </span>
          <span className="a-mono-sm" style={{ color: fgMuted, display: "inline-flex", alignItems: "center", gap: 7 }}>
            <i
              style={{
                width: 10,
                height: 10,
                border: `1px solid ${fgMuted}`,
                display: "inline-block",
              }}
            />
            Other Providers 3D Baseline
          </span>
        </div>
        <span className="a-mono-sm">Hover any 3D pillar to inspect · Live telemetry sweep</span>
      </div>
    </div>
  );
}
