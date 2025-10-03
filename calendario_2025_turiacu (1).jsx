import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const holidays = [
  { date: "01/01", name: "Confraternização Universal (feriado nacional)" },
  { date: "08/03", name: "Dia Internacional da Mulher" },
  { date: "21/04", name: "Tiradentes (feriado nacional)" },
  { date: "01/05", name: "Dia do Trabalhador (feriado nacional)" },
  { date: "12/05", name: "Dia do Enfermeiro" },
  { date: "30/06", name: "Dia do Evangélico do Maranhão (feriado estadual)" },
  { date: "07/09", name: "Independência do Brasil (feriado nacional)" },
  { date: "12/10", name: "Nossa Senhora Aparecida (feriado nacional)" },
  { date: "15/10", name: "Dia do Professor" },
  { date: "28/10", name: "Dia do Servidor Público" },
  { date: "02/11", name: "Finados (feriado nacional)" },
  { date: "15/11", name: "Proclamação da República (feriado nacional)" },
  { date: "08/12", name: "Dia de Nossa Senhora da Conceição (feriado em Turiaçu)" },
  { date: "25/12", name: "Natal (feriado nacional)" }
];

export default function Calendar2025() {
  const [search, setSearch] = useState("");
  const filtered = holidays.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.date.includes(search)
  );

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-orange-500">
        Calendário 2025 - <span className="text-white">EQUIPE FIRST TAKE</span>
      </h1>

      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="Buscar por data ou nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded-lg border border-orange-500 bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((holiday, index) => (
          <Card key={index} className="bg-gray-900 border border-orange-500 text-white rounded-2xl shadow-lg">
            <CardContent className="p-4">
              <p className="text-lg font-semibold text-orange-400">{holiday.date}</p>
              <p className="text-base">{holiday.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
