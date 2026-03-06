import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { LateRentCalculator } from "@/components/calculators/LateRentCalculator";

export const metadata: Metadata = {
  title: "Late Rent Interest Calculator",
  description:
    "Calculate interest on overdue commercial rent payments in Australia. Uses daily simple interest based on the lease agreement rate.",
};

export default function LateRentPage() {
  return (
    <CalculatorLayout
      title="Late Rent Interest Calculator"
      description="Calculate how much interest is owed on overdue rent payments. Uses daily simple interest based on the annual rate specified in your commercial lease."
    >
      <LateRentCalculator />
    </CalculatorLayout>
  );
}
