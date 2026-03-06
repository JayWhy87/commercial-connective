import type { CpiRentReviewInput, CpiRentReviewResult } from "@/types/calculator";

export function calculateCpiRentReview(input: CpiRentReviewInput): CpiRentReviewResult {
  const { currentRent, cpiPercentage, baseCpiIndex, currentCpiIndex, additionalFixedPercent = 0 } = input;

  let effectiveCpi: number;
  let method: "percentage" | "index";

  if (baseCpiIndex !== undefined && currentCpiIndex !== undefined && baseCpiIndex > 0) {
    effectiveCpi = ((currentCpiIndex - baseCpiIndex) / baseCpiIndex) * 100;
    method = "index";
  } else if (cpiPercentage !== undefined) {
    effectiveCpi = cpiPercentage;
    method = "percentage";
  } else {
    effectiveCpi = 0;
    method = "percentage";
  }

  const totalIncreasePercent = effectiveCpi + additionalFixedPercent;
  const newRent = currentRent * (1 + totalIncreasePercent / 100);
  const increaseAmount = newRent - currentRent;

  return {
    previousRent: currentRent,
    newRent: Math.round(newRent * 100) / 100,
    increaseAmount: Math.round(increaseAmount * 100) / 100,
    increasePercent: Math.round(totalIncreasePercent * 100) / 100,
    effectiveCpiUsed: Math.round(effectiveCpi * 100) / 100,
    method,
  };
}
