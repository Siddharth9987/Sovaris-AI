"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_META } from "@/data/site";
import { ArmoryLogoMark, PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Open-Source Models", href: "/models" },
  { label: "Deployment & Security", href: "/deployment" },
  { label: "Industries", href: "/industries" },
];

const RESOURCE_LINKS = [
  { label: "Pricing Overview", href: "/pricing" },
  { label: "Cost Calculator", href: "/pricing/calculator" },
  { label: "Engagement Models", href: "/pricing/engagement-models" },
  { label: "Guides & Checklist", href: "/resources" },
  { label: "FAQs", href: "/faq" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openEnquiryModal, openPrivacyModal } = useModals();
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    setOverlayOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOverlayOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="arm-header">
        <Link
          href="/"
          aria-label={`${SITE_META.brand}, home`}
          style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
          onClick={() => setOverlayOpen(false)}
        >
          <ArmoryLogoMark size={22} />
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              textTransform: "lowercase",
            }}
          >
            {SITE_META.brand}
          </span>
        </Link>

        <button
          type="button"
          className="arm-menu-toggle"
          aria-expanded={overlayOpen}
          aria-controls="armory-nav-overlay"
          aria-label={overlayOpen ? "Close navigation" : "Open full navigation"}
          onClick={() => setOverlayOpen((prev) => !prev)}
        >
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
      </header>

      {/* Always-mounted 50/50 Split Full-Screen Navigation Overlay for silky open/close transitions */}
      <div
        id="armory-nav-overlay"
        className="arm-nav-overlay"
        data-open={overlayOpen ? "true" : "false"}
        data-lenis-prevent=""
        role="dialog"
        aria-modal="true"
        aria-hidden={!overlayOpen}
        aria-label="Site navigation"
      >
        {/* Left 50%: Dark halftone dot-matrix curtain */}
        <div className="arm-nav-left">
          <div style={{ display: "grid", gap: 20 }}>
            <span className="a-mono-sm">Sovaris 2026</span>
            <h2 className="a-h3" style={{ maxWidth: 460 }}>
              {SITE_META.footerTagline}
            </h2>
          </div>

          <div style={{ display: "grid", gap: 14, paddingTop: 32 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button
                type="button"
                className="arm-btn"
                tabIndex={overlayOpen ? 0 : -1}
                onClick={() => {
                  setOverlayOpen(false);
                  openEnquiryModal({ purpose: "assessment" });
                }}
              >
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Free cost assessment</span>
              </button>
              <button
                type="button"
                className="arm-btn arm-btn-ghost"
                tabIndex={overlayOpen ? 0 : -1}
                onClick={() => {
                  setOverlayOpen(false);
                  openEnquiryModal({ purpose: "demo" });
                }}
              >
                <span>Book a demo</span>
              </button>
            </div>
            <p className="a-mono-sm">{SITE_META.tagline}</p>
          </div>
        </div>

        {/* Right 50%: Top Light Panel + Bottom Monochrome 3D Architectural Panel */}
        <div className="arm-nav-right">
          <div className="arm-nav-right-top">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="a-mono-sm" style={{ color: "var(--text-light-3)" }}>
                Navigation Directory
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 28,
              }}
            >
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <span className="a-mono-sm" style={{ color: "var(--text-light-4)" }}>
                  Quick Links
                </span>
                <ul style={{ display: "grid", gap: 10 }}>
                  {QUICK_LINKS.map((item, idx) => (
                    <li
                      key={item.href}
                      className="arm-nav-link-item"
                      style={{ ["--nav-i" as string]: idx }}
                    >
                      <Link
                        href={item.href}
                        tabIndex={overlayOpen ? 0 : -1}
                        className="a-h5"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 19 }}
                        onClick={() => setOverlayOpen(false)}
                      >
                        <span>{item.label}</span>
                        <span className="a-mono-sm">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <span className="a-mono-sm" style={{ color: "var(--text-light-4)" }}>
                  Pricing &amp; Resources
                </span>
                <ul style={{ display: "grid", gap: 10 }}>
                  {RESOURCE_LINKS.map((item, idx) => (
                    <li
                      key={item.href}
                      className="arm-nav-link-item"
                      style={{ ["--nav-i" as string]: idx + QUICK_LINKS.length }}
                    >
                      <Link
                        href={item.href}
                        tabIndex={overlayOpen ? 0 : -1}
                        className="a-h5"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 19 }}
                        onClick={() => setOverlayOpen(false)}
                      >
                        <span>{item.label}</span>
                        <span className="a-mono-sm">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="arm-nav-right-bottom dot-matrix-dark">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="a-mono-sm">Private AI Architecture</span>
              <span className="a-mono-sm">25 Active Routes</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <span className="a-mono-sm">Dec 31, 2026</span>
              <div style={{ display: "flex", gap: 16 }}>
                <button
                  type="button"
                  tabIndex={overlayOpen ? 0 : -1}
                  className="a-mono-sm arm-link-sweep"
                  style={{ color: "var(--white)" }}
                  onClick={() => {
                    setOverlayOpen(false);
                    openPrivacyModal();
                  }}
                >
                  Privacy
                </button>
                <Link
                  href="/pricing/calculator"
                  tabIndex={overlayOpen ? 0 : -1}
                  className="a-mono-sm arm-link-sweep"
                  style={{ color: "var(--white)" }}
                  onClick={() => setOverlayOpen(false)}
                >
                  Calculator
                </Link>
                <Link
                  href="/faq"
                  tabIndex={overlayOpen ? 0 : -1}
                  className="a-mono-sm arm-link-sweep"
                  style={{ color: "var(--white)" }}
                  onClick={() => setOverlayOpen(false)}
                >
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
