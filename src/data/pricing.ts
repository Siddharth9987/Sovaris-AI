export interface ComparisonRow {
  milestone: string;
  others: string;
  sovaris: string;
  saved: string;
  note: string;
}

export const PRICING_COMPARISON_ROWS: ComparisonRow[] = [
  {
    milestone: "Month 10 (Break-even)",
    others: "$12,000",
    sovaris: "$12,000",
    saved: "$0",
    note: "One-time setup fully recovered",
  },
  {
    milestone: "Year 1 (12m)",
    others: "$14,400",
    sovaris: "$12,400",
    saved: "$2,000",
    note: "14% lower total cost",
  },
  {
    milestone: "Year 2 (24m)",
    others: "$28,800",
    sovaris: "$14,800",
    saved: "$14,000",
    note: "49% lower total cost",
  },
  {
    milestone: "Year 3 (36m)",
    others: "$43,200",
    sovaris: "$17,200",
    saved: "$26,000",
    note: "60% lower total cost",
  },
  {
    milestone: "Year 5 (60m)",
    others: "$72,000",
    sovaris: "$22,000",
    saved: "$50,000",
    note: "69% lower total cost",
  },
  {
    milestone: "Year 10 (120m)",
    others: "$144,000",
    sovaris: "$34,000",
    saved: "$110,000",
    note: "76% lower total cost",
  },
];

export const PRICING_PILLARS = [
  {
    title: "One-time setup & fine-tuning",
    body: "You pay once to select the right open-source model, fine-tune it on your data, connect it to your systems, and test it against your real business requirements.",
    hue: "signal" as const,
  },
  {
    title: "Low monthly maintenance",
    body: "Instead of steep recurring per-seat or usage fees forever, a small monthly fee keeps your deployment monitored, updated, backed up, and supported.",
    hue: "cobalt" as const,
  },
  {
    title: "Recovered fast, cheaper for life",
    body: "For example: a $10,000 one-time installation + $200/month maintenance vs paying another provider $1,200/month. Your upfront cost is recovered in just 10 months. You then save $1,000 each month.",
    hue: "mint" as const,
  },
  {
    title: "Your infrastructure, your control",
    body: "You decide whether the fine-tuned model runs on your servers or private cloud account. Computing capacity scales only with your actual workload.",
    hue: "amber" as const,
  },
];

export interface EngagementModel {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  ctaLabel: string;
  purpose: "demo" | "assessment" | "quote" | "pilot";
  hue: "cobalt" | "mint" | "signal";
  bestFor: string;
  whatWeBuild: string;
  howPricingWorks: string;
  tokenCharges: string;
  longRunValue: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fine-tuned-model",
    title: "Fine-Tuned Model",
    badge: "Foundation",
    subtitle: "Open-source AI adapted for you",
    ctaLabel: "Discuss model fine-tuning",
    purpose: "pilot",
    hue: "cobalt",
    bestFor: "Companies that want their own tuned open-source model running privately.",
    whatWeBuild:
      "We select the right open-source model, fine-tune it on your data, and deploy it on your infrastructure.",
    howPricingWorks: "One-time setup & fine-tuning fee plus low monthly maintenance.",
    tokenCharges: "No third-party per-token API fees on private inference.",
    longRunValue: "Savings continue after you recover the setup cost.",
  },
  {
    id: "system-build",
    title: "System Build",
    badge: "Workflow",
    subtitle: "Custom workflow integration",
    ctaLabel: "Discuss a system build",
    purpose: "quote",
    hue: "mint",
    bestFor: "Teams targeting one high-impact process inside existing software.",
    whatWeBuild:
      "We engineer integrations, dashboards, approvals, and automation around your chosen model.",
    howPricingWorks: "Scoped project fee with optional ongoing maintenance.",
    tokenCharges: "Uses your existing API or switches cleanly to a private model anytime.",
    longRunValue: "Fast delivery focused on immediate operational efficiency.",
  },
  {
    id: "complete-deployment",
    title: "Complete Deployment",
    badge: "Most popular",
    subtitle: "Fine-tuned model + full integration",
    ctaLabel: "Get a tailored quote",
    purpose: "quote",
    hue: "signal",
    bestFor: "Businesses that want end-to-end private AI built strictly to their requirements.",
    whatWeBuild:
      "We fine-tune an open-source model, integrate it into your ERP/CRM/tools, and add approval controls.",
    howPricingWorks:
      "One-time installation + low monthly maintenance (e.g. $10k setup + $200/mo vs $1.2k/mo elsewhere).",
    tokenCharges: "Zero external per-token charges for everything running inside your deployment.",
    longRunValue:
      "Fast payback (often ~10 months) and dramatically lower total cost year after year.",
  },
];
