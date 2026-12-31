"use client";

import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS, SITE_META } from "@/data/site";
import { ArmoryLogoMark, ArmoryRails, PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";

export function SiteFooter() {
  const { openEnquiryModal, openPrivacyModal } = useModals();

  return (
    <footer className="arm-section arm-dark" style={{ borderBottom: 0 }}>
      <ArmoryRails />
      <div className="arm-grid">
        {/* Col 1: Brand mark & tagline */}
        <div
          className="arm-col-1 arm-pad"
          style={{ display: "grid", alignContent: "space-between", gap: 24 }}
        >
          <div style={{ display: "grid", gap: 16 }}>
            <ArmoryLogoMark size={44} />
            <p className="a-body" style={{ maxWidth: 260 }}>
              {SITE_META.footerTagline}
            </p>
          </div>
          <div>
            <button
              type="button"
              className="arm-btn"
              onClick={() => openEnquiryModal({ purpose: "assessment" })}
            >
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>Free cost assessment</span>
            </button>
          </div>
        </div>

        {/* Cols 2–4: Footer Columns */}
        {FOOTER_COLUMNS.map((col, idx) => (
          <div
            key={col.heading}
            className={`arm-col-${idx + 2} arm-pad`}
            style={{ display: "grid", alignContent: "start", gap: 16 }}
          >
            <span className="a-mono-sm">{col.heading}</span>
            <ul style={{ display: "grid", gap: 10 }}>
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="a-body"
                    style={{ color: "var(--text-dark-1)", transition: "opacity 0.2s" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom utility strip */}
      <div
        className="arm-grid"
        style={{
          borderTop: "1px solid var(--line-dark)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          className="arm-col-1-2"
          style={{ padding: "14px 32px", display: "flex", alignItems: "center", gap: 10 }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              background: "var(--white)",
              display: "inline-block",
            }}
          />
          <span className="a-mono-sm" style={{ color: "var(--text-dark-2)" }}>
            {SITE_META.tagline}
          </span>
        </div>
        <div
          className="arm-col-3-4"
          style={{
            padding: "14px 32px",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            className="a-mono-sm"
            style={{ color: "var(--text-dark-2)" }}
            onClick={openPrivacyModal}
          >
            Privacy
          </button>
          <Link href="/pricing/calculator" className="a-mono-sm" style={{ color: "var(--text-dark-2)" }}>
            Calculator
          </Link>
          <Link href="/faq" className="a-mono-sm" style={{ color: "var(--text-dark-2)" }}>
            FAQ
          </Link>
        </div>
      </div>

      {/* Giant Edge-to-Edge Gasoek One Wordmark */}
      <div className="arm-wordmark-row" aria-hidden="true">
        <span>sovaris</span>
      </div>

      <div
        style={{
          padding: "18px 24px 26px",
          textAlign: "center",
          borderTop: "1px solid var(--line-dark)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <p className="a-mono-sm">
          ©{new Date().getFullYear()} {SITE_META.brand}. Fine-tuned open-source AI systems on your infrastructure.
        </p>
      </div>
    </footer>
  );
}
