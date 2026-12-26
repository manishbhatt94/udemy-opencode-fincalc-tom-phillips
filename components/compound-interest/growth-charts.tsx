"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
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
import { formatInr, formatInrCompact, formatPercent } from "@/lib/mortgage";
import type { CompoundInterestResult } from "@/lib/compound-interest";
import {
  getCompoundBreakupData,
  getGrowthChartData,
} from "@/lib/compound-interest-chart-data";

const chartConfig = {
  invested: {
    label: "Total invested",
    theme: { light: "var(--primary)", dark: "var(--primary)" },
  },
  interest: {
    label: "Interest earned",
    theme: { light: "var(--chart-2)", dark: "var(--chart-2)" },
  },
} satisfies ChartConfig;

type GrowthChartsProps = {
  result: CompoundInterestResult;
};

export function CompoundBreakupChart({ result }: GrowthChartsProps) {
  const data = React.useMemo(() => getCompoundBreakupData(result), [result]);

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
                      {name === "invested" ? "Total invested" : "Interest earned"}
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
              Total invested
            </span>
            <span className="font-medium">
              {formatPercent(result.investedPercent)}
            </span>
          </div>
          <p className="mt-2 text-base font-medium">
            {formatInr(result.totalInvested)}
          </p>
        </div>
        <div className="rounded-lg border p-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2 rounded-full bg-chart-2" />
              Interest earned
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

export function GrowthOverTimeChart({ result }: GrowthChartsProps) {
  const data = React.useMemo(() => getGrowthChartData(result), [result]);

  return (
    <ChartContainer config={chartConfig} className="h-[280px] w-full">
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
              formatter={(value, name) => (
                <div className="flex flex-1 items-center justify-between gap-4">
                  <span className="text-muted-foreground">
                    {name === "invested" ? "Total invested" : "Interest earned"}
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
        <Area
          dataKey="invested"
          type="monotone"
          stackId="growth"
          fill="var(--color-invested)"
          fillOpacity={0.2}
          stroke="var(--color-invested)"
          strokeWidth={2}
        />
        <Area
          dataKey="interest"
          type="monotone"
          stackId="growth"
          fill="var(--color-interest)"
          fillOpacity={0.25}
          stroke="var(--color-interest)"
          strokeWidth={2}
          activeDot={{ r: 4 }}
        />
      </AreaChart>
    </ChartContainer>
  );
}
