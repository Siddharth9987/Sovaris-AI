"use client";

import React, { useEffect, useState } from "react";
import { DEMO_CHAPTERS } from "@/data/home";
import { ArmoryEyebrow, PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";
import type { EnquiryPurpose } from "@/lib/db";

const PURPOSE_LABELS: Record<EnquiryPurpose, { heading: string; eyebrow: string; cta: string }> = {
  demo: {
    heading: "Book a live engineering demo",
    eyebrow: "Live walkthrough",
    cta: "Request demo",
  },
  assessment: {
    heading: "Get a free AI cost assessment",
    eyebrow: "Cost & payback",
    cta: "Request assessment",
  },
  quote: {
    heading: "Get a tailored implementation quote",
    eyebrow: "Project scoping",
    cta: "Request quote",
  },
  pilot: {
    heading: "Scope a private AI pilot",
    eyebrow: "Pilot evaluation",
    cta: "Request pilot plan",
  },
  privacy: {
    heading: "Privacy & data handling enquiry",
    eyebrow: "Security & governance",
    cta: "Send privacy enquiry",
  },
};

export function ModalHost() {
  const { activeModal, closeModal, analyticsOptedIn, setAnalyticsOptedIn, openEnquiryModal } =
    useModals();

  if (activeModal.kind === "none") return null;

  return (
    <div
      className="modal-backdrop"
      data-lenis-prevent=""
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      {activeModal.kind === "demo" && (
        <DemoWalkthroughModal
          onClose={closeModal}
          onBook={() => openEnquiryModal({ purpose: "demo" })}
        />
      )}
      {activeModal.kind === "enquiry" && (
        <EnquiryFormModal
          initialPurpose={activeModal.options.purpose ?? "demo"}
          initialWorkflow={activeModal.options.prefillWorkflow ?? ""}
          customTitle={activeModal.options.title}
          onClose={closeModal}
        />
      )}
      {activeModal.kind === "privacy" && (
        <PrivacyModal
          optedIn={analyticsOptedIn}
          onToggleOptIn={setAnalyticsOptedIn}
          onPrivacyEnquiry={() => openEnquiryModal({ purpose: "privacy" })}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

function DemoWalkthroughModal({
  onClose,
  onBook,
}: {
  onClose: () => void;
  onBook: () => void;
}) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % DEMO_CHAPTERS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const chapter = DEMO_CHAPTERS[chapterIdx];

  return (
    <div className="modal-dialog" style={{ maxWidth: 680 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <ArmoryEyebrow label="24-second workflow walkthrough" />
        <button type="button" className="a-mono-sm" onClick={onClose} aria-label="Close modal">
          CLOSE [ESC]
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
        {DEMO_CHAPTERS.map((c, idx) => {
          const active = idx === chapterIdx;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => {
                setChapterIdx(idx);
                setPlaying(false);
              }}
              style={{
                textAlign: "left",
                padding: "10px 12px",
                border: "1px solid var(--line-dark-strong)",
                background: active ? "var(--white)" : "var(--dark)",
                color: active ? "var(--dark)" : "var(--white)",
                display: "grid",
                gap: 4,
              }}
            >
              <span className="a-mono-sm" style={{ color: "inherit", opacity: 0.65 }}>
                0{idx + 1} · 6s
              </span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{c.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={chapterIdx}
        className="arm-panel-enter"
        style={{
          background: "var(--dark)",
          border: "1px solid var(--line-dark-strong)",
          padding: 20,
          display: "grid",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="a-mono-sm" style={{ color: "var(--white)" }}>
            // {chapter.label}
          </span>
          <span className="a-mono-sm">
            Chapter {chapterIdx + 1} of {DEMO_CHAPTERS.length}
          </span>
        </div>

        <h3 className="a-h4">{chapter.title}</h3>
        <p className="a-body">{chapter.body}</p>

        {chapter.bars && (
          <div style={{ display: "grid", gap: 8, paddingTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                Available: 680 ({chapter.bars.availablePct}%)
              </span>
              <span className="a-mono-sm" style={{ color: "var(--text-dark-3)" }}>
                Shortfall: 120 ({chapter.bars.shortfallPct}%)
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `${chapter.bars.availablePct}% ${chapter.bars.shortfallPct}%`,
                height: 14,
                border: "1px solid var(--white)",
              }}
            >
              <div style={{ background: "var(--white)" }} />
              <div style={{ background: "repeating-linear-gradient(-45deg, #fff 0 2px, #060606 2px 6px)" }} />
            </div>
          </div>
        )}

        {chapter.draft && (
          <div
            style={{
              background: "var(--dark-elevated)",
              border: "1px solid var(--line-dark-strong)",
              padding: 14,
              display: "grid",
              gap: 10,
            }}
          >
            <span className="a-mono-sm">Draft message for purchasing</span>
            <p className="a-body" style={{ color: "var(--white)" }}>
              “{chapter.draft}”
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button type="button" className="arm-btn" onClick={() => setApproved(true)}>
                <span className="arm-btn-box">
                  <PixelArrow />
                </span>
                <span>{approved ? "Approved for purchasing" : "Approve & send"}</span>
              </button>
              {approved && (
                <span className="a-mono-sm" style={{ color: "var(--white)" }}>
                  Logged with planner sign-off
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="arm-btn arm-btn-ghost"
            onClick={() => setPlaying((p) => !p)}
          >
            <span>{playing ? "Pause" : "Resume"}</span>
          </button>
          <button
            type="button"
            className="arm-btn arm-btn-ghost"
            onClick={() => {
              setPlaying(false);
              setChapterIdx((prev) => (prev + 1) % DEMO_CHAPTERS.length);
            }}
          >
            <span>Next step</span>
          </button>
        </div>

        <button type="button" className="arm-btn" onClick={onBook}>
          <span className="arm-btn-box">
            <PixelArrow />
          </span>
          <span>Book a live demo</span>
        </button>
      </div>
    </div>
  );
}

function EnquiryFormModal({
  initialPurpose,
  initialWorkflow,
  customTitle,
  onClose,
}: {
  initialPurpose: EnquiryPurpose;
  initialWorkflow: string;
  customTitle?: string;
  onClose: () => void;
}) {
  const [purpose, setPurpose] = useState<EnquiryPurpose>(initialPurpose);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [workflow, setWorkflow] = useState(initialWorkflow);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const meta = PURPOSE_LABELS[purpose];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purpose,
          name,
          email,
          company,
          workflow,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Could not submit your request. Please check your entries.");
        return;
      }
      setStatus("success");
      setMessage(
        data.message ??
          "Request received. Thank you. Your request is saved for follow-up. No automatic email has been sent."
      );
    } catch {
      setStatus("error");
      setMessage("Network error while submitting your request.");
    }
  }

  return (
    <div className="modal-dialog">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <ArmoryEyebrow label={meta.eyebrow} />
        <button type="button" className="a-mono-sm" onClick={onClose} aria-label="Close modal">
          CLOSE [ESC]
        </button>
      </div>

      <h3 className="a-h4">{customTitle ?? meta.heading}</h3>

      {status === "success" ? (
        <div
          style={{
            border: "1px solid var(--white)",
            background: "var(--dark)",
            padding: 20,
            display: "grid",
            gap: 14,
          }}
        >
          <span className="a-mono-sm" style={{ color: "var(--white)" }}>
            // SAVED
          </span>
          <p className="a-body-lg">{message}</p>
          <div>
            <button type="button" className="arm-btn" onClick={onClose}>
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>Done</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <div style={{ display: "grid", gap: 6 }}>
            <label htmlFor="enq-purpose" className="a-mono-sm">
              Request type
            </label>
            <select
              id="enq-purpose"
              className="field-input"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value as EnquiryPurpose)}
            >
              <option value="demo">Book a demo</option>
              <option value="assessment">Free AI cost assessment</option>
              <option value="quote">Tailored quote</option>
              <option value="pilot">Private AI pilot</option>
              <option value="privacy">Privacy & data handling</option>
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ display: "grid", gap: 6 }}>
              <label htmlFor="enq-name" className="a-mono-sm">
                Your name *
              </label>
              <input
                id="enq-name"
                className="field-input"
                type="text"
                required
                maxLength={90}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Patel"
              />
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <label htmlFor="enq-company" className="a-mono-sm">
                Company *
              </label>
              <input
                id="enq-company"
                className="field-input"
                type="text"
                required
                maxLength={130}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Northwind Logistics"
              />
            </div>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label htmlFor="enq-email" className="a-mono-sm">
              Work email *
            </label>
            <input
              id="enq-email"
              className="field-input"
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@company.com"
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label htmlFor="enq-workflow" className="a-mono-sm">
              Workflow &amp; current spend (keep confidential files out)
            </label>
            <textarea
              id="enq-workflow"
              className="field-input"
              rows={3}
              maxLength={1200}
              value={workflow}
              onChange={(e) => setWorkflow(e.target.value)}
              placeholder="Describe the recurring workflow, tools (ERP/CRM), or current monthly AI spend..."
            />
          </div>

          <div style={{ display: "none" }} aria-hidden="true">
            <label htmlFor="enq-website">Website</label>
            <input
              id="enq-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {status === "error" && (
            <p className="a-body" style={{ color: "#ff8585" }}>
              {message}
            </p>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span className="a-mono-sm">Saved without tracking.</span>
            <button type="submit" className="arm-btn" disabled={status === "submitting"}>
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>{status === "submitting" ? "Saving..." : meta.cta}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function PrivacyModal({
  optedIn,
  onToggleOptIn,
  onPrivacyEnquiry,
  onClose,
}: {
  optedIn: boolean;
  onToggleOptIn: (val: boolean) => void;
  onPrivacyEnquiry: () => void;
  onClose: () => void;
}) {
  return (
    <div className="modal-dialog">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <ArmoryEyebrow label="Privacy & opt-in analytics" />
        <button type="button" className="a-mono-sm" onClick={onClose} aria-label="Close modal">
          CLOSE [ESC]
        </button>
      </div>

      <h3 className="a-h4">Privacy by default. Zero third-party trackers.</h3>
      <p className="a-body">
        Sovaris does not load third-party tracking pixels, advertising cookies, or session
        recorders. Browser Do Not Track (<code>DNT: 1</code>) and Global Privacy Control (
        <code>Sec-GPC: 1</code>) signals are always respected automatically.
      </p>

      <div
        style={{
          border: "1px solid var(--line-dark-strong)",
          background: "var(--dark)",
          padding: 16,
          display: "grid",
          gap: 10,
        }}
      >
        <label style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={optedIn}
            onChange={(e) => onToggleOptIn(e.target.checked)}
            style={{ width: 18, height: 18, accentColor: "var(--white)" }}
          />
          <span style={{ fontSize: 14, fontWeight: 500 }}>
            Allow anonymous aggregate action counts (calculator, demo, checklist, guides)
          </span>
        </label>
        <p className="a-mono-sm">
          Stored only in localStorage (sovaris:count-actions). No IP addresses or cookies.
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <button type="button" className="arm-btn arm-btn-ghost" onClick={onPrivacyEnquiry}>
          <span>Ask a privacy question</span>
        </button>
        <button type="button" className="arm-btn" onClick={onClose}>
          <span className="arm-btn-box">
            <PixelArrow />
          </span>
          <span>Save &amp; close</span>
        </button>
      </div>
    </div>
  );
}
