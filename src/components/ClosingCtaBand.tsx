"use client";

import React, { useState } from "react";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";

export function ClosingCtaBand({
  heading = "Start with one workflow.",
  description = "Show us the recurring task or high monthly bill you want to replace with fine-tuned open-source AI.",
  primaryLabel = "Get a free AI cost assessment",
  secondaryLabel = "Book a demo",
  eyebrow = "Get started",
}: {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  eyebrow?: string;
}) {
  const { openEnquiryModal } = useModals();
  const [quickWorkflow, setQuickWorkflow] = useState("");

  return (
    <section
      className="arm-section arm-dark dot-matrix-dark"
      aria-labelledby="closing-cta-title"
      style={{
        backgroundImage:
          "radial-gradient(circle at 75% 30%, rgba(255,255,255,0.08), transparent 55%), radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 10px 10px",
      }}
    >
      <ArmoryRails />
      <div className="arm-grid" style={{ paddingBlock: "40px 56px" }}>
        <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 20 }}>
          <ArmoryEyebrow label={eyebrow} />
          <h2 id="closing-cta-title" className="a-h2" style={{ maxWidth: 680 }}>
            {heading}
          </h2>
          <p className="a-body-lg" style={{ maxWidth: 560 }}>
            {description}
          </p>

          {/* Armory inline translucent bar + dual CTAs */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              openEnquiryModal({
                purpose: "assessment",
                prefillWorkflow: quickWorkflow,
              });
            }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "stretch",
              gap: 10,
              maxWidth: 620,
              paddingTop: 8,
            }}
          >
            <input
              type="text"
              value={quickWorkflow}
              onChange={(e) => setQuickWorkflow(e.target.value)}
              placeholder="e.g. Invoice matching, ERP lookup, $1,200/mo AI bill..."
              aria-label="Describe one recurring workflow"
              style={{
                flex: "1 1 240px",
                height: 40,
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid var(--line-dark-strong)",
                padding: "0 14px",
                color: "var(--white)",
                fontSize: 14,
                outline: "none",
              }}
            />
            <button type="submit" className="arm-btn">
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>{primaryLabel}</span>
            </button>
            <button
              type="button"
              className="arm-btn arm-btn-ghost"
              onClick={() => openEnquiryModal({ purpose: "demo" })}
            >
              <span>{secondaryLabel}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
