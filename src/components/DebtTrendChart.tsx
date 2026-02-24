import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { debtTrendData } from "@/data/debtData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-md p-3 shadow-lg">
        <p className="text-foreground text-sm font-medium mb-1">{label}</p>
        {payload.map((p: any) => (
          <p
            key={p.dataKey}
            className="font-mono text-xs"
            style={{ color: p.color }}
          >
            {p.name}: {p.dataKey === "interest" ? "$" : "$"}
            {p.value}
            {p.dataKey === "interest" ? "K/yr" : "K"}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const DebtTrendChart = () => (
  <div
    className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in"
    style={{ animationDelay: "300ms" }}
  >
    <h3 className="text-foreground font-semibold text-sm mb-1">
      Household Debt &amp; Interest Trend
    </h3>
    <p className="text-muted-foreground text-xs mb-4">
      Average household debt &amp; annual interest paid (2018–2026)
    </p>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={debtTrendData}>
          <defs>
            <linearGradient id="householdGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(280, 60%, 55%)"
                stopOpacity={0.3}
              />
              <stop
                offset="95%"
                stopColor="hsl(280, 60%, 55%)"
                stopOpacity={0}
              />
            </linearGradient>
            <linearGradient id="interestGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(0, 70%, 55%)"
                stopOpacity={0.3}
              />
              <stop offset="95%" stopColor="hsl(0, 70%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 15%)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "hsl(215, 15%, 50%)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="household"
            name="Avg Debt"
            stroke="hsl(280, 60%, 55%)"
            fill="url(#householdGrad)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="interest"
            name="Interest Paid"
            stroke="hsl(0, 70%, 55%)"
            fill="url(#interestGrad)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);
