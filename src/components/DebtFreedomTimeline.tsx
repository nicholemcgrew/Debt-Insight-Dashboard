import { Heart, Clock, Smile, Sunrise, Shield, Zap } from "lucide-react";

const milestones = [
  {
    icon: Zap,
    title: "Emergency Fund Built",
    timeline: "3–6 months",
    description: "A 3-month buffer eliminates 78% of financial panic episodes",
    stat: "-78% stress events",
  },
  {
    icon: Shield,
    title: "Credit Card Debt Gone",
    timeline: "1–2 years",
    description:
      "Avg household saves $1,200/yr in interest alone. FICO jumps 40–80 pts",
    stat: "+60 FICO pts avg",
  },
  {
    icon: Smile,
    title: "Student Loans Cleared",
    timeline: "3–5 years",
    description:
      "Opens $300–600/mo for wealth building, travel, or family goals",
    stat: "$5K+/yr freed",
  },
  {
    icon: Heart,
    title: "Health & Longevity Gains",
    timeline: "Ongoing",
    description:
      "Debt-free individuals report 44% less chronic stress, linked to 2–7 extra years of life",
    stat: "+2–7 years life",
  },
  {
    icon: Clock,
    title: "Early Retirement Possible",
    timeline: "10–15 years",
    description:
      "Without debt payments, you can invest 30%+ of income and retire 10–15 years early",
    stat: "Retire 10yr early",
  },
  {
    icon: Sunrise,
    title: "True Financial Freedom",
    timeline: "Your timeline",
    description:
      "No payments, no obligations. Choose work you love, not work you need. That's freedom.",
    stat: "100% your choice",
  },
];

export const DebtFreedomTimeline = () => (
  <div
    className="bg-card border border-border rounded-lg p-6 opacity-0 animate-fade-in"
    style={{ animationDelay: "650ms" }}
  >
    <div className="flex items-center gap-2 mb-1">
      <Sunrise className="w-4 h-4 text-primary" />
      <h3 className="text-foreground font-semibold text-sm">
        Your Path to Freedom
      </h3>
    </div>
    <p className="text-muted-foreground text-xs mb-5">
      How eliminating debt transforms your health, happiness, and lifespan
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {milestones.map((m, i) => (
        <div
          key={m.title}
          className="bg-secondary/50 border border-border/50 rounded-md p-4 relative"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <m.icon className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-[10px] text-muted-foreground font-mono">
              {m.timeline}
            </span>
          </div>
          <h4 className="text-foreground text-xs font-semibold mb-1">
            {m.title}
          </h4>
          <p className="text-muted-foreground text-[11px] leading-relaxed mb-3">
            {m.description}
          </p>
          <span className="font-mono text-xs font-bold text-positive">
            {m.stat}
          </span>
        </div>
      ))}
    </div>

    <div className="mt-5 bg-muted/50 rounded-md p-4">
      <p className="text-xs text-muted-foreground leading-relaxed">
        <span className="text-primary font-medium">The science is clear:</span>{" "}
        Financial stress is linked to higher cortisol, cardiovascular disease,
        and shortened telomeres. Studies show debt-free individuals live{" "}
        <span className="text-foreground font-mono">2–7 years longer</span>,
        report{" "}
        <span className="text-foreground font-mono">
          44% less chronic stress
        </span>
        , and have{" "}
        <span className="text-foreground font-mono">
          63% better sleep quality
        </span>
        . Freedom isn't just financial, it's biological.
      </p>
    </div>
  </div>
);
