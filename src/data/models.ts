export interface OpenSourceModel {
  id: string;
  family: string;
  strength: string;
  title: string;
  modelReference: string;
  modelUrl: string;
  isExternal: boolean;
  description: string;
  evaluationFocus: string;
  hue: "signal" | "cobalt" | "mint" | "violet" | "amber";
}

export const OPEN_SOURCE_MODELS: OpenSourceModel[] = [
  {
    id: "llama",
    family: "Llama",
    strength: "Enterprise chat & internal copilots",
    title: "Internal assistants & policy Q&A",
    modelReference: "Llama 3.3 70B Instruct",
    modelUrl: "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct",
    isExternal: true,
    description:
      "We fine-tune Meta’s open-weight Llama models on your internal handbooks, SOPs, and terminology so teams get accurate, cited answers tailored to your business rules.",
    evaluationFocus:
      "Benchmarked for citation accuracy, tone consistency, and role-based access.",
    hue: "cobalt",
  },
  {
    id: "qwen",
    family: "Qwen",
    strength: "Global teams & multilingual replies",
    title: "Multilingual support & operations",
    modelReference: "Qwen3 32B",
    modelUrl: "https://huggingface.co/Qwen/Qwen3-32B",
    isExternal: true,
    description:
      "Fine-tuned on your customer conversations and product catalogs, Qwen excels at multilingual workflows across English, Arabic, Hindi, European, and Asian languages.",
    evaluationFocus:
      "Reviewed by fluent domain experts for meaning, brand tone, and order references.",
    hue: "mint",
  },
  {
    id: "mistral",
    family: "Mistral",
    strength: "High-speed document extraction",
    title: "Documents, invoices & vision",
    modelReference: "Mistral Small 3.1",
    modelUrl: "https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503",
    isExternal: true,
    description:
      "Compact, high-speed open-source models fine-tuned to extract fields from scanned invoices, contracts, and forms directly into your ERP or approval workflow.",
    evaluationFocus:
      "Measured field-by-field with automatic escalation for uncertain entries.",
    hue: "amber",
  },
  {
    id: "deepseek",
    family: "DeepSeek",
    strength: "Complex analytical decisions",
    title: "Multi-step reasoning & planning",
    modelReference: "DeepSeek-R1",
    modelUrl: "https://huggingface.co/deepseek-ai/DeepSeek-R1",
    isExternal: true,
    description:
      "For complex operational analysis involving schedules, inventory, constraints and margins, we adapt DeepSeek reasoning models to explain decisions step by step.",
    evaluationFocus:
      "Validated against your real planning system records and decision logic.",
    hue: "violet",
  },
  {
    id: "more",
    family: "Other open models",
    strength: "Zero vendor lock-in",
    title: "Matched to your exact hardware & requirements",
    modelReference: "Pilot guide",
    modelUrl: "/resources/test-a-private-ai-pilot",
    isExternal: false,
    description:
      "Have a specific open-source model or tight server budget in mind? We benchmark multiple candidates against your real examples, including smaller efficient models where practical.",
    evaluationFocus:
      "Verified for commercial licence, memory footprint, speed, and long-run cost.",
    hue: "signal",
  },
];
