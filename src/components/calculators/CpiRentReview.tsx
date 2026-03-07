"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ResultDisplay } from "./ResultDisplay";
import { calculateCpiRentReview } from "@/lib/calculators/cpiRentReview";
import type { CpiRentReviewResult } from "@/types/calculator";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);

export function CpiRentReview() {
  const [currentRent, setCurrentRent] = useState("");
  const [frequency, setFrequency] = useState<"annual" | "monthly">("annual");
  const [cpiPercent, setCpiPercent] = useState("");
  const [additionalPercent, setAdditionalPercent] = useState("");
  const [result, setResult] = useState<CpiRentReviewResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const rent = parseFloat(currentRent);
    const cpi = parseFloat(cpiPercent);

    if (isNaN(rent) || rent <= 0) {
      setError("Please enter a valid rent amount");
      return;
    }
    if (isNaN(cpi)) {
      setError("Please enter a valid CPI percentage");
      return;
    }

    const res = calculateCpiRentReview({
      currentRent: rent,
      rentFrequency: frequency,
      cpiPercentage: cpi,
      additionalFixedPercent: additionalPercent ? parseFloat(additionalPercent) : 0,
    });
    setResult(res);
  };

  const handleReset = () => {
    setCurrentRent("");
    setCpiPercent("");
    setAdditionalPercent("");
    setResult(null);
    setError("");
  };

  return (
    <div>
      <div className="space-y-5">
        <Input
          label="Current Rent"
          type="number"
          placeholder="e.g. 100000"
          value={currentRent}
          onChange={(e) => setCurrentRent(e.target.value)}
          tooltip="Enter the current rent amount before the review"
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-midnight">Rent Frequency</label>
          <div className="flex gap-3">
            {(["annual", "monthly"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFrequency(f)}
                className={`px-4 py-2 rounded-[--radius-card] text-sm font-medium transition-colors cursor-pointer ${
                  frequency === f
                    ? "bg-electric-teal text-midnight"
                    : "bg-ghost-white text-midnight border border-gray-300 hover:border-electric-teal"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <Input
          label="CPI Percentage (%)"
          type="number"
          placeholder="e.g. 5.8"
          value={cpiPercent}
          onChange={(e) => setCpiPercent(e.target.value)}
          tooltip="The CPI increase percentage for the review period"
        />

        <Input
          label="Additional Fixed % (optional)"
          type="number"
          placeholder="e.g. 1.0"
          value={additionalPercent}
          onChange={(e) => setAdditionalPercent(e.target.value)}
          tooltip="Some leases have CPI + X% clauses. Enter the additional fixed percentage here"
        />

        {error && <p className="text-crimson text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <Button onClick={handleCalculate}>Calculate</Button>
          <Button variant="ghost" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>

      {result && (
        <ResultDisplay
          primaryLabel={`New ${frequency} rent`}
          primaryValue={fmt(result.newRent)}
          rows={[
            { label: "Previous Rent", value: fmt(result.previousRent) },
            { label: "Increase Amount", value: fmt(result.increaseAmount) },
            { label: "Total Increase", value: `${result.increasePercent}%` },
            { label: "CPI Used", value: `${result.effectiveCpiUsed}%` },
            { label: "Method", value: result.method === "percentage" ? "Direct %" : "Index" },
          ]}
        />
      )}
    </div>
  );
}
