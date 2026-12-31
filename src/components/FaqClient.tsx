"use client";

import React, { useState } from "react";
import { FAQS, FaqItem } from "@/data/faq";

const CATEGORIES: ("All" | FaqItem["category"])[] = [
  "All",
  "Overview",
  "Pricing",
  "Models & Tech",
  "Security & Operations",
];

export function FaqClient() {
  const [category, setCategory] = useState<"All" | FaqItem["category"]>("All");
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const visible = category === "All" ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className="a-mono-sm"
              style={{
                padding: "9px 14px",
                border: "1px solid var(--line-light-strong)",
                background: active ? "var(--dark)" : "transparent",
                color: active ? "var(--white)" : "var(--dark)",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: "1px solid var(--line-light-strong)" }}>
        {visible.map((faq, idx) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              style={{
                borderBottom: "1px solid var(--line-light)",
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : faq.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "20px 8px",
                  display: "grid",
                  gridTemplateColumns: "36px minmax(0, 1fr) auto",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span className="a-mono-sm">{String(idx + 1).padStart(2, "0")}</span>
                <div style={{ display: "grid", gap: 4 }}>
                  <span className="a-mono-sm">{faq.category}</span>
                  <span className="a-h5" style={{ fontSize: 19 }}>
                    {faq.question}
                  </span>
                </div>
                <span
                  className="arm-accordion-icon"
                  data-open={isOpen ? "true" : "false"}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    border: "1px solid var(--line-light-strong)",
                    background: isOpen ? "var(--dark)" : "transparent",
                    color: isOpen ? "var(--white)" : "var(--dark)",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 15,
                  }}
                >
                  +
                </span>
              </button>
              <div className="arm-accordion-body" data-open={isOpen ? "true" : "false"}>
                <div className="arm-accordion-inner">
                  <div style={{ padding: "0 14px 20px 58px", maxWidth: 780 }}>
                    <p className="a-body">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
