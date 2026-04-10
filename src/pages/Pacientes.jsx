import { useState, useEffect, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { Search, Plus, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PatientCard from "../components/pacientes/PatientCard";

const planOptions = ["IRB Particular", "Prime Plus", "Prime Essential", "Prime Elite"];
const journeyOptions = ["Primeiro Contato", "Avaliação", "Tratamento", "Acompanhamento", "Fidelizado"];

export default function Pacientes() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [journeyFilter, setJourneyFilter] = useState("Todos");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", age: "", phone: "", email: "",
    plan: "IRB Particular", journey_stage: "Primeiro Contato", notes: ""
  });

  useEffect(() => {
    loadPatients();
  }, []);

  async function loadPatients() {
    const data = await base44.entities.Patient.list("-created_date", 200);
    setPatients(data);
    setLoading(false);
  }

  const filtered = useMemo(() => {
    return patients.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchJourney = journeyFilter === "Todos" || p.journey_stage === journeyFilter;
      return matchSearch && matchJourney;
    });
  }, [patients, search, journeyFilter]);

  async function handleCreate() {
    await base44.entities.Patient.create({
      name: form.name,
      age: form.age ? parseInt(form.age) : null,
      phone: form.phone || null,
      email: form.email || null,
      plan: form.plan,
      journey_stage: form.journey_stage,
      notes: form.notes || null,
    });
    setDialogOpen(false);
    setForm({ name: "", age: "", phone: "", email: "", plan: "IRB Particular", journey_stage: "Primeiro Contato", notes: "" });
    loadPatients();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Pacientes</h1>
          <p className="text-muted-foreground mt-1">Perfil e jornada dos pacientes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl gap-2 shadow-sm">
              <Plus className="w-4 h-4" /> Novo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg rounded-2xl">
            <DialogHeader>
              <DialogTitle>Cadastrar Paciente</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Nome</Label>
                <Input className="rounded-xl mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Idade</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                </div>
                <div>
                  <Label>Telefone</Label>
                  <Input className="rounded-xl mt-1" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>E-mail</Label>
                <Input className="rounded-xl mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Plano</Label>
                  <Select value={form.plan} onValueChange={(v) => setForm({ ...form, plan: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {planOptions.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Jornada</Label>
                  <Select value={form.journey_stage} onValueChange={(v) => setForm({ ...form, journey_stage: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {journeyOptions.map(j => <SelectItem key={j} value={j}>{j}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Observações</Label>
                <Input className="rounded-xl mt-1" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
              <Button onClick={handleCreate} className="w-full rounded-xl" disabled={!form.name}>
                Cadastrar Paciente
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search & Journey Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input className="pl-10 rounded-xl bg-card" placeholder="Buscar paciente..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Tabs value={journeyFilter} onValueChange={setJourneyFilter}>
        <TabsList className="rounded-xl bg-secondary flex-wrap h-auto">
          <TabsTrigger value="Todos" className="rounded-lg">Todos</TabsTrigger>
          {journeyOptions.map(j => (
            <TabsTrigger key={j} value={j} className="rounded-lg">{j}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <p className="text-sm text-muted-foreground">
        {filtered.length} paciente{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Nenhum paciente encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      )}
    </div>
  );
}