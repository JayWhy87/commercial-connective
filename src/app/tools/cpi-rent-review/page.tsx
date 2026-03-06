import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { CpiRentReview } from "@/components/calculators/CpiRentReview";

export const metadata: Metadata = {
  title: "CPI Rent Review Calculator",
  description:
    "Calculate CPI-based rent adjustments for Australian commercial leases. Supports percentage and index methods, plus CPI + X% clauses.",
};

export default function CpiRentReviewPage() {
  return (
    <CalculatorLayout
      title="CPI Rent Review Calculator"
      description="Calculate how much your commercial rent will increase based on the Consumer Price Index (CPI). Supports direct percentage and CPI + fixed % clauses."
    >
      <CpiRentReview />
    </CalculatorLayout>
  );
}
