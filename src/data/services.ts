export interface ServiceItem {
  slug: string;
  index: string;
  label: string;
  title: string;
  shortDesc: string;
  summary: string;
  detail: string;
  example: string;
  measure: string;
  hue: "signal" | "cobalt" | "mint" | "amber" | "violet";
  detailCopy: {
    intro: string;
    inputs: string;
    processing: string;
    review: string;
    deliverable: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "fine-tuning",
    index: "01",
    label: "Fine-Tuning",
    title: "Open-source model fine-tuning",
    shortDesc: "Adapt models to your terminology and tasks",
    summary: "Adapt leading open models to your domain, language, and rules.",
    detail:
      "Instead of forcing your business into a generic chatbot, we benchmark open-source candidates (Llama, Qwen, Mistral, DeepSeek), curate your approved examples, fine-tune weights and instructions, and optimize the model for your target hardware.",
    example:
      "Train a support and operations model to classify tickets using your exact internal categories, terminology, and approval policies.",
    measure:
      "Accuracy on held-out examples, edits per draft, latency, and compute cost per completed task.",
    hue: "signal",
    detailCopy: {
      intro:
        "When the same ticket lands in three different queues, a generic model may be missing the distinctions your team makes every day.",
      inputs:
        "Collect tickets your specialists have already classified. Set aside difficult cases to test later.",
      processing:
        "Compare a prompted model with a tuned version using the same categories and hardware.",
      review:
        "Review routing errors with team leads and send uncertain cases to a person.",
      deliverable:
        "A model configured for your categories, an evaluation report and a release checklist.",
    },
  },
  {
    slug: "integration",
    index: "02",
    label: "Integration",
    title: "Business system integration",
    shortDesc: "Connect AI to your ERP, CRM and databases",
    summary: "Embed fine-tuned AI directly inside the software you already run.",
    detail:
      "We wire the model cleanly into your ERP, CRM, databases, ticketing systems, and internal web apps via APIs, approved views, or event pipelines, respecting every read and write permission your IT team sets.",
    example:
      "Pull order status from the CRM and live inventory from the ERP inside a single verified assistant response.",
    measure:
      "Time saved switching systems, duplicate entries eliminated, and reliability across workflows.",
    hue: "cobalt",
    detailCopy: {
      intro:
        "Sales can see the order in the CRM, but only the warehouse knows whether the stock is still available.",
      inputs:
        "Map customer IDs, product codes and order numbers across both systems.",
      processing:
        "Connect read-only endpoints with each user’s access rights. Show the timestamp of each result.",
      review:
        "Test missing records, stale quantities and conflicting statuses before enabling approved updates.",
      deliverable:
        "Documented connectors, permission rules and tests for common failure cases.",
    },
  },
  {
    slug: "knowledge",
    index: "03",
    label: "Knowledge",
    title: "Enterprise knowledge & RAG",
    shortDesc: "Find answers with links to approved sources",
    summary: "Give teams accurate answers grounded in approved company records.",
    detail:
      "Retrieval-augmented generation (RAG) searches only the documents each user is allowed to see, passes the relevant passages to your fine-tuned model, and displays clickable source citations so staff can verify every fact.",
    example:
      "Let a buyer check who can approve an order and immediately view the exact clause from the latest purchasing policy.",
    measure:
      "Citation precision, lookup time reduction, and safe refusal rate when evidence is missing.",
    hue: "mint",
    detailCopy: {
      intro:
        "A buyer has two versions of the purchasing policy. Which one applies to this order?",
      inputs:
        "Identify the approved document library, owners, effective dates and team permissions.",
      processing:
        "Retrieve relevant passages before drafting a response. Include a link to the source and clause.",
      review:
        "Check questions against expired policies and restricted files. Route unresolved questions to the policy owner.",
      deliverable:
        "A searchable knowledge base with source citations and a process for replacing outdated documents.",
    },
  },
  {
    slug: "documents",
    index: "04",
    label: "Documents",
    title: "Document intelligence",
    shortDesc: "Extract and verify invoice and contract data",
    summary: "Extract, compare, and validate invoices, contracts, and forms.",
    detail:
      "We build pipelines that classify incoming files, extract structured fields using vision-capable open models, cross-check values against purchase orders or ledgers, and flag anomalies for human review.",
    example:
      "Compare a scanned supplier invoice against a purchase order and highlight quantity or price discrepancies automatically.",
    measure:
      "Field-level extraction accuracy, review minutes per file, and cost per approved document.",
    hue: "amber",
    detailCopy: {
      intro:
        "A supplier bills for 120 units. Receiving recorded 100. Someone has to check the invoice before payment.",
      inputs:
        "Collect representative scans, purchase orders and receipts. Agree on required fields.",
      processing:
        "Extract line items and compare prices, quantities and totals against the matching records.",
      review:
        "Send discrepancies to accounts payable with the original page and field highlighted for review.",
      deliverable:
        "An extraction workflow, an exception queue and an export format for your accounting system.",
    },
  },
  {
    slug: "automation",
    index: "05",
    label: "Automation",
    title: "AI agents & approval workflows",
    shortDesc: "Route tasks and approvals across teams",
    summary: "Automate repetitive multi-step tasks with human sign-off.",
    detail:
      "We engineer reliable workflow agents that prepare drafts, gather cross-system evidence, trigger alerts, and route exceptions while keeping human approval gates on sensitive business actions.",
    example:
      "Detect a delayed shipment, inspect alternate dock slots, and draft a customer notification for dispatcher approval.",
    measure:
      "End-to-end handling time, manual escalations, and exception resolution speed.",
    hue: "violet",
    detailCopy: {
      intro:
        "A delayed truck can trigger a dozen messages across dispatch, warehouse operations and customer support.",
      inputs:
        "Map the trigger, permitted actions and the person responsible for each decision.",
      processing:
        "Connect the agent to shipment updates and dock availability so it can prepare a revised plan.",
      review:
        "Require dispatcher approval before a message goes out. Record decisions and prevent duplicate sends.",
      deliverable:
        "An automated workflow with approval controls, an activity log and a manual fallback.",
    },
  },
  {
    slug: "deployment",
    index: "06",
    label: "Deployment",
    title: "Private deployment & security",
    shortDesc: "Run AI on infrastructure you control",
    summary: "Run on your servers or private cloud with complete data ownership.",
    detail:
      "We size the computing capacity, harden access controls, configure audit logging and backups, and verify commercial open-source licences so your company retains full control over data and infrastructure.",
    example:
      "Keep sensitive branch and finance records completely inside your own cloud VPC with department-level isolation.",
    measure:
      "Blocked unauthorized access tests, uptime, backup recovery speed, and peak response latency.",
    hue: "cobalt",
    detailCopy: {
      intro:
        "Your team wants to use private records while keeping inference and access logs inside your infrastructure.",
      inputs:
        "Estimate peak usage, response times, model size and memory needs from a sample workload.",
      processing:
        "Install the model on your servers or private cloud. Connect identity controls and restrict network access.",
      review:
        "Run load tests, verify isolation between teams and rehearse restoring a backup with IT.",
      deliverable:
        "A private inference endpoint, a capacity report and operating instructions for your team.",
    },
  },
  {
    slug: "maintenance",
    index: "07",
    label: "Maintenance",
    title: "Long-run maintenance & support",
    shortDesc: "Monitor quality and manage upgrades",
    summary: "Keep your fine-tuned AI fast, accurate, and affordable forever.",
    detail:
      "For a predictable low monthly fee, we handle health monitoring, security patches, model updates, re-benchmarking when your data shifts, and responsive escalation support.",
    example:
      "Audit model drift quarterly, patch dependencies, test backups, and smoothly upgrade to a stronger open-source release when justified.",
    measure:
      "System availability, incident resolution time, accuracy stability, and low recurring spend.",
    hue: "mint",
    detailCopy: {
      intro:
        "A policy update can make yesterday’s correct answer inaccurate even when the model is still online.",
      inputs:
        "Agree on service hours, escalation contacts and the questions that must always pass review.",
      processing:
        "Track response time, errors and answer quality. Investigate changes against the previous release.",
      review:
        "Test patches and updated models on a staging system before release. Keep a rollback path.",
      deliverable:
        "A support schedule, release history, incident reports and recurring quality checks.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
