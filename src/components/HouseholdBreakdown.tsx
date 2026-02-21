import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { householdDebtBreakdown } from "@/data/debtData";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-card border border-border rounded-md p-3 shadow-lg">
        <p className="text-foreground text-sm font-medium">{d.segment}</p>
        <p className="font-mono text-xs text-muted-foreground">${d.amount}T ({d.percentage}%)</p>
      </div>
    );
  }
  return null;
};

export const HouseholdBreakdown = () => (
  <div className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in" style={{ animationDelay: "400ms" }}>
    <h3 className="text-foreground font-semibold text-sm mb-1">US Household Debt Breakdown</h3>
    <p className="text-muted-foreground text-xs mb-4">Total: $17.97 Trillion</p>
    <div className="flex items-center gap-6">
      <div className="w-44 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={householdDebtBreakdown}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={70}
              dataKey="amount"
              strokeWidth={2}
              stroke="hsl(220, 20%, 7%)"
            >
              {householdDebtBreakdown.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-2.5">
        {householdDebtBreakdown.map((item) => (
          <div key={item.segment} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-foreground">{item.segment}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">${item.amount}T</span>
              <span className="font-mono text-xs text-foreground w-10 text-right">{item.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
