import type { CompoundInterestResult } from "./compound-interest";

export type CompoundBreakupSlice = {
  name: string;
  value: number;
  fill: string;
};

export type GrowthChartPoint = {
  year: string;
  label: string;
  invested: number;
  interest: number;
  balance: number;
};

export function getCompoundBreakupData(
  result: CompoundInterestResult,
): CompoundBreakupSlice[] {
  return [
    {
      name: "invested",
      value: result.totalInvested,
      fill: "var(--color-invested)",
    },
    {
      name: "interest",
      value: result.totalInterest,
      fill: "var(--color-interest)",
    },
  ];
}

export function getGrowthChartData(
  result: CompoundInterestResult,
): GrowthChartPoint[] {
  return result.yearlySchedule.map((row) => ({
    year: String(row.period),
    label: row.label,
    invested: row.totalInvested,
    interest: round2(row.closingBalance - row.totalInvested),
    balance: row.closingBalance,
  }));
}

function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
