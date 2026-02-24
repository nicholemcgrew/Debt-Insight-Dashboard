import { savingsStrategies } from "@/data/debtData";
import { Lightbulb, ArrowRight, DollarSign } from "lucide-react";

const difficultyColor: Record<string, string> = {
  Easy: "text-positive",
  Medium: "text-accent",
  Hard: "text-negative",
};

export const SavingsStrategies = () => {
  const totalSavings = savingsStrategies.reduce(
    (s, i) => s + i.monthlySavings,
    0,
  );

  return (
    <div
      className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in"
      style={{ animationDelay: "550ms" }}
    >
      <div className="flex items-center gap-2 mb-1">
        <Lightbulb className="w-4 h-4 text-accent" />
        <h3 className="text-foreground font-semibold text-sm">
          Actionable Ways to Save &amp; Reduce Debt
        </h3>
      </div>
      <p className="text-muted-foreground text-xs mb-5">
        Combine strategies to save up to{" "}
        <span className="text-foreground font-mono">
          ${totalSavings.toLocaleString()}/mo
        </span>{" "}
        — that's{" "}
        <span className="text-foreground font-mono">
          ${(totalSavings * 12).toLocaleString()}/year
        </span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {savingsStrategies.map((s) => (
          <div
            key={s.title}
            className="bg-secondary/50 border border-border/50 rounded-md p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-foreground text-xs font-semibold">
                  {s.title}
                </h4>
                <span
                  className={`text-[10px] font-medium ${difficultyColor[s.difficulty]}`}
                >
                  {s.difficulty}
                </span>
              </div>
              <p className="text-muted-foreground text-[11px] leading-relaxed mb-3">
                {s.description}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-positive" />
                <span className="font-mono text-sm font-bold text-positive">
                  ${s.monthlySavings}/mo
                </span>
              </div>
              <ArrowRight className="w-3 h-3 text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
