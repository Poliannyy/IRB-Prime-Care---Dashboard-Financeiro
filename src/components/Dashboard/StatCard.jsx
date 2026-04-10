import { Calendar, Users, Percent } from "lucide-react";
import moment from "moment";

const statusStyles = {
  Ativa: "bg-chart-3/10 text-chart-3",
  Pausada: "bg-accent/20 text-accent-foreground",
  Encerrada: "bg-muted text-muted-foreground",
};

export default function CampaignCard({ campaign }) {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-foreground text-lg">{campaign.name}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[campaign.status] || statusStyles.Ativa}`}>
          {campaign.status}
        </span>
      </div>

      {campaign.description && (
        <p className="text-sm text-muted-foreground mb-4">{campaign.description}</p>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Percent className="w-4 h-4 text-primary" />
          <span className="font-semibold text-foreground">{campaign.discount_percent}%</span> off
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4 text-primary" />
          <span className="font-semibold text-foreground">{campaign.participants_count || 0}</span> participantes
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 text-primary" />
          {campaign.end_date ? moment(campaign.end_date).format("DD/MM/YY") : "Sem prazo"}
        </div>
      </div>

      {campaign.target_exams && campaign.target_exams.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground mb-2">Exames incluídos:</p>
          <div className="flex flex-wrap gap-2">
            {campaign.target_exams.map((exam, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-secondary text-xs text-secondary-foreground">
                {exam}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
