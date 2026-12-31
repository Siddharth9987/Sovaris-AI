"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RESEARCH_GUIDES, ROLLOUT_SLIDES } from "@/data/resources";
import { ArmoryEyebrow, PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";

export function ResourcesClient() {
  const { trackOptInEvent } = useModals();
  const [slideIdx, setSlideIdx] = useState(0);

  const slide = ROLLOUT_SLIDES[slideIdx];

  return (
    <div style={{ display: "grid", gap: 48 }}>
      {/* 5-Slide Rollout Playbook */}
      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "grid", gap: 8 }}>
            <ArmoryEyebrow label="5-step rollout playbook" />
            <h2 className="a-h2">Plan your implementation from scope to ownership.</h2>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="arm-btn arm-btn-ghost"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + ROLLOUT_SLIDES.length) % ROLLOUT_SLIDES.length)
              }
            >
              <span>← Prev</span>
            </button>
            <button
              type="button"
              className="arm-btn"
              onClick={() => setSlideIdx((prev) => (prev + 1) % ROLLOUT_SLIDES.length)}
            >
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>Next slide</span>
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
          {ROLLOUT_SLIDES.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setSlideIdx(idx)}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                border: "1px solid var(--line-dark-strong)",
                background: idx === slideIdx ? "var(--white)" : "var(--dark-surface)",
                color: idx === slideIdx ? "var(--dark)" : "var(--white)",
                display: "grid",
                gap: 4,
              }}
            >
              <span className="a-mono-sm" style={{ color: "inherit", opacity: 0.65 }}>
                Slide {s.step}
              </span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{s.title}</span>
            </button>
          ))}
        </div>

        <div
          key={slide.step}
          className="dot-matrix-dark arm-panel-enter"
          style={{
            border: "1px solid var(--white)",
            background: "var(--dark-surface)",
            padding: 32,
            display: "grid",
            gap: 12,
          }}
        >
          <span className="a-mono-sm" style={{ color: "var(--white)" }}>
            // Step {slide.step} of 05
          </span>
          <h3 className="a-h3">{slide.title}</h3>
          <p className="a-body-lg" style={{ maxWidth: 680 }}>
            {slide.body}
          </p>
        </div>
      </div>

      {/* Readiness Checklist PDF Download */}
      <div
        style={{
          border: "1px solid var(--line-dark-strong)",
          background: "var(--dark-surface)",
          padding: 28,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div style={{ display: "grid", gap: 8, maxWidth: 640 }}>
          <ArmoryEyebrow label="Downloadable PDF" />
          <h2 className="a-h3">Private AI Readiness Checklist</h2>
          <p className="a-body">
            A single-page engineering &amp; procurement checklist covering workflow scope, evaluation
            datasets, system permissions, and infrastructure governance.
          </p>
        </div>
        <a
          href="/private-ai-readiness-checklist.pdf"
          download="Sovaris-Private-AI-Readiness-Checklist.pdf"
          className="arm-btn"
          onClick={() => {
            void trackOptInEvent("checklist");
          }}
        >
          <span className="arm-btn-box">
            <PixelArrow />
          </span>
          <span>Download Checklist PDF</span>
        </a>
      </div>

      {/* 3 Research Guides */}
      <div style={{ display: "grid", gap: 20 }}>
        <div style={{ display: "grid", gap: 8 }}>
          <ArmoryEyebrow label="Research guides" />
          <h2 className="a-h2">Practical guides for finance, operations, and IT.</h2>
        </div>

        <div style={{ borderTop: "1px solid var(--line-dark-strong)" }}>
          {RESEARCH_GUIDES.map((guide, idx) => (
            <div
              key={guide.slug}
              style={{
                borderBottom: "1px solid var(--line-dark)",
                padding: "22px 12px",
                display: "grid",
                gridTemplateColumns: "48px minmax(0, 1fr) auto",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span className="a-mono-sm">0{idx + 1}</span>
              <div style={{ display: "grid", gap: 6 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                    {guide.category}
                  </span>
                  <span className="a-mono-sm">{guide.readTime}</span>
                </div>
                <h3 className="a-h5">
                  <Link href={`/resources/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p className="a-body">{guide.description}</p>
              </div>
              <Link href={`/resources/${guide.slug}`} className="a-h5" aria-label={`Read ${guide.title}`}>
                »
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
