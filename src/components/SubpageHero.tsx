import React from "react";
import Link from "next/link";
import { ArmoryEyebrow, ArmoryRails } from "./ArmoryPrimitives";

export function SubpageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  tone = "dark",
  actions,
}: {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  tone?: "dark" | "light";
  actions?: React.ReactNode;
}) {
  const isLight = tone === "light";
  return (
    <section className={`arm-section ${isLight ? "arm-light" : "arm-dark"}`}>
      <ArmoryRails />
      <div
        className="arm-grid"
        style={{ paddingTop: "calc(var(--nav-height) + 28px)", paddingBottom: 40 }}
      >
        <div
          className="arm-col-1 arm-pad"
          style={{ display: "flex", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}
        >
          <Link href="/" className="a-mono-sm" style={{ opacity: 0.7 }}>
            Home
          </Link>
          <span className="a-mono-sm">/</span>
          <span className="a-mono-sm">{breadcrumb}</span>
        </div>

        <div className="arm-col-2-4 arm-pad" style={{ display: "grid", gap: 20 }}>
          <ArmoryEyebrow label={eyebrow} />
          <h1 className="a-h2" style={{ maxWidth: 820 }}>
            {title}
          </h1>
          <p className="a-body-lg" style={{ maxWidth: 640 }}>
            {description}
          </p>
          {actions && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
