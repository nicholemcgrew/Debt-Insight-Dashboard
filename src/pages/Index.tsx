import { KpiCard } from "@/components/KpiCard";
import { HouseholdBreakdown } from "@/components/HouseholdBreakdown";
import { DebtTrendChart } from "@/components/DebtTrendChart";
import { DebtReductionSimulator } from "@/components/DebtReductionSimulator";
import { DebtClock } from "@/components/DebtClock";
import { HouseholdDebtImpact } from "@/components/HouseholdDebtImpact";
import { kpiCards } from "@/data/debtData";
import { Activity } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Activity className="w-4.5 h-4.5 text-primary" />
        </div>
        <div>
          <h1 className="text-foreground font-semibold text-lg tracking-tight">
            Debt Monitor
          </h1>
          <p className="text-muted-foreground text-xs">
            Global & US debt metrics — Updated Feb 2026
          </p>
        </div>
      </header>

      {/* Debt Clock */}
      <div className="mb-6">
        <DebtClock />
      </div>

      {/* KPI Cards */}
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

      {/* National Debt Reduction Simulator */}
      <div className="mb-6">
        <DebtReductionSimulator />
      </div>

      {/* Household Debt Impact - Micro Scale */}
      <HouseholdDebtImpact />

      {/* Footer */}
      <footer className="mt-8 text-center">
        <p className="text-[10px] text-muted-foreground">
          Data sourced from IMF, US Treasury, Federal Reserve • Feb 2026
          estimates for illustrative purposes
        </p>
      </footer>
    </div>
  );
};

export default Index;
