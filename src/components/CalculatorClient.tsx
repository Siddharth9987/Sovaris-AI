"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CURRENCY_PRESETS,
  CalculatorMode,
  CurrencyCode,
  HORIZON_PRESETS,
  buildCostCsv,
  calculateCosts,
  formatMoney,
} from "@/lib/costs";
import { ArmoryEyebrow, PixelArrow } from "./ArmoryPrimitives";
import { CostChart } from "./CostChart";
import { useModals } from "./ModalContext";

const MODES: { id: CalculatorMode; label: string }[] = [
  { id: "simple", label: "Simple" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "usage", label: "API usage" },
  { id: "both", label: "Both" },
];

export function CalculatorClient() {
  const { openEnquiryModal, trackOptInEvent } = useModals();
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [mode, setMode] = useState<CalculatorMode>("simple");
  const [horizon, setHorizon] = useState<number>(60);

  const preset = CURRENCY_PRESETS[currency];
  const [setup, setSetup] = useState(preset.setup);
  const [support, setSupport] = useState(preset.support);
  const [otherMonthly, setOtherMonthly] = useState(preset.otherMonthly);
  const [compute, setCompute] = useState(preset.compute);
  const [extras, setExtras] = useState(preset.extras);
  const [seats, setSeats] = useState(preset.seats);
  const [seatPrice, setSeatPrice] = useState(preset.seatPrice);
  const [requests, setRequests] = useState(preset.requests);
  const [input, setInput] = useState(preset.input);
  const [output, setOutput] = useState(preset.output);
  const [priceIn, setPriceIn] = useState(preset.priceIn);
  const [priceOut, setPriceOut] = useState(preset.priceOut);

  const trackedRef = useRef(false);
  useEffect(() => {
    if (!trackedRef.current) {
      trackedRef.current = true;
      void trackOptInEvent("calculator");
    }
  }, [trackOptInEvent]);

  function switchCurrency(next: CurrencyCode) {
    const p = CURRENCY_PRESETS[next];
    setCurrency(next);
    setSetup(p.setup);
    setSupport(p.support);
    setOtherMonthly(p.otherMonthly);
    setCompute(p.compute);
    setExtras(p.extras);
    setSeats(p.seats);
    setSeatPrice(p.seatPrice);
    setRequests(p.requests);
    setInput(p.input);
    setOutput(p.output);
    setPriceIn(p.priceIn);
    setPriceOut(p.priceOut);
  }

  const summary = calculateCosts({
    currency,
    mode,
    horizon,
    setup,
    support,
    otherMonthly,
    compute,
    extras,
    seats,
    seatPrice,
    requests,
    input,
    output,
    priceIn,
    priceOut,
  });

  function handleDownloadCsv() {
    const csv = buildCostCsv(
      {
        currency,
        mode,
        horizon,
        setup,
        support,
        otherMonthly,
        compute,
        extras,
        seats,
        seatPrice,
        requests,
        input,
        output,
        priceIn,
        priceOut,
      },
      summary
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Sovaris-long-run-cost-${currency}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      {/* Top Controls Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          padding: 16,
          background: "var(--dark-surface)",
          border: "1px solid var(--line-dark-strong)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="a-mono-sm" style={{ marginRight: 4 }}>
            Currency:
          </span>
          {(["USD", "AED", "INR"] as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => switchCurrency(code)}
              className="a-mono-sm"
              style={{
                padding: "7px 14px",
                border: "1px solid var(--line-dark-strong)",
                background: currency === code ? "var(--white)" : "var(--dark)",
                color: currency === code ? "var(--dark)" : "var(--white)",
              }}
            >
              {code}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="a-mono-sm" style={{ marginRight: 4 }}>
            Baseline mode:
          </span>
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className="a-mono-sm"
              style={{
                padding: "7px 12px",
                border: "1px solid var(--line-dark-strong)",
                background: mode === m.id ? "var(--white)" : "var(--dark)",
                color: mode === m.id ? "var(--dark)" : "var(--white)",
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
          gap: 20,
          alignItems: "start",
        }}
      >
        {/* Left Inputs */}
        <div
          style={{
            border: "1px solid var(--line-dark-strong)",
            background: "var(--dark-surface)",
            padding: 22,
            display: "grid",
            gap: 20,
          }}
        >
          <div style={{ display: "grid", gap: 14 }}>
            <ArmoryEyebrow label="Sovaris ownership costs" />
            <NumberSliderField
              label="One-time setup & fine-tuning"
              value={setup}
              min={0}
              max={preset.setupMax}
              step={preset.setupStep}
              formatted={formatMoney(setup, currency)}
              onChange={setSetup}
            />
            <NumberSliderField
              label="Monthly maintenance"
              value={support}
              min={0}
              max={preset.monthlyMax}
              step={preset.monthlyStep}
              formatted={formatMoney(support, currency)}
              onChange={setSupport}
            />
            <NumberSliderField
              label="Monthly private compute (if dedicated)"
              value={compute}
              min={0}
              max={preset.monthlyMax}
              step={preset.monthlyStep}
              formatted={formatMoney(compute, currency)}
              onChange={setCompute}
            />
            <NumberSliderField
              label="Other monthly extras"
              value={extras}
              min={0}
              max={preset.monthlyMax}
              step={preset.monthlyStep}
              formatted={formatMoney(extras, currency)}
              onChange={setExtras}
            />
          </div>

          <div
            style={{
              borderTop: "1px solid var(--line-dark)",
              paddingTop: 16,
              display: "grid",
              gap: 14,
            }}
          >
            <ArmoryEyebrow label="Other providers baseline" />

            {mode === "simple" && (
              <NumberSliderField
                label="Other provider monthly bill"
                value={otherMonthly}
                min={0}
                max={preset.monthlyMax * 2}
                step={preset.monthlyStep}
                formatted={formatMoney(otherMonthly, currency)}
                onChange={setOtherMonthly}
              />
            )}

            {(mode === "subscriptions" || mode === "both") && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ display: "grid", gap: 4 }}>
                  <label className="a-mono-sm">Team seats</label>
                  <input
                    type="number"
                    min={0}
                    className="field-input"
                    value={seats}
                    onChange={(e) => setSeats(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
                <div style={{ display: "grid", gap: 4 }}>
                  <label className="a-mono-sm">Price / seat / mo ({currency})</label>
                  <input
                    type="number"
                    min={0}
                    className="field-input"
                    value={seatPrice}
                    onChange={(e) => setSeatPrice(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
              </div>
            )}

            {(mode === "usage" || mode === "both") && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "grid", gap: 4 }}>
                  <label className="a-mono-sm">Monthly requests</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    className="field-input"
                    value={requests}
                    onChange={(e) => setRequests(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ display: "grid", gap: 4 }}>
                    <label className="a-mono-sm">Avg input tokens</label>
                    <input
                      type="number"
                      min={0}
                      className="field-input"
                      value={input}
                      onChange={(e) => setInput(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                  <div style={{ display: "grid", gap: 4 }}>
                    <label className="a-mono-sm">Avg output tokens</label>
                    <input
                      type="number"
                      min={0}
                      className="field-input"
                      value={output}
                      onChange={(e) => setOutput(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ display: "grid", gap: 4 }}>
                    <label className="a-mono-sm">Input / 1M ({currency})</label>
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      className="field-input"
                      value={priceIn}
                      onChange={(e) => setPriceIn(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                  <div style={{ display: "grid", gap: 4 }}>
                    <label className="a-mono-sm">Output / 1M ({currency})</label>
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      className="field-input"
                      value={priceOut}
                      onChange={(e) => setPriceOut(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            style={{
              borderTop: "1px solid var(--line-dark)",
              paddingTop: 16,
              display: "grid",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="a-mono-sm">Horizon</span>
              <span className="a-mono" style={{ color: "var(--white)" }}>
                {horizon} months ({(horizon / 12).toFixed(1)} yrs)
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {HORIZON_PRESETS.map((hp) => (
                <button
                  key={hp.months}
                  type="button"
                  onClick={() => setHorizon(hp.months)}
                  className="a-mono-sm"
                  style={{
                    padding: "6px 10px",
                    border: "1px solid var(--line-dark-strong)",
                    background: horizon === hp.months ? "var(--white)" : "var(--dark)",
                    color: horizon === hp.months ? "var(--dark)" : "var(--white)",
                  }}
                >
                  {hp.label}
                </button>
              ))}
            </div>
            <input
              type="range"
              min={12}
              max={120}
              step={6}
              value={horizon}
              onChange={(e) => setHorizon(Number(e.target.value))}
              aria-label="Comparison horizon in months"
            />
          </div>
        </div>

        {/* Right Telemetry Summary & Chart */}
        <div style={{ display: "grid", gap: 16 }}>
          <div
            style={{
              border: "1px solid var(--white)",
              background: "var(--dark-surface)",
              padding: 22,
              display: "grid",
              gap: 16,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14 }}>
              <div>
                <span className="a-mono-sm">Break-even month</span>
                <p className="a-h3" style={{ marginTop: 4 }}>
                  {summary.breakeven !== null ? `Month ${summary.breakeven}` : "No payback"}
                </p>
              </div>
              <div>
                <span className="a-mono-sm">Monthly savings</span>
                <p className="a-h3" style={{ marginTop: 4 }}>
                  {formatMoney(summary.monthlySavings, currency)}
                </p>
              </div>
              <div>
                <span className="a-mono-sm">Net savings ({horizon}m)</span>
                <p className="a-h3" style={{ marginTop: 4 }}>
                  {formatMoney(summary.horizonSavings, currency)}
                </p>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--line-dark)",
                paddingTop: 12,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 10,
              }}
            >
              <div>
                <span className="a-mono-sm">Sovaris total ({horizon}m)</span>
                <p className="a-h5">{formatMoney(summary.sovarisTotal, currency)}</p>
                <span className="a-body" style={{ fontSize: 13 }}>
                  Setup {formatMoney(setup, currency)} + {formatMoney(summary.ongoing, currency)}/mo
                </span>
              </div>
              <div>
                <span className="a-mono-sm">Other providers ({horizon}m)</span>
                <p className="a-h5">{formatMoney(summary.otherTotal, currency)}</p>
                <span className="a-body" style={{ fontSize: 13 }}>
                  {formatMoney(summary.baseline, currency)}/mo · {summary.savingsPct}% saved
                </span>
              </div>
            </div>
          </div>

          <CostChart
            series={summary.series}
            currency={currency}
            breakeven={summary.breakeven}
            title={`Cumulative Spend (${currency}, ${horizon} months)`}
            dark
          />

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button
              type="button"
              className="arm-btn"
              onClick={() =>
                openEnquiryModal({
                  purpose: "assessment",
                  prefillWorkflow: `Calculator estimate (${currency}, ${horizon}m): Setup ${formatMoney(setup, currency)} + ${formatMoney(summary.ongoing, currency)}/mo vs ${formatMoney(summary.baseline, currency)}/mo baseline. Projected net savings: ${formatMoney(summary.horizonSavings, currency)}.`,
                })
              }
            >
              <span className="arm-btn-box">
                <PixelArrow />
              </span>
              <span>Request assessment with these numbers</span>
            </button>
            <button type="button" className="arm-btn arm-btn-ghost" onClick={handleDownloadCsv}>
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function NumberSliderField({
  label,
  value,
  min,
  max,
  step,
  formatted,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  formatted: string;
  onChange: (n: number) => void;
}) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <label style={{ fontSize: 14 }}>{label}</label>
        <span className="a-mono" style={{ color: "var(--white)" }}>
          {formatted}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, value)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
