import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "Services | Sovaris",
  description:
    "We select the best open-source model for your task, fine-tune it on your data and rules, integrate it into your existing systems, and maintain it at a low recurring cost.",
};

export default function ServicesOverviewPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Services"
        eyebrow="End-to-end AI engineering"
        title="Open-source AI built around your business."
        description="We select the best open-source model for your task, fine-tune it on your data and rules, integrate it into your existing systems, and maintain it at a low recurring cost."
        tone="dark"
        actions={
          <>
            <ModalActionButton label="Scope your workflow" purpose="assessment" />
            <Link href="/pricing/calculator" className="arm-btn arm-btn-ghost">
              <span>Cost calculator</span>
            </Link>
          </>
        }
      />

      {/* Core Capabilities Rows (Light #EAEAEA) */}
      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Core capabilities" />
            <h2 className="a-h2">What we build and manage.</h2>
          </div>
        </div>

        <div className="arm-grid">
          {SERVICES.map((svc) => (
            <div key={svc.slug} className="arm-case-row" style={{ gridColumn: "1 / -1" }}>
              <div className="arm-grid" style={{ alignItems: "center" }}>
                <div className="arm-col-1 arm-pad">
                  <span className="a-mono-sm">
                    {svc.index} · {svc.label}
                  </span>
                </div>
                <div className="arm-col-2 arm-pad">
                  <h3 className="a-h5">
                    <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                  </h3>
                </div>
                <div className="arm-col-3 arm-pad">
                  <p className="a-body">{svc.summary}</p>
                </div>
                <div className="arm-col-4 arm-pad" style={{ textAlign: "right" }}>
                  <Link href={`/services/${svc.slug}`} className="arm-chevron a-h5">
                    »
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Every Capability Explained Grid (#060606) */}
      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Every capability explained" />
            <h2 className="a-h2">Designed around your requirements.</h2>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {SERVICES.map((svc) => (
            <article
              key={svc.slug}
              className="arm-pad dot-matrix-dark"
              style={{
                borderRight: "1px solid var(--line-dark)",
                borderBottom: "1px solid var(--line-dark)",
                display: "grid",
                alignContent: "space-between",
                gap: 20,
              }}
            >
              <div style={{ display: "grid", gap: 12 }}>
                <span className="a-mono-sm">
                  {svc.index} · {svc.label}
                </span>
                <h3 className="a-h5">{svc.title}</h3>
                <p className="a-body">{svc.detail}</p>
                <div
                  style={{
                    background: "var(--dark-surface)",
                    border: "1px solid var(--line-dark)",
                    padding: 12,
                    display: "grid",
                    gap: 4,
                  }}
                >
                  <span className="a-mono-sm">Example</span>
                  <p className="a-body" style={{ color: "var(--white)", fontSize: 13 }}>
                    {svc.example}
                  </p>
                </div>
                <p className="a-mono-sm">Measured by: {svc.measure}</p>
              </div>
              <Link href={`/services/${svc.slug}`} className="arm-btn">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>Read {svc.label}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ClosingCtaBand
        heading="Ready to scope your workflow?"
        description="Share one process and we’ll propose the open-source model, integration plan, and cost breakdown."
      />
    </>
  );
}
