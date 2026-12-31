import type { Metadata } from "next";
import Link from "next/link";
import { PRICING_COMPARISON_ROWS, PRICING_PILLARS } from "@/data/pricing";
import { CURRENCY_PRESETS, calculateCosts } from "@/lib/costs";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { CostChart } from "@/components/CostChart";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "Pricing | Sovaris",
  description:
    "One-time setup & fine-tuning plus low monthly maintenance. Recover your setup fast and save year after year.",
};

const USD_10Y = calculateCosts({
  ...CURRENCY_PRESETS.USD,
  mode: "simple",
  horizon: 120,
});

export default function PricingPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Pricing"
        eyebrow="Long-run economics"
        title="One-time setup recovered fast. Cost-effective for the long run."
        description="Instead of paying heavy recurring provider fees forever, you pay once to install and fine-tune your open-source AI system, plus a low monthly maintenance fee."
        tone="light"
        actions={
          <>
            <Link href="/pricing/calculator" className="arm-btn arm-btn-on-light">
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>Open cost calculator</span>
            </Link>
            <Link href="/pricing/engagement-models" className="arm-btn arm-btn-ghost-light">
              <span>Engagement models</span>
            </Link>
          </>
        }
      />

      {/* 4 Pricing Pillars (#060606) */}
      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="How pricing works" />
            <h2 className="a-h2">Four principles behind long-run AI ownership.</h2>
            <div style={{ paddingTop: 8 }}>
              <ModalActionButton label="Get a free AI cost assessment" purpose="assessment" />
            </div>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {PRICING_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.title}
              className="arm-pad dot-matrix-dark"
              style={{ borderRight: "1px solid var(--line-dark)", display: "grid", gap: 10 }}
            >
              <span className="a-mono-sm">0{idx + 1}</span>
              <h3 className="a-h6">{pillar.title}</h3>
              <p className="a-body">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Cumulative Long-Run Comparison Table (Light #EAEAEA) */}
      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="USD example · $10k setup + $200/mo vs $1,200/mo" />
            <h2 className="a-h2">Cumulative Long-Run Comparison (USD)</h2>
          </div>
        </div>

        <div className="arm-grid" style={{ paddingBottom: 48, gap: 24 }}>
          <div style={{ gridColumn: "1 / -1", padding: "0 32px", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", borderTop: "1px solid var(--dark)" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line-light-strong)", textAlign: "left" }}>
                  <th className="a-mono-sm" style={{ padding: "12px 10px" }}>Milestone</th>
                  <th className="a-mono-sm" style={{ padding: "12px 10px" }}>Other Providers</th>
                  <th className="a-mono-sm" style={{ padding: "12px 10px" }}>Sovaris</th>
                  <th className="a-mono-sm" style={{ padding: "12px 10px" }}>Saved</th>
                  <th className="a-mono-sm" style={{ padding: "12px 10px" }}>Note</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.milestone} style={{ borderBottom: "1px solid var(--line-light)" }}>
                    <td style={{ padding: "14px 10px", fontWeight: 500 }}>{row.milestone}</td>
                    <td className="a-mono-sm" style={{ padding: "14px 10px" }}>{row.others}</td>
                    <td className="a-mono" style={{ padding: "14px 10px" }}>{row.sovaris}</td>
                    <td className="a-mono" style={{ padding: "14px 10px", fontWeight: 600 }}>{row.saved}</td>
                    <td className="a-body" style={{ padding: "14px 10px" }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ gridColumn: "1 / -1", padding: "0 32px" }}>
            <CostChart
              series={USD_10Y.series}
              currency="USD"
              breakeven={USD_10Y.breakeven}
              title="10-Year Cumulative Spend (USD)"
              dark={false}
            />
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
