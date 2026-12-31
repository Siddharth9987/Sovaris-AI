"use client";

import React, { useState } from "react";
import Link from "next/link";
import { OPEN_SOURCE_MODELS } from "@/data/models";
import {
  HOME_HOW_WE_DO_IT,
  HOME_WHAT_WE_DO,
  WHY_SOVARIS_PRINCIPLES,
} from "@/data/home";
import { RESEARCH_GUIDES } from "@/data/resources";
import { FAQS, FaqItem } from "@/data/faq";
import { SERVICES } from "@/data/services";
import { CURRENCY_PRESETS, calculateCosts } from "@/lib/costs";
import { ArmoryEyebrow, ArmoryRails, EcosystemLogo, ModelLogo, PixelArrow } from "./ArmoryPrimitives";
import { MovingArchitectureCanvas } from "./MovingArchitectureCanvas";
import { IndustryHoverRows } from "./IndustryHoverPreview";
import { HeroIsometricScene } from "./HeroIsometricScene";
import { CostChart } from "./CostChart";
import { PolicyDemo } from "./PolicyDemo";
import { ClosingCtaBand } from "./ClosingCtaBand";
import { useModals } from "./ModalContext";
import { AnimatedCounter, ScrollTextReveal } from "./ScrollReveal";

const USD_SNAPSHOT_SUMMARY = calculateCosts({
  ...CURRENCY_PRESETS.USD,
  mode: "simple",
  horizon: 60,
});

const PRODUCT_FEATURES_TABS = [
  {
    id: "fine-tuning",
    tab: "FINE-TUNING",
    title: "Domain-tuned open weights",
    body: "We benchmark Llama, Qwen, Mistral, and DeepSeek on your real examples, fine-tune weights on your terminology and rules, and validate accuracy on held-out cases.",
    badge: "MODEL BENCHMARK",
    mockTitle: "Evaluation | Held-Out Suite",
    mockLines: [
      "Candidate: Llama 3.3 70B · Qwen3 32B · Mistral Small",
      "Routing accuracy: 96.4% (+21.8% vs base prompt)",
      "Deployment target: Isolated VPC / On-Prem GPU",
    ],
  },
  {
    id: "integration",
    tab: "INTEGRATION",
    title: "Connected to your ERP & CRM",
    body: "Wire fine-tuned inference cleanly into SAP, NetSuite, Salesforce, PostgreSQL, or internal ticketing tools via read/write connectors with user-level permissions.",
    badge: "LIVE CONNECTORS",
    mockTitle: "Permissions | Role Mapping",
    mockLines: [
      "Connector: ERP Stock Ledger (Read-Only)",
      "Connector: CRM Orders & Dispatch (Scoped)",
      "Approval gate: Human sign-off required",
    ],
  },
  {
    id: "documents",
    tab: "DOCUMENTS & RAG",
    title: "Cited answers & invoice checks",
    body: "Retrieve only approved policy clauses or compare scanned supplier invoices against purchase orders with field-level highlights and explicit safe refusals.",
    badge: "SOURCE CITATIONS",
    mockTitle: "Policy RAG | Purchase Policy",
    mockLines: [
      "Query: Who approves $8,000?",
      "Clause 01: Above $5,000 -> Finance Director",
      "Missing evidence -> Safe refusal triggered",
    ],
  },
  {
    id: "deploy",
    tab: "PRIVATE DEPLOY",
    title: "Run inside your perimeter",
    body: "Deploy on your own servers, inside your private cloud VPC, or in a hybrid setup with zero third-party per-token charges and full commercial licence clarity.",
    badge: "GO LIVE NOW",
    mockTitle: "Perimeter | On-Premise & VPC",
    mockLines: [
      "Data retention: 0% third-party training",
      "Backups: Encrypted weights + vector index",
      "Long-run savings: $110,000 over 10 years",
    ],
  },
];

