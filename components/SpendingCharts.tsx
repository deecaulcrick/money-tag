// components/SpendingCharts.tsx
"use client";
import { CategoryTotal } from "@/types";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

type Props = { categoryTotals: CategoryTotal[] };

export default function SpendingCharts({ categoryTotals }: Props) {
  if (!categoryTotals?.length) return null;

  const labels = categoryTotals.map((c) => c.category);
  const amounts = categoryTotals.map((c) => c.total);

  const pieData = { labels, datasets: [{ data: amounts }] };
  const barData = { labels, datasets: [{ label: "Spending", data: amounts }] };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card">
        <h4 className="font-semibold mb-2">Spending by Category</h4>
        <Pie data={pieData} />
      </div>
      <div className="card">
        <h4 className="font-semibold mb-2">Spending (bar)</h4>
        <Bar data={barData} />
      </div>
    </div>
  );
}
