import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Activity,
  Shield,
  CreditCard,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [fraudCount, setFraudCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [fraudRate, setFraudRate] = useState(0);
  const [recentAlerts, setRecentAlerts] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("fraud_results"); // ✅ corrected key
    if (stored) {
      const data = JSON.parse(stored);

      if (data.summary && data.rows) {
        const { summary, rows } = data;
        setTotal(summary.totalRecords);
        setFraudCount(summary.fraudCount);
        setFraudRate(Number((summary.fraudRate * 100).toFixed(2)));

        const flagged = rows.filter((r: any) => r.prediction === 1).slice(0, 5);
        setRecentAlerts(flagged);
      }
    }
  }, []);

  const barData = {
    labels: ["Legit", "Fraud"],
    datasets: [
      {
        label: "Transaction Count",
        data: [total - fraudCount, fraudCount],
        backgroundColor: ["#22C55E", "#EF4444"],
      },
    ],
  };

  const pieData = {
    labels: ["Legit", "Fraud"],
    datasets: [
      {
        data: [total - fraudCount, fraudCount],
        backgroundColor: ["#16A34A", "#DC2626"],
      },
    ],
  };

  return (
    <div className="min-h-full w-full bg-[#FFF9F3] pt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-[#240643]">
            Dashboard
          </h1>
          <p className="text-[#5C2B0D]">
            Latest fraud insights from your last uploaded dataset
          </p>
        </div>

        <button
          onClick={() => onNavigate("upload")}
          className="px-5 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 shadow-md shadow-blue-600/20"
        >
          + New Analysis
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="glass p-6 rounded-3xl border border-emerald-100 bg-emerald-50">
          <p className="text-xs text-emerald-500 tracking-wider font-medium">
            TOTAL TRANSACTIONS
          </p>
          <p className="text-3xl font-black text-emerald-700 mt-1">{total}</p>
          <CreditCard className="w-8 h-8 text-emerald-500 mt-4" />
        </div>

        <div className="glass p-6 rounded-3xl border border-red-100 bg-red-50">
          <p className="text-xs text-red-500 tracking-wider font-medium">
            FRAUD DETECTED
          </p>
          <p className="text-3xl font-black text-red-600 mt-1">{fraudCount}</p>
          <AlertTriangle className="w-8 h-8 text-red-500 mt-4" />
        </div>

        <div className="glass p-6 rounded-3xl border border-yellow-100 bg-yellow-50">
          <p className="text-xs text-yellow-600 tracking-wider font-medium">
            FRAUD RATE
          </p>
          <p className="text-3xl font-black text-yellow-700 mt-1">
            {fraudRate}%
          </p>
          <Activity className="w-8 h-8 text-yellow-600 mt-4" />
        </div>

        <div className="glass p-6 rounded-3xl border border-blue-100 bg-blue-50">
          <p className="text-xs text-blue-600 tracking-wider font-medium">
            SYSTEM STATUS
          </p>
          <p className="text-3xl font-black text-blue-700 mt-1">✔ OK</p>
          <Shield className="w-8 h-8 text-blue-600 mt-4" />
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="glass p-6 rounded-3xl border border-slate-200 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">Fraud vs Legit</h3>
            <BarChart3 className="w-5 h-5 text-slate-500" />
          </div>
          <Bar data={barData} />
        </div>

        <div className="glass p-6 rounded-3xl border border-slate-200 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">Class Proportion</h3>
          </div>
          <Pie data={pieData} />
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="glass p-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex justify-between mb-4">
          <h3 className="font-bold text-slate-800">Recent High-Risk Cases</h3>
          <Clock className="w-5 h-5 text-slate-500" />
        </div>

        {recentAlerts.length === 0 ? (
          <p className="text-sm text-slate-500">No flagged transactions yet.</p>
        ) : (
          <ul className="space-y-3">
            {recentAlerts.map((row, i) => (
              <li
                key={i}
                className="flex justify-between p-3 bg-red-50 border border-red-200 rounded-xl"
              >
                <p className="font-mono text-red-700">
                  TXN-{String(row.index).padStart(6, "0")}
                </p>
                <p className="text-sm font-semibold text-red-600">
                  🚨 FRAUD Detected
                </p>
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={() => onNavigate("results")}
          className="mt-4 text-blue-600 hover:underline flex items-center gap-1 text-sm"
        >
          View full report <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
