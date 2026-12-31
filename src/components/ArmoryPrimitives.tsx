import React from "react";

export function ArmoryLogoMark({ size = 24 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: size,
        height: size,
        flex: "none",
        backgroundColor: "currentColor",
        WebkitMaskImage: "url('/sovaris-logo.png')",
        maskImage: "url('/sovaris-logo.png')",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

export function PixelArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <rect x="2" y="6" width="2" height="2" />
      <rect x="4" y="6" width="2" height="2" />
      <rect x="6" y="6" width="2" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="10" y="6" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <rect x="6" y="2" width="2" height="2" />
      <rect x="8" y="8" width="2" height="2" />
      <rect x="6" y="10" width="2" height="2" />
    </svg>
  );
}

export function SlashIcon() {
  return (
    <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true" style={{ flex: "none" }}>
      <path d="M4 1L1 11M10 1L7 11M16 1L13 11M22 1L19 11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ArmoryEyebrow({ label }: { label: string }) {
  return (
    <div className="arm-eyebrow">
      <SlashIcon />
      <span>{label}</span>
    </div>
  );
}

export function ArmoryRails() {
  return (
    <div className="arm-rails" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

export function ArmoryButtonBox({
  label,
  onLight = false,
}: {
  label: string;
  onLight?: boolean;
}) {
  return (
    <span className={`arm-btn ${onLight ? "arm-btn-on-light" : ""}`}>
      <span className="arm-btn-box">
        <PixelArrow />
      </span>
      <span>{label}</span>
    </span>
  );
}

export function ModelLogo({ id, size = 24 }: { id: string; size?: number }) {
  switch (id) {
    case "llama":
      // Meta / Llama continuous infinity loop mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7.2 7.5C4.8 7.5 3 9.7 3 12.6c0 2.7 1.6 4.4 3.8 4.4 1.9 0 3.2-1.5 5.2-4.6 2 3.1 3.3 4.6 5.2 4.6 2.2 0 3.8-1.7 3.8-4.4 0-2.9-1.8-5.1-4.2-5.1-1.9 0-3.3 1.4-4.8 3.6-1.5-2.2-2.9-3.6-4.8-3.6Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "qwen":
      // Qwen hexagonal starburst / crystal mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon
            points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 6.5L13.7 10.3L17.5 12L13.7 13.7L12 17.5L10.3 13.7L6.5 12L10.3 10.3Z"
            fill="currentColor"
          />
        </svg>
      );
    case "mistral":
      // Mistral stepped pixel M logo mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="4" width="3.6" height="3.2" />
          <rect x="17.4" y="4" width="3.6" height="3.2" />
          <rect x="3" y="7.2" width="7.2" height="3.2" />
          <rect x="13.8" y="7.2" width="7.2" height="3.2" />
          <rect x="3" y="10.4" width="18" height="3.2" />
          <rect x="3" y="13.6" width="3.6" height="3.2" />
          <rect x="10.2" y="13.6" width="3.6" height="3.2" />
          <rect x="17.4" y="13.6" width="3.6" height="3.2" />
          <rect x="2" y="16.8" width="5.6" height="3.2" />
          <rect x="16.4" y="16.8" width="5.6" height="3.2" />
        </svg>
      );
    case "deepseek":
      // DeepSeek sleek geometric fin/orbit mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 13.5C4 8.8 7.8 5 12.6 5c4.1 0 7.4 2.9 7.4 6.7 0 4.1-3.5 7.3-8 7.3-3.1 0-5.7-1.4-7.2-3.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="10.8" r="2.2" fill="currentColor" />
          <path d="M4 13.5L7.5 11.5L6.8 15.8Z" fill="currentColor" />
        </svg>
      );
    default:
      // More open-weight models mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
        </svg>
      );
  }
}

export function EcosystemLogo({ id, size = 30 }: { id: string; size?: number }) {
  switch (id) {
    case "llama":
    case "qwen":
    case "mistral":
    case "deepseek":
      return <ModelLogo id={id} size={size} />;
    case "onprem":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" />
          <rect x="3" y="14" width="18" height="6" />
          <circle cx="7" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
          <path d="M14 7h4M14 17h4" />
        </svg>
      );
    case "vpc":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.7 3.8 3.8 0 0 0 7 18Z" />
          <rect x="10" y="11" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case "hybrid":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="5" width="7" height="14" />
          <rect x="14" y="5" width="7" height="14" />
          <path d="M10 9h4M10 15h4" />
        </svg>
      );
    case "rbac":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "zero-token":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 15.5l7-7" />
          <circle cx="9.5" cy="9.5" r="1.2" fill="currentColor" />
          <circle cx="14.5" cy="14.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "licence":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" />
          <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
          <circle cx="15.5" cy="16.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case "backups":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
  }
}
