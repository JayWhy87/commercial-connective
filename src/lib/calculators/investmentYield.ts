import type { InvestmentYieldInput, InvestmentYieldResult } from "@/types/calculator";

export function calculateInvestmentYield(input: InvestmentYieldInput): InvestmentYieldResult {
  const {
    purchasePrice,
    annualRentalIncome,
    annualOperatingExpenses = 0,
    stampDuty = 0,
    legalFees = 0,
    otherAcquisitionCosts = 0,
  } = input;

  const totalAcquisitionCost = purchasePrice + stampDuty + legalFees + otherAcquisitionCosts;
  const grossYield = (annualRentalIncome / purchasePrice) * 100;
  const netAnnualIncome = annualRentalIncome - annualOperatingExpenses;

  const hasExpenses = annualOperatingExpenses > 0 || stampDuty > 0 || legalFees > 0 || otherAcquisitionCosts > 0;
  const netYield = hasExpenses ? (netAnnualIncome / totalAcquisitionCost) * 100 : null;

  return {
    grossYield: Math.round(grossYield * 100) / 100,
    netYield: netYield !== null ? Math.round(netYield * 100) / 100 : null,
    totalAcquisitionCost: Math.round(totalAcquisitionCost * 100) / 100,
    netAnnualIncome: Math.round(netAnnualIncome * 100) / 100,
    monthlyRentalIncome: Math.round((annualRentalIncome / 12) * 100) / 100,
  };
}
