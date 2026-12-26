"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CalculatorIcon,
  IndianRupeeIcon,
  PercentIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  OutstandingBalanceChart,
  PaymentBreakupChart,
  YearlyPaymentsChart,
} from "@/components/mortgage/payment-charts";
import {
  calculateMortgage,
  formatInr,
  validateMortgageInputs,
  type MortgageInputErrors,
  type MortgageInputs,
  type MortgageResult,
} from "@/lib/mortgage";

const DEFAULT_INPUTS: MortgageInputs = {
  propertyPrice: 7500000,
  downPayment: 1500000,
  annualRate: 8.75,
  tenureYears: 20,
};

type FieldKey = keyof MortgageInputs;

type FieldConfig = {
  key: FieldKey;
  label: string;
  placeholder: string;
  description: string;
  min: number;
  max?: number;
  step: number;
  suffix: "inr" | "percent" | "years";
};

const FIELDS: FieldConfig[] = [
  {
    key: "propertyPrice",
    label: "Property Price",
    placeholder: "e.g. 7500000",
    description: "Total cost of the property.",
    min: 50000,
    step: 10000,
    suffix: "inr",
  },
  {
    key: "downPayment",
    label: "Down Payment",
    placeholder: "e.g. 1500000",
    description: "Amount you will pay upfront from your own funds.",
    min: 0,
    step: 10000,
    suffix: "inr",
  },
  {
    key: "annualRate",
    label: "Interest Rate (% p.a.)",
    placeholder: "e.g. 8.75",
    description: "Annual home loan interest rate.",
    min: 0.1,
    max: 50,
    step: 0.05,
    suffix: "percent",
  },
  {
    key: "tenureYears",
    label: "Loan Tenure (Years)",
    placeholder: "e.g. 20",
    description: "Repayment period in years (1–30).",
    min: 1,
    max: 30,
    step: 1,
    suffix: "years",
  },
];

function toInputValue(value: number) {
  return Number.isFinite(value) ? String(value) : "";
}

function parseNumber(value: string) {
  if (value.trim() === "") return Number.NaN;
  return Number(value);
}

