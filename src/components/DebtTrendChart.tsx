import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { debtTrendData } from "@/data/debtData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-md p-3 shadow-lg">
        <p className="text-foreground text-sm font-medium mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} className="font-mono text-xs" style={{ color: p.color }}>
            {p.name}: ${p.value}T
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const DebtTrendChart = () => (
  <div className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
    <h3 className="text-foreground font-semibold text-sm mb-1">Debt Growth Trend</h3>
    <p className="text-muted-foreground text-xs mb-4">2018–2024 in trillions (USD)</p>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={debtTrendData}>
          <defs>
            <linearGradient id="worldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(200, 70%, 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(200, 70%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="usGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 15%)" />
          <XAxis dataKey="year" tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="world" name="Global" stroke="hsl(200, 70%, 50%)" fill="url(#worldGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="us" name="US National" stroke="hsl(160, 60%, 45%)" fill="url(#usGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);
