import type { Metadata } from "next";
import Link from "next/link";
import { OPEN_SOURCE_MODELS } from "@/data/models";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "Open-Source Models | Sovaris",
  description:
    "Compare Llama, Qwen, Mistral, and DeepSeek open-weight models fine-tuned to your business rules and deployed privately.",
};

export default function ModelsPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Open-Source Models"
        eyebrow="Model flexibility"
        title="Leading open-source models, fine-tuned to your rules."
        description="You are never locked into a single vendor. We benchmark the latest open-weight models against your real data, fine-tune the strongest performer, and upgrade cleanly whenever better models arrive."
        tone="dark"
        actions={
          <>
            <ModalActionButton label="Benchmark your workflow" purpose="assessment" />
            <Link href="/pricing/calculator" className="arm-btn arm-btn-ghost">
              <span>Estimate long-run cost</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Comparison matrix" />
            <h2 className="a-h2">Which open-source model fits your use case?</h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Every model below can be fine-tuned on your company’s approved examples and deployed
              on your own servers or private cloud.
            </p>
          </div>
        </div>

        <div className="arm-grid">
          {OPEN_SOURCE_MODELS.map((model) => (
            <div key={model.id} className="arm-case-row" style={{ gridColumn: "1 / -1" }}>
              <div className="arm-grid" style={{ alignItems: "start" }}>
                <div className="arm-col-1 arm-pad" style={{ display: "grid", gap: 6 }}>
                  <span className="a-h5">{model.family}</span>
                  <span className="a-mono-sm">{model.strength}</span>
                </div>
                <div className="arm-col-2 arm-pad" style={{ display: "grid", gap: 6 }}>
                  <span className="a-mono-sm">Use case</span>
                  <h3 className="a-h5">{model.title}</h3>
                </div>
                <div className="arm-col-3 arm-pad" style={{ display: "grid", gap: 8 }}>
                  <p className="a-body">{model.description}</p>
                  <p className="a-mono-sm" style={{ color: "var(--dark)" }}>
                    Evaluation: {model.evaluationFocus}
                  </p>
                </div>
                <div className="arm-col-4 arm-pad" style={{ display: "grid", gap: 10 }}>
                  <span className="a-mono-sm">Reference</span>
                  {model.isExternal ? (
                    <a
                      href={model.modelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="arm-btn arm-btn-on-light"
                    >
                      <span className="arm-btn-box">
                        <PixelArrow />
                      </span>
                      <span>{model.modelReference}</span>
                    </a>
                  ) : (
                    <Link href={model.modelUrl} className="arm-btn arm-btn-on-light">
                      <span className="arm-btn-box">
                        <PixelArrow />
                      </span>
                      <span>{model.modelReference}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingCtaBand
        heading="Not sure which model fits best?"
        description="We’ll test two or three open-source candidates on your sample task and share exact accuracy and cost numbers."
        primaryLabel="Benchmark your workflow"
      />
    </>
  );
}
