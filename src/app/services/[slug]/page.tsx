import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { ArmoryEyebrow, ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service | Sovaris" };
  return {
    title: `${service.title} | Sovaris`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const stages = [
    { label: "01 · Context", value: service.detailCopy.intro },
    { label: "02 · Inputs", value: service.detailCopy.inputs },
    { label: "03 · Processing", value: service.detailCopy.processing },
    { label: "04 · Review & safeguards", value: service.detailCopy.review },
    { label: "05 · What you receive", value: service.detailCopy.deliverable },
  ];

  return (
    <>
      <SubpageHero
        breadcrumb={`Services / ${service.label}`}
        eyebrow={`${service.index} · ${service.label}`}
        title={service.title}
        description={service.detail}
        tone="dark"
        actions={
          <>
            <ModalActionButton
              label={`Discuss ${service.label.toLowerCase()}`}
              purpose="pilot"
              prefillWorkflow={`${service.title}: ${service.example}`}
            />
            <Link href="/services" className="arm-btn arm-btn-ghost">
              <span>All services</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 32 }}>
          <div className="arm-col-1-2 arm-pad" style={{ display: "grid", alignContent: "start", gap: 18 }}>
            <ArmoryEyebrow label="Workflow example" />
            <h2 className="a-h4">{service.example}</h2>
            <div style={{ borderTop: "1px solid var(--line-light-strong)", paddingTop: 14, display: "grid", gap: 6 }}>
              <span className="a-mono-sm">Measured by</span>
              <p className="a-body">{service.measure}</p>
            </div>
          </div>

          <div className="arm-col-3-4 arm-pad" style={{ display: "grid" }}>
            <div style={{ borderTop: "1px solid var(--line-light-strong)" }}>
              {stages.map((st) => (
                <div
                  key={st.label}
                  style={{
                    borderBottom: "1px solid var(--line-light)",
                    paddingBlock: 16,
                    display: "grid",
                    gap: 6,
                  }}
                >
                  <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                    {st.label}
                  </span>
                  <p className="a-body">{st.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 40 }}>
          <div className="arm-col-2-4 arm-pad">
            <ArmoryEyebrow label="Other capabilities" />
          </div>
        </div>
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {SERVICES.filter((s) => s.slug !== service.slug)
            .slice(0, 4)
            .map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="arm-pad"
                style={{
                  borderRight: "1px solid var(--line-dark)",
                  display: "grid",
                  gap: 8,
                }}
              >
                <span className="a-mono-sm">
                  {other.index} · {other.label}
                </span>
                <span className="a-h6">{other.title}</span>
                <span className="a-body">{other.shortDesc}</span>
              </Link>
            ))}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
