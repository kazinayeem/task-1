import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  Title,
} from "chart.js";
import type { ScriptableContext } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  Title
);

const TrendUpIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
    />
  </svg>
);

const ChartBarIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  </svg>
);

const LightningIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

export default function SalesChart({
  totalSales,
}: {
  totalSales: { day: string; totalSale: number }[];
}) {
  const labels = totalSales.map((s) => s.day);
  const salesData = totalSales.map((s) => s.totalSale);

 
  const maxSale = Math.max(...salesData, 0);
  const minSale = Math.min(...salesData, 0);
  const totalSale = salesData.reduce((a, b) => a + b, 0);
  const avgSale =
    salesData.length > 0 ? Math.round(totalSale / salesData.length) : 0;

  const data = {
    labels,
    datasets: [
      {
        label: "Revenue",
        data: salesData,
        borderColor: "#4F46E5", 
        backgroundColor: (context: ScriptableContext<"line">) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, "rgba(79, 70, 229, 0.2)");
          gradient.addColorStop(1, "rgba(79, 70, 229, 0.0)");
          return gradient;
        },
        fill: true,
        borderWidth: 2,
        tension: 0.35, 
        pointRadius: 4,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#4F46E5",
        pointBorderWidth: 2,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "#4F46E5",
        pointHoverBorderColor: "#ffffff",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1e293b",
        titleColor: "#f8fafc",
        bodyColor: "#f8fafc",
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          title: (items: any[]) => `Date: ${items[0].label}`,
          label: (context: any) =>
            `Revenue: $${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          font: { size: 11 },
          color: "#64748b",
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: {
          color: "#f1f5f9",
          borderDash: [4, 4],
        },
        ticks: {
          font: { size: 11 },
          color: "#64748b",
          callback: (value: any) =>
            `$${value >= 1000 ? (value / 1000).toFixed(1) + "k" : value}`,
          padding: 10,
        },
      },
    },
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <TrendUpIcon />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Sales Trends</h2>
            <p className="text-xs text-gray-500 font-medium">
              Daily revenue performance
            </p>
          </div>
        </div>
      </div>

      
      <div className="p-6">
        {totalSales.length > 0 ? (
          <>
           
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                title="Total Revenue"
                value={`$${totalSale.toLocaleString()}`}
                icon={<WalletIcon />}
                colorClass="bg-blue-50 text-blue-600"
              />
              <StatCard
                title="Average Daily"
                value={`$${avgSale.toLocaleString()}`}
                icon={<ChartBarIcon />}
                colorClass="bg-emerald-50 text-emerald-600"
              />
              <StatCard
                title="Peak Revenue"
                value={`$${maxSale.toLocaleString()}`}
                icon={<LightningIcon />}
                colorClass="bg-amber-50 text-amber-600"
              />
              <StatCard
                title="Lowest Day"
                value={`$${minSale.toLocaleString()}`}
                icon={<TrendUpIcon />} 
                colorClass="bg-slate-50 text-slate-600"
              />
            </div>

            {/* Chart Area */}
            <div className="w-full h-[300px] md:h-[400px] relative">
              <Line data={data} options={options} />
            </div>
          </>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <ChartBarIcon />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">
              No data available
            </h3>
            <p className="text-xs text-gray-500 mt-1 max-w-[200px]">
              There are no sales records for the selected date range.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


function StatCard({
  title,
  value,
  icon,
  colorClass,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  colorClass: string;
}) {
  return (
    <div className="flex flex-col p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${colorClass}`}
      >
        {icon}
      </div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {title}
      </p>
      <h3 className="text-lg md:text-xl font-bold text-gray-800 mt-1 truncate">
        {value}
      </h3>
    </div>
  );
}
