import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryEyebrow, ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { PolicyDemo } from "@/components/PolicyDemo";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";
import { IndustryHoverRows } from "@/components/IndustryHoverPreview";

export const metadata: Metadata = {
  title: "Industries | Sovaris",
  description:
    "Explore fine-tuned open-source AI workflows across Manufacturing, Logistics & Supply Chain, Real Estate, and Hospitality.",
};

export default function IndustriesPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Industries"
        eyebrow="Industry workflows"
        title="Fine-tuned open-source AI in real operations."
        description="Every industry has unique policies, documents, and approval chains. See how fine-tuned open-source models integrate cleanly into day-to-day business systems."
        tone="light"
        actions={
          <>
            <ModalActionButton label="Discuss your workflow" purpose="pilot" onLight />
            <Link href="/services" className="arm-btn arm-btn-ghost-light">
              <span>Explore services</span>
            </Link>
          </>
        }
      />

      {/* 4 Industry Workflows (Dark #060606) */}
      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="4 industry workflows" />
            <h2 className="a-h2">Connected directly to live records.</h2>
          </div>
        </div>

        <IndustryHoverRows dark />
      </section>

      {/* Interactive Policy RAG Demo (Light #EAEAEA) */}
      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Policy RAG preview" />
            <h2 className="a-h2">Test grounded policy citations &amp; safe refusal.</h2>
          </div>
        </div>
        <div className="arm-grid" style={{ paddingBottom: 48 }}>
          <div style={{ gridColumn: "1 / -1", padding: "0 32px" }}>
            <PolicyDemo dark={false} />
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
