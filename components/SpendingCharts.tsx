// components/SpendingCharts.tsx
"use client";
import { CategoryTotal } from "@/types";
import { Pie, Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function SpendingCharts({ categoryTotals }: { categoryTotals: CategoryTotal[] }) {
  if (!categoryTotals?.length) return null;
  const labels = categoryTotals.map(c => c.category);
  const data = categoryTotals.map(c => c.total);
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card">
        <h4 className="font-semibold mb-2">By category</h4>
        <Pie data={{ labels, datasets: [{ data }] }} />
      </div>
      <div className="card">
        <h4 className="font-semibold mb-2">Amounts</h4>
        <Bar data={{ labels, datasets: [{ label: "Spending", data }] }} />
      </div>
    </div>
  );
}
