export interface RolloutSlide {
  step: string;
  title: string;
  body: string;
  hue: "signal" | "cobalt" | "mint" | "amber" | "violet";
}

export const ROLLOUT_SLIDES: RolloutSlide[] = [
  {
    step: "01",
    title: "Define the workflow.",
    body: "Pick one recurring task that costs your team time or high recurring vendor fees. Assign one clear owner.",
    hue: "signal",
  },
  {
    step: "02",
    title: "Choose the open-source model.",
    body: "Benchmark Llama, Qwen, Mistral, or DeepSeek against your real documents, edge cases, and hardware budget.",
    hue: "cobalt",
  },
  {
    step: "03",
    title: "Fine-tune on your rules.",
    body: "Adapt the selected model with your approved examples, terminology, tone, and escalation logic.",
    hue: "mint",
  },
  {
    step: "04",
    title: "Integrate & verify.",
    body: "Connect your ERP, CRM, or knowledge base with role-based permissions and human review gates.",
    hue: "amber",
  },
  {
    step: "05",
    title: "Own it long term.",
    body: "Recover the one-time setup quickly, then run at a low monthly maintenance cost for years to come.",
    hue: "violet",
  },
];

export interface GuideSection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface ResearchGuide {
  slug: string;
  category: string;
  title: string;
  description: string;
  hue: "amber" | "mint" | "cobalt";
  readTime: string;
  ctaLabel: string;
  ctaHref: string;
  sections: GuideSection[];
  furtherReading: { label: string; href: string }[];
}

