"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  formatInr,
  formatInrCompact,
  formatPercent,
  type MortgageResult,
} from "@/lib/mortgage";
import {
  getPaymentBreakupData,
  getYearlyBreakupData,
} from "@/lib/mortgage-chart-data";

const chartConfig = {
  principal: {
    label: "Principal",
    theme: { light: "var(--primary)", dark: "var(--primary)" },
  },
  interest: {
    label: "Interest",
    theme: { light: "var(--chart-2)", dark: "var(--chart-2)" },
  },
  balance: {
    label: "Outstanding balance",
    theme: { light: "var(--primary)", dark: "var(--primary)" },
  },
} satisfies ChartConfig;

type BreakupChartProps = {
  result: MortgageResult;
};

export function PaymentBreakupChart({ result }: BreakupChartProps) {
  const data = React.useMemo(() => getPaymentBreakupData(result), [result]);

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
      <ChartContainer
        config={chartConfig}
        className="aspect-square h-[170px] w-[170px] shrink-0"
      >
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                hideLabel
                formatter={(value, name) => (
                  <div className="flex flex-1 items-center justify-between gap-4">
                    <span className="text-muted-foreground">
                      {name === "principal" ? "Principal" : "Interest"}
                    </span>
                    <span className="font-mono font-medium text-foreground tabular-nums">
                      {formatInr(Number(value))}
                    </span>
                  </div>
                )}
              />
            }
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={48}
            outerRadius={76}
            strokeWidth={2}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="flex w-full flex-col gap-2">
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />
              Principal
            </span>
            <span className="font-medium">
              {formatPercent(result.principalPercent)}
            </span>
          </div>
          <p className="mt-2 text-base font-medium">
            {formatInr(result.loanAmount)}
          </p>
        </div>
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2 rounded-full bg-chart-2" />
              Interest
            </span>
            <span className="font-medium">
              {formatPercent(result.interestPercent)}
            </span>
          </div>
          <p className="mt-2 text-base font-medium">
            {formatInr(result.totalInterest)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function YearlyPaymentsChart({ result }: BreakupChartProps) {
  const data = React.useMemo(() => getYearlyBreakupData(result), [result]);

  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
          tickFormatter={(value: string) => `Y${value}`}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={60}
          tickFormatter={(value: number) => formatInrCompact(value)}
        />
        <ChartTooltip
          cursor={{ fill: "var(--muted)" }}
          content={
            <ChartTooltipContent
              labelKey="label"
              formatter={(value, name) => (
                <div className="flex flex-1 items-center justify-between gap-4">
                  <span className="text-muted-foreground">
                    {name === "principal" ? "Principal" : "Interest"}
                  </span>
                  <span className="font-mono font-medium text-foreground tabular-nums">
                    {formatInr(Number(value))}
                  </span>
                </div>
              )}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="principal" stackId="emi" fill="var(--color-principal)" />
        <Bar
          dataKey="interest"
          stackId="emi"
          fill="var(--color-interest)"
          radius={[3, 3, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  );
}

export function OutstandingBalanceChart({ result }: BreakupChartProps) {
  const data = React.useMemo(() => getYearlyBreakupData(result), [result]);
  const loanAmount = result.loanAmount;

  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="year"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
          tickFormatter={(value: string) => `Y${value}`}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={60}
          tickFormatter={(value: number) => formatInrCompact(value)}
        />
        <ChartTooltip
          cursor={{ stroke: "var(--border)", strokeDasharray: "3 3" }}
          content={
            <ChartTooltipContent
              labelKey="label"
              formatter={(value) => {
                const balance = Number(value);
                const repaidPercent =
                  loanAmount > 0
                    ? ((loanAmount - balance) / loanAmount) * 100
                    : 0;
                return (
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-1 items-center justify-between gap-4">
                      <span className="text-muted-foreground">
                        Outstanding balance
                      </span>
                      <span className="font-mono font-medium text-foreground tabular-nums">
                        {formatInr(balance)}
                      </span>
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-4">
                      <span className="text-muted-foreground">Loan repaid</span>
                      <span className="font-mono text-foreground tabular-nums">
                        {formatPercent(repaidPercent)}
                      </span>
                    </div>
                  </div>
                );
              }}
            />
          }
        />
        <Area
          dataKey="balance"
          type="monotone"
          fill="var(--color-balance)"
          fillOpacity={0.15}
          stroke="var(--color-balance)"
          strokeWidth={2}
          activeDot={{ r: 4 }}
        />
      </AreaChart>
    </ChartContainer>
  );
}
