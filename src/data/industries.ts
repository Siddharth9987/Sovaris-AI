export interface IndustryRecord {
  system: string;
  reference: string;
  value: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  topic: string;
  shortDesc: string;
  question: string;
  answer: string;
  suggestedAction: string;
  records: IndustryRecord[];
  hue: "signal" | "cobalt" | "mint" | "amber";
  quadrant: 0 | 1 | 2 | 3;
  detailCopy: {
    intro: string;
    inputs: string;
    processing: string;
    review: string;
    pilotEval: string;
  };
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    topic: "Production planning",
    shortDesc: "Check material shortages before production",
    question: "Do we have enough housings for Friday’s run?",
    answer:
      "Line 2 is short by 120 housings. Friday’s plan calls for 800 and only 680 are available. The next delivery is on Monday.",
    suggestedAction: "Ask purchasing to bring 120 units forward to Thursday.",
    records: [
      { system: "Production plan", reference: "Line 2 • Friday", value: "800 housings required" },
      { system: "Stock ledger", reference: "Bin A12", value: "680 available" },
      { system: "Purchase order", reference: "PO-1842", value: "300 due Monday" },
    ],
    hue: "signal",
    quadrant: 0,
    detailCopy: {
      intro: "Spot material shortages while purchasing still has time to act.",
      inputs: "Match the production schedule to bills of materials for each line.",
      processing:
        "Deduct reserved quantities and compare the remaining stock with confirmed deliveries.",
      review:
        "Give the planner a list of shortages and the purchase orders that could cover them.",
      pilotEval:
        "Measure warning time, emergency orders and production delays caused by missing parts.",
    },
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    topic: "Delivery exceptions",
    shortDesc: "Manage delays and dock schedules",
    question: "Which shipment needs a customer update?",
    answer:
      "Shipment SH-208 will miss the 4 pm receiving window by 90 minutes. The carrier’s latest arrival estimate is 5:30 pm.",
    suggestedAction: "Draft a delay notice and request the next available dock slot.",
    records: [
      { system: "Dispatch record", reference: "SH-208", value: "Dock 4" },
      { system: "Dock calendar", reference: "Receiving closes", value: "4:00 pm" },
      { system: "Carrier update", reference: "Estimated arrival", value: "5:30 pm" },
    ],
    hue: "cobalt",
    quadrant: 1,
    detailCopy: {
      intro: "Give dispatchers time to respond when a carrier’s arrival estimate slips.",
      inputs: "Read carrier updates and match each shipment to its receiving appointment.",
      processing:
        "Compare arrival times with dock hours and flag deliveries at risk of missing their slot.",
      review:
        "Prepare a rebooking request and customer update for the dispatcher to approve.",
      pilotEval:
        "Track missed appointments, time to notify customers and manual calls per exception.",
    },
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    topic: "Lease renewals",
    shortDesc: "Track lease renewals and notice periods",
    question: "Which lease renewal needs attention today?",
    answer:
      "Unit 6B has 61 days left on its lease. The tenant needs 60 days’ notice, and the renewal letter is still awaiting approval.",
    suggestedAction: "Send the draft to the leasing manager for review today.",
    records: [
      { system: "Lease register", reference: "Unit 6B", value: "61 days remaining" },
      { system: "Lease agreement", reference: "Notice period", value: "60 days" },
      { system: "Renewal log", reference: "Letter status", value: "Pending approval" },
    ],
    hue: "amber",
    quadrant: 2,
    detailCopy: {
      intro: "Keep renewal deadlines visible across properties, tenants and approval queues.",
      inputs: "Match signed leases and amendments to the correct units in the property register.",
      processing:
        "Extract notice periods with links to the clauses. Flag conflicting terms for review.",
      review:
        "Prioritize upcoming deadlines and send draft letters to the leasing manager.",
      pilotEval:
        "Monitor late notices, outstanding approvals and time spent checking each lease.",
    },
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    topic: "Kitchen operations",
    shortDesc: "Plan kitchen prep around bookings",
    question: "How many extra portions should we prep tonight?",
    answer:
      "Prepare 35 more portions. There are now 115 confirmed dinner guests, including the new group booking. The kitchen has planned for 80.",
    suggestedAction: "Update the prep list for the chef to review before service.",
    records: [
      { system: "Reservations", reference: "Original guest count", value: "90 guests" },
      { system: "Group booking", reference: "Confirmed additions", value: "25 guests" },
      { system: "Prep sheet", reference: "Dinner service", value: "80 portions" },
    ],
    hue: "mint",
    quadrant: 3,
    detailCopy: {
      intro: "Help kitchen teams adjust prep quantities when reservations change before service.",
      inputs: "Combine table reservations, group bookings and cancellations for each meal period.",
      processing: "Compare confirmed guest counts with the kitchen’s latest prep sheet.",
      review:
        "Show changes by service and let the chef approve quantities before updating the list.",
      pilotEval:
        "Compare unused portions, last-minute purchases and time spent reconciling bookings.",
    },
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

export interface PolicyClause {
  id: string;
  title: string;
  clause: string;
  suggestedQuestion: string;
}

export const POLICY_DOCUMENT = {
  title: "Purchase approval policy",
  subtitle: "Sample company document",
  clauses: [
    {
      id: "approval-limit",
      title: "Approval limit",
      clause:
        "The purchasing manager may approve orders up to and including $5,000. Higher amounts need the finance director’s approval.",
      suggestedQuestion: "Who approves $8,000?",
    },
    {
      id: "supplier-evidence",
      title: "Supplier evidence",
      clause:
        "Before placing an order with a new supplier, attach a signed quotation and a verified supplier record.",
      suggestedQuestion: "Which documents do I need?",
    },
    {
      id: "urgent-requests",
      title: "Urgent requests",
      clause:
        "For an urgent order, call the duty manager and record the reason for urgency. The usual approval limits still apply.",
      suggestedQuestion: "Can urgent orders skip approval?",
    },
  ] as PolicyClause[],
};

export interface PolicyAnswer {
  answer: string;
  citations: string[];
  refused: boolean;
}

export function evaluatePolicyQuestion(rawQuestion: string): PolicyAnswer {
  const q = rawQuestion.trim().toLowerCase();
  if (!q) {
    return {
      answer: "Enter a question about purchase approval limits, supplier paperwork, or urgent orders.",
      citations: [],
      refused: false,
    };
  }

  // Check dollar amounts
  const moneyMatch = q.match(/\$?\s*([\d,]+(?:\.\d+)?)\s*(k)?/i);
  const hasAmountKeyword =
    q.includes("$") ||
    q.includes("approv") ||
    q.includes("limit") ||
    q.includes("order") ||
    q.includes("spend") ||
    q.includes("cost") ||
    q.includes("amount");

  // Urgent check
  if (q.includes("urgent") || q.includes("skip") || q.includes("emergency") || q.includes("rush") || q.includes("duty manager")) {
    const amountNum = moneyMatch
      ? parseFloat(moneyMatch[1].replace(/,/g, "")) * (moneyMatch[2] ? 1000 : 1)
      : null;
    if (amountNum !== null && !Number.isNaN(amountNum) && q.includes("$")) {
      const approver =
        amountNum <= 5000
          ? "the purchasing manager (up to $5,000)"
          : "the finance director (above $5,000)";
      return {
        answer: `Urgent orders cannot skip approval. Call the duty manager and record the reason for urgency, then route the $${amountNum.toLocaleString("en-US")} order to ${approver}.`,
        citations: ["Urgent requests", "Approval limit"],
        refused: false,
      };
    }
    return {
      answer:
        "Urgent orders cannot skip approval. You must call the duty manager, record the reason for urgency, and still follow the standard approval limits ($5,000 purchasing manager; higher amounts finance director).",
      citations: ["Urgent requests", "Approval limit"],
      refused: false,
    };
  }

  // Supplier evidence check
  if (
    q.includes("document") ||
    q.includes("paperwork") ||
    q.includes("supplier") ||
    q.includes("vendor") ||
    q.includes("quotation") ||
    q.includes("quote") ||
    q.includes("attach") ||
    q.includes("evidence") ||
    q.includes("need")
  ) {
    return {
      answer:
        "Before placing an order with a new supplier, attach a signed quotation and a verified supplier record.",
      citations: ["Supplier evidence"],
      refused: false,
    };
  }

  // Amount / approval limit check
  if (moneyMatch && hasAmountKeyword) {
    const rawNum = parseFloat(moneyMatch[1].replace(/,/g, ""));
    const amount = moneyMatch[2] ? rawNum * 1000 : rawNum;
    if (!Number.isNaN(amount)) {
      if (amount <= 5000) {
        return {
          answer: `An order for $${amount.toLocaleString("en-US")} is within the $5,000 threshold, so the purchasing manager may approve it.`,
          citations: ["Approval limit"],
          refused: false,
        };
      }
      return {
        answer: `An order for $${amount.toLocaleString("en-US")} exceeds the $5,000 purchasing manager limit and requires the finance director’s approval.`,
        citations: ["Approval limit"],
        refused: false,
      };
    }
  }

  if (q.includes("approv") || q.includes("limit") || q.includes("finance director") || q.includes("purchasing manager")) {
    return {
      answer:
        "The purchasing manager may approve orders up to and including $5,000. Higher amounts require the finance director’s approval.",
      citations: ["Approval limit"],
      refused: false,
    };
  }

  return {
    answer:
      "This policy doesn’t cover that question. Ask the purchasing team for the relevant document.",
    citations: [],
    refused: true,
  };
}
