export const HOME_WHAT_WE_DO = [
  {
    num: "01",
    title: "Select & fine-tune open-source AI",
    body: "We choose proven open-source models such as Llama, Qwen, Mistral, or DeepSeek and fine-tune them on your domain data, language, and rules so they perform for your exact business.",
    linkLabel: "Explore open-source models",
    href: "/models",
    hue: "signal" as const,
  },
  {
    num: "02",
    title: "Integrate into your systems",
    body: "We implement the fine-tuned model directly inside your ERP, CRM, databases, and internal workflows, complete with role-based permissions, citations, and human approval steps.",
    linkLabel: "See system integrations",
    href: "/services/integration",
    hue: "cobalt" as const,
  },
  {
    num: "03",
    title: "Own it for long-run savings",
    body: "Instead of paying heavy recurring provider fees forever, you pay a one-time setup fee plus low monthly maintenance. Once recovered, your system costs far less every year.",
    linkLabel: "See the cost advantage",
    href: "/pricing",
    hue: "mint" as const,
  },
];

export const HOME_HOW_WE_DO_IT = [
  {
    step: "Step 1",
    index: "01",
    title: "Understand your workflow",
    body: "Tell us the task, systems, and requirements. We benchmark your current monthly spend and identify the fastest payback opportunity.",
    measure: "Current monthly spend, manual minutes per task, and system boundaries.",
    hue: "signal" as const,
    depth: 1 as const,
    tags: ["Workflow audit", "Spend benchmark", "Payback target"],
  },
  {
    step: "Step 2",
    index: "02",
    title: "Fine-tune the right open model",
    body: "We test leading open-source models on your real examples, then fine-tune the best match for higher accuracy, speed, and tone.",
    measure: "Accuracy on held-out examples, draft edits, and latency on target hardware.",
    hue: "amber" as const,
    depth: 2 as const,
    tags: ["Llama 3.3", "Qwen3", "Mistral Small", "DeepSeek-R1"],
  },
  {
    step: "Step 3",
    index: "03",
    title: "Deploy inside your systems",
    body: "We wire it into your existing software on your servers or private cloud with permissions, logs, and approval workflows.",
    measure: "Role-based access tests, audit trail completeness, and approval gates.",
    hue: "mint" as const,
    depth: 3 as const,
    tags: ["ERP & CRM APIs", "Private VPC / On-Prem", "RBAC & Logs"],
  },
  {
    step: "Step 4",
    index: "04",
    title: "Maintain & keep saving",
    body: "A predictable low monthly fee covers updates, monitoring, and support while your business captures savings month after month.",
    measure: "Uptime, quarterly drift checks, and compounding multi-year cost savings.",
    hue: "cobalt" as const,
    depth: 4 as const,
    tags: ["Drift monitoring", "Security patches", "Model upgrades"],
  },
];

export const WHY_SOVARIS_PRINCIPLES = [
  {
    num: "01",
    title: "Full ownership & privacy",
    body: "Your company owns the deployment and fine-tuned configuration. Sensitive records stay strictly inside your servers or private cloud.",
    hue: "signal" as const,
  },
  {
    num: "02",
    title: "Open-source freedom",
    body: "Built on Llama, Qwen, Mistral, DeepSeek, or other open models. Upgrade smoothly anytime with zero proprietary lock-in.",
    hue: "cobalt" as const,
  },
  {
    num: "03",
    title: "Engineered to your requirements",
    body: "We fine-tune models around your workflows and integrate them directly into your existing software and approval rules.",
    hue: "mint" as const,
  },
  {
    num: "04",
    title: "Long-run cost advantage",
    body: "One-time setup plus low monthly maintenance replaces steep recurring bills, saving money year after year once recovered.",
    hue: "amber" as const,
  },
];

export const EXPLORE_HUB_CARDS = [
  {
    index: "01",
    title: "Services & Integration",
    body: "Fine-tuning, ERP/CRM integrations, RAG knowledge systems, document AI, and ongoing maintenance.",
    href: "/services",
    meta: "7 core capabilities",
    hue: "signal" as const,
  },
  {
    index: "02",
    title: "How It Works & Models",
    body: "Explore our 3-layer architecture, 4-step rollout, and Llama, Qwen, Mistral & DeepSeek.",
    href: "/how-it-works",
    meta: "Architecture & benchmarks",
    hue: "cobalt" as const,
  },
  {
    index: "03",
    title: "Deployment & Security",
    body: "On-premise servers, private cloud VPCs, hybrid designs, role-based access, and licences.",
    href: "/deployment",
    meta: "Your perimeter",
    hue: "mint" as const,
  },
  {
    index: "04",
    title: "Resources & FAQs",
    body: "Download our readiness checklist, read practical guides, and review common questions.",
    href: "/resources",
    meta: "Checklist + 3 guides + 10 FAQs",
    hue: "violet" as const,
  },
];

export const DEMO_CHAPTERS = [
  {
    index: 0,
    label: "Question",
    title: "Can Line 2 run on Friday?",
    body: "A production planner asks the fine-tuned operations model to check housing inventory against Friday’s schedule.",
  },
  {
    index: 1,
    label: "Records",
    title: "Check the plan against stock.",
    body: "Connected directly to ERP records, the workflow compares the production plan with the stock ledger and open purchase orders.",
  },
  {
    index: 2,
    label: "Answer",
    title: "120 housings short.",
    body: "There are 680 housings for a run of 800. The next shipment of 300 won’t reach the factory until Monday.",
    bars: { availablePct: 85, shortfallPct: 15 },
  },
  {
    index: 3,
    label: "Review",
    title: "Prepare a request for purchasing.",
    body: "The planner checks the quantities and approves the message before it goes to purchasing.",
    draft:
      "Could you move 120 housings from PO-1842 to Thursday’s delivery? Line 2 needs them for Friday’s run.",
  },
];
