import type { MortgageResult } from "./mortgage";

export type BreakupSlice = {
  name: string;
  value: number;
  fill: string;
};

export type YearlyBreakupPoint = {
  year: string;
  label: string;
  principal: number;
  interest: number;
  balance: number;
};

// Both chart datasets are derived on the client from the active MortgageResult.
// Charts intentionally always use the year-wise series so they stay readable
// even when the amortization table is switched to month-wise detail.
export function getPaymentBreakupData(result: MortgageResult): BreakupSlice[] {
  return [
    { name: "principal", value: result.loanAmount, fill: "var(--color-principal)" },
    { name: "interest", value: result.totalInterest, fill: "var(--color-interest)" },
  ];
}

export function getYearlyBreakupData(
  result: MortgageResult
): YearlyBreakupPoint[] {
  return result.yearlySchedule.map((row) => ({
    year: String(row.period),
    label: row.label,
    principal: row.principalPaid,
    interest: row.interestPaid,
    balance: row.closingBalance,
  }));
}
