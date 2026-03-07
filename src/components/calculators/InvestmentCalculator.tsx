"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ResultDisplay } from "./ResultDisplay";
import { calculateInvestmentYield } from "@/lib/calculators/investmentYield";
import type { InvestmentYieldResult } from "@/types/calculator";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);

export function InvestmentCalculator() {
  const [purchasePrice, setPurchasePrice] = useState("");
  const [annualRent, setAnnualRent] = useState("");
  const [expenses, setExpenses] = useState("");
  const [stampDuty, setStampDuty] = useState("");
  const [legalFees, setLegalFees] = useState("");
  const [otherCosts, setOtherCosts] = useState("");
  const [result, setResult] = useState<InvestmentYieldResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const price = parseFloat(purchasePrice);
    const rent = parseFloat(annualRent);

    if (isNaN(price) || price <= 0) {
      setError("Please enter a valid purchase price");
      return;
    }
    if (isNaN(rent) || rent <= 0) {
      setError("Please enter a valid annual rental income");
      return;
    }

    const res = calculateInvestmentYield({
      purchasePrice: price,
      annualRentalIncome: rent,
      annualOperatingExpenses: expenses ? parseFloat(expenses) : undefined,
      stampDuty: stampDuty ? parseFloat(stampDuty) : undefined,
      legalFees: legalFees ? parseFloat(legalFees) : undefined,
      otherAcquisitionCosts: otherCosts ? parseFloat(otherCosts) : undefined,
    });
    setResult(res);
  };

  const handleReset = () => {
    setPurchasePrice("");
    setAnnualRent("");
    setExpenses("");
    setStampDuty("");
    setLegalFees("");
    setOtherCosts("");
    setResult(null);
    setError("");
  };

  return (
    <div>
      <div className="space-y-5">
        <Input
          label="Purchase Price"
          type="number"
          placeholder="e.g. 2000000"
          value={purchasePrice}
          onChange={(e) => setPurchasePrice(e.target.value)}
          tooltip="The total purchase price of the property"
        />
        <Input
          label="Annual Rental Income"
          type="number"
          placeholder="e.g. 100000"
          value={annualRent}
          onChange={(e) => setAnnualRent(e.target.value)}
          tooltip="Total annual rent received from the property"
        />

        <div className="border-t border-gray-200 pt-5 mt-5">
          <p className="text-sm text-slate-grey mb-4">
            Optional fields for net yield calculation:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Annual Operating Expenses"
              type="number"
              placeholder="e.g. 20000"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
              tooltip="Annual outgoings, maintenance, insurance, etc."
            />
            <Input
              label="Stamp Duty"
              type="number"
              placeholder="e.g. 80000"
              value={stampDuty}
              onChange={(e) => setStampDuty(e.target.value)}
            />
            <Input
              label="Legal Fees"
              type="number"
              placeholder="e.g. 5000"
              value={legalFees}
              onChange={(e) => setLegalFees(e.target.value)}
            />
            <Input
              label="Other Acquisition Costs"
              type="number"
              placeholder="e.g. 10000"
              value={otherCosts}
              onChange={(e) => setOtherCosts(e.target.value)}
            />
          </div>
        </div>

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
          primaryLabel="Gross Yield"
          primaryValue={`${result.grossYield}%`}
          rows={[
            ...(result.netYield !== null
              ? [{ label: "Net Yield", value: `${result.netYield}%` }]
              : []),
            { label: "Monthly Rental Income", value: fmt(result.monthlyRentalIncome) },
            { label: "Net Annual Income", value: fmt(result.netAnnualIncome) },
            { label: "Total Acquisition Cost", value: fmt(result.totalAcquisitionCost) },
          ]}
        />
      )}
    </div>
  );
}
