import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { ArmoryEyebrow, ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry | Sovaris" };
  return {
    title: `${industry.name} | Sovaris`,
    description: `${industry.topic}: ${industry.detailCopy.intro}`,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const steps = [
    { label: "01 · Context", text: industry.detailCopy.intro },
    { label: "02 · Inputs", text: industry.detailCopy.inputs },
    { label: "03 · Processing", text: industry.detailCopy.processing },
    { label: "04 · Review", text: industry.detailCopy.review },
    { label: "05 · Pilot evaluation", text: industry.detailCopy.pilotEval },
  ];

  return (
    <>
      <SubpageHero
        breadcrumb={`Industries / ${industry.name}`}
        eyebrow={industry.topic}
        title={industry.name}
        description={industry.detailCopy.intro}
        tone="dark"
        actions={
          <>
            <ModalActionButton
              label="Discuss this workflow"
              purpose="pilot"
              prefillWorkflow={`${industry.name} — ${industry.topic}: ${industry.question}`}
            />
            <Link href="/industries" className="arm-btn arm-btn-ghost">
              <span>All industries</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 32 }}>
          <div className="arm-col-1-2 arm-pad" style={{ display: "grid", alignContent: "start", gap: 18 }}>
            <ArmoryEyebrow label="Live integration example" />
            <h2 className="a-h4">“{industry.question}”</h2>
            <p className="a-body">{industry.answer}</p>

            <div style={{ display: "grid", gap: 8 }}>
              <span className="a-mono-sm">Connected records</span>
              {industry.records.map((rec) => (
                <div
                  key={rec.system}
                  style={{
                    background: "var(--white)",
                    border: "1px solid var(--line-light-strong)",
                    padding: "10px 12px",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 500 }}>
                    {rec.system} <span style={{ opacity: 0.6 }}>({rec.reference})</span>
                  </span>
                  <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                    {rec.value}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ border: "1px solid var(--dark)", background: "var(--white)", padding: 14 }}>
              <span className="a-mono-sm">Suggested action</span>
              <p style={{ fontSize: 14, fontWeight: 500, marginTop: 4 }}>{industry.suggestedAction}</p>
            </div>
          </div>

          <div className="arm-col-3-4 arm-pad">
            <div style={{ borderTop: "1px solid var(--line-light-strong)" }}>
              {steps.map((s) => (
                <div
                  key={s.label}
                  style={{
                    borderBottom: "1px solid var(--line-light)",
                    paddingBlock: 16,
                    display: "grid",
                    gap: 6,
                  }}
                >
                  <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                    {s.label}
                  </span>
                  <p className="a-body">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