export const RESEARCH_GUIDES: ResearchGuide[] = [
  {
    slug: "compare-ai-costs",
    category: "Finance",
    title: "How to compare AI costs for the long run",
    description:
      "Understand how a one-time setup and fine-tuning fee plus low monthly maintenance compares against recurring provider bills over 1, 3, 5, and 10 years.",
    hue: "amber",
    readTime: "7 min read",
    ctaLabel: "Open the cost calculator",
    ctaHref: "/pricing/calculator",
    sections: [
      {
        heading: "Look beyond the first invoice",
        body: "Per-seat subscriptions and pay-as-you-go token APIs look inexpensive during a small trial, but recurring monthly invoices never stop. As adoption grows across departments, monthly bills compound faster than teams expect.",
        bullets: [
          "Track total spend across 12, 36, 60, and 120 months rather than Month 1 alone.",
          "Combine per-seat licence fees with API token usage if your team pays for both.",
          "Check whether price increases or seat expansions penalize wider internal adoption.",
        ],
      },
      {
        heading: "See how fast a one-time setup recovers",
        body: "When you pay once to select, fine-tune, and integrate an open-source model, your ongoing monthly cost drops to predictable maintenance and infrastructure. With a $10,000 setup and $200/month maintenance replacing a $1,200/month subscription, you save $1,000 every month and recover the entire setup cost in Month 10.",
        bullets: [
          "Month 10 break-even: cumulative spend equals $12,000 on both paths.",
          "Year 3 savings reach $26,000; Year 5 reaches $50,000; Year 10 reaches $110,000.",
          "After recovery, every additional month of operation stays dramatically cheaper.",
        ],
      },
      {
        heading: "Include every real operating expense",
        body: "An honest total-cost model includes maintenance, security patching, model drift checks, and compute where applicable—whether on existing servers or a dedicated private cloud node.",
        bullets: [
          "Separate one-time engineering setup from recurring monthly support.",
          "Include private cloud GPU or on-premise hardware depreciation if dedicated.",
          "Confirm zero external per-token charges for inference running inside your perimeter.",
        ],
      },
      {
        heading: "Evaluate the lifetime of your workflow",
        body: "Core operational tasks—invoice validation, ERP lookups, policy Q&A, dispatch alerts—run for years. Choosing an open-weight foundation ensures you keep the integration investment even as newer open models release.",
        bullets: [
          "Benchmark newer open models on the same held-out test set before upgrading.",
          "Avoid rewriting connectors when swapping model weights behind an internal endpoint.",
          "Export your monthly cost comparison to share with finance and procurement.",
        ],
      },
    ],
    furtherReading: [
      { label: "OpenAI Subscription billing", href: "https://openai.com/chatgpt/pricing/" },
      { label: "OpenAI API pricing", href: "https://openai.com/api/pricing/" },
      { label: "AWS EC2 pricing", href: "https://aws.amazon.com/ec2/pricing/" },
    ],
  },
  {
    slug: "test-a-private-ai-pilot",
    category: "Operations",
    title: "What a fine-tuned AI pilot should prove",
    description:
      "Choose one operational workflow, benchmark an open-source model on approved examples, and agree clear go/no-go criteria before full implementation.",
    hue: "mint",
    readTime: "8 min read",
    ctaLabel: "See our 4-step process",
    ctaHref: "/how-it-works",
    sections: [
      {
        heading: "Start with one real business decision",
        body: "Generic chat pilots rarely translate into production value because nobody agrees on what success looks like. Anchor your pilot to a single measurable operational decision—such as flagging a material shortage, matching an invoice line, or routing a support ticket.",
        bullets: [
          "Name one operational owner who signs off on output quality.",
          "Gather 50–200 real historical examples, including tricky edge cases.",
          "Set aside a held-out evaluation slice that the model never sees during tuning.",
        ],
      },
      {
        heading: "Benchmark before fine-tuning, then after",
        body: "Run two or three open-source candidates (such as Llama, Qwen, Mistral, or DeepSeek) with base prompting first, then measure the fine-tuned model on the exact same hardware and test cases.",
        bullets: [
          "Measure field-level or category accuracy against human specialist decisions.",
          "Track how many manual edits a reviewer makes per draft.",
          "Verify safe refusal behaviour when required records or policy clauses are missing.",
        ],
      },
      {
        heading: "Measure the whole task",
        body: "Model token speed means little if staff still copy and paste across three windows. Test the workflow end-to-end with realistic system latency, citations, and approval controls.",
        bullets: [
          "Measure total handling time per task from trigger to approved outcome.",
          "Test missing records, stale inventory, and conflicting source timestamps.",
          "Verify that uncertain predictions automatically escalate to a human reviewer.",
        ],
      },
      {
        heading: "Scale with evidence",
        body: "Agree upfront on the accuracy, latency, and payback thresholds required to move from pilot to live production. Once passed, the same deployment foundation extends cleanly to adjacent workflows.",
        bullets: [
          "Document go/no-go thresholds before tuning begins.",
          "Confirm commercial licence terms and memory footprint on target servers.",
          "Hand IT a repeatable evaluation suite for future quarterly checks.",
        ],
      },
    ],
    furtherReading: [
      {
        label: "NIST AI Risk Management Framework",
        href: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
    ],
  },
  {
    slug: "plan-a-private-deployment",
    category: "Technology",
    title: "Where should your fine-tuned model run?",
    description:
      "Compare on-premise servers, private cloud, and hybrid architecture and map the data, security, and licence checks your IT team needs.",
    hue: "cobalt",
    readTime: "9 min read",
    ctaLabel: "Explore deployment & security",
    ctaHref: "/deployment",
    sections: [
      {
        heading: "Follow one request end to end",
        body: "Before choosing servers or cloud regions, trace a single user request from the moment it leaves your ERP or internal app through retrieval, model inference, logging, and final human approval.",
        bullets: [
          "Identify every system touched: ERP, CRM, document store, identity provider.",
          "Confirm that business records never leave your controlled network boundary.",
          "Ensure inference logs and source citations stay in storage your IT team owns.",
        ],
      },
      {
        heading: "Match infrastructure to your workload",
        body: "Not every workflow needs a massive GPU cluster. A fine-tuned compact model (like Mistral Small 3.1 or Qwen3 32B) often outperforms a giant general model on narrow business rules at a fraction of the hardware footprint.",
        bullets: [
          "On-premise servers: maximum control, fixed hardware economics, air-gap capable.",
          "Private cloud VPC (AWS, GCP, Azure, or regional): isolated networking with elastic scaling.",
          "Hybrid deployment: keep sensitive records on-site while bursting approved tasks to private VPC.",
        ],
      },
      {
        heading: "Make role-based access testable",
        body: "Permissions should never rely on prompt instructions alone. Enforce user and department access rights at the connector and retrieval index layer before context reaches the model.",
        bullets: [
          "Map department and role permissions directly from your existing identity directory.",
          "Run automated tests for both authorized lookups and blocked restricted queries.",
          "Rehearse restoring model weights, vector indices, and configs from encrypted backups.",
        ],
      },
      {
        heading: "Confirm licences & assign ownership",
        body: "Every open-weight release carries specific commercial licence terms and attribution notices. Document these alongside operational escalation contacts before launch.",
        bullets: [
          "Verify commercial usage rights and licence terms for every deployed model version.",
          "Define uptime targets, staging validation, and rollback paths for model updates.",
          "Keep a clear change log linking each deployed weight version to its evaluation score.",
        ],
      },
    ],
    furtherReading: [
      {
        label: "NIST AI RMF",
        href: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        label: "AWS On-demand compute",
        href: "https://aws.amazon.com/ec2/pricing/on-demand/",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): ResearchGuide | undefined {
  return RESEARCH_GUIDES.find((g) => g.slug === slug);
}
