import { useState, useEffect, useRef } from "react";
import { Clock, TrendingUp } from "lucide-react";

// US national debt as of ~Feb 2026: ~$36.2 trillion
// Approximate rate: ~$100,000 per second (~$8.6B/day based on recent trajectory)
const BASE_DEBT = 36_200_000_000_000;
const DEBT_PER_SECOND = 100_000;
const BASE_TIMESTAMP = new Date("2026-02-01T00:00:00Z").getTime();

const formatDebt = (debt: number): string => {
  return debt.toLocaleString("en-US", { maximumFractionDigits: 0 });
};

export const DebtClock = () => {
  const [debt, setDebt] = useState(BASE_DEBT);
  const frameRef = useRef<number>();

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const elapsed = (now - BASE_TIMESTAMP) / 1000;
      setDebt(BASE_DEBT + elapsed * DEBT_PER_SECOND);
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const perDay = DEBT_PER_SECOND * 86400;
  const perYear = DEBT_PER_SECOND * 86400 * 365;

  return (
    <div className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in" style={{ animationDelay: "50ms" }}>
      <div className="flex items-center gap-2 mb-1">
        <Clock className="w-4 h-4 text-negative" />
        <h3 className="text-foreground font-semibold text-sm">US National Debt Clock</h3>
        <span className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full bg-negative/10 border border-negative/20">
          <span className="w-1.5 h-1.5 rounded-full bg-negative animate-pulse" />
          <span className="text-[10px] text-negative font-medium">LIVE</span>
        </span>
      </div>
      <p className="text-muted-foreground text-xs mb-5">Estimated based on ~$100K/second growth rate</p>

      <div className="text-center mb-5">
        <p className="font-mono text-4xl md:text-5xl font-bold text-negative tracking-tight tabular-nums">
          ${formatDebt(debt)}
        </p>
        <p className="text-muted-foreground text-[10px] mt-2 font-mono">AND COUNTING</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-[10px] text-muted-foreground mb-1">Per Second</p>
          <p className="font-mono text-sm font-bold text-foreground">${DEBT_PER_SECOND.toLocaleString()}</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-[10px] text-muted-foreground mb-1">Per Day</p>
          <p className="font-mono text-sm font-bold text-foreground">${(perDay / 1e9).toFixed(1)}B</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-[10px] text-muted-foreground mb-1">Per Year</p>
          <p className="font-mono text-sm font-bold text-foreground">${(perYear / 1e12).toFixed(1)}T</p>
        </div>
      </div>
    </div>
  );
};
