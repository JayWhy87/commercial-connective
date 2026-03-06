import type { LateRentInput, LateRentResult } from "@/types/calculator";

export function calculateLateRent(input: LateRentInput): LateRentResult {
  const { rentAmount, daysLate, annualInterestRate } = input;

  const dailyRate = rentAmount * (annualInterestRate / 100 / 365);
  const interestOwed = dailyRate * daysLate;
  const totalOwing = rentAmount + interestOwed;

  return {
    dailyRate: Math.round(dailyRate * 100) / 100,
    interestOwed: Math.round(interestOwed * 100) / 100,
    totalOwing: Math.round(totalOwing * 100) / 100,
    effectiveAnnualRate: annualInterestRate,
  };
}