export function HomeClient() {
  const { openDemoModal, openEnquiryModal, trackOptInEvent } = useModals();
  const [selectedModelId, setSelectedModelId] = useState<string>("llama");
  const [canvasTab, setCanvasTab] = useState<"agent" | "rag">("agent");
  const [featureTabIdx, setFeatureTabIdx] = useState(0);
  const [faqCategory, setFaqCategory] = useState<"All" | FaqItem["category"]>("All");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const selectedModel =
    OPEN_SOURCE_MODELS.find((m) => m.id === selectedModelId) ?? OPEN_SOURCE_MODELS[0];
  const activeFeature = PRODUCT_FEATURES_TABS[featureTabIdx];
  const visibleFaqs =
    faqCategory === "All" ? FAQS : FAQS.filter((f) => f.category === faqCategory);

  return (
    <>
      {/* =====================================================================
          SECTION 1: HERO (#060606 + Full-Bleed Background Video)
         ===================================================================== */}
      <section
        className="arm-section arm-dark"
        aria-labelledby="hero-title"
        style={{ minHeight: "100svh", display: "grid" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <video
            src="/hero-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6,6,6,0.45) 0%, rgba(6,6,6,0.35) 45%, rgba(6,6,6,0.82) 100%)",
            }}
          />
        </div>
        <ArmoryRails />

        <div
          className="arm-grid"
          style={{
            alignContent: "space-between",
            minHeight: "100svh",
            paddingTop: "var(--nav-height)",
            paddingBottom: 32,
          }}
        >
          {/* Top-Right (Cols 3–4): 4 Capabilities + Continuous Logo Marquee */}
          <div className="arm-col-1-2 arm-pad" style={{ paddingBlock: 16 }} />
          <div
            className="arm-col-3-4 arm-pad"
            style={{
              display: "grid",
              gap: 16,
              alignContent: "start",
              paddingTop: 22,
              paddingBottom: 12,
            }}
          >
            <ul style={{ display: "grid", gap: 4 }}>
              {[
                { label: "Model Fine-Tuning", href: "/services/fine-tuning" },
                { label: "System Integration", href: "/services/integration" },
                { label: "Knowledge & RAG", href: "/services/knowledge" },
                { label: "Private Deployment", href: "/services/deployment" },
              ].map((cap) => (
                <li key={cap.href}>
                  <Link
                    href={cap.href}
                    className="a-h4"
                    style={{
                      color: "var(--white)",
                      fontSize: "clamp(20px, 1.8vw, 28px)",
                      lineHeight: 1.25,
                      transition: "opacity 0.2s",
                    }}
                  >
                    {cap.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="arm-marquee-wrap" style={{ borderTop: "1px solid var(--line-dark)", paddingTop: 12 }}>
              <div className="arm-marquee-track">
                {[
                  "LLAMA 3.3",
                  "QWEN3 32B",
                  "MISTRAL SMALL",
                  "DEEPSEEK-R1",
                  "ON-PREMISE",
                  "PRIVATE VPC",
                  "LLAMA 3.3",
                  "QWEN3 32B",
                  "MISTRAL SMALL",
                  "DEEPSEEK-R1",
                  "ON-PREMISE",
                  "PRIVATE VPC",
                ].map((brand, i) => (
                  <span key={i} className="a-mono-sm" style={{ color: "var(--text-dark-3)" }}>
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Left (Cols 1–2): Hero Headline + Description + CTAs */}
          <div
            className="arm-col-1-2 arm-pad"
            style={{
              display: "grid",
              gap: 16,
              alignContent: "end",
              paddingTop: 16,
              paddingBottom: 48,
            }}
          >
            <h1 id="hero-title" className="hero-h1-two-line" style={{ display: "grid" }}>
              <span>Open-source AI.</span>
              <span style={{ color: "var(--text-dark-3)" }}>Fine-tuned underneath.</span>
            </h1>
            <p className="a-body-lg" style={{ maxWidth: 520, lineHeight: 1.55 }}>
              Sovaris fine-tunes leading open-source models (Llama, Qwen, Mistral, DeepSeek) on
              your business data, connects them directly to your ERP, CRM, and databases, and
              deploys them on infrastructure you own.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 2 }}>
              <button
                type="button"
                className="arm-btn"
                onClick={() => openEnquiryModal({ purpose: "assessment" })}
              >
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Get cost assessment</span>
              </button>
              <button
                type="button"
                className="arm-btn arm-btn-ghost"
                onClick={openDemoModal}
              >
                <span>Watch demo</span>
              </button>
            </div>
          </div>

          {/* Bottom-Right (Cols 3–4): USD Example Highlight Card */}
          <div
            className="arm-col-3-4 arm-pad"
            style={{
              display: "grid",
              alignContent: "end",
              paddingTop: 16,
              paddingBottom: 48,
            }}
          >
            <Link
              href="/pricing/calculator"
              style={{
                background: "rgba(11, 11, 11, 0.88)",
                border: "1px solid var(--line-dark-strong)",
                padding: 20,
                display: "grid",
                gap: 10,
                maxWidth: 440,
                justifySelf: "end",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  USD EXAMPLE · 10-MONTH PAYBACK
                </span>
                <span className="a-mono-sm">↗</span>
              </div>
              <p className="a-h5">$10,000 one-time + $200/mo vs $1,200/mo elsewhere</p>
              <span className="a-mono-sm">Open cost calculator →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: MODEL BADGES + INTRO STATEMENT + 4-PILLAR GRID (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-label="Open-source models and what we do">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 28 }}>
            {/* 4+1 Circular Model Logo Badges (Armory intro style) */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
              <span className="a-mono-sm" style={{ marginRight: 6 }}>
                Open-source models we fine-tune:
              </span>
              {OPEN_SOURCE_MODELS.map((m) => {
                const active = selectedModelId === m.id;
                const shortName = m.id === "more" ? "More" : m.family;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={shortName}
                    aria-pressed={active}
                    title={shortName}
                    onClick={() => setSelectedModelId(m.id)}
                    style={{
                      display: "grid",
                      justifyItems: "center",
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        border: `1px solid ${active ? "var(--white)" : "var(--line-dark-strong)"}`,
                        background: active ? "var(--white)" : "var(--dark-surface)",
                        color: active ? "var(--dark)" : "var(--white)",
                        transition: "background-color 0.2s, color 0.2s, border-color 0.2s",
                      }}
                    >
                      <ModelLogo id={m.id} size={24} />
                    </span>
                    <span
                      className="a-mono-sm"
                      style={{
                        fontSize: 10,
                        color: active ? "var(--white)" : "var(--text-dark-4)",
                      }}
                    >
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Model Spec Strip */}
            <div
              key={selectedModel.id}
              className="arm-panel-enter"
              style={{
                border: "1px solid var(--line-dark-strong)",
                background: "var(--dark-surface)",
                padding: 20,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
                alignItems: "center",
              }}
            >
              <div style={{ display: "grid", gap: 6 }}>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  // {selectedModel.family} · {selectedModel.strength}
                </span>
                <p className="a-h5">{selectedModel.title}</p>
                <p className="a-body">{selectedModel.description}</p>
              </div>
              <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
                <span className="a-mono-sm">Evaluation focus</span>
                <p className="a-body">{selectedModel.evaluationFocus}</p>
                <Link href="/models" className="a-mono-sm" style={{ color: "var(--white)" }}>
                  Compare all models ({selectedModel.modelReference}) →
                </Link>
              </div>
            </div>

            <ScrollTextReveal
              text="Custom AI you own and run on your infrastructure."
              mutedTail="Every business has different data, rules, and software. Instead of selling a one-size-fits-all product, we adapt open-source AI directly around how your company operates."
              className="a-h3"
              style={{ maxWidth: 880 }}
            />
            <p className="a-body" style={{ maxWidth: 640 }}>
              We benchmark leading open-source models on your real examples, connect them inside
              your tools, and keep long-run costs predictable.
            </p>
          </div>
        </div>

        {/* 4-Column Feature Row (Armory wireframe dot-matrix cards) */}
        <div
          className="arm-grid"
          style={{ borderTop: "1px solid var(--line-dark)", marginTop: 24 }}
        >
          {HOME_WHAT_WE_DO.map((item) => (
            <article
              key={item.num}
              className="arm-pad dot-matrix-dark"
              style={{
                borderRight: "1px solid var(--line-dark)",
                display: "grid",
                alignContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "grid", gap: 14 }}>
                <span className="a-mono-sm">{item.num}</span>
                <h3 className="a-h6" style={{ color: "var(--white)" }}>
                  {item.title}
                </h3>
                <p className="a-body">{item.body}</p>
              </div>
              <Link href={item.href} className="a-mono-sm" style={{ color: "var(--white)" }}>
                {item.linkLabel} →
              </Link>
            </article>
          ))}
          <article
            className="arm-pad dot-matrix-dark"
            style={{
              display: "grid",
              alignContent: "space-between",
              gap: 24,
            }}
          >
            <div style={{ display: "grid", gap: 14 }}>
              <span className="a-mono-sm">04</span>
              <h3 className="a-h6" style={{ color: "var(--white)" }}>
                Zero proprietary lock-in
              </h3>
              <p className="a-body">
                Upgrade cleanly whenever stronger open-weight models arrive without rewriting your
                ERP, CRM, or internal workflows.
              </p>
            </div>
            <Link href="/services" className="a-mono-sm" style={{ color: "var(--white)" }}>
              Explore all 7 services →
            </Link>
          </article>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: STATISTICS & 24s DEMO VIDEO BANNER (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-labelledby="stats-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 18 }}>
            <ArmoryEyebrow label="Statistics" />
            <h2 id="stats-title" className="a-h5" style={{ maxWidth: 640 }}>
              Recover setup in 10 months and keep saving every year. Quantifiable impact across
              every private deployment.
            </h2>
            <div>
              <Link href="/pricing/calculator" className="arm-btn">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Open cost calculator</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Animated Counters with corner bracket */}
        <div className="arm-grid" style={{ paddingBottom: 40 }}>
          <div className="arm-col-1 arm-pad" />
          {[
            { target: 10, prefix: "", suffix: " mo", caption: "Break-even payback ($10k setup + $200/mo vs $1,200/mo)." },
            { target: 50, prefix: "$", suffix: "k", caption: "Cumulative Year 5 savings (69% lower total cost)." },
            { target: 110, prefix: "$", suffix: "k", caption: "Cumulative Year 10 savings (76% lower total cost)." },
          ].map((m) => (
            <div
              key={m.caption}
              className="arm-pad"
              style={{
                borderTop: "1px solid var(--line-dark)",
                display: "grid",
                gap: 10,
                position: "relative",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 10,
                  height: 10,
                  borderTop: "1px solid var(--line-dark-strong)",
                  borderRight: "1px solid var(--line-dark-strong)",
                }}
              />
              <span className="a-h1" style={{ fontSize: "clamp(42px, 4.5vw, 68px)" }}>
                <AnimatedCounter target={m.target} prefix={m.prefix} suffix={m.suffix} />
              </span>
              <p className="a-mono-sm" style={{ textTransform: "none", letterSpacing: "0.01em" }}>
                {m.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Moving Interactive System Architecture Canvas */}
        <MovingArchitectureCanvas onOpenDemo={openDemoModal} />
      </section>

      {/* =====================================================================
          SECTION 4: INDUSTRY WORKFLOWS / CASE STUDIES (Light #EAEAEA)
         ===================================================================== */}
      <section className="arm-section arm-light" aria-labelledby="industries-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56, paddingBottom: 24 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Real-world workflows" />
            <h2 id="industries-title" className="a-h2">
              Fine-tuned AI in action across industries
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 600 }}>
              Every industry has unique policies, documents, and approval chains. Each example uses
              fictional business records to show live system integration.
            </p>
          </div>
        </div>

        <IndustryHoverRows />

        <div className="arm-grid" style={{ paddingBlock: 32 }}>
          <div className="arm-col-2 arm-pad">
            <Link href="/industries" className="arm-btn arm-btn-on-light">
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>All industry workflows</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: OUR ARCHITECTURE — INTERACTIVE WORKFLOW & RAG CANVAS (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-labelledby="architecture-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Our architecture" />
            <h2 id="architecture-title" className="a-h2">
              Build private logic at scale
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Sovaris takes a leading open-source model, fine-tunes it for your exact
              requirements, and wires it cleanly into your ERP, CRM, and approval flows.
            </p>
          </div>
        </div>

        {/* Armory Interactive Node Canvas & Policy RAG Frame */}
        <div className="arm-grid" style={{ paddingBottom: 32 }}>
          <div className="arm-col-1-2" style={{ gridColumn: "1 / -1", padding: "0 24px" }}>
            <div
              className="dot-matrix-dark"
              style={{
                border: "1px solid var(--line-dark-strong)",
                background: "var(--dark-surface)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              {/* Left Canvas Sidebar: Orbitron Tabs + Stack Tiles */}
              <div
                style={{
                  borderRight: "1px solid var(--line-dark)",
                  padding: 20,
                  display: "grid",
                  gap: 20,
                  alignContent: "start",
                  maxWidth: 320,
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  <button
                    type="button"
                    className="a-orbitron"
                    onClick={() => setCanvasTab("agent")}
                    style={{
                      padding: "10px 8px",
                      border: "1px solid var(--line-dark-strong)",
                      background: canvasTab === "agent" ? "var(--white)" : "var(--dark)",
                      color: canvasTab === "agent" ? "var(--dark)" : "var(--white)",
                    }}
                  >
                    AI AGENT
                  </button>
                  <button
                    type="button"
                    className="a-orbitron"
                    onClick={() => setCanvasTab("rag")}
                    style={{
                      padding: "10px 8px",
                      border: "1px solid var(--line-dark-strong)",
                      background: canvasTab === "rag" ? "var(--white)" : "var(--dark)",
                      color: canvasTab === "rag" ? "var(--dark)" : "var(--white)",
                    }}
                  >
                    POLICY RAG
                  </button>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <span className="a-mono-sm">STACK · OPEN MODELS &amp; APIS</span>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                    {["Llama 3.3", "Qwen3", "Mistral", "DeepSeek", "ERP API", "VPC"].map(
                      (tile) => (
                        <div
                          key={tile}
                          style={{
                            border: "1px solid var(--line-dark)",
                            background: "var(--dark)",
                            padding: "12px 6px",
                            textAlign: "center",
                            fontFamily: "var(--font-mono)",
                            fontSize: 10,
                          }}
                        >
                          {tile}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid var(--line-dark)" }}>
                  <span className="a-mono-sm">AUTO · PRIVATE</span>
                  <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                    ● HOST
                  </span>
                </div>
              </div>

              {/* Right Interactive Canvas Stage */}
              <div key={canvasTab} className="arm-panel-enter" style={{ padding: 24, display: "grid", gap: 20, minHeight: 360 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span className="a-orbitron" style={{ padding: "5px 10px", border: "1px solid var(--line-dark-strong)" }}>
                      {canvasTab === "agent" ? "AGENT MODE ✦" : "POLICY RAG ✦"}
                    </span>
                    <span className="a-mono-sm">SOVARIS_PRODUCTION_FLOW</span>
                  </div>
                  <span
                    style={{
                      borderRadius: 999,
                      background: "var(--white)",
                      color: "var(--dark)",
                      padding: "3px 12px",
                      fontSize: 11,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    You
                  </span>
                </div>

                {canvasTab === "agent" ? (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    {[
                      { step: "TRIGGER", name: "ERP Production Plan", detail: "Line 2 · Friday (800 req)" },
                      { step: "CONNECTOR", name: "Stock Ledger", detail: "Bin A12 (680 avail)" },
                      { step: "FINE-TUNED AI", name: "DeepSeek-R1 / Llama", detail: "Detects 120 shortfall" },
                      { step: "APPROVAL GATE", name: "Planner Sign-Off", detail: "Draft PO-1842 expedite" },
                    ].map((node, i) => (
                      <div
                        key={node.name}
                        style={{
                          background: "var(--dark)",
                          border: "1px solid var(--line-dark-strong)",
                          padding: 14,
                          display: "grid",
                          gap: 6,
                          position: "relative",
                        }}
                      >
                        <span className="a-mono-sm" style={{ fontSize: 10 }}>
                          0{i + 1} · {node.step}
                        </span>
                        <span style={{ fontSize: 14, fontWeight: 500 }}>{node.name}</span>
                        <span className="a-mono-sm">{node.detail}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <PolicyDemo dark />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Services Strip Below Canvas */}
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {SERVICES.slice(0, 4).map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className="arm-pad"
              style={{
                borderRight: "1px solid var(--line-dark)",
                display: "grid",
                gap: 10,
              }}
            >
              <span className="a-mono-sm">{svc.index} · {svc.label}</span>
              <h3 className="a-h6" style={{ color: "var(--white)" }}>
                {svc.title}
              </h3>
              <p className="a-body">{svc.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: LONG-RUN COST TELEMETRY BENTO GRID (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-labelledby="cost-telemetry-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Cost-effective for the long run" />
            <h2 id="cost-telemetry-title" className="a-h2">
              Recover setup in 10 months. Keep saving every year.
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Other providers keep charging high monthly fees forever. With Sovaris, you pay once
              for installation &amp; fine-tuning, plus a small monthly maintenance fee.
            </p>
          </div>
        </div>

        <div className="arm-grid" style={{ paddingBottom: 48, gap: 16, paddingInline: 24 }}>
          <div
            style={{
              gridColumn: "1 / -1",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {/* Bento Card 1 */}
            <div
              style={{
                background: "var(--dark-surface)",
                border: "1px solid var(--line-dark)",
                padding: 24,
                display: "grid",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="a-h6">Sovaris (USD)</span>
                <span className="a-h3">$10,000</span>
              </div>
              <p className="a-body">One-time setup &amp; fine-tuning + $200 / month maintenance.</p>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--line-dark)", paddingTop: 12 }}>
                <span className="a-mono-sm">BREAK-EVEN: MONTH 10</span>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  $12,400 YR 1
                </span>
              </div>
            </div>

            {/* Bento Card 2 */}
            <div
              style={{
                background: "var(--dark-surface)",
                border: "1px solid var(--line-dark)",
                padding: 24,
                display: "grid",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="a-h6">Other Providers</span>
                <span className="a-h3" style={{ color: "var(--text-dark-3)" }}>
                  $1,200/mo
                </span>
              </div>
              <p className="a-body">Every single month, forever ($14,400 / yr · never paid off).</p>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--line-dark)", paddingTop: 12 }}>
                <span className="a-mono-sm">YR 5 SPEND: $72,000</span>
                <span className="a-mono-sm">YR 10: $144,000</span>
              </div>
            </div>

            {/* Bento Card 3 */}
            <div
              style={{
                background: "var(--dark-surface)",
                border: "1px solid var(--line-dark)",
                padding: 24,
                display: "grid",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="a-h6">10-Year Savings</span>
                <span className="a-h3">$110,000</span>
              </div>
              <p className="a-body">Year 3 savings: $26,000 · Year 5 savings: $50,000.</p>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--line-dark)", paddingTop: 12 }}>
                <span className="a-mono-sm">60% SAVED YR 3</span>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  76% SAVED YR 10
                </span>
              </div>
            </div>
          </div>

          {/* Full-Width Chart Bento Card */}
          <div style={{ gridColumn: "1 / -1", display: "grid", gap: 16 }}>
            <CostChart
              series={USD_SNAPSHOT_SUMMARY.series}
              currency="USD"
              breakeven={USD_SNAPSHOT_SUMMARY.breakeven}
              title="Cumulative Spend Over Time (USD Example) · 10-Month Recovery"
              dark
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/pricing/calculator" className="arm-btn">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Try the interactive calculator</span>
              </Link>
              <Link href="/pricing" className="arm-btn arm-btn-ghost">
                <span>View full pricing breakdown</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: HOW WE DO IT — 50/50 SPLIT (Dark 3D Cubes Left / Light Right)
         ===================================================================== */}
      <section className="arm-section" aria-labelledby="how-we-do-it-title">
        <div className="arm-grid">
          <div
            className="arm-col-1-2 arm-dark dot-matrix-dark"
            style={{
              minHeight: 420,
              position: "relative",
              display: "grid",
              placeItems: "center",
              borderBottom: 0,
            }}
          >
            <HeroIsometricScene compact />
          </div>

          <div
            className="arm-col-3-4 arm-light arm-pad"
            style={{ display: "grid", gap: 28, borderBottom: 0 }}
          >
            <div style={{ display: "grid", gap: 14 }}>
              <ArmoryEyebrow label="How we do it" />
              <h2 id="how-we-do-it-title" className="a-h2">
                Four clear steps from idea to live system
              </h2>
              <p className="a-body-lg">
                Whether you’re replacing high recurring AI bills or automating a manual team
                workflow, every engagement follows a transparent engineering process.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 20,
                borderTop: "1px solid var(--line-light)",
                paddingTop: 20,
              }}
            >
              {HOME_HOW_WE_DO_IT.map((st) => (
                <div key={st.step} style={{ display: "grid", gap: 6, alignContent: "start" }}>
                  <span className="a-mono-sm">
                    {st.index} · {st.step}
                  </span>
                  <h3 className="a-h6">{st.title}</h3>
                  <p className="a-body">{st.body}</p>
                </div>
              ))}
            </div>

            <div>
              <Link href="/how-it-works" className="arm-btn arm-btn-on-light">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>See detailed architecture</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: PRODUCT FEATURES — 4-TAB INTERACTIVE SHOWCASE (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-labelledby="features-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Capabilities & security" />
            <h2 id="features-title" className="a-h2">
              Engineered for ownership
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Go beyond generic chat subscriptions. Sovaris deploys fine-tuned models inside your
              perimeter with full auditability.
            </p>
          </div>
        </div>

        {/* 4-Column Tab Bar */}
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {PRODUCT_FEATURES_TABS.map((t, idx) => {
            const active = idx === featureTabIdx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setFeatureTabIdx(idx)}
                className="a-mono"
                style={{
                  padding: "18px 24px",
                  textAlign: "left",
                  borderRight: "1px solid var(--line-dark)",
                  borderBottom: "1px solid var(--line-dark)",
                  background: active ? "var(--white)" : "transparent",
                  color: active ? "var(--dark)" : "var(--white)",
                }}
              >
                0{idx + 1} · {t.tab}
              </button>
            );
          })}
        </div>

        {/* Active Tab Split Showcase */}
        <div key={activeFeature.id} className="arm-grid arm-panel-enter" style={{ paddingBlock: 32 }}>
          <div className="arm-col-1-2 arm-pad">
            <div
              className="dot-matrix-dark"
              style={{
                border: "1px solid var(--line-dark-strong)",
                background: "var(--dark-surface)",
                padding: 24,
                display: "grid",
                gap: 14,
                minHeight: 230,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  {activeFeature.mockTitle}
                </span>
                <span
                  style={{
                    borderRadius: 999,
                    border: "1px solid var(--white)",
                    padding: "2px 10px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                  }}
                >
                  {activeFeature.badge}
                </span>
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {activeFeature.mockLines.map((line) => (
                  <div
                    key={line}
                    style={{
                      background: "var(--dark)",
                      border: "1px solid var(--line-dark)",
                      padding: "10px 12px",
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="arm-col-3-4 arm-pad"
            style={{ display: "grid", alignContent: "center", gap: 18 }}
          >
            <h3 className="a-h3">{activeFeature.title}</h3>
            <p className="a-body-lg">{activeFeature.body}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/deployment" className="arm-btn">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Deployment &amp; Security</span>
              </Link>
              <Link href="/services" className="arm-btn arm-btn-ghost">
                <span>All 7 services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: INTEGRATIONS & MODEL MATRIX (#060606)
         ===================================================================== */}
      <section className="arm-section arm-dark" aria-label="Models and infrastructure matrix">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Open-source ecosystem" />
            <ScrollTextReveal
              text="Built on Llama, Qwen, Mistral, DeepSeek, or other open models."
              mutedTail="Upgrade smoothly anytime with zero proprietary lock-in."
              className="a-h3"
              style={{ maxWidth: 820 }}
            />
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {[
            { id: "llama", label: "Llama 3.3 70B", vendor: "Meta Open-Weight" },
            { id: "qwen", label: "Qwen3 32B", vendor: "Alibaba Cloud Qwen" },
            { id: "mistral", label: "Mistral Small 3.1", vendor: "Mistral AI" },
            { id: "deepseek", label: "DeepSeek-R1", vendor: "DeepSeek AI" },
            { id: "onprem", label: "On-Premise Servers", vendor: "Local GPU Hardware" },
            { id: "vpc", label: "Private Cloud VPC", vendor: "AWS · GCP · Azure" },
            { id: "hybrid", label: "Hybrid Perimeter", vendor: "On-Prem + VPC" },
            { id: "rbac", label: "RBAC & Audit Logs", vendor: "Department Access" },
            { id: "zero-token", label: "Zero Per-Token Fees", vendor: "Private Inference" },
            { id: "licence", label: "Commercial Licences", vendor: "Verified Terms" },
            { id: "backups", label: "Encrypted Backups", vendor: "Weights & Indices" },
            { id: "drift", label: "Drift Monitoring", vendor: "Quarterly Checks" },
          ].map((item) => (
            <div key={item.id} className="arm-pad arm-eco-cell">
              <div style={{ display: "grid", gap: 4 }}>
                <span className="a-mono" style={{ color: "var(--white)" }}>
                  {item.label}
                </span>
                <span className="a-mono-sm arm-eco-sub" style={{ fontSize: 10 }}>
                  // {item.vendor}
                </span>
              </div>
              <span className="arm-eco-logo">
                <EcosystemLogo id={item.id} size={30} />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: WHY SOVARIS — 4-COLUMN VERTICAL GUTTER CARDS (Light #EAEAEA)
         ===================================================================== */}
      <section className="arm-section arm-light" aria-labelledby="why-sovaris-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Why Sovaris" />
            <h2 id="why-sovaris-title" className="a-h2">
              Ownership, privacy, and long-run economics
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Built around your company’s requirements—with complete control over infrastructure,
              models, and recurring cost.
            </p>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-light)" }}>
          {WHY_SOVARIS_PRINCIPLES.map((p) => (
            <article
              key={p.num}
              style={{
                borderRight: "1px solid var(--line-light)",
                display: "grid",
                gridTemplateColumns: "46px 1fr",
                minHeight: 230,
              }}
            >
              {/* Armory signature narrow vertical left gutter strip */}
              <div
                style={{
                  borderRight: "1px solid var(--line-light)",
                  padding: "16px 8px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                  {p.num}
                </span>
                <span
                  className="a-mono-sm"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    color: "var(--text-light-3)",
                  }}
                >
                  SOVARIS
                </span>
                <span style={{ fontSize: 10 }}>||||</span>
              </div>

              <div className="arm-pad" style={{ display: "grid", alignContent: "space-between", gap: 16 }}>
                <div style={{ display: "grid", gap: 10 }}>
                  <h3 className="a-h5">{p.title}</h3>
                  <p className="a-body">{p.body}</p>
                </div>
                <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                  ★★★★★ Verified Architecture
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: RESOURCES & GUIDES (Light #EAEAEA)
         ===================================================================== */}
      <section className="arm-section arm-light" aria-labelledby="resources-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 56 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 16 }}>
            <ArmoryEyebrow label="Resources" />
            <h2 id="resources-title" className="a-h2">
              Guides &amp; readiness checklist
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Practical engineering frameworks on comparing AI costs, scoping a fine-tuned pilot,
              and planning a private deployment.
            </p>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-light)" }}>
          {/* Left Featured Guide */}
          <div className="arm-col-1-2 arm-pad" style={{ display: "grid", gap: 16 }}>
            <Link
              href={`/resources/${RESEARCH_GUIDES[0].slug}`}
              className="dot-matrix-dark"
              style={{
                background: "var(--dark)",
                color: "var(--white)",
                padding: 28,
                minHeight: 220,
                display: "grid",
                alignContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  {RESEARCH_GUIDES[0].category}
                </span>
                <span className="a-mono-sm">{RESEARCH_GUIDES[0].readTime}</span>
              </div>
              <h3 className="a-h3">{RESEARCH_GUIDES[0].title}</h3>
            </Link>
            <p className="a-body">{RESEARCH_GUIDES[0].description}</p>
          </div>

          {/* Right Stacked Guides + Checklist Download */}
          <div className="arm-col-3-4" style={{ display: "grid" }}>
            {RESEARCH_GUIDES.slice(1).map((g) => (
              <Link
                key={g.slug}
                href={`/resources/${g.slug}`}
                className="arm-pad"
                style={{
                  borderBottom: "1px solid var(--line-light)",
                  display: "grid",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                    {g.category}
                  </span>
                  <span className="a-mono-sm">{g.readTime}</span>
                </div>
                <h3 className="a-h5">{g.title}</h3>
                <p className="a-body">{g.description}</p>
              </Link>
            ))}

            <div
              className="arm-pad"
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}
            >
              <Link href="/resources" className="arm-btn arm-btn-on-light">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>View Resources</span>
              </Link>
              <a
                href="/private-ai-readiness-checklist.pdf"
                download="Sovaris-Private-AI-Readiness-Checklist.pdf"
                className="arm-btn arm-btn-ghost-light"
                onClick={() => {
                  void trackOptInEvent("checklist");
                }}
              >
                <span>Checklist PDF ↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: FAQ (Light #EAEAEA — Cols 1–2 Left, Cols 3–4 Right)
         ===================================================================== */}
      <section className="arm-section arm-light" aria-labelledby="faq-title">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 48 }}>
          <div
            className="arm-col-1-2 arm-pad"
            style={{ display: "grid", alignContent: "start", gap: 18 }}
          >
            <ArmoryEyebrow label="FAQ" />
            <h2 id="faq-title" className="a-h2">
              Common inquiries
            </h2>
            <p className="a-body-lg" style={{ maxWidth: 460 }}>
              Everything you need to know about Sovaris pricing, privacy, open-source models, and
              system integration.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button
                type="button"
                className="arm-btn arm-btn-on-light"
                onClick={() => openEnquiryModal({ purpose: "assessment" })}
              >
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Ask an engineer</span>
              </button>
              <Link href="/faq" className="arm-btn arm-btn-ghost-light">
                <span>Full FAQ page</span>
              </Link>
            </div>
          </div>

          <div className="arm-col-3-4 arm-pad" style={{ display: "grid", gap: 20 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(
                ["All", "Overview", "Pricing", "Models & Tech", "Security & Operations"] as const
              ).map((cat) => {
                const active = faqCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFaqCategory(cat)}
                    className="a-mono-sm"
                    style={{
                      padding: "8px 12px",
                      border: "1px solid var(--line-light-strong)",
                      background: active ? "var(--dark)" : "transparent",
                      color: active ? "var(--white)" : "var(--dark)",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div style={{ borderTop: "1px solid var(--line-light-strong)" }}>
              {visibleFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    style={{ borderBottom: "1px solid var(--line-light)" }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "18px 4px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      <span className="a-h5" style={{ fontSize: 18 }}>
                        {faq.question}
                      </span>
                      <span
                        className="arm-accordion-icon"
                        data-open={isOpen ? "true" : "false"}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          border: "1px solid var(--line-light-strong)",
                          background: isOpen ? "var(--dark)" : "transparent",
                          color: isOpen ? "var(--white)" : "var(--dark)",
                          display: "grid",
                          placeItems: "center",
                          flex: "none",
                          fontFamily: "var(--font-mono)",
                          fontSize: 15,
                        }}
                      >
                        +
                      </span>
                    </button>
                    <div className="arm-accordion-body" data-open={isOpen ? "true" : "false"}>
                      <div className="arm-accordion-inner">
                        <p className="a-body" style={{ paddingBottom: 18, paddingRight: 36 }}>
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: PRE-FOOTER CTA BAND (#060606)
         ===================================================================== */}
      <ClosingCtaBand />
    </>
  );
}
