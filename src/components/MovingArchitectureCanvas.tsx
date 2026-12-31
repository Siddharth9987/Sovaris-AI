"use client";

import React, { useEffect, useState } from "react";
import { ModelLogo } from "./ArmoryPrimitives";

const TOP_NODES = [
  { id: "trigger", title: "ERP Trigger", sub: "IMAP / Webhook", icon: "mail" },
  { id: "extract", title: "Edit Fields", sub: "Manual / Extract", icon: "edit" },
  { id: "agent", title: "AI Agent", sub: "Fine-Tuned Model", icon: "bolt", wide: true },
  { id: "code", title: "Policy Check", sub: "Rules & RAG", icon: "code" },
  { id: "draft", title: "Prepare Draft", sub: "Human Gate", icon: "edit" },
];

const BOTTOM_NODES = [
  { id: "review", title: "Approval Queue", sub: "sendAndWait sign-off", icon: "send" },
  { id: "branch", title: "If", sub: "Approved?", icon: "branch" },
  { id: "commit", title: "Send / ERP Sync", sub: "Commit Action", icon: "action" },
];

function NodeIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "mail":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "edit":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case "bolt":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2L4 14h6.5L9 22l11-12h-6.5L13 2z" />
        </svg>
      );
    case "code":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case "send":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      );
    case "branch":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4l16 8-16 8 4-8-4-8z" />
        </svg>
      );
  }
}

