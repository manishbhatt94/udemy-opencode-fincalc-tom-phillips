import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator — FinCalc",
  description:
    "Calculate your home loan EMI, total interest, and amortization schedule with Indian Rupee values.",
};

export default function MortgageRepaymentsCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
