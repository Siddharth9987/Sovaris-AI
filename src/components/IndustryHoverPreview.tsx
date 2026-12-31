"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { INDUSTRIES, IndustryItem } from "@/data/industries";
import { useModals } from "./ModalContext";

export function IndustryHoverRows({ dark = false }: { dark?: boolean }) {
  const { openEnquiryModal } = useModals();
  const [canHover, setCanHover] = useState(false);
  const [hovered, setHovered] = useState<IndustryItem | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canHover) {
      setHovered(null);
      return;
    }

    let rafId = 0;
    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;

      const el = floatRef.current;
      if (el) {
        const vw = window.innerWidth;
        const cardW = 290;
        const cardH = 184;
        const left = Math.min(vw - cardW - 16, Math.max(16, currentPos.current.x + 22));
        const top = Math.max(16, currentPos.current.y - cardH - 14);
        el.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const clearHover = () => setHovered(null);
    window.addEventListener("scroll", clearHover, { passive: true });
    window.addEventListener("touchstart", clearHover, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", clearHover);
      window.removeEventListener("touchstart", clearHover);
    };
  }, [canHover]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!canHover) return;
    targetPos.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div className="arm-grid" onMouseMove={handleMouseMove}>
      {INDUSTRIES.map((ind) => (
        <div
          key={ind.slug}
          className={dark ? undefined : "arm-case-row"}
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            borderTop: dark ? "1px solid var(--line-dark)" : undefined,
            transition: "background-color var(--dur-2) var(--ease-lux)",
          }}
          onMouseEnter={(e) => {
            if (!canHover) return;
            targetPos.current = { x: e.clientX, y: e.clientY };
            if (!hovered) {
              currentPos.current = { x: e.clientX, y: e.clientY };
            }
            setHovered(ind);
          }}
          onMouseLeave={() => {
            if (!canHover) return;
            setHovered((prev) => (prev?.slug === ind.slug ? null : prev));
          }}
        >
          <div className="arm-grid" style={{ alignItems: "center" }}>
            <div className="arm-col-1 arm-pad" style={{ display: "grid", gap: 4 }}>
              <span className="a-mono" style={{ fontWeight: 500 }}>
                {ind.name}
              </span>
              <span className="a-mono-sm">{ind.records.length} connected systems</span>
            </div>
            <div className="arm-col-2 arm-pad">
              <span className="a-mono-sm">// 2026 · {ind.topic}</span>
            </div>
            <div className="arm-col-3 arm-pad" style={{ display: "grid", gap: 8 }}>
              <h3 className="a-h5">
                <Link href={`/industries/${ind.slug}`}>“{ind.question}”</Link>
              </h3>
              <p className="a-body">{ind.answer}</p>
              <p className="a-mono-sm" style={{ color: dark ? "var(--white)" : "var(--dark)" }}>
                Action: {ind.suggestedAction}
              </p>
            </div>
            <div
              className="arm-col-4 arm-pad"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <button
                type="button"
                className="a-mono-sm arm-link-sweep"
                style={{ color: dark ? "var(--white)" : "var(--dark)" }}
                onClick={() =>
                  openEnquiryModal({
                    purpose: "pilot",
                    prefillWorkflow: `${ind.name} — ${ind.topic}: ${ind.question}`,
                  })
                }
              >
                Discuss workflow
              </button>
              <Link
                href={`/industries/${ind.slug}`}
                className="arm-chevron a-h5"
                aria-label={`Open ${ind.name} workflow`}
              >
                »
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Floating Cursor-Following Preview Card (Desktop fine-pointer hover only) */}
      {canHover && hovered && (
        <div
          ref={floatRef}
          className="arm-hover-float"
          aria-hidden="true"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: 290,
            height: 184,
            zIndex: 95,
            pointerEvents: "none",
            background: "#060606",
            border: "1px solid rgba(255,255,255,0.28)",
            boxShadow: "0 24px 48px rgba(6,6,6,0.35)",
            overflow: "hidden",
          }}
        >
          <img
            src={`/industries/${hovered.slug}.jpg`}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6,6,6,0.05) 35%, rgba(6,6,6,0.88) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "10px 12px",
              gap: 2,
            }}
          >
            <span className="a-mono-sm" style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
              // {hovered.topic}
            </span>
            <span style={{ color: "#ffffff", fontSize: 13, fontWeight: 500 }}>
              {hovered.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
