"use client";

interface StatsCardsProps {
  total: number;
  newThisWeek: number;
  byStatus: Record<string, number>;
}

interface StatCardData {
  label: string;
  value: number;
  color: string;
}

export function StatsCards({ total, newThisWeek, byStatus }: StatsCardsProps) {
  const cards: StatCardData[] = [
    { label: "Total Leads", value: total, color: "border-l-blue-500" },
    { label: "New This Week", value: newThisWeek, color: "border-l-indigo-500" },
    { label: "Contacted", value: byStatus["contacted"] ?? 0, color: "border-l-amber-500" },
    { label: "Qualified", value: byStatus["qualified"] ?? 0, color: "border-l-green-500" },
    { label: "Converted", value: byStatus["converted"] ?? 0, color: "border-l-emerald-500" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-lg border border-gray-200 border-l-4 bg-white p-5 shadow-sm ${card.color}`}
        >
          <p className="text-sm font-medium text-gray-500">{card.label}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