export default function MortgageRepaymentsCalculatorPage() {
  const [values, setValues] = React.useState<Record<FieldKey, string>>({
    propertyPrice: toInputValue(DEFAULT_INPUTS.propertyPrice),
    downPayment: toInputValue(DEFAULT_INPUTS.downPayment),
    annualRate: toInputValue(DEFAULT_INPUTS.annualRate),
    tenureYears: toInputValue(DEFAULT_INPUTS.tenureYears),
  });
  const [errors, setErrors] = React.useState<MortgageInputErrors>({});
  const [result, setResult] = React.useState<MortgageResult>(() =>
    calculateMortgage(DEFAULT_INPUTS),
  );
  const [scheduleView, setScheduleView] = React.useState<"yearly" | "monthly">(
    "yearly",
  );
  const [chartView, setChartView] = React.useState<"payments" | "balance">(
    "payments",
  );

  function handleChange(key: FieldKey, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleCalculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const inputs: MortgageInputs = {
      propertyPrice: parseNumber(values.propertyPrice),
      downPayment: parseNumber(values.downPayment),
      annualRate: parseNumber(values.annualRate),
      tenureYears: parseNumber(values.tenureYears),
    };

    const nextErrors = validateMortgageInputs(inputs);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setResult(calculateMortgage(inputs));
  }

  const parsedPrice = parseNumber(values.propertyPrice);
  const parsedDownPayment = parseNumber(values.downPayment);
  const derivedLoanAmount =
    Number.isFinite(parsedPrice) &&
    Number.isFinite(parsedDownPayment) &&
    parsedPrice > 0 &&
    parsedDownPayment >= 0 &&
    parsedDownPayment < parsedPrice
      ? parsedPrice - parsedDownPayment
      : null;
  const downPaymentPercent =
    derivedLoanAmount !== null && parsedPrice > 0
      ? (parsedDownPayment / parsedPrice) * 100
      : null;

  const scheduleRows =
    scheduleView === "yearly" ? result.yearlySchedule : result.monthlySchedule;

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CalculatorIcon className="size-5" />
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-semibold tracking-tight leading-none">
                FinCalc
              </span>
              <span className="text-xs text-muted-foreground">
                Home loan EMI calculator
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/" />}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to home
          </Button>
        </div>
        <Separator />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10 sm:py-14">
        <div className="flex flex-col gap-3">
          <Badge variant="outline" className="w-fit">
            Home Loan
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Mortgage / Home Loan EMI Calculator
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Estimate your monthly EMI, total interest, and repayment schedule
            for an Indian home loan. Adjust the down payment to see how it
            changes the loan amount you need to borrow.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>Loan details</CardTitle>
              <CardDescription>
                Enter your details and click Calculate EMI to see your repayment
                breakup.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-5" onSubmit={handleCalculate}>
                {FIELDS.map((field) => {
                  const error = errors[field.key];
                  const inputId = `mortgage-${field.key}`;
                  const descriptionId = `${inputId}-description`;
                  const errorId = `${inputId}-error`;
                  return (
                    <div key={field.key} className="flex flex-col gap-2">
                      <Label htmlFor={inputId}>{field.label}</Label>
                      <div className="relative">
                        {field.suffix === "inr" ? (
                          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                            ₹
                          </span>
                        ) : null}
                        <Input
                          id={inputId}
                          name={field.key}
                          type="number"
                          inputMode="decimal"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          placeholder={field.placeholder}
                          value={values[field.key]}
                          onChange={(event) =>
                            handleChange(field.key, event.target.value)
                          }
                          aria-invalid={Boolean(error)}
                          aria-describedby={
                            error
                              ? `${descriptionId} ${errorId}`
                              : descriptionId
                          }
                          className={
                            field.suffix === "inr"
                              ? "pr-3 pl-7"
                              : field.suffix === "percent"
                                ? "pr-8"
                                : undefined
                          }
                        />
                        {field.suffix === "percent" ? (
                          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                            %
                          </span>
                        ) : null}
                        {field.suffix === "years" ? (
                          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                            yrs
                          </span>
                        ) : null}
                      </div>
                      <p
                        id={descriptionId}
                        className="text-xs text-muted-foreground"
                      >
                        {field.description}
                      </p>
                      {error ? (
                        <p id={errorId} className="text-xs text-destructive">
                          {error}
                        </p>
                      ) : null}
                    </div>
                  );
                })}

                <div className="rounded-lg bg-muted/50 px-3 py-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">
                      Loan amount (property price − down payment)
                    </span>
                    <span className="font-medium">
                      {derivedLoanAmount !== null
                        ? formatInr(derivedLoanAmount)
                        : "—"}
                    </span>
                  </div>
                  {downPaymentPercent !== null ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Down payment is {downPaymentPercent.toFixed(2)}% of the
                      property price.
                    </p>
                  ) : null}
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <CalculatorIcon data-icon="inline-start" />
                  Calculate EMI
                </Button>

                <p className="text-xs text-muted-foreground">
                  Results update only when you click{" "}
                  <strong>Calculate EMI</strong>.
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="sm:col-span-2">
                <CardHeader>
                  <CardDescription>Monthly EMI</CardDescription>
                  <CardTitle className="text-3xl tracking-tight sm:text-4xl">
                    {formatInr(result.monthlyEmi)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Fixed monthly instalment based on a reducing-balance home
                    loan.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardDescription>Loan Amount</CardDescription>
                  <CardTitle className="text-2xl tracking-tight">
                    {formatInr(result.loanAmount)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Principal you borrow after down payment.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardDescription>Total Interest Payable</CardDescription>
                  <CardTitle className="text-2xl tracking-tight">
                    {formatInr(result.totalInterest)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Interest charged over the full tenure.
                  </p>
                </CardContent>
              </Card>

              <Card className="sm:col-span-2">
                <CardHeader>
                  <CardDescription>Total Amount Payable</CardDescription>
                  <CardTitle className="text-2xl tracking-tight">
                    {formatInr(result.totalPayment)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PaymentBreakupChart result={result} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle>Amortization schedule</CardTitle>
              <CardDescription>
                See how your EMI is split between principal and interest over
                the loan tenure.
              </CardDescription>
            </div>
            <Tabs
              value={scheduleView}
              onValueChange={(value) =>
                setScheduleView(value as "yearly" | "monthly")
              }
            >
              <TabsList>
                <TabsTrigger value="yearly">Year-wise</TabsTrigger>
                <TabsTrigger value="monthly">Month-wise</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">
                    {chartView === "payments"
                      ? "Year-wise principal vs interest"
                      : "Outstanding loan balance"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {chartView === "payments"
                      ? "Early EMIs go mostly toward interest; principal grows each year."
                      : "See how your remaining loan balance reduces over the tenure."}
                  </p>
                </div>
                <Tabs
                  value={chartView}
                  onValueChange={(value) =>
                    setChartView(value as "payments" | "balance")
                  }
                >
                  <TabsList>
                    <TabsTrigger value="payments">Payment split</TabsTrigger>
                    <TabsTrigger value="balance">Loan balance</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              {chartView === "payments" ? (
                <YearlyPaymentsChart result={result} />
              ) : (
                <OutstandingBalanceChart result={result} />
              )}
              <p className="text-xs text-muted-foreground">
                Both charts show year-wise data. Use the schedule toggle above
                for month-wise table detail.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">
                {scheduleView === "yearly"
                  ? "Yearly breakdown"
                  : "Monthly breakdown"}
              </p>
              <div className="max-h-[420px] overflow-auto rounded-lg border [&_[data-slot=table-container]]:overflow-visible">
                <Table>
                  <TableHeader className="sticky top-0 z-10 bg-card">
                    <TableRow>
                      <TableHead className="w-[90px]">
                        {scheduleView === "yearly" ? "Year" : "Month"}
                      </TableHead>
                      <TableHead className="text-right">
                        Opening Balance
                      </TableHead>
                      <TableHead className="text-right">EMI Paid</TableHead>
                      <TableHead className="text-right">
                        Principal Paid
                      </TableHead>
                      <TableHead className="text-right">
                        Interest Paid
                      </TableHead>
                      <TableHead className="text-right">
                        Closing Balance
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {scheduleRows.map((row) => (
                      <TableRow key={`${scheduleView}-${row.period}`}>
                        <TableCell className="font-medium">
                          {row.period}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatInr(row.openingBalance)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatInr(row.emiPaid)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatInr(row.principalPaid)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatInr(row.interestPaid)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatInr(row.closingBalance)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Note: This is an estimate based on a reducing-balance EMI
              calculation. Actual loan terms may vary and may include processing
              fees, insurance, GST, stamp duty, or prepayment charges.
            </p>
          </CardContent>
        </Card>
      </main>

      <footer className="bg-background">
        <Separator />
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-6 py-6 text-sm text-muted-foreground">
          <IndianRupeeIcon className="size-4" />
          <span>Figures shown in Indian Rupees (INR).</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden items-center gap-1 sm:inline-flex">
            <PercentIcon className="size-3.5" />
            Rates are annual (p.a.).
          </span>
        </div>
      </footer>
    </div>
  );
}
