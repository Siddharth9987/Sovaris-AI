"use client";

import React, { useState } from "react";
import { POLICY_DOCUMENT, evaluatePolicyQuestion } from "@/data/industries";

export function PolicyDemo({ dark = true }: { dark?: boolean }) {
  const [question, setQuestion] = useState("Who approves $8,000?");
  const result = evaluatePolicyQuestion(question);

  const surface = dark ? "var(--dark-surface)" : "var(--white)";
  const border = dark ? "var(--line-dark-strong)" : "var(--line-light-strong)";
  const subtleBg = dark ? "var(--dark)" : "var(--light)";
  const fg = dark ? "var(--white)" : "var(--dark)";
  const dim = dark ? "var(--text-dark-3)" : "var(--text-light-3)";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: 16,
        alignItems: "start",
      }}
    >
      {/* Sample Approved Policy Document */}
      <div
        style={{
          background: surface,
          border: `1px solid ${border}`,
          padding: 20,
          display: "grid",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <span className="a-mono-sm" style={{ color: fg }}>
            // {POLICY_DOCUMENT.subtitle}
          </span>
          <span className="a-mono-sm">3 clauses</span>
        </div>
        <h3 className="a-h5" style={{ color: fg }}>
          {POLICY_DOCUMENT.title}
        </h3>
        <div style={{ display: "grid", gap: 10 }}>
          {POLICY_DOCUMENT.clauses.map((c, idx) => {
            const isCited = result.citations.includes(c.title);
            return (
              <div
                key={c.id}
                style={{
                  background: subtleBg,
                  border: `1px solid ${isCited ? fg : border}`,
                  padding: 12,
                  display: "grid",
                  gap: 6,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="a-mono-sm" style={{ color: fg }}>
                    0{idx + 1} · {c.title}
                  </span>
                  {isCited && (
                    <span
                      className="a-mono-sm"
                      style={{
                        background: fg,
                        color: dark ? "var(--dark)" : "var(--white)",
                        padding: "2px 6px",
                        fontSize: 10,
                      }}
                    >
                      CITED
                    </span>
                  )}
                </div>
                <p className="a-body" style={{ color: dim, fontSize: 14 }}>
                  {c.clause}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Query & Verified Output */}
      <div
        style={{
          background: surface,
          border: `1px solid ${border}`,
          padding: 20,
          display: "grid",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="a-mono-sm" style={{ color: fg }}>
            // Interactive Policy RAG
          </span>
          <span className="a-mono-sm">Grounded &amp; cited</span>
        </div>

        <div style={{ display: "grid", gap: 8 }}>
          <span className="a-mono-sm">Suggested queries</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {POLICY_DOCUMENT.clauses.map((c) => {
              const active = question === c.suggestedQuestion;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setQuestion(c.suggestedQuestion)}
                  style={{
                    padding: "6px 10px",
                    fontSize: 12,
                    fontFamily: "var(--font-mono)",
                    border: `1px solid ${border}`,
                    background: active ? fg : subtleBg,
                    color: active ? (dark ? "var(--dark)" : "var(--white)") : fg,
                  }}
                >
                  {c.suggestedQuestion}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setQuestion("What is our travel meal per diem?")}
              style={{
                padding: "6px 10px",
                fontSize: 12,
                fontFamily: "var(--font-mono)",
                border: `1px solid ${border}`,
                background:
                  question === "What is our travel meal per diem?" ? fg : subtleBg,
                color:
                  question === "What is our travel meal per diem?"
                    ? dark
                      ? "var(--dark)"
                      : "var(--white)"
                    : fg,
              }}
            >
              Out-of-scope test
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gap: 6 }}>
          <label htmlFor="policy-rag-input" className="a-mono-sm">
            Ask a policy question
          </label>
          <input
            id="policy-rag-input"
            type="text"
            className={dark ? "field-input" : "field-input-light"}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about $3,500, $8,000, new suppliers, or urgent orders..."
          />
        </div>

        <div
          style={{
            background: subtleBg,
            border: `1px solid ${border}`,
            padding: 16,
            display: "grid",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span className="a-mono-sm" style={{ color: fg }}>
              {result.refused ? "// SAFE REFUSAL" : "// VERIFIED POLICY ANSWER"}
            </span>
            {result.citations.length > 0 && (
              <span className="a-mono-sm">
                Sources: {result.citations.join(", ")}
              </span>
            )}
          </div>
          <p className="a-body-lg" style={{ color: fg }}>
            {result.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
