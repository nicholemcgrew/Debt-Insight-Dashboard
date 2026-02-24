export const kpiCards = [
  {
    label: "Avg Household Debt",
    value: 104.2,
    unit: "K",
    prefix: "$",
    change: +1.7,
    color: "household" as const,
    description:
      "Average total debt per US household including mortgage, auto, and credit cards",
  },
  {
    label: "US National Debt",
    value: 36.2,
    unit: "T",
    prefix: "$",
    change: +4.8,
    color: "us" as const,
    description: "Your share: ~$108K per person, ~$271K per taxpayer",
  },
  {
    label: "Debt-to-Income Ratio",
    value: 9.8,
    unit: "%",
    prefix: "",
    change: +0.5,
    color: "gov" as const,
    description: "Average household debt payments as % of disposable income",
  },
  {
    label: "Avg Interest Paid",
    value: 3.4,
    unit: "K",
    prefix: "$",
    change: +6.2,
    color: "world" as const,
    description:
      "Annual interest the average household pays on non-mortgage debt",
  },
];

export const householdDebtBreakdown = [
  {
    segment: "Mortgage",
    amount: 12.61,
    percentage: 70.2,
    color: "hsl(200, 70%, 50%)",
  },
  {
    segment: "Student Loans",
    amount: 1.77,
    percentage: 9.8,
    color: "hsl(280, 60%, 55%)",
  },
  {
    segment: "Auto Loans",
    amount: 1.63,
    percentage: 9.1,
    color: "hsl(160, 60%, 45%)",
  },
  {
    segment: "Credit Cards",
    amount: 1.17,
    percentage: 6.5,
    color: "hsl(35, 90%, 55%)",
  },
  {
    segment: "Other",
    amount: 0.79,
    percentage: 4.4,
    color: "hsl(215, 15%, 50%)",
  },
];

export const debtTrendData = [
  { year: "2018", household: 89.4, interest: 2.1 },
  { year: "2019", household: 92.1, interest: 2.3 },
  { year: "2020", household: 95.6, interest: 2.0 },
  { year: "2021", household: 97.3, interest: 2.2 },
  { year: "2022", household: 99.1, interest: 2.7 },
  { year: "2023", household: 101.8, interest: 3.1 },
  { year: "2024", household: 103.1, interest: 3.3 },
  { year: "2025", household: 104.2, interest: 3.4 },
  { year: "2026", household: 105.8, interest: 3.5 },
];

export const savingsStrategies = [
  {
    title: "50/30/20 Budget Rule",
    description:
      "Allocate 50% to needs, 30% to wants, and 20% to savings & debt payoff",
    monthlySavings: 420,
    difficulty: "Easy",
  },
  {
    title: "Debt Avalanche Method",
    description:
      "Pay minimums on all debts, then throw extra at the highest-interest debt first",
    monthlySavings: 280,
    difficulty: "Medium",
  },
  {
    title: "Refinance High-Interest Debt",
    description:
      "Consolidate credit cards at lower rates via personal loan or 0% APR transfer",
    monthlySavings: 190,
    difficulty: "Medium",
  },
  {
    title: "Cut Subscriptions & Recurring",
    description:
      "Audit and cancel unused subscriptions — the average household wastes $133/mo",
    monthlySavings: 133,
    difficulty: "Easy",
  },
  {
    title: "Automate Savings",
    description:
      "Set up automatic transfers to savings on payday — out of sight, out of mind",
    monthlySavings: 250,
    difficulty: "Easy",
  },
  {
    title: "Negotiate Bills & Rates",
    description:
      "Call providers to negotiate lower rates on insurance, phone, internet, and credit cards",
    monthlySavings: 150,
    difficulty: "Easy",
  },
];

export const debtReductionImpact = (reductionPct: number) => ({
  gdpGrowth: +(0.5 + reductionPct * 0.08).toFixed(1),
  inflationReduction: +(reductionPct * 0.04).toFixed(1),
  householdSavings: Math.round(reductionPct * 42),
  interestSaved: +(reductionPct * 0.01 * 36.2).toFixed(1),
  consumerConfidence: +(reductionPct * 0.6).toFixed(0),
});
