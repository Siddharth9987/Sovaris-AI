import type { Metadata } from "next";
import Link from "next/link";
import { ENGAGEMENT_MODELS } from "@/data/pricing";
import { ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "Engagement Models | Sovaris",
  description:
    "Compare Fine-Tuned Model, System Build, and Complete Deployment scopes and deliverables.",
};

export default function EngagementModelsPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Pricing / Engagement Models"
        eyebrow="Project scope"
        title="Compare project scope and deliverables."
        description="Start with a targeted fine-tuned model, build a workflow integration around one operational task, or deploy an end-to-end private AI system."
        tone="light"
        actions={
          <Link href="/pricing/calculator" className="arm-btn arm-btn-ghost-light">
            <span>Cost calculator</span>
          </Link>
        }
      />

      {/* Armory 4-Column Comparison Matrix with Featured Dark Column */}
      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-light)" }}>
          {/* Col 1: Comparison Dimensions */}
          <div
            className="arm-col-1 arm-pad"
            style={{
              display: "grid",
              alignContent: "start",
              gap: 16,
              borderRight: "1px solid var(--line-light)",
            }}
          >
            <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
              // Scope Matrix
            </span>
            <h2 className="a-h4">Choose the right engagement</h2>
            <p className="a-body">
              Every engagement includes clear deliverables, evaluation targets, and zero proprietary
              lock-in.
            </p>
            <div style={{ borderTop: "1px solid var(--line-light-strong)", paddingTop: 14, display: "grid", gap: 12 }}>
              <span className="a-mono-sm">Best for</span>
              <span className="a-mono-sm">What we build</span>
              <span className="a-mono-sm">How pricing works</span>
              <span className="a-mono-sm">Token charges</span>
              <span className="a-mono-sm">Long-run value</span>
            </div>
          </div>

          {/* Cols 2–4: The 3 Engagement Models (Complete Deployment highlighted in #060606!) */}
          {ENGAGEMENT_MODELS.map((em) => {
            const isFeatured = em.id === "complete-deployment";
            return (
              <article
                key={em.id}
                className="arm-pad"
                style={{
                  borderRight: "1px solid var(--line-light)",
                  background: isFeatured ? "var(--dark)" : "transparent",
                  color: isFeatured ? "var(--white)" : "var(--dark)",
                  display: "grid",
                  alignContent: "space-between",
                  gap: 24,
                }}
              >
                <div style={{ display: "grid", gap: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      className="a-mono-sm"
                      style={{
                        color: isFeatured ? "var(--white)" : "var(--dark)",
                        border: `1px solid ${isFeatured ? "var(--line-dark-strong)" : "var(--line-light-strong)"}`,
                        padding: "3px 8px",
                      }}
                    >
                      {em.badge}
                    </span>
                    <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-3)" }}>
                      {em.subtitle}
                    </span>
                  </div>

                  <h3 className="a-h3">{em.title}</h3>

                  <div
                    style={{
                      borderTop: `1px solid ${isFeatured ? "var(--line-dark)" : "var(--line-light)"}`,
                      paddingTop: 14,
                      display: "grid",
                      gap: 14,
                    }}
                  >
                    <div>
                      <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-4)" }}>
                        Best for
                      </span>
                      <p style={{ fontSize: 14, marginTop: 2 }}>{em.bestFor}</p>
                    </div>
                    <div>
                      <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-4)" }}>
                        What we build
                      </span>
                      <p style={{ fontSize: 14, marginTop: 2 }}>{em.whatWeBuild}</p>
                    </div>
                    <div>
                      <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-4)" }}>
                        How pricing works
                      </span>
                      <p style={{ fontSize: 14, marginTop: 2 }}>{em.howPricingWorks}</p>
                    </div>
                    <div>
                      <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-4)" }}>
                        Token charges
                      </span>
                      <p style={{ fontSize: 14, marginTop: 2 }}>{em.tokenCharges}</p>
                    </div>
                    <div>
                      <span className="a-mono-sm" style={{ color: isFeatured ? "var(--text-dark-3)" : "var(--text-light-4)" }}>
                        Long-run value
                      </span>
                      <p style={{ fontSize: 14, marginTop: 2 }}>{em.longRunValue}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <ModalActionButton
                    label={em.ctaLabel}
                    purpose={em.purpose}
                    prefillWorkflow={`Engagement model: ${em.title} (${em.subtitle})`}
                    onLight={!isFeatured}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
