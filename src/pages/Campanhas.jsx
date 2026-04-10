import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Plus, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CampaignCard from "../components/campanhas/CampaignCard";

export default function Campanhas() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [tab, setTab] = useState("Ativa");
  const [form, setForm] = useState({
    name: "", description: "", discount_percent: "", status: "Ativa",
    start_date: "", end_date: "",
  });

  useEffect(() => {
    loadCampaigns();
  }, []);

  async function loadCampaigns() {
    const data = await base44.entities.Campaign.list("-created_date", 100);
    setCampaigns(data);
    setLoading(false);
  }

  async function handleCreate() {
    await base44.entities.Campaign.create({
      name: form.name,
      description: form.description,
      discount_percent: parseFloat(form.discount_percent) || 0,
      status: form.status,
      start_date: form.start_date || null,
      end_date: form.end_date || null,
      participants_count: 0,
    });
    setDialogOpen(false);
    setForm({ name: "", description: "", discount_percent: "", status: "Ativa", start_date: "", end_date: "" });
    loadCampaigns();
  }

  const filtered = campaigns.filter(c => {
    if (tab === "Todas") return true;
    return c.status === tab;
  });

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
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Campanhas</h1>
          <p className="text-muted-foreground mt-1">Gerencie promoções e descontos</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl gap-2 shadow-sm">
              <Plus className="w-4 h-4" /> Nova Campanha
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg rounded-2xl">
            <DialogHeader>
              <DialogTitle>Criar Nova Campanha</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Nome da Campanha</Label>
                <Input className="rounded-xl mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Promoção de Inverno" />
              </div>
              <div>
                <Label>Descrição</Label>
                <Input className="rounded-xl mt-1" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Desconto (%)</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.discount_percent} onChange={(e) => setForm({ ...form, discount_percent: e.target.value })} />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                    <SelectTrigger className="rounded-xl mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ativa">Ativa</SelectItem>
                      <SelectItem value="Pausada">Pausada</SelectItem>
                      <SelectItem value="Encerrada">Encerrada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Data Início</Label>
                  <Input className="rounded-xl mt-1" type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
                </div>
                <div>
                  <Label>Data Fim</Label>
                  <Input className="rounded-xl mt-1" type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
                </div>
              </div>
              <Button onClick={handleCreate} className="w-full rounded-xl" disabled={!form.name || !form.discount_percent}>
                Criar Campanha
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="rounded-xl bg-secondary">
          <TabsTrigger value="Ativa" className="rounded-lg">Ativas</TabsTrigger>
          <TabsTrigger value="Pausada" className="rounded-lg">Pausadas</TabsTrigger>
          <TabsTrigger value="Encerrada" className="rounded-lg">Encerradas</TabsTrigger>
          <TabsTrigger value="Todas" className="rounded-lg">Todas</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Campaign List */}
      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <Megaphone className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Nenhuma campanha encontrada</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
}