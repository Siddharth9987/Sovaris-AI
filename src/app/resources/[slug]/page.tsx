import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RESEARCH_GUIDES, getGuideBySlug } from "@/data/resources";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { GuideTracker } from "@/components/GuideTracker";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";

export function generateStaticParams() {
  return RESEARCH_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide | Sovaris" };
  return {
    title: `${guide.title} | Sovaris`,
    description: guide.description,
  };
}

export default async function ResourceGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <>
      <GuideTracker />
      <SubpageHero
        breadcrumb={`Resources / ${guide.category}`}
        eyebrow={`${guide.category} · ${guide.readTime}`}
        title={guide.title}
        description={guide.description}
        tone="dark"
        actions={
          <>
            <Link href={guide.ctaHref} className="arm-btn">
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>{guide.ctaLabel}</span>
            </Link>
            <Link href="/resources" className="arm-btn arm-btn-ghost">
              <span>All guides</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingBlock: 40 }}>
          <div className="arm-col-1 arm-pad" style={{ display: "grid", alignContent: "start", gap: 14 }}>
            <ArmoryEyebrow label="On this guide" />
            <ul style={{ display: "grid", gap: 10 }}>
              {guide.sections.map((s, idx) => (
                <li key={s.heading} className="a-mono-sm" style={{ color: "var(--dark)" }}>
                  0{idx + 1} · {s.heading}
                </li>
              ))}
            </ul>
          </div>

          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 36, maxWidth: 820 }}>
            {guide.sections.map((sec, idx) => (
              <article
                key={sec.heading}
                style={{
                  borderTop: "1px solid var(--line-light-strong)",
                  paddingTop: 20,
                  display: "grid",
                  gap: 12,
                }}
              >
                <span className="a-mono-sm">Section 0{idx + 1}</span>
                <h2 className="a-h3">{sec.heading}</h2>
                <p className="a-body-lg">{sec.body}</p>
                <ul style={{ display: "grid", gap: 8, paddingTop: 6 }}>
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        padding: "10px 14px",
                        background: "var(--white)",
                        borderLeft: "2px solid var(--dark)",
                        fontSize: 14,
                      }}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <div
              style={{
                background: "var(--dark)",
                color: "var(--white)",
                padding: 24,
                display: "grid",
                gap: 14,
              }}
            >
              <ArmoryEyebrow label="Further reading" />
              <ul style={{ display: "grid", gap: 8 }}>
                {guide.furtherReading.map((ref) => (
                  <li key={ref.label}>
                    <a
                      href={ref.href}
                      target="_blank"
                      rel="noreferrer"
                      className="a-mono-sm"
                      style={{ color: "var(--white)" }}
                    >
                      {ref.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <div style={{ paddingTop: 6 }}>
                <Link href={guide.ctaHref} className="arm-btn">
                  <span className="arm-btn-box">
                    <PixelArrow />
                  </span>
                  <span>{guide.ctaLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
