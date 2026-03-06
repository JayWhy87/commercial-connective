"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ResultDisplay } from "./ResultDisplay";
import { calculateLateRent } from "@/lib/calculators/lateRent";
import type { LateRentResult } from "@/types/calculator";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);

export function LateRentCalculator() {
  const [rentAmount, setRentAmount] = useState("");
  const [daysLate, setDaysLate] = useState("");
  const [interestRate, setInterestRate] = useState("11.5");
  const [result, setResult] = useState<LateRentResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const amount = parseFloat(rentAmount);
    const days = parseInt(daysLate, 10);
    const rate = parseFloat(interestRate);

    if (isNaN(amount) || amount <= 0) {
      setError("Please enter a valid rent amount");
      return;
    }
    if (isNaN(days) || days <= 0) {
      setError("Please enter valid number of days");
      return;
    }
    if (isNaN(rate) || rate <= 0) {
      setError("Please enter a valid interest rate");
      return;
    }

    const res = calculateLateRent({
      rentAmount: amount,
      daysLate: days,
      annualInterestRate: rate,
    });
    setResult(res);
  };

  const handleReset = () => {
    setRentAmount("");
    setDaysLate("");
    setInterestRate("11.5");
    setResult(null);
    setError("");
  };

  return (
    <div>
      <div className="space-y-5">
        <Input
          label="Rent Amount Owing"
          type="number"
          placeholder="e.g. 2420"
          value={rentAmount}
          onChange={(e) => setRentAmount(e.target.value)}
          tooltip="The total overdue rent amount (including GST if applicable)"
        />
        <Input
          label="Days Late"
          type="number"
          placeholder="e.g. 12"
          value={daysLate}
          onChange={(e) => setDaysLate(e.target.value)}
          tooltip="Number of days the rent payment is overdue"
        />
        <Input
          label="Annual Interest Rate (%)"
          type="number"
          placeholder="e.g. 11.5"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          tooltip="The annual interest rate for late payments as specified in the lease (default: 11.5%)"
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
          primaryLabel="Total Amount Owing"
          primaryValue={fmt(result.totalOwing)}
          rows={[
            { label: "Original Rent Owing", value: fmt(result.totalOwing - result.interestOwed) },
            { label: "Interest Owed", value: fmt(result.interestOwed) },
            { label: "Daily Interest Rate", value: fmt(result.dailyRate) },
            { label: "Annual Interest Rate", value: `${result.effectiveAnnualRate}%` },
          ]}
        />
      )}
    </div>
  );
}
