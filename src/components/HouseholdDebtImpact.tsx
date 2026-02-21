import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import {
  Heart,
  Home,
  GraduationCap,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  Smile,
  DollarSign,
  Brain,
  Users,
} from "lucide-react";

const householdImpact = (reductionPct: number) => ({
  monthlyFreed: Math.round((104200 * reductionPct) / 100 / 12),
  stressReduction: Math.min(Math.round(reductionPct * 1.8), 90),
  retirementYears: +(reductionPct * 0.15).toFixed(1),
  creditScoreBoost: Math.round(reductionPct * 2.5),
  emergencyMonths: +(reductionPct * 0.12).toFixed(1),
  divorceRiskReduction: Math.round(reductionPct * 0.6),
  mentalHealthImprovement: Math.round(reductionPct * 1.5),
  consumerSpendingBoost: +(reductionPct * 0.03).toFixed(1),
  gdpMicroImpact: +(reductionPct * 0.02).toFixed(2),
  smallBusinessGrowth: +(reductionPct * 0.08).toFixed(1),
});

const categories = [
  {
    title: "Personal Freedom & Wellbeing",
    items: (impact: ReturnType<typeof householdImpact>) => [
      { icon: DollarSign, label: "Monthly Cash Freed", value: `$${impact.monthlyFreed}/mo`, desc: "Extra disposable income per household" },
      { icon: Brain, label: "Financial Stress Reduction", value: `${impact.stressReduction}%`, desc: "Decrease in anxiety related to finances" },
      { icon: Smile, label: "Mental Health Improvement", value: `+${impact.mentalHealthImprovement}%`, desc: "Better sleep, fewer depressive symptoms" },
      { icon: Heart, label: "Relationship Stability", value: `-${impact.divorceRiskReduction}%`, desc: "Reduced divorce risk from financial strain" },
    ],
  },
  {
    title: "Financial Security",
    items: (impact: ReturnType<typeof householdImpact>) => [
      { icon: ShieldCheck, label: "Emergency Fund Growth", value: `+${impact.emergencyMonths} mo`, desc: "Additional months of savings buffer" },
      { icon: CreditCard, label: "Credit Score Boost", value: `+${impact.creditScoreBoost} pts`, desc: "Average FICO improvement" },
      { icon: Home, label: "Earlier Retirement", value: `${impact.retirementYears} yrs`, desc: "Years closer to retirement goal" },
      { icon: GraduationCap, label: "Education Investment", value: `$${Math.round(impact.monthlyFreed * 0.3)}/mo`, desc: "Potential reallocation to education funds" },
    ],
  },
  {
    title: "Economic & GDP Impact",
    items: (impact: ReturnType<typeof householdImpact>) => [
      { icon: TrendingUp, label: "Consumer Spending Boost", value: `+${impact.consumerSpendingBoost}%`, desc: "Increase in discretionary spending" },
      { icon: Users, label: "Small Business Growth", value: `+${impact.smallBusinessGrowth}%`, desc: "More startups and small business lending" },
      { icon: TrendingUp, label: "GDP Micro-Contribution", value: `+${impact.gdpMicroImpact}%`, desc: "Aggregate household-driven GDP growth" },
    ],
  },
];

export const HouseholdDebtImpact = () => {
  const [reduction, setReduction] = useState([20]);
  const impact = householdImpact(reduction[0]);

  return (
    <div className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in" style={{ animationDelay: "600ms" }}>
      <h3 className="text-foreground font-semibold text-sm mb-1">
        What Reducing <span className="text-primary">Your</span> Debt Would Do
      </h3>
      <p className="text-muted-foreground text-xs mb-6">
        See how reducing average household debt ($104.2K) impacts your life and the economy
      </p>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground">Household Debt Reduction</span>
          <span className="font-mono text-lg font-bold text-primary">{reduction[0]}%</span>
        </div>
        <Slider value={reduction} onValueChange={setReduction} max={50} min={5} step={5} className="w-full" />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground font-mono">5%</span>
          <span className="text-[10px] text-muted-foreground font-mono">50%</span>
        </div>
      </div>

      <div className="space-y-5">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h4 className="text-xs font-semibold text-accent uppercase tracking-wider mb-3">{cat.title}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {cat.items(impact).map((m) => (
                <div key={m.label} className="bg-secondary/50 rounded-md p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <m.icon className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="text-[10px] text-muted-foreground leading-tight">{m.label}</span>
                  </div>
                  <p className="font-mono text-sm font-bold text-positive">{m.value}</p>
                  <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 bg-muted/50 rounded-md p-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="text-accent font-medium">What you can do:</span> A {reduction[0]}% reduction in your household debt 
          frees up <span className="text-foreground font-mono">${impact.monthlyFreed}/month</span>, reduces financial stress 
          by <span className="text-foreground font-mono">{impact.stressReduction}%</span>, and gets you{" "}
          <span className="text-foreground font-mono">{impact.retirementYears} years</span> closer to retirement. 
          When millions of households do this together, it drives{" "}
          <span className="text-foreground font-mono">+{impact.consumerSpendingBoost}%</span> consumer spending 
          and <span className="text-foreground font-mono">+{impact.gdpMicroImpact}%</span> GDP growth.
        </p>
      </div>
    </div>
  );
};
