"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CalculatorIcon,
  IndianRupeeIcon,
  PercentIcon,
  TrendingUpIcon,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CompoundBreakupChart,
  GrowthOverTimeChart,
} from "@/components/compound-interest/growth-charts";
import {
  calculateCompoundInterest,
  COMPOUNDING_OPTIONS,
  getCompoundsPerYear,
  validateCompoundInterestInputs,
  type CompoundInterestInputErrors,
  type CompoundInterestInputs,
  type CompoundInterestResult,
  type CompoundingFrequency,
} from "@/lib/compound-interest";
import { formatInr, formatPercent } from "@/lib/mortgage";

const DEFAULT_INPUTS: CompoundInterestInputs = {
  principal: 100000,
  monthlyContribution: 5000,
  annualRate: 8,
  tenureYears: 15,
  compoundingFrequency: "quarterly",
};

type NumberFieldKey =
  "principal" | "monthlyContribution" | "annualRate" | "tenureYears";

type NumberFieldConfig = {
  key: NumberFieldKey;
  label: string;
  placeholder: string;
  description: string;
  min: number;
  max?: number;
  step: number;
  suffix: "inr" | "percent" | "years";
};

const NUMBER_FIELDS: NumberFieldConfig[] = [
  {
    key: "principal",
    label: "Starting Amount",
    placeholder: "e.g. 100000",
    description: "The amount you invest at the beginning.",
    min: 10000,
    step: 1000,
    suffix: "inr",
  },
  {
    key: "monthlyContribution",
    label: "Monthly Contribution (Optional)",
    placeholder: "e.g. 5000",
    description:
      "Amount added at the end of each month. Leave as 0 for a lump sum only.",
    min: 0,
    step: 500,
    suffix: "inr",
  },
  {
    key: "annualRate",
    label: "Interest Rate (% p.a.)",
    placeholder: "e.g. 8",
    description: "Expected annual rate of return.",
    min: 0.1,
    max: 50,
    step: 0.05,
    suffix: "percent",
  },
  {
    key: "tenureYears",
    label: "Time Period (Years)",
    placeholder: "e.g. 15",
    description: "Investment horizon in years (1–50).",
    min: 1,
    max: 50,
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

export default function CompoundInterestCalculatorPage() {
  const [values, setValues] = React.useState<
    Record<NumberFieldKey, string> & {
      compoundingFrequency: CompoundingFrequency;
    }
  >({
    principal: toInputValue(DEFAULT_INPUTS.principal),
    monthlyContribution: toInputValue(DEFAULT_INPUTS.monthlyContribution),
    annualRate: toInputValue(DEFAULT_INPUTS.annualRate),
    tenureYears: toInputValue(DEFAULT_INPUTS.tenureYears),
    compoundingFrequency: DEFAULT_INPUTS.compoundingFrequency,
  });
  const [errors, setErrors] = React.useState<CompoundInterestInputErrors>({});
  const [result, setResult] = React.useState<CompoundInterestResult>(() =>
    calculateCompoundInterest(DEFAULT_INPUTS),
  );

  function handleChange(key: NumberFieldKey, value: string) {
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

    const inputs: CompoundInterestInputs = {
      principal: parseNumber(values.principal),
      monthlyContribution: parseNumber(values.monthlyContribution),
      annualRate: parseNumber(values.annualRate),
      tenureYears: parseNumber(values.tenureYears),
      compoundingFrequency: values.compoundingFrequency,
    };

    const nextErrors = validateCompoundInterestInputs(inputs);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setResult(calculateCompoundInterest(inputs));
  }

  const compoundsPerYear = getCompoundsPerYear(values.compoundingFrequency);
  const parsedPrincipal = parseNumber(values.principal);
  const parsedContribution = parseNumber(values.monthlyContribution);
  const derivedTotalInvested =
    Number.isFinite(parsedPrincipal) &&
    parsedPrincipal > 0 &&
    Number.isFinite(parsedContribution) &&
    parsedContribution >= 0 &&
    Number.isFinite(parseNumber(values.tenureYears)) &&
    parseNumber(values.tenureYears) >= 1
      ? parsedPrincipal +
        parsedContribution * parseNumber(values.tenureYears) * 12
      : null;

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
                Compound interest calculator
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
            Savings &amp; Investments
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Compound Interest Calculator
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            See how your savings grow when interest earns interest. Start with a
            lump sum, add an optional monthly contribution, and compare how the
            compounding frequency changes your maturity amount.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>Investment details</CardTitle>
              <CardDescription>
                Enter your details and click Calculate to see how your balance
                grows over time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-5" onSubmit={handleCalculate}>
                {NUMBER_FIELDS.map((field) => {
                  const error = errors[field.key];
                  const inputId = `compound-${field.key}`;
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

                <div className="flex flex-col gap-2">
                  <Label htmlFor="compound-frequency">
                    Compounding Frequency
                  </Label>
                  <Select
                    value={values.compoundingFrequency}
                    onValueChange={(value) => {
                      if (value) {
                        setValues((prev) => ({
                          ...prev,
                          compoundingFrequency: value as CompoundingFrequency,
                        }));
                      }
                    }}
                  >
                    <SelectTrigger
                      id="compound-frequency"
                      className="w-full"
                      aria-describedby="compound-frequency-description"
                    >
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMPOUNDING_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p
                    id="compound-frequency-description"
                    className="text-xs text-muted-foreground"
                  >
                    How often interest is added to your balance (
                    {compoundsPerYear}{" "}
                    {compoundsPerYear === 1 ? "time" : "times"} per year).
                  </p>
                </div>

                <div className="rounded-lg bg-muted/50 px-3 py-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">
                      Total amount you will invest
                    </span>
                    <span className="font-medium">
                      {derivedTotalInvested !== null
                        ? formatInr(derivedTotalInvested)
                        : "—"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Starting amount plus monthly contributions over the chosen
                    time period.
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <CalculatorIcon data-icon="inline-start" />
                  Calculate Growth
                </Button>

                <p className="text-xs text-muted-foreground">
                  Results update only when you click{" "}
                  <strong>Calculate Growth</strong>.
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="sm:col-span-2">
                <CardHeader>
                  <CardDescription>Maturity Amount</CardDescription>
                  <CardTitle className="text-3xl tracking-tight sm:text-4xl">
                    {formatInr(result.maturityAmount)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Estimated balance at the end of{" "}
                    {result.yearlySchedule.length}{" "}
                    {result.yearlySchedule.length === 1 ? "year" : "years"}.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardDescription>Total Invested</CardDescription>
                  <CardTitle className="text-2xl tracking-tight">
                    {formatInr(result.totalInvested)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Starting amount plus all monthly contributions.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardDescription>Total Interest Earned</CardDescription>
                  <CardTitle className="text-2xl tracking-tight">
                    {formatInr(result.totalInterest)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Growth from compounding (
                    {formatPercent(result.interestPercent)} of maturity amount).
                  </p>
                </CardContent>
              </Card>

              <Card className="sm:col-span-2">
                <CardHeader>
                  <CardDescription>Invested vs Interest Earned</CardDescription>
                  <CardTitle className="text-xl tracking-tight">
                    How your final balance is made up
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CompoundBreakupChart result={result} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col gap-1">
              <CardTitle>Growth over time</CardTitle>
              <CardDescription>
                See how invested money and cumulative interest build up year by
                year.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <GrowthOverTimeChart result={result} />
            <p className="text-xs text-muted-foreground">
              The stacked area shows your cumulative investment and the interest
              it has earned at the end of each year.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Yearly growth schedule</CardTitle>
            <CardDescription>
              Track your opening balance, contributions, interest earned, and
              closing balance each year.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="max-h-[420px] overflow-auto rounded-lg border [&_[data-slot=table-container]]:overflow-visible">
              <Table>
                <TableHeader className="sticky top-0 z-10 bg-card">
                  <TableRow>
                    <TableHead className="w-[90px]">Year</TableHead>
                    <TableHead className="text-right">
                      Opening Balance
                    </TableHead>
                    <TableHead className="text-right">Contributions</TableHead>
                    <TableHead className="text-right">
                      Interest Earned
                    </TableHead>
                    <TableHead className="text-right">
                      Closing Balance
                    </TableHead>
                    <TableHead className="text-right">Total Invested</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.yearlySchedule.map((row) => (
                    <TableRow key={row.period}>
                      <TableCell className="font-medium">
                        {row.period}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatInr(row.openingBalance)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatInr(row.contribution)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatInr(row.interestEarned)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatInr(row.closingBalance)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatInr(row.totalInvested)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <p className="text-xs text-muted-foreground">
              Note: This is an estimate using an effective monthly rate derived
              from the selected nominal annual rate and compounding frequency.
              Monthly contributions are added at the end of each month. Actual
              returns may vary, and taxes, fees, or inflation are not included.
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
          <span className="hidden items-center gap-1 sm:inline-flex">
            <TrendingUpIcon className="size-3.5" />
            Interest compounds on the growing balance.
          </span>
        </div>
      </footer>
    </div>
  );
}
