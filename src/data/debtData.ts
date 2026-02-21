export const kpiCards = [
  {
    label: "Global Debt",
    value: 307,
    unit: "T",
    prefix: "$",
    change: +3.2,
    color: "world" as const,
    description:
      "Total worldwide debt including government, corporate, and household",
  },
  {
    label: "US National Debt",
    value: 36.2,
    unit: "T",
    prefix: "$",
    change: +4.8,
    color: "us" as const,
    description: "Total US federal government debt outstanding",
  },
  {
    label: "US Gov Debt-to-GDP",
    value: 123,
    unit: "%",
    prefix: "",
    change: +2.1,
    color: "gov" as const,
    description: "Federal debt as percentage of gross domestic product",
  },
  {
    label: "Avg Household Debt",
    value: 104.2,
    unit: "K",
    prefix: "$",
    change: +1.7,
    color: "household" as const,
    description: "Average total debt per US household",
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
  { year: "2018", world: 244, us: 21.5, household: 89.4 },
  { year: "2019", world: 253, us: 23.2, household: 92.1 },
  { year: "2020", world: 281, us: 27.7, household: 95.6 },
  { year: "2021", world: 295, us: 29.6, household: 97.3 },
  { year: "2022", world: 299, us: 31.4, household: 99.1 },
  { year: "2023", world: 303, us: 34.0, household: 101.8 },
  { year: "2024", world: 307, us: 35.5, household: 103.1 },
  { year: "2025", world: 313, us: 36.2, household: 104.2 },
  { year: "2026", world: 318, us: 37.1, household: 105.8 },
];

export const debtReductionImpact = (reductionPct: number) => ({
  gdpGrowth: +(0.5 + reductionPct * 0.08).toFixed(1),
  inflationReduction: +(reductionPct * 0.04).toFixed(1),
  householdSavings: Math.round(reductionPct * 42),
  interestSaved: +(reductionPct * 0.01 * 36.2).toFixed(1),
  consumerConfidence: +(reductionPct * 0.6).toFixed(0),
});
