"use client";

import React from "react";
import { PixelArrow } from "./ArmoryPrimitives";
import { useModals } from "./ModalContext";
import type { EnquiryPurpose } from "@/lib/db";

export function ModalActionButton({
  label,
  purpose = "demo",
  prefillWorkflow = "",
  onLight = false,
  ghost = false,
}: {
  label: string;
  purpose?: EnquiryPurpose;
  prefillWorkflow?: string;
  onLight?: boolean;
  ghost?: boolean;
}) {
  const { openEnquiryModal } = useModals();

  if (ghost) {
    return (
      <button
        type="button"
        className={`arm-btn ${onLight ? "arm-btn-ghost-light" : "arm-btn-ghost"}`}
        onClick={() => openEnquiryModal({ purpose, prefillWorkflow })}
      >
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`arm-btn ${onLight ? "arm-btn-on-light" : ""}`}
      onClick={() => openEnquiryModal({ purpose, prefillWorkflow })}
    >
      <span className="arm-btn-box">
        <PixelArrow />
      </span>
      <span>{label}</span>
    </button>
  );
}
