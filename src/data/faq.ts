export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Overview" | "Pricing" | "Models & Tech" | "Security & Operations";
}

export const FAQS: FaqItem[] = [
  {
    id: "what-does-sovaris-build",
    category: "Overview",
    question: "What does Sovaris build?",
    answer:
      "Sovaris builds private AI systems tailored to your company. Rather than selling a locked-in black-box product, we start with leading open-source AI models (such as Llama, Qwen, Mistral, and DeepSeek), fine-tune the chosen model for your exact use case, and implement it inside your systems per your business requirements.",
  },
  {
    id: "pricing-long-run",
    category: "Pricing",
    question: "How does your pricing become more cost-effective in the long run?",
    answer:
      "Rather than charging high recurring subscription fees every month indefinitely, we charge a one-time installation and fine-tuning fee plus a low monthly maintenance fee. For example, if setup is $10,000 and maintenance is $200/month compared to paying another provider $1,200/month, you save $1,000/month, recovering your entire upfront investment in 10 months. From Month 11 onward, your business saves continuously for the entire lifetime of the system.",
  },
  {
    id: "savings-beyond-3-years",
    category: "Pricing",
    question: "Is the cost advantage only for 3 years?",
    answer:
      "No. Three years is just one checkpoint. Because the one-time setup is already paid off in the first 10 months in our example, the savings keep compounding every single year: $2,000 saved in Year 1, $14,000 in Year 2, $26,000 in Year 3, $50,000 in Year 5, and $110,000 over 10 years with lower ongoing costs for as long as you run it.",
  },
  {
    id: "change-model-later",
    category: "Models & Tech",
    question: "Can we change the open-source model later?",
    answer:
      "Yes. Because your workflow and integrations are built cleanly around open standards, we can benchmark a newer open-source model against your business requirements, re-tune it if helpful, and upgrade smoothly without rewriting your business systems.",
  },
  {
    id: "per-token-fees",
    category: "Pricing",
    question: "Will we still pay per-token fees?",
    answer:
      "Open-source models process tokens locally on your infrastructure, so there are no third-party per-token API charges for private inference. You only cover your agreed maintenance fee and your own computing power.",
  },
  {
    id: "when-subscription-better",
    category: "Pricing",
    question: "When is a standard subscription a better fit?",
    answer:
      "If only a few people use AI occasionally, a ready-made monthly subscription can cost less. When usage is steady across teams or processes, owning a fine-tuned open-source model typically breaks even fast and wins heavily in the long run.",
  },
  {
    id: "keep-existing-software",
    category: "Security & Operations",
    question: "Can we keep our existing ERP, CRM, and internal software?",
    answer:
      "Yes. We integrate directly into your existing tools using APIs, approved database views, or structured exports, respecting your existing permissions and approval flows.",
  },
  {
    id: "restrict-access",
    category: "Security & Operations",
    question: "How do you restrict access by department or role?",
    answer:
      "We map every role to the exact documents, records, and actions it is permitted to access. Both allowed and blocked queries are tested before anything goes live.",
  },
  {
    id: "uncertain-answers",
    category: "Security & Operations",
    question: "What happens if the model produces an uncertain answer?",
    answer:
      "We design human-in-the-loop review gates, source citations, and explicit refusal rules for missing records. You choose which tasks are drafts for review and which can be automated.",
  },
  {
    id: "initial-consultation",
    category: "Overview",
    question: "What should we bring to the initial consultation?",
    answer:
      "Just one recurring workflow, a rough idea of your current monthly AI or manual spend, and your business goals. Please keep confidential files out of the initial enquiry form.",
  },
];
