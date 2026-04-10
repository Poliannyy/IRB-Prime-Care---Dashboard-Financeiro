import { useState, useEffect } from "react";
import { client } from "@/api/Client";
import { DollarSign, Megaphone, Users, Shield, TrendingUp, Activity } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";

export default function Dashboard() {
  const [stats, setStats] = useState({ exams: 0, campaigns: 0, patients: 0 });
  const [recentExams, setRecentExams] = useState([]);
  const [activeCampaigns, setActiveCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        // Corrigido: adicionado 'client.' e removido argumentos que o seu client.js não suporta
        const [exams, campaigns, patients] = await Promise.all([
          client.entities.Exam.list(), 
          client.entities.Campaign.filter({ status: "Ativa" }),
          client.entities.Patient.list(),
        ]);

        setStats({ 
          exams: exams.length, 
          campaigns: campaigns.length, 
          patients: patients.length 
        });
        
        // Ordenação manual já que seu client.js é um localStorage simples
        setRecentExams(exams.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).slice(0, 5));
        setActiveCampaigns(campaigns.slice(0, 3));
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Visão geral do sistema financeiro</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Exames Cadastrados" value={stats.exams} subtitle="Total de exames" />
        <StatCard icon={Megaphone} label="Campanhas Ativas" value={stats.campaigns} subtitle="Em andamento" />
        <StatCard icon={Users} label="Pacientes" value={stats.patients} subtitle="Cadastrados" />
        <StatCard icon={Shield} label="Planos" value="4" subtitle="IRB, Plus, Essential, Elite" />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Exams */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Exames Recentes</h2>
          </div>
          {recentExams.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">Nenhum exame cadastrado ainda.</p>
          ) : (
            <div className="space-y-3">
              {recentExams.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{exam.name}</p>
                    <p className="text-xs text-muted-foreground">{exam.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">
                    R$ {exam.price_particular?.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Campaigns */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h2 className="font-semibold text-foreground">Campanhas Ativas</h2>
          </div>
          {activeCampaigns.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">Nenhuma campanha ativa no momento.</p>
          ) : (
            <div className="space-y-3">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.id} className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{campaign.name}</p>
                    <span className="px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-xs font-semibold">
                      {campaign.discount_percent}% OFF
                    </span>
                  </div>
                  {campaign.description && (
                    <p className="text-xs text-muted-foreground mt-1">{campaign.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}