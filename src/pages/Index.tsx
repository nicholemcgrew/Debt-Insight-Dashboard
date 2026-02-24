import { KpiCard } from "@/components/KpiCard";
import { HouseholdBreakdown } from "@/components/HouseholdBreakdown";
import { DebtTrendChart } from "@/components/DebtTrendChart";
import { DebtReductionSimulator } from "@/components/DebtReductionSimulator";
// import { DebtClock } from "@/components/DebtClock";
import { HouseholdDebtImpact } from "@/components/HouseholdDebtImpact";
import { SavingsStrategies } from "@/components/SavingsStrategies";
import { DebtFreedomTimeline } from "@/components/DebtFreedomTimeline";
import { kpiCards } from "@/data/debtData";
import { Home } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Home className="w-4.5 h-4.5 text-primary" />
        </div>
        <div>
          <h1 className="text-foreground font-semibold text-lg tracking-tight">
            Household Debt Freedom
          </h1>
          <p className="text-muted-foreground text-xs">
            Your path to financial freedom — Data as of Feb 2026
          </p>
        </div>
      </header>

      {/* Debt Clock — context for urgency */}
      {/* <div className="mb-6">
        <DebtClock />
      </div> */}

      {/* KPI Cards — household focused */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpiCards.map((card, i) => (
          <KpiCard key={card.label} {...card} delay={i * 100} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-3">
          <DebtTrendChart />
        </div>
        <div className="lg:col-span-2">
          <HouseholdBreakdown />
        </div>
      </div>

      {/* Actionable Savings Strategies */}
      <div className="mb-6">
        <SavingsStrategies />
      </div>

      {/* What Reducing Your Debt Would Do — micro scale */}
      <div className="mb-6">
        <HouseholdDebtImpact />
      </div>

      {/* National Debt Reduction — macro context */}
      <div className="mb-6">
        <DebtReductionSimulator />
      </div>

      {/* Freedom Timeline — health, longevity, life goals */}
      <DebtFreedomTimeline />

      {/* Footer */}
      <footer className="mt-8 text-center">
        <p className="text-[10px] text-muted-foreground">
          Data sourced from Federal Reserve, US Treasury, Bureau of Labor
          Statistics • Feb 2026 estimates for illustrative purposes
        </p>
      </footer>
    </div>
  );
};

export default Index;
