export type CurrencyCode = "USD" | "AED" | "INR";
export type CalculatorMode = "simple" | "subscriptions" | "usage" | "both";

export interface CostPreset {
  currency: CurrencyCode;
  symbol: string;
  locale: string;
  setup: number;
  support: number;
  otherMonthly: number;
  compute: number;
  extras: number;
  seats: number;
  seatPrice: number;
  requests: number;
  input: number;
  output: number;
  priceIn: number;
  priceOut: number;
  setupMax: number;
  setupStep: number;
  monthlyMax: number;
  monthlyStep: number;
}

export const CURRENCY_PRESETS: Record<CurrencyCode, CostPreset> = {
  USD: {
    currency: "USD",
    symbol: "$",
    locale: "en-US",
    setup: 10000,
    support: 200,
    otherMonthly: 1200,
    compute: 0,
    extras: 0,
    seats: 40,
    seatPrice: 30,
    requests: 50000,
    input: 2000,
    output: 500,
    priceIn: 5,
    priceOut: 15,
    setupMax: 50000,
    setupStep: 500,
    monthlyMax: 5000,
    monthlyStep: 50,
  },
  AED: {
    currency: "AED",
    symbol: "AED ",
    locale: "en-AE",
    setup: 36000,
    support: 720,
    otherMonthly: 4320,
    compute: 0,
    extras: 0,
    seats: 40,
    seatPrice: 108,
    requests: 50000,
    input: 2000,
    output: 500,
    priceIn: 18,
    priceOut: 55,
    setupMax: 180000,
    setupStep: 1000,
    monthlyMax: 18000,
    monthlyStep: 100,
  },
  INR: {
    currency: "INR",
    symbol: "₹",
    locale: "en-IN",
    setup: 100000,
    support: 2000,
    otherMonthly: 12000,
    compute: 0,
    extras: 0,
    seats: 40,
    seatPrice: 300,
    requests: 50000,
    input: 2000,
    output: 500,
    priceIn: 400,
    priceOut: 1200,
    setupMax: 1000000,
    setupStep: 5000,
    monthlyMax: 60000,
    monthlyStep: 500,
  },
};

export const HORIZON_PRESETS = [
  { months: 12, label: "1 Year" },
  { months: 36, label: "3 Years" },
  { months: 60, label: "5 Years" },
  { months: 120, label: "10 Years" },
] as const;

export interface CostInputs {
  currency: CurrencyCode;
  mode: CalculatorMode;
  horizon: number;
  setup: number;
  support: number;
  otherMonthly: number;
  compute: number;
  extras: number;
  seats: number;
  seatPrice: number;
  requests: number;
  input: number;
  output: number;
  priceIn: number;
  priceOut: number;
}

export interface MonthlyRow {
  month: number;
  sovarisCumulative: number;
  otherCumulative: number;
  netSavings: number;
}

export interface CostSummary {
  subscription: number;
  usage: number;
  baseline: number;
  ongoing: number;
  monthlySavings: number;
  breakeven: number | null;
  sovarisTotal: number;
  otherTotal: number;
  horizonSavings: number;
  savingsPct: number;
  series: MonthlyRow[];
}

export function calculateCosts(inputs: CostInputs): CostSummary {
  const subscription = Math.max(0, inputs.seats) * Math.max(0, inputs.seatPrice);
  const usage =
    ((Math.max(0, inputs.input) * Math.max(0, inputs.priceIn) +
      Math.max(0, inputs.output) * Math.max(0, inputs.priceOut)) *
      Math.max(0, inputs.requests)) /
    1_000_000;

  let baseline = 0;
  if (inputs.mode === "simple") {
    baseline = Math.max(0, inputs.otherMonthly);
  } else if (inputs.mode === "subscriptions") {
    baseline = subscription;
  } else if (inputs.mode === "usage") {
    baseline = usage;
  } else {
    baseline = subscription + usage;
  }

  const ongoing =
    Math.max(0, inputs.support) +
    Math.max(0, inputs.compute) +
    Math.max(0, inputs.extras);

  const monthlySavings = baseline - ongoing;
  const breakeven =
    monthlySavings > 0
      ? inputs.setup <= 0
        ? 1
        : Math.ceil(inputs.setup / monthlySavings)
      : null;

  const series: MonthlyRow[] = [];
  for (let m = 0; m <= inputs.horizon; m++) {
    const sovarisCumulative = inputs.setup + ongoing * m;
    const otherCumulative = baseline * m;
    series.push({
      month: m,
      sovarisCumulative,
      otherCumulative,
      netSavings: otherCumulative - sovarisCumulative,
    });
  }

  const last = series[series.length - 1] ?? {
    sovarisCumulative: inputs.setup,
    otherCumulative: 0,
    netSavings: -inputs.setup,
  };

  const savingsPct =
    last.otherCumulative > 0
      ? Math.round((last.netSavings / last.otherCumulative) * 100)
      : 0;

  return {
    subscription,
    usage,
    baseline,
    ongoing,
    monthlySavings,
    breakeven,
    sovarisTotal: last.sovarisCumulative,
    otherTotal: last.otherCumulative,
    horizonSavings: last.netSavings,
    savingsPct,
    series,
  };
}

export function formatMoney(value: number, currency: CurrencyCode): string {
  const preset = CURRENCY_PRESETS[currency];
  const rounded = Math.round(value);
  const absFormatted = Math.abs(rounded).toLocaleString(preset.locale);
  const prefix = rounded < 0 ? "-" : "";
  return `${prefix}${preset.symbol}${absFormatted}`;
}

export function buildCostCsv(inputs: CostInputs, summary: CostSummary): string {
  const lines = [
    ["Month", `Sovaris Cumulative (${inputs.currency})`, `Other Providers Cumulative (${inputs.currency})`, `Net Savings (${inputs.currency})`].join(","),
    ...summary.series.map((row) =>
      [
        row.month,
        Math.round(row.sovarisCumulative),
        Math.round(row.otherCumulative),
        Math.round(row.netSavings),
      ].join(",")
    ),
  ];
  return lines.join("\n");
}
