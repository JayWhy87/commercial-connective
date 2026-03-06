export type CpiRentReviewInput = {
  currentRent: number;
  rentFrequency: "annual" | "monthly";
  cpiPercentage?: number;
  baseCpiIndex?: number;
  currentCpiIndex?: number;
  additionalFixedPercent?: number;
};

export type CpiRentReviewResult = {
  previousRent: number;
  newRent: number;
  increaseAmount: number;
  increasePercent: number;
  effectiveCpiUsed: number;
  method: "percentage" | "index";
};

export type InvestmentYieldInput = {
  purchasePrice: number;
  annualRentalIncome: number;
  annualOperatingExpenses?: number;
  stampDuty?: number;
  legalFees?: number;
  otherAcquisitionCosts?: number;
};

export type InvestmentYieldResult = {
  grossYield: number;
  netYield: number | null;
  totalAcquisitionCost: number;
  netAnnualIncome: number;
  monthlyRentalIncome: number;
};

export type LateRentInput = {
  rentAmount: number;
  daysLate: number;
  annualInterestRate: number;
};

export type LateRentResult = {
  dailyRate: number;
  interestOwed: number;
  totalOwing: number;
  effectiveAnnualRate: number;
};
