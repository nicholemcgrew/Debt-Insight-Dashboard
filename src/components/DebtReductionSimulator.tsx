import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { debtReductionImpact } from "@/data/debtData";
import { TrendingUp, TrendingDown, DollarSign, Percent, Heart } from "lucide-react";

export const DebtReductionSimulator = () => {
  const [reduction, setReduction] = useState([15]);
  const impact = debtReductionImpact(reduction[0]);

  const metrics = [
    { icon: TrendingUp, label: "GDP Growth Boost", value: `+${impact.gdpGrowth}%`, positive: true },
    { icon: Percent, label: "Inflation Reduction", value: `-${impact.inflationReduction}%`, positive: true },
    { icon: DollarSign, label: "Avg Household Savings", value: `$${impact.householdSavings}/mo`, positive: true },
    { icon: TrendingDown, label: "Interest Saved (Fed)", value: `$${impact.interestSaved}T/yr`, positive: true },
    { icon: Heart, label: "Consumer Confidence", value: `+${impact.consumerConfidence} pts`, positive: true },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in" style={{ animationDelay: "500ms" }}>
      <h3 className="text-foreground font-semibold text-sm mb-1">Debt Reduction Impact Simulator</h3>
      <p className="text-muted-foreground text-xs mb-6">
        Model the economic effects of reducing total US debt
      </p>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground">Debt Reduction</span>
          <span className="font-mono text-lg font-bold text-primary">{reduction[0]}%</span>
        </div>
        <Slider
          value={reduction}
          onValueChange={setReduction}
          max={50}
          min={5}
          step={5}
          className="w-full"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground font-mono">5%</span>
          <span className="text-[10px] text-muted-foreground font-mono">50%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="bg-secondary/50 rounded-md p-3 text-center">
            <m.icon className="w-4 h-4 text-primary mx-auto mb-1.5" />
            <p className="font-mono text-sm font-bold text-positive">{m.value}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 bg-muted/50 rounded-md p-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="text-accent font-medium">Note:</span> These projections are simplified estimates based on economic models. 
          A {reduction[0]}% reduction in total US debt would free up approximately <span className="text-foreground font-mono">${impact.interestSaved}T</span> annually 
          in interest payments, potentially redirecting funds toward infrastructure, education, and tax relief — 
          boosting GDP growth by an estimated <span className="text-foreground font-mono">{impact.gdpGrowth}%</span> and 
          saving the average household <span className="text-foreground font-mono">${impact.householdSavings}/month</span>.
        </p>
      </div>
    </div>
  );
};
