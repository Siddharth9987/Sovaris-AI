import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { CalculatorClient } from "@/components/CalculatorClient";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";

export const metadata: Metadata = {
  title: "Cost Calculator | Sovaris",
  description:
    "Estimate your break-even month and long-run savings in USD, AED, or INR across 1 to 10 years.",
};

export default function CalculatorPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Pricing / Cost Calculator"
        eyebrow="Interactive ROI model"
        title="Estimate your break-even point."
        description="Compare Sovaris’s one-time installation and fine-tuning fee plus low monthly maintenance against recurring subscriptions or token APIs."
        tone="dark"
        actions={
          <Link href="/pricing" className="arm-btn arm-btn-ghost">
            <span>Pricing overview</span>
          </Link>
        }
      />

      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 36 }}>
          <div style={{ gridColumn: "1 / -1", padding: "0 32px" }}>
            <CalculatorClient />
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
