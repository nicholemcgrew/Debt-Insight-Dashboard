import { TrendingUp, TrendingDown } from "lucide-react";

type KpiColor = "world" | "us" | "gov" | "household";

interface KpiCardProps {
  label: string;
  value: number;
  unit: string;
  prefix: string;
  change: number;
  color: KpiColor;
  description: string;
  delay?: number;
}

const colorClasses: Record<KpiColor, { text: string; bg: string; border: string }> = {
  world: { text: "text-kpi-world", bg: "bg-kpi-world/10", border: "border-kpi-world/20" },
  us: { text: "text-kpi-us", bg: "bg-kpi-us/10", border: "border-kpi-us/20" },
  gov: { text: "text-kpi-gov", bg: "bg-kpi-gov/10", border: "border-kpi-gov/20" },
  household: { text: "text-kpi-household", bg: "bg-kpi-household/10", border: "border-kpi-household/20" },
};

export const KpiCard = ({ label, value, unit, prefix, change, color, description, delay = 0 }: KpiCardProps) => {
  const c = colorClasses[color];
  const isPositive = change >= 0;

  return (
    <div
      className={`${c.bg} ${c.border} border rounded-lg p-5 opacity-0 animate-count-up`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-3">{label}</p>
      <div className="flex items-baseline gap-1 mb-2">
        <span className={`font-mono text-3xl font-bold ${c.text}`}>
          {prefix}{value}
        </span>
        <span className={`font-mono text-lg font-medium ${c.text} opacity-70`}>{unit}</span>
      </div>
      <div className="flex items-center gap-1.5">
        {isPositive ? (
          <TrendingUp className="w-3.5 h-3.5 text-negative" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-positive" />
        )}
        <span className={`text-xs font-mono ${isPositive ? "text-negative" : "text-positive"}`}>
          {isPositive ? "+" : ""}{change}% YoY
        </span>
      </div>
      <p className="text-muted-foreground text-[11px] mt-2 leading-relaxed">{description}</p>
    </div>
  );
};
