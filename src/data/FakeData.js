export const exams = [
  { id: 1, name: "Hemograma", price: 50 },
  { id: 2, name: "Raio-X", price: 120 }
];

export const patients = [
  { id: 1, name: "Maria Silva" },
  { id: 2, name: "João Souza" }
];

export const campaigns = [
  {
    id: 1,
    name: "Promoção Check-up",
    status: "Ativa",
    discount_percent: 20,
    participants_count: 15,
    end_date: "2026-05-01",
    target_exams: ["Hemograma", "Raio-X"]
  }
];
