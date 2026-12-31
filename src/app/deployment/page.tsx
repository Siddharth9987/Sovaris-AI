import type { Metadata } from "next";
import Link from "next/link";
import { ArmoryEyebrow, ArmoryRails } from "@/components/ArmoryPrimitives";
import { SubpageHero } from "@/components/SubpageHero";
import { ClosingCtaBand } from "@/components/ClosingCtaBand";
import { ModalActionButton } from "@/components/ActionButton";

export const metadata: Metadata = {
  title: "Deployment & Security | Sovaris",
  description:
    "Deploy fine-tuned open-source AI inside your perimeter—on-premises servers, private cloud VPC, or hybrid architecture.",
};

const ENVIRONMENTS = [
  {
    num: "01",
    title: "On your servers",
    body: "Run your fine-tuned open-source model on hardware you own. Maximum control, predictable hardware economics, and complete data locality.",
  },
  {
    num: "02",
    title: "In your private cloud",
    body: "Deploy inside an isolated VPC in your own AWS, GCP, Azure, or regional cloud account with strict network boundaries and scalable capacity.",
  },
  {
    num: "03",
    title: "Hybrid deployment",
    body: "Keep confidential records on-site while routing approved tasks to your private cloud instance. Every boundary is explicitly configured and audited.",
  },
];

const GOVERNANCE_CHECKLIST = [
  {
    title: "Permissions & data security",
    body: "Role-based access mapped directly to your departments. We test both authorized and blocked requests before launch.",
  },
  {
    title: "Audit logs & monitoring",
    body: "Track requests, cited sources, approvals, latency, and health alerts with clear escalation ownership.",
  },
  {
    title: "Backups & recovery",
    body: "Automated backups for model weights, vector indices, and system configurations, tested for real recovery time.",
  },
  {
    title: "Open-source licence review",
    body: "We verify the exact commercial licence terms, attribution rules, and usage rights of every model before deployment.",
  },
];

const SECURITY_PILLARS = [
  {
    num: "01",
    title: "Your data never trains a public model",
    body: "All fine-tuning runs in an isolated environment dedicated solely to your organization. Weights and business records remain under your control.",
  },
  {
    num: "02",
    title: "On-premise & air-gapped capable",
    body: "Deploy directly on your own GPU servers or data center hardware for strict regulatory or confidentiality requirements.",
  },
  {
    num: "03",
    title: "Private cloud VPC ownership",
    body: "Run inside your own AWS, GCP, Azure, or regional cloud account with zero third-party data retention.",
  },
  {
    num: "04",
    title: "Commercial licence clarity",
    body: "We review and document the open-source licence of every model version before deployment so legal and IT teams have full confidence.",
  },
];

export default function DeploymentPage() {
  return (
    <>
      <SubpageHero
        breadcrumb="Deployment & Security"
        eyebrow="Infrastructure ownership"
        title="Deployed inside your perimeter, under your full control."
        description="Whether you choose on-premise hardware, your private cloud account, or a hybrid design, you own the environment, permissions, logs, and fine-tuned weights."
        tone="dark"
        actions={
          <>
            <ModalActionButton label="Discuss your infrastructure" purpose="pilot" />
            <Link href="/resources/plan-a-private-deployment" className="arm-btn arm-btn-ghost">
              <span>Deployment planning guide</span>
            </Link>
          </>
        }
      />

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="3 environments" />
            <h2 className="a-h2">Where your model runs.</h2>
          </div>
        </div>
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-light)" }}>
          <div className="arm-col-1 arm-pad" />
          {ENVIRONMENTS.map((env) => (
            <div
              key={env.title}
              className="arm-pad"
              style={{ borderRight: "1px solid var(--line-light)", display: "grid", gap: 10 }}
            >
              <span className="a-mono-sm">{env.num}</span>
              <h3 className="a-h5">{env.title}</h3>
              <p className="a-body">{env.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="arm-section arm-dark">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="Governance checklist" />
            <h2 className="a-h2">Before going live.</h2>
          </div>
        </div>
        <div className="arm-grid" style={{ borderTop: "1px solid var(--line-dark)" }}>
          {GOVERNANCE_CHECKLIST.map((item, idx) => (
            <div
              key={item.title}
              className="arm-pad dot-matrix-dark"
              style={{ borderRight: "1px solid var(--line-dark)", display: "grid", gap: 10 }}
            >
              <span className="a-mono-sm">0{idx + 1}</span>
              <h3 className="a-h6">{item.title}</h3>
              <p className="a-body">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="arm-section arm-light">
        <ArmoryRails />
        <div className="arm-grid" style={{ paddingTop: 48 }}>
          <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 12 }}>
            <ArmoryEyebrow label="4 security pillars" />
            <h2 className="a-h2">Control every boundary before launch.</h2>
          </div>
        </div>
        <div className="arm-grid">
          {SECURITY_PILLARS.map((p) => (
            <div key={p.num} className="arm-case-row" style={{ gridColumn: "1 / -1" }}>
              <div className="arm-grid" style={{ alignItems: "center" }}>
                <div className="arm-col-1 arm-pad">
                  <span className="a-mono-sm">{p.num}</span>
                </div>
                <div className="arm-col-2 arm-pad">
                  <h3 className="a-h5">{p.title}</h3>
                </div>
                <div className="arm-col-3-4 arm-pad">
                  <p className="a-body">{p.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
