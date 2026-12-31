import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ResourcesClient } from "@/components/ResourcesClient";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";

export const metadata: Metadata = {
  title: "Guides & Checklist | Sovaris",
  description:
    "Plan a private AI pilot with the Sovaris readiness checklist and practical guides on cost comparison, pilot evaluation, and deployment.",
};

export default function ResourcesPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Resources"
        eyebrow="Guides & checklist"
        title="Plan a pilot with the readiness checklist."
        description="Use our 5-step rollout framework, download the readiness checklist PDF, and read practical guides tailored for finance, operations, and IT teams."
        tone="dark"
        actions={
          <Link href="/faq" className="arm-btn arm-btn-ghost">
            <span>Read FAQs</span>
          </Link>
        }
      />

      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 36 }}>
          <div style={{ gridColumn: "1 / -1", padding: "0 32px" }}>
            <ResourcesClient />
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
