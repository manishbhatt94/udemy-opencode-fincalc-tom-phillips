export type CompoundingFrequency =
  "yearly" | "half-yearly" | "quarterly" | "monthly";

export const COMPOUNDING_OPTIONS: {
  value: CompoundingFrequency;
  label: string;
  periodsPerYear: number;
}[] = [
  { value: "yearly", label: "Yearly", periodsPerYear: 1 },
  { value: "half-yearly", label: "Half-yearly", periodsPerYear: 2 },
  { value: "quarterly", label: "Quarterly", periodsPerYear: 4 },
  { value: "monthly", label: "Monthly", periodsPerYear: 12 },
];

export type CompoundInterestInputs = {
  principal: number;
  monthlyContribution: number;
  annualRate: number;
  tenureYears: number;
  compoundingFrequency: CompoundingFrequency;
};

export type GrowthRow = {
  period: number;
  label: string;
  openingBalance: number;
  contribution: number;
  interestEarned: number;
  closingBalance: number;
  totalInvested: number;
};

export type CompoundInterestResult = {
  principal: number;
  totalContributions: number;
  totalInvested: number;
  totalInterest: number;
  maturityAmount: number;
  investedPercent: number;
  interestPercent: number;
  yearlySchedule: GrowthRow[];
};

export type CompoundInterestInputErrors = Partial<
  Record<keyof CompoundInterestInputs, string>
>;

export function getCompoundsPerYear(frequency: CompoundingFrequency): number {
  return (
    COMPOUNDING_OPTIONS.find((option) => option.value === frequency)
      ?.periodsPerYear ?? 1
  );
}

export function validateCompoundInterestInputs(
  inputs: CompoundInterestInputs,
): CompoundInterestInputErrors {
  const errors: CompoundInterestInputErrors = {};

  if (!Number.isFinite(inputs.principal) || inputs.principal <= 0) {
    errors.principal = "Enter a valid starting amount greater than ₹0.";
  }

  if (
    !Number.isFinite(inputs.monthlyContribution) ||
    inputs.monthlyContribution < 0
  ) {
    errors.monthlyContribution = "Monthly contribution cannot be negative.";
  }

  if (!Number.isFinite(inputs.annualRate) || inputs.annualRate <= 0) {
    errors.annualRate = "Enter a valid interest rate greater than 0%.";
  } else if (inputs.annualRate > 50) {
    errors.annualRate = "Enter an interest rate below 50%.";
  }

  if (
    !Number.isFinite(inputs.tenureYears) ||
    inputs.tenureYears < 1 ||
    inputs.tenureYears > 50
  ) {
    errors.tenureYears = "Enter a time period between 1 and 50 years.";
  } else if (!Number.isInteger(inputs.tenureYears)) {
    errors.tenureYears = "Enter time period in whole years.";
  }

  if (
    !COMPOUNDING_OPTIONS.some((o) => o.value === inputs.compoundingFrequency)
  ) {
    errors.compoundingFrequency = "Select a compounding frequency.";
  }

  return errors;
}

function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateCompoundInterest(
  inputs: CompoundInterestInputs,
): CompoundInterestResult {
  const compoundsPerYear = getCompoundsPerYear(inputs.compoundingFrequency);
  const annualRateDecimal = inputs.annualRate / 100;
  // Effective monthly rate derived from the selected nominal compounding frequency.
  const effectiveMonthlyRate =
    Math.pow(1 + annualRateDecimal / compoundsPerYear, compoundsPerYear / 12) -
    1;

  let balance = inputs.principal;
  let totalInterest = 0;
  let totalContributions = 0;
  const yearlySchedule: GrowthRow[] = [];

  for (let year = 1; year <= inputs.tenureYears; year++) {
    const openingBalance = balance;
    let yearContribution = 0;
    let yearInterest = 0;

    for (let month = 1; month <= 12; month++) {
      const interestEarned = balance * effectiveMonthlyRate;
      balance = balance + interestEarned + inputs.monthlyContribution;
      yearInterest += interestEarned;
      yearContribution += inputs.monthlyContribution;
      totalInterest += interestEarned;
      totalContributions += inputs.monthlyContribution;
    }

    yearlySchedule.push({
      period: year,
      label: `Year ${year}`,
      openingBalance: round2(openingBalance),
      contribution: round2(yearContribution),
      interestEarned: round2(yearInterest),
      closingBalance: round2(balance),
      totalInvested: round2(inputs.principal + totalContributions),
    });
  }

  const maturityAmount = round2(balance);
  const roundedTotalInterest = round2(totalInterest);
  const roundedTotalContributions = round2(totalContributions);
  const totalInvested = round2(inputs.principal + roundedTotalContributions);
  const denominator = maturityAmount === 0 ? 1 : maturityAmount;

  return {
    principal: round2(inputs.principal),
    totalContributions: roundedTotalContributions,
    totalInvested,
    totalInterest: roundedTotalInterest,
    maturityAmount,
    investedPercent: round2((totalInvested / denominator) * 100),
    interestPercent: round2((roundedTotalInterest / denominator) * 100),
    yearlySchedule,
  };
}
