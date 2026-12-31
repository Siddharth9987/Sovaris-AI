export interface NavItem {
  label: string;
  href: string;
  description: string;
  hue?: "signal" | "cobalt" | "violet" | "mint" | "amber";
}

export interface NavGroup {
  label: string;
  href: string;
  hue: "signal" | "cobalt" | "violet" | "mint" | "amber";
  items: NavItem[];
}

export const SITE_META = {
  brand: "Sovaris",
  title: "Sovaris | Fine-Tuned Open-Source AI Systems",
  description:
    "Sovaris builds private AI systems by fine-tuning leading open-source models (Llama, Qwen, Mistral, DeepSeek) for your business requirements and integrating them directly inside your tools.",
  tagline: "Open-source AI engineering & integration.",
  footerTagline:
    "We tailor open-source AI models to your workflows and deploy them privately on your own infrastructure.",
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    hue: "signal",
    items: [
      {
        label: "Services Overview",
        href: "/services",
        description: "Explore our seven AI services",
      },
      {
        label: "Model Fine-Tuning",
        href: "/services/fine-tuning",
        description: "Adapt models to your terminology and tasks",
      },
      {
        label: "System Integration",
        href: "/services/integration",
        description: "Connect AI to your ERP, CRM and databases",
      },
      {
        label: "Knowledge Search",
        href: "/services/knowledge",
        description: "Find answers with links to approved sources",
      },
      {
        label: "Document Processing",
        href: "/services/documents",
        description: "Extract and verify invoice and contract data",
      },
      {
        label: "AI Agents & Automation",
        href: "/services/automation",
        description: "Route tasks and approvals across teams",
      },
      {
        label: "Private AI Deployment",
        href: "/services/deployment",
        description: "Run AI on infrastructure you control",
      },
      {
        label: "Maintenance & Support",
        href: "/services/maintenance",
        description: "Monitor quality and manage upgrades",
      },
    ],
  },
  {
    label: "How It Works",
    href: "/how-it-works",
    hue: "cobalt",
    items: [
      {
        label: "Implementation Process",
        href: "/how-it-works",
        description: "Follow a project from discovery to rollout",
      },
      {
        label: "Open-Source Models",
        href: "/models",
        description: "Compare Llama, Qwen, Mistral and DeepSeek",
      },
      {
        label: "Deployment & Security",
        href: "/deployment",
        description: "Compare on-site, private cloud and hybrid options",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    hue: "mint",
    items: [
      {
        label: "Industries Overview",
        href: "/industries",
        description: "Explore workflows by industry",
      },
      {
        label: "Manufacturing",
        href: "/industries/manufacturing",
        description: "Check material shortages before production",
      },
      {
        label: "Logistics & Supply Chain",
        href: "/industries/logistics",
        description: "Manage delays and dock schedules",
      },
      {
        label: "Real Estate",
        href: "/industries/real-estate",
        description: "Track lease renewals and notice periods",
      },
      {
        label: "Hospitality",
        href: "/industries/hospitality",
        description: "Plan kitchen prep around bookings",
      },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
    hue: "amber",
    items: [
      {
        label: "Pricing Overview",
        href: "/pricing",
        description: "Review setup costs and ongoing support",
      },
      {
        label: "Cost Calculator",
        href: "/pricing/calculator",
        description: "Estimate your break-even point",
      },
      {
        label: "Engagement Models",
        href: "/pricing/engagement-models",
        description: "Compare project scope and deliverables",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    hue: "violet",
    items: [
      {
        label: "Guides & Checklist",
        href: "/resources",
        description: "Plan a pilot with the readiness checklist",
      },
      {
        label: "AI Cost Comparison",
        href: "/resources/compare-ai-costs",
        description: "Compare ownership and subscription costs",
      },
      {
        label: "Pilot Evaluation",
        href: "/resources/test-a-private-ai-pilot",
        description: "Test accuracy and measure time saved",
      },
      {
        label: "Deployment Planning",
        href: "/resources/plan-a-private-deployment",
        description: "Prepare infrastructure and access controls",
      },
      {
        label: "FAQs",
        href: "/faq",
        description: "Get answers on pricing, privacy and ownership",
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Capabilities",
    hue: "signal" as const,
    links: [
      { label: "Services Overview", href: "/services" },
      { label: "Model Fine-Tuning", href: "/services/fine-tuning" },
      { label: "System Integration", href: "/services/integration" },
      { label: "Open-Source Models", href: "/models" },
    ],
  },
  {
    heading: "How We Deliver",
    hue: "cobalt" as const,
    links: [
      { label: "Implementation Process", href: "/how-it-works" },
      { label: "Deployment & Security", href: "/deployment" },
      { label: "Industries Overview", href: "/industries" },
      { label: "Pricing Overview", href: "/pricing" },
    ],
  },
  {
    heading: "Resources",
    hue: "amber" as const,
    links: [
      { label: "Guides & Checklist", href: "/resources" },
      { label: "Compare AI Costs", href: "/resources/compare-ai-costs" },
      { label: "Pilot Framework", href: "/resources/test-a-private-ai-pilot" },
      { label: "FAQs", href: "/faq" },
    ],
  },
];
