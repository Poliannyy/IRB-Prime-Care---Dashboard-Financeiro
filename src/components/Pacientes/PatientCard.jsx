import { User, Phone, Mail, Shield, MapPin } from "lucide-react";

const journeyColors = {
  "Primeiro Contato": "bg-chart-1/10 text-chart-1",
  "Avaliação": "bg-accent/20 text-accent-foreground",
  "Tratamento": "bg-chart-3/10 text-chart-3",
  "Acompanhamento": "bg-chart-4/10 text-chart-4",
  "Fidelizado": "bg-primary/10 text-primary",
};

export default function PatientCard({ patient }) {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <User className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-semibold text-foreground">{patient.name}</h3>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${journeyColors[patient.journey_stage] || "bg-secondary text-secondary-foreground"}`}>
              {patient.journey_stage || "Primeiro Contato"}
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            {patient.age && (
              <p className="text-sm text-muted-foreground">{patient.age} anos</p>
            )}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-3.5 h-3.5" />
              <span className="font-medium text-foreground">{patient.plan}</span>
            </div>
            {patient.phone && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-3.5 h-3.5" />
                {patient.phone}
              </div>
            )}
            {patient.email && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-3.5 h-3.5" />
                {patient.email}
              </div>
            )}
          </div>

          {patient.notes && (
            <div className="mt-3 p-3 rounded-xl bg-secondary/50">
              <p className="text-xs text-muted-foreground">{patient.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
