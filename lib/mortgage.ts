export type MortgageInputs = {
  propertyPrice: number;
  downPayment: number;
  annualRate: number;
  tenureYears: number;
};

export type AmortizationRow = {
  period: number;
  label: string;
  openingBalance: number;
  emiPaid: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
};

export type MortgageResult = {
  loanAmount: number;
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principalPercent: number;
  interestPercent: number;
  monthlySchedule: AmortizationRow[];
  yearlySchedule: AmortizationRow[];
};

export type MortgageInputErrors = Partial<Record<keyof MortgageInputs, string>>;

export function validateMortgageInputs(
  inputs: MortgageInputs,
): MortgageInputErrors {
  const errors: MortgageInputErrors = {};

  if (!Number.isFinite(inputs.propertyPrice) || inputs.propertyPrice <= 0) {
    errors.propertyPrice = "Enter a valid property price greater than ₹0.";
  }

  if (!Number.isFinite(inputs.downPayment) || inputs.downPayment < 0) {
    errors.downPayment = "Down payment cannot be negative.";
  } else if (
    Number.isFinite(inputs.propertyPrice) &&
    inputs.propertyPrice > 0 &&
    inputs.downPayment >= inputs.propertyPrice
  ) {
    errors.downPayment = "Down payment must be less than the property price.";
  }

  if (!Number.isFinite(inputs.annualRate) || inputs.annualRate <= 0) {
    errors.annualRate = "Enter a valid interest rate greater than 0%.";
  } else if (inputs.annualRate > 50) {
    errors.annualRate = "Enter an interest rate below 50%.";
  }

  if (
    !Number.isFinite(inputs.tenureYears) ||
    inputs.tenureYears < 1 ||
    inputs.tenureYears > 30
  ) {
    errors.tenureYears = "Enter a loan tenure between 1 and 30 years.";
  } else if (!Number.isInteger(inputs.tenureYears)) {
    errors.tenureYears = "Enter loan tenure in whole years.";
  }

  return errors;
}

function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateMortgage(inputs: MortgageInputs): MortgageResult {
  const loanAmount = inputs.propertyPrice - inputs.downPayment;
  const monthlyRate = inputs.annualRate / 12 / 100;
  const totalMonths = Math.round(inputs.tenureYears * 12);

  const monthlyEmi =
    monthlyRate === 0
      ? loanAmount / totalMonths
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const monthlySchedule: AmortizationRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  let totalPayment = 0;

  for (let month = 1; month <= totalMonths; month++) {
    const openingBalance = balance;
    const interestPaid = monthlyRate === 0 ? 0 : openingBalance * monthlyRate;
    const isLast = month === totalMonths;
    const principalPaid = isLast
      ? openingBalance
      : Math.min(monthlyEmi - interestPaid, openingBalance);
    const emiPaid = isLast ? principalPaid + interestPaid : monthlyEmi;
    const closingBalance = Math.max(0, openingBalance - principalPaid);

    totalInterest += interestPaid;
    totalPayment += emiPaid;
    balance = closingBalance;

    monthlySchedule.push({
      period: month,
      label: `Month ${month}`,
      openingBalance: round2(openingBalance),
      emiPaid: round2(emiPaid),
      principalPaid: round2(principalPaid),
      interestPaid: round2(interestPaid),
      closingBalance: round2(closingBalance),
    });
  }

  const yearlySchedule: AmortizationRow[] = [];
  const years = Math.ceil(totalMonths / 12);

  for (let year = 1; year <= years; year++) {
    const start = (year - 1) * 12;
    const end = Math.min(year * 12, totalMonths);
    const slice = monthlySchedule.slice(start, end);
    const openingBalance = slice[0]?.openingBalance ?? 0;
    const closingBalance = slice[slice.length - 1]?.closingBalance ?? 0;
    const emiPaid = slice.reduce((sum, row) => sum + row.emiPaid, 0);
    const principalPaid = slice.reduce(
      (sum, row) => sum + row.principalPaid,
      0,
    );
    const interestPaid = slice.reduce((sum, row) => sum + row.interestPaid, 0);

    yearlySchedule.push({
      period: year,
      label: `Year ${year}`,
      openingBalance: round2(openingBalance),
      emiPaid: round2(emiPaid),
      principalPaid: round2(principalPaid),
      interestPaid: round2(interestPaid),
      closingBalance: round2(closingBalance),
    });
  }

  const roundedTotalInterest = round2(totalInterest);
  const roundedTotalPayment = round2(totalPayment);
  const roundedEmi = round2(monthlyEmi);
  const totalForPercent = loanAmount + roundedTotalInterest;

  return {
    loanAmount: round2(loanAmount),
    monthlyEmi: roundedEmi,
    totalInterest: roundedTotalInterest,
    totalPayment: roundedTotalPayment,
    principalPercent:
      totalForPercent === 0 ? 0 : round2((loanAmount / totalForPercent) * 100),
    interestPercent:
      totalForPercent === 0
        ? 0
        : round2((roundedTotalInterest / totalForPercent) * 100),
    monthlySchedule,
    yearlySchedule,
  };
}

const inrFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrFormatPrecise = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatInr(value: number) {
  return inrFormat.format(Number.isFinite(value) ? value : 0);
}

export function formatInrPrecise(value: number) {
  return inrFormatPrecise.format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number) {
  return `${value.toFixed(2)}%`;
}

export function formatInrCompact(value: number) {
  if (!Number.isFinite(value)) return "₹0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  if (abs >= 1_00_00_000) {
    const crores = abs / 1_00_00_000;
    return `${sign}₹${Number(crores.toFixed(crores >= 10 ? 0 : 1))}Cr`;
  }
  if (abs >= 1_00_000) {
    const lakhs = abs / 1_00_000;
    return `${sign}₹${Number(lakhs.toFixed(lakhs >= 10 ? 0 : 1))}L`;
  }
  if (abs >= 1_000) {
    const thousands = abs / 1_000;
    return `${sign}₹${Number(thousands.toFixed(thousands >= 10 ? 0 : 1))}K`;
  }
  return `${sign}₹${Math.round(abs)}`;
}
