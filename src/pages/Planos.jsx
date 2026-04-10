import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Shield, Star, Crown, Gem, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const plans = [
  { key: "price_particular", name: "IRB Particular", icon: Shield, description: "Atendimento particular sem plano", color: "from-primary/5 to-primary/10 border-primary/20" },
  { key: "price_prime_plus", name: "Prime Plus", icon: Star, description: "Plano básico com descontos", color: "from-accent/5 to-accent/10 border-accent/30" },
  { key: "price_prime_essential", name: "Prime Essential", icon: Crown, description: "Plano intermediário com mais benefícios", color: "from-chart-3/5 to-chart-3/10 border-chart-3/20" },
  { key: "price_prime_elite", name: "Prime Elite", icon: Gem, description: "Plano premium completo", color: "from-chart-4/5 to-chart-4/10 border-chart-4/20" },
];

export default function Planos() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await base44.entities.Exam.list("name", 200);
      setExams(data);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = exams.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Planos da Clínica</h1>
        <p className="text-muted-foreground mt-1">Compare valores por plano</p>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isSelected = selectedPlan === plan.key;
          return (
            <button
              key={plan.key}
              onClick={() => setSelectedPlan(isSelected ? null : plan.key)}
              className={`bg-gradient-to-br ${plan.color} rounded-2xl p-5 border text-left transition-all duration-300 ${
                isSelected ? "ring-2 ring-primary shadow-md scale-[1.02]" : "hover:shadow-sm"
              }`}
            >
              <Icon className="w-8 h-8 text-foreground/70 mb-3" />
              <h3 className="font-semibold text-foreground">{plan.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{plan.description}</p>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-10 rounded-xl bg-card"
          placeholder="Buscar exame..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Price Table */}
      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/40">
                <th className="text-left p-4 text-sm font-semibold text-foreground">Exame</th>
                {plans.map((plan) => (
                  <th
                    key={plan.key}
                    className={`text-center p-4 text-sm font-semibold transition-colors ${
                      selectedPlan === plan.key ? "text-primary bg-primary/5" : "text-foreground"
                    }`}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-muted-foreground">
                    Nenhum exame encontrado
                  </td>
                </tr>
              ) : (
                filtered.map((exam) => (
                  <tr key={exam.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-foreground text-sm">{exam.name}</p>
                      <p className="text-xs text-muted-foreground">{exam.category}</p>
                    </td>
                    {plans.map((plan) => (
                      <td
                        key={plan.key}
                        className={`text-center p-4 text-sm font-semibold transition-colors ${
                          selectedPlan === plan.key ? "text-primary bg-primary/5" : "text-foreground"
                        }`}
                      >
                        {exam[plan.key] != null ? `R$ ${exam[plan.key].toFixed(2)}` : (
                          <span className="text-muted-foreground/40">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}