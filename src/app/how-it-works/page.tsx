import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryEyebrow, ArmoryRails, PixelArrow } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "How It Works | Sovaris",
  description:
    "Explore Sovaris’s 3-layer architecture, stakeholder priorities, and 4-step rollout from discovery to live private AI system.",
};

const ARCHITECTURE_LAYERS = [
  {
    layer: "Layer 01",
    title: "Your data & systems",
    body: "We connect approved records from your ERP, CRM, databases, or internal folders. Every role-based permission is mapped before a single query runs.",
  },
  {
    layer: "Layer 02",
    title: "Fine-tuned open-source model",
    body: "We select the right open-source model (Llama, Qwen, Mistral, or DeepSeek), fine-tune it on your workflows and domain rules, and deploy it inside your environment.",
  },
  {
    layer: "Layer 03",
    title: "Verified business actions",
    body: "Your team gets cited answers, extracted documents, or approval-ready drafts directly inside the tools they already use with human sign-off where needed.",
  },
];

const STAKEHOLDERS = [
  {
    role: "CEO & CFO",
    question: "Will it save money in the long run?",
    answer:
      "Instead of endless high monthly fees, you pay once for setup and fine-tuning plus a low monthly maintenance fee. Once setup is recovered (for example, 10 months at $10k + $200/mo vs $1.2k/mo), every future month stays cheaper.",
    href: "/pricing/calculator",
    cta: "Open cost calculator",
  },
  {
    role: "CIO & IT",
    question: "Where does our data live?",
    answer:
      "You control the infrastructure. Choose on-premises servers, a private cloud or a hybrid setup. We verify open-source licences, role-based access, audit logs, and backups before going live.",
    href: "/deployment",
    cta: "Deployment & security",
  },
  {
    role: "Operations",
    question: "Will it fit how our team actually works?",
    answer:
      "We don’t force a generic app on your staff. We fine-tune the model around one real workflow and embed it inside your existing approvals, dashboards, and software.",
    href: "/industries",
    cta: "Industry workflows",
  },
];

const ROLLOUT_STEPS = [
  {
    num: "01",
    title: "Discovery & requirements",
    body: "We map your recurring workflow, data sources, security boundaries, and current monthly spend to confirm where open-source fine-tuning creates real value.",
  },
  {
    num: "02",
    title: "Select & fine-tune model",
    body: "We benchmark top open-source models (Llama, Qwen, Mistral, DeepSeek), then fine-tune the winner on your approved examples until accuracy meets your target.",
  },
  {
    num: "03",
    title: "Integrate into your systems",
    body: "We embed the fine-tuned model directly into your ERP, CRM, internal apps, and approval flows with role-based permissions and audit logging.",
  },
  {
    num: "04",
    title: "Low-cost maintenance & scale",
    body: "Once live, a small monthly maintenance fee covers monitoring, updates, and support while you keep the long-run savings across years of operation.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="How It Works"
        eyebrow="Engineering process"
        title="How we take open-source AI from model to live system."
        description="No locked-in black box. We benchmark top open-source models against your real examples, fine-tune the best match, connect it directly to your tools, and support it long term."
        tone="light"
        actions={
          <>
            <ModalActionButton label="Book a demo" purpose="demo" onLight />
            <Link href="/models" className="arm-btn arm-btn-ghost-light">
              <span>Compare models</span>
            </Link>
          </>
        }
      />

      {/* 3-Layer Architecture (#060606) */}
      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="3-layer architecture" />
            <h2 className="a-h2">From open-source model to your live systems.</h2>
            <p className="a-body-lg" style={{ maxWidth: 620 }}>
              Sovaris takes a leading open-source model, fine-tunes it for your exact
              requirements, and wires it cleanly into your stack.
            </p>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          <div className="arm-col-1 arm-pad" />
          {ARCHITECTURE_LAYERS.map((layer) => (
            <div
              key={layer.layer}
              className="arm-pad dot-matrix-dark"
              style={{ borderRight: "1px solid var(--line-dark)", display: "grid", gap: 12 }}
            >
              <span className="a-mono-sm">{layer.layer}</span>
              <h3 className="a-h5">{layer.title}</h3>
              <p className="a-body">{layer.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stakeholder Alignment (Light #EAEAEA) */}
      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Built for every stakeholder" />
            <h2 className="a-h2">Finance, IT, and Operations aligned.</h2>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-light)" }}>
          <div className="arm-col-1 arm-pad" />
          {STAKEHOLDERS.map((s) => (
            <article
              key={s.role}
              className="arm-pad"
              style={{
                borderRight: "1px solid var(--line-light)",
                display: "grid",
                alignContent: "space-between",
                gap: 20,
              }}
            >
              <div style={{ display: "grid", gap: 10 }}>
                <span className="a-mono-sm" style={{ color: "var(--dark)" }}>
                  // {s.role}
                </span>
                <h3 className="a-h5">{s.question}</h3>
                <p className="a-body">{s.answer}</p>
              </div>
              <Link href={s.href} className="arm-btn arm-btn-on-light">
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>{s.cta}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 4-Step Rollout (#060606) */}
      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="4-step rollout" />
            <h2 className="a-h2">From business requirements to long-run ownership.</h2>
          </div>
        </div>

        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {ROLLOUT_STEPS.map((st) => (
            <div
              key={st.num}
              className="arm-pad"
              style={{ borderRight: "1px solid var(--line-dark)", display: "grid", gap: 10 }}
            >
              <span className="a-mono-sm">{st.num}</span>
              <h3 className="a-h5">{st.title}</h3>
              <p className="a-body">{st.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
