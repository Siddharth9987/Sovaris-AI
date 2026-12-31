import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { FaqClient } from "@/components/FaqClient";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "FAQs | Sovaris",
  description:
    "Answers on Sovaris pricing, long-run cost recovery, open-source model upgrades, data ownership, and system integration.",
};

export default function FaqPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="FAQs"
        eyebrow="Common questions"
        title="Answers on pricing, privacy, and ownership."
        description="Review how Sovaris selects and fine-tunes open-source models, integrates into your software, and lowers your long-run AI spend."
        tone="light"
        actions={
          <>
            <ModalActionButton label="Ask an engineer" purpose="assessment" onLight />
            <Link href="/pricing/calculator" className="arm-btn arm-btn-ghost-light">
              <span>Cost calculator</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 36 }}>
          <div style={{ gridColumn: "1 / -1", padding: "0 32px" }}>
            <FaqClient />
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
