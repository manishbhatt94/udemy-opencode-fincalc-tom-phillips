import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckIcon,
  HouseIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const features = [
  {
    title: "Home Loan EMI Calculator",
    description: "See what an Indian home loan really costs before you commit.",
    href: "/mortgage-repayments-calculator",
    cta: "Open calculator",
    status: "available" as const,
    icon: HouseIcon,
    points: [
      "Estimate your monthly EMI from property price, down payment, rate, and tenure",
      "Understand the split between principal and total interest payable",
      "See a year-wise or month-wise amortization schedule",
    ],
  },
  {
    title: "Compound Interest Calculator",
    description: "Watch your savings grow over time with compounding.",
    href: "/compound-interest-calculator",
    cta: "Open calculator",
    status: "available" as const,
    icon: TrendingUpIcon,
    points: [
      "Project a balance from your starting amount, rate, and time horizon",
      "Add monthly contributions and adjust compounding frequency",
      "See how much of your final balance is interest earned",
    ],
  },
];

const benefits = [
  {
    title: "Instant results",
    description:
      "Enter your numbers and get clear figures right away — no waiting.",
    icon: ZapIcon,
  },
  {
    title: "Easy to understand",
    description:
      "Straightforward inputs and breakdowns, with no jargon in the way.",
    icon: SparklesIcon,
  },
  {
    title: "Free and private",
    description:
      "No account, no sign-up, and no personal details required to calculate.",
    icon: ShieldCheckIcon,
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CalculatorIcon className="size-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              FinCalc
            </span>
          </div>
          <Badge variant="secondary">2 free calculators</Badge>
        </div>
        <Separator />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-6 py-16 sm:py-24">
        <section className="flex flex-col items-center gap-6 text-center">
          <Badge variant="outline">
            <SparklesIcon />
            Simple online financial tools
          </Badge>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            Make confident money decisions with FinCalc
          </h1>
          <p className="max-w-2xl text-balance text-lg text-muted-foreground">
            Two essential financial calculators in one clean, no-signup toolkit.
            Estimate your mortgage repayments and see how compound interest
            grows your savings — all in a few seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/mortgage-repayments-calculator" />}
            >
              Calculate home loan EMI
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#why-fincalc" />}
            >
              Why FinCalc
            </Button>
          </div>
        </section>

        <section id="calculators" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit">
              Features
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Two calculators for everyday decisions
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Whether you are planning a home purchase or building long-term
              savings, FinCalc gives you the numbers you need in one place.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <CardAction>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <feature.icon className="size-5" />
                    </span>
                  </CardAction>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2 text-sm">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="justify-between">
                  {feature.status === "available" ? (
                    <>
                      <Badge variant="secondary">Free</Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        nativeButton={false}
                        render={<Link href={feature.href!} />}
                      >
                        {feature.cta}
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Badge variant="secondary">Coming soon</Badge>
                      <span className="text-sm text-muted-foreground">
                        No sign-up required
                      </span>
                    </>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section id="why-fincalc" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit">
              Why FinCalc
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Built to be quick, clear, and free
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <Card key={benefit.title}>
                <CardHeader>
                  <CardAction>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <benefit.icon className="size-5" />
                    </span>
                  </CardAction>
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-background">
        <Separator />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>FinCalc — simple online financial calculators.</span>
          <span>Made for everyday money decisions.</span>
        </div>
      </footer>
    </div>
  );
}