export function MovingArchitectureCanvas({
  onOpenDemo,
}: {
  onOpenDemo: () => void;
}) {
  const [mode, setMode] = useState<"agent" | "chat">("agent");
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 8);
    }, 1350);
    return () => window.clearInterval(id);
  }, []);

  // Dot sphere points for AI CHAT view
  const sphereDots: { cx: number; cy: number; o: number }[] = [];
  for (let lat = -4; lat <= 4; lat++) {
    const rLat = Math.cos((lat / 5) * (Math.PI / 2));
    const y = 70 + lat * 12;
    const count = Math.max(4, Math.round(rLat * 14));
    for (let lon = 0; lon < count; lon++) {
      const ang = (lon / count) * Math.PI * 2;
      const x = 70 + Math.sin(ang) * rLat * 54;
      const depth = (Math.cos(ang) + 1) / 2;
      sphereDots.push({ cx: Number(x.toFixed(1)), cy: Number(y.toFixed(1)), o: 0.22 + depth * 0.78 });
    }
  }

  return (
    <div
      className="dot-matrix-dark"
      style={{
        borderTop: "1px solid var(--line-dark)",
        borderBottom: "1px solid var(--line-dark)",
        backgroundColor: "var(--dark-surface)",
        position: "relative",
        zIndex: 2,
        padding: "24px 20px",
      }}
    >
      <div
        style={{
          maxWidth: 1380,
          marginInline: "auto",
          border: "1px solid var(--line-dark-strong)",
          background: "rgba(6, 6, 6, 0.92)",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        }}
      >
        {/* Decorative top-left hatch + rotated HOST right + AUTO bottom-left */}
        <span
          className="a-mono-sm"
          style={{
            position: "absolute",
            top: 22,
            right: 12,
            writingMode: "vertical-rl",
            fontSize: 10,
            color: "var(--text-dark-3)",
            zIndex: 3,
          }}
        >
          HOST
        </span>

        {/* Left Sidebar: Orbitron AI AGENT / AI CHAT + You Cursor + STACK */}
        <div
          style={{
            borderRight: "1px solid var(--line-dark)",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 24,
            maxWidth: 290,
            position: "relative",
          }}
        >
          <div style={{ display: "grid", gap: 16 }}>
            {/* Top decorative white bracket + hatch */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                className="hatch-dark"
                style={{ width: 14, height: 42, borderRight: "1px solid var(--line-dark-strong)" }}
              />
              <div style={{ display: "grid", gap: 8, flex: 1 }}>
                <button
                  type="button"
                  className="a-orbitron"
                  onClick={() => setMode("agent")}
                  style={{
                    padding: "10px 12px",
                    border: "1px solid var(--line-dark-strong)",
                    background: mode === "agent" ? "var(--white)" : "var(--dark)",
                    color: mode === "agent" ? "var(--dark)" : "var(--white)",
                    textAlign: "center",
                  }}
                >
                  AI AGENT
                </button>
                <div style={{ position: "relative" }}>
                  <button
                    type="button"
                    className="a-orbitron"
                    onClick={() => setMode("chat")}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid var(--line-dark-strong)",
                      background: mode === "chat" ? "var(--white)" : "var(--dark)",
                      color: mode === "chat" ? "var(--dark)" : "var(--white)",
                      textAlign: "center",
                    }}
                  >
                    AI CHAT
                  </button>
                  {/* Floating moving "You" pill */}
                  <span
                    className="arm-you-cursor"
                    style={{
                      position: "absolute",
                      right: 10,
                      bottom: -18,
                      borderRadius: 999,
                      background: "var(--dark-elevated)",
                      border: "1px solid var(--line-dark-strong)",
                      color: "var(--white)",
                      padding: "2px 10px",
                      fontSize: 11,
                      fontFamily: "var(--font-sans)",
                      pointerEvents: "none",
                      zIndex: 4,
                    }}
                  >
                    You
                  </span>
                </div>
              </div>
            </div>

            {/* STACK 3x2 grid of Open-Source Model Icons */}
            <div style={{ display: "grid", gap: 10, paddingTop: 10 }}>
              <span className="a-mono-sm" style={{ fontSize: 10 }}>
                STACK
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                {["llama", "qwen", "mistral", "deepseek", "more"].map((id) => (
                  <div
                    key={id}
                    title={id.toUpperCase()}
                    style={{
                      height: 44,
                      border: "1px solid var(--line-dark)",
                      background: "var(--dark-surface)",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--text-dark-2)",
                    }}
                  >
                    <ModelLogo id={id} size={18} />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={onOpenDemo}
                  title="Open 24s Demo Walkthrough"
                  style={{
                    height: 44,
                    border: "1px solid var(--line-dark-strong)",
                    background: "var(--dark)",
                    display: "grid",
                    placeItems: "center",
                    color: "var(--white)",
                    fontSize: 16,
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="a-mono-sm" style={{ fontSize: 10 }}>
              AUTO
            </span>
            <div className="hatch-dark" style={{ height: 10, flex: 1 }} />
          </div>
        </div>

        {/* Right Moving Node-Graph Canvas */}
        <div
          style={{
            gridColumn: "span 2",
            padding: 20,
            display: "grid",
            gap: 24,
            minHeight: 380,
            alignContent: "space-between",
          }}
        >
          {/* Top Toolbar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              paddingRight: 24,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  border: "1px solid var(--line-dark)",
                  padding: "6px 10px",
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  color: "var(--text-dark-3)",
                }}
              >
                ↶ &nbsp; ↷
              </span>
              <span
                className="a-orbitron"
                style={{
                  border: "1px solid var(--line-dark)",
                  padding: "7px 12px",
                  fontSize: 10,
                }}
              >
                AGENT MODE ✦
              </span>
              <span
                className="a-orbitron"
                style={{
                  border: "1px solid var(--line-dark)",
                  padding: "7px 12px",
                  fontSize: 10,
                  color: "var(--text-dark-2)",
                }}
              >
                SOVARIS_FLOW ⑂
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenDemo}
              className="a-mono-sm"
              style={{
                border: "1px solid var(--line-dark-strong)",
                padding: "6px 12px",
                color: "var(--white)",
                background: "var(--dark-surface)",
              }}
            >
              ▶ Watch 24s Demo
            </button>
          </div>

          {mode === "agent" ? (
            <div
              key="agent-graph"
              className="arm-panel-enter"
              style={{ display: "grid", gap: 28, position: "relative", paddingBlock: 12 }}
            >
              {/* SVG Moving Circuit Lines behind nodes */}
              <svg
                viewBox="0 0 920 230"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
              >
                {/* Top horizontal connector */}
                <line
                  x1="70"
                  y1="44"
                  x2="830"
                  y2="44"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                  className="arm-flow-path"
                />
                {/* Wrap-around dashed route from right of top row to left of bottom row */}
                <path
                  d="M 830 44 L 875 44 L 875 112 L 245 112 L 245 170 L 290 170"
                  fill="none"
                  stroke="rgba(255,255,255,0.26)"
                  strokeWidth="1.5"
                  className="arm-flow-path"
                />
                {/* Bottom horizontal connector */}
                <line
                  x1="290"
                  y1="170"
                  x2="760"
                  y2="170"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                  className="arm-flow-path"
                />
              </svg>

              {/* Top Row of 5 Moving Nodes */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
                  gap: 16,
                  alignItems: "start",
                }}
              >
                {TOP_NODES.map((node, idx) => {
                  const active = activeNode === idx;
                  return (
                    <div
                      key={node.id}
                      style={{
                        display: "grid",
                        justifyItems: "center",
                        gap: 8,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          minWidth: node.wide ? 148 : 68,
                          height: 62,
                          padding: node.wide ? "0 14px" : "0 12px",
                          borderRadius: 10,
                          border: `1.5px solid ${active ? "var(--white)" : "rgba(255,255,255,0.24)"}`,
                          background: active ? "#161616" : "#090909",
                          boxShadow: active ? "0 0 22px rgba(255,255,255,0.16)" : "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          transition: "all 0.35s var(--ease-lux)",
                          transform: active ? "translateY(-3px)" : "none",
                        }}
                      >
                        <NodeIcon kind={node.icon} />
                        {node.wide && (
                          <div style={{ textAlign: "left" }}>
                            <div style={{ fontSize: 13, fontWeight: 500 }}>{node.title}</div>
                            <div style={{ fontSize: 10, color: "var(--text-dark-3)" }}>
                              {node.sub}
                            </div>
                          </div>
                        )}
                      </div>
                      {!node.wide && (
                        <div>
                          <div style={{ fontSize: 12, color: active ? "var(--white)" : "var(--text-dark-2)" }}>
                            {node.title}
                          </div>
                          <div style={{ fontSize: 10, color: "var(--text-dark-4)" }}>{node.sub}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row of 3 Moving Nodes + Add Node */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "start",
                  gap: 28,
                }}
              >
                {BOTTOM_NODES.map((node, i) => {
                  const idx = i + 5;
                  const active = activeNode === idx;
                  return (
                    <div
                      key={node.id}
                      style={{
                        display: "grid",
                        justifyItems: "center",
                        gap: 8,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 64,
                          height: 62,
                          borderRadius: 10,
                          border: `1.5px solid ${active ? "var(--white)" : "rgba(255,255,255,0.24)"}`,
                          background: active ? "#161616" : "#090909",
                          boxShadow: active ? "0 0 22px rgba(255,255,255,0.16)" : "none",
                          display: "grid",
                          placeItems: "center",
                          transition: "all 0.35s var(--ease-lux)",
                          transform: active ? "translateY(-3px)" : "none",
                        }}
                      >
                        <NodeIcon kind={node.icon} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: active ? "var(--white)" : "var(--text-dark-2)" }}>
                          {node.title}
                        </div>
                        <div style={{ fontSize: 10, color: "var(--text-dark-4)" }}>{node.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              key="chat-sphere"
              className="arm-panel-enter"
              style={{
                display: "grid",
                justifyItems: "center",
                gap: 20,
                paddingBlock: 16,
              }}
            >
              <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
                {sphereDots.map((d, i) => (
                  <circle
                    key={i}
                    cx={d.cx}
                    cy={d.cy}
                    r="1.8"
                    fill="var(--white)"
                    opacity={d.o}
                  />
                ))}
              </svg>
              <div
                style={{
                  width: "100%",
                  maxWidth: 460,
                  border: "1px solid var(--line-dark-strong)",
                  background: "var(--dark)",
                  padding: "10px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 13, color: "var(--text-dark-3)" }}>
                  Ask Sovaris private AI anything about ERP, stock, or policy...
                </span>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  style={{
                    background: "var(--white)",
                    color: "var(--dark)",
                    padding: "5px 12px",
                    fontSize: 11,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  RUN
                </button>
              </div>
            </div>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid var(--line-dark)",
              paddingTop: 10,
            }}
          >
            <span className="a-mono-sm" style={{ fontSize: 10 }}>
              LIVE SYSTEM TOPOLOGY · 8 NODES · PRIVATE PERIMETER
            </span>
            <span className="a-mono-sm" style={{ fontSize: 10, color: "var(--white)" }}>
              ACTIVE NODE: 0{activeNode + 1}/08
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
