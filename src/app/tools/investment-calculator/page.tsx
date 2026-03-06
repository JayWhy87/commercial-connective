import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { InvestmentCalculator } from "@/components/calculators/InvestmentCalculator";

export const metadata: Metadata = {
  title: "Investment Yield Calculator",
  description:
    "Calculate gross and net yields for commercial property investments in Australia. Factor in acquisition costs and operating expenses.",
};

export default function InvestmentCalculatorPage() {
  return (
    <CalculatorLayout
      title="Investment Yield Calculator"
      description="Evaluate commercial property investments by calculating gross and net yields. Factor in stamp duty, legal fees, and operating expenses for a complete picture."
    >
      <InvestmentCalculator />
    </CalculatorLayout>
  );
}
