import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const planLabels = {
  price_particular: "IRB Particular",
  price_prime_plus: "Prime Plus",
  price_prime_essential: "Prime Essential",
  price_prime_elite: "Prime Elite",
};

const planColors = {
  price_particular: "bg-primary/10 text-primary",
  price_prime_plus: "bg-accent/20 text-accent-foreground",
  price_prime_essential: "bg-chart-3/10 text-chart-3",
  price_prime_elite: "bg-chart-4/10 text-chart-4",
};

export default function ExamCard({ exam }) {
  const [expanded, setExpanded] = useState(false);

  const prices = Object.entries(planLabels)
    .filter(([key]) => exam[key] != null)
    .map(([key, label]) => ({ key, label, value: exam[key] }));

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 flex items-center justify-between text-left"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-foreground truncate">{exam.name}</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground text-xs font-medium whitespace-nowrap">
              {exam.category}
            </span>
          </div>
          {!expanded && (
            <p className="text-sm text-primary font-semibold mt-1">
              A partir de R$ {Math.min(...prices.map(p => p.value)).toFixed(2)}
            </p>
          )}
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-3" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-3" />
        )}
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-0">
          {exam.description && (
            <p className="text-sm text-muted-foreground mb-4">{exam.description}</p>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {prices.map(({ key, label, value }) => (
              <div key={key} className={`p-3 rounded-xl ${planColors[key] || "bg-secondary"}`}>
                <p className="text-xs font-medium opacity-70">{label}</p>
                <p className="text-lg font-bold mt-0.5">R$ {value.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
