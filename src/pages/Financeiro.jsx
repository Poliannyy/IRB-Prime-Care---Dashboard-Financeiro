import { useState, useEffect, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { Search, Plus, DollarSign, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import ExamCard from "../components/financeiro/ExamCard";

const categories = ["Todos", "Laboratorial", "Imagem", "Cardiologia", "Oftalmologia", "Ortopedia", "Dermatologia", "Ginecologia", "Urologia", "Outros"];

export default function Financeiro() {
  const [exams, setExams] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", category: "Laboratorial", description: "",
    price_particular: "", price_prime_plus: "", price_prime_essential: "", price_prime_elite: ""
  });

  useEffect(() => {
    loadExams();
  }, []);

  async function loadExams() {
    const data = await base44.entities.Exam.list("-created_date", 200);
    setExams(data);
    setLoading(false);
  }

  const filtered = useMemo(() => {
    return exams.filter((e) => {
      const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "Todos" || e.category === category;
      return matchSearch && matchCategory;
    });
  }, [exams, search, category]);

  async function handleCreate() {
    const data = {
      name: form.name,
      category: form.category,
      description: form.description,
      price_particular: parseFloat(form.price_particular) || 0,
      price_prime_plus: form.price_prime_plus ? parseFloat(form.price_prime_plus) : null,
      price_prime_essential: form.price_prime_essential ? parseFloat(form.price_prime_essential) : null,
      price_prime_elite: form.price_prime_elite ? parseFloat(form.price_prime_elite) : null,
    };
    await base44.entities.Exam.create(data);
    setDialogOpen(false);
    setForm({ name: "", category: "Laboratorial", description: "", price_particular: "", price_prime_plus: "", price_prime_essential: "", price_prime_elite: "" });
    loadExams();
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Financeiro</h1>
          <p className="text-muted-foreground mt-1">Tabela de valores de exames e serviços</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl gap-2 shadow-sm">
              <Plus className="w-4 h-4" /> Novo Exame
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg rounded-2xl">
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Exame</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Nome do Exame</Label>
                <Input className="rounded-xl mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Hemograma Completo" />
              </div>
              <div>
                <Label>Categoria</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="rounded-xl mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c !== "Todos").map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Descrição (opcional)</Label>
                <Input className="rounded-xl mt-1" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>IRB Particular (R$)</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.price_particular} onChange={(e) => setForm({ ...form, price_particular: e.target.value })} />
                </div>
                <div>
                  <Label>Prime Plus (R$)</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.price_prime_plus} onChange={(e) => setForm({ ...form, price_prime_plus: e.target.value })} />
                </div>
                <div>
                  <Label>Prime Essential (R$)</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.price_prime_essential} onChange={(e) => setForm({ ...form, price_prime_essential: e.target.value })} />
                </div>
                <div>
                  <Label>Prime Elite (R$)</Label>
                  <Input className="rounded-xl mt-1" type="number" value={form.price_prime_elite} onChange={(e) => setForm({ ...form, price_prime_elite: e.target.value })} />
                </div>
              </div>
              <Button onClick={handleCreate} className="w-full rounded-xl" disabled={!form.name || !form.price_particular}>
                Cadastrar Exame
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-10 rounded-xl bg-card border-border"
            placeholder="Buscar exame..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-48 rounded-xl bg-card">
            <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length} exame{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Exam Cards */}
      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <DollarSign className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Nenhum exame encontrado</p>
          <p className="text-sm text-muted-foreground/70 mt-1">Tente ajustar os filtros ou cadastre um novo exame</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      )}
    </div>
  );
}