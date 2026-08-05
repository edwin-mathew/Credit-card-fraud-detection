import React, { useEffect } from "react";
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
import { AlertTriangle, CheckCircle, ArrowLeft } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

interface ResultsProps {
  results: any;
  onNavigate: (page: string, payload?: any) => void;
}

export default function Results({ results, onNavigate }: ResultsProps) {
  // 🔥 Save results so Dashboard + Analysis can read them later
  useEffect(() => {
    if (results && results.summary) {
      try {
        const json = JSON.stringify(results);
        localStorage.setItem("results", json);        // used by Analysis
        localStorage.setItem("fraud_results", json); // used by Dashboard
        console.log("💾 Stored results in localStorage");
      } catch (e) {
        console.error("Failed to store results:", e);
      }
    }
  }, [results]);

  if (!results || !results.summary) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center bg-[#FFF9F3] p-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          No results available
        </h2>
        <p className="text-slate-500 mb-6">
          Please upload a CSV file to run fraud detection.
        </p>
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-md shadow-blue-500/20 hover:bg-blue-700"
          onClick={() => onNavigate("upload")}
        >
          Go to Upload
        </button>
      </div>
    );
  }

  const { totalRecords, fraudCount, legitCount, fraudRate } = results.summary;
  const rows = results.rows || [];

  const chartData = {
    labels: ["Legit", "Fraud"],
    datasets: [
      {
        label: "Transactions",
        data: [legitCount, fraudCount],
        backgroundColor: ["#16A34A", "#DC2626"],
      },
    ],
  };

  const pieData = {
    labels: ["Legit", "Fraud"],
    datasets: [
      {
        data: [legitCount, fraudCount],
        backgroundColor: ["#22C55E", "#EF4444"],
      },
    ],
  };

  const fraudRatePercent = (fraudRate * 100).toFixed(2);

  return (
    <div className="min-h-full w-full p-6 md:p-10 bg-[#FFF9F3] flex flex-col items-center">
      <div className="w-full max-w-6xl space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-[#240643]">
              Detection Results
            </h2>
            <p className="text-sm md:text-base text-[#5C2B0D]">
              Batch fraud analysis for your uploaded credit card dataset.
            </p>
          </div>
          <button
            onClick={() => onNavigate("upload")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Upload another CSV
          </button>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass p-4 rounded-2xl border border-slate-200 bg-white text-center">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              TOTAL RECORDS
            </p>
            <p className="text-2xl md:text-3xl font-black text-slate-900 mt-1">
              {totalRecords}
            </p>
          </div>
          <div className="glass p-4 rounded-2xl border border-red-200 bg-red-50 text-center">
            <p className="text-xs uppercase tracking-wider text-red-500">
              FRAUD CASES
            </p>
            <p className="text-2xl md:text-3xl font-black text-red-600 mt-1">
              {fraudCount}
            </p>
          </div>
          <div className="glass p-4 rounded-2xl border border-emerald-200 bg-emerald-50 text-center">
            <p className="text-xs uppercase tracking-wider text-emerald-500">
              LEGIT TRANSACTIONS
            </p>
            <p className="text-2xl md:text-3xl font-black text-emerald-700 mt-1">
              {legitCount}
            </p>
          </div>
          <div className="glass p-4 rounded-2xl border border-amber-200 bg-amber-50 text-center">
            <p className="text-xs uppercase tracking-wider text-amber-600">
              FRAUD RATE
            </p>
            <p className="text-2xl md:text-3xl font-black text-amber-700 mt-1">
              {fraudRatePercent}%
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">
                Fraud vs Legit (Count)
              </h3>
            </div>
            <div className="h-64">
              <Bar data={chartData} />
            </div>
          </div>

          <div className="glass p-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">Class Distribution</h3>
            </div>
            <div className="h-64">
              <Pie data={pieData} />
            </div>
            <div className="mt-4 text-xs text-slate-500">
              <p>
                <span className="inline-flex items-center gap-1 text-emerald-600">
                  <CheckCircle className="w-3 h-3" /> Legit
                </span>{" "}
                vs{" "}
                <span className="inline-flex items-center gap-1 text-red-600">
                  <AlertTriangle className="w-3 h-3" /> Fraud
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="glass p-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800">
                Transaction Classification
              </h3>
              <p className="text-xs text-slate-500">
                Showing prediction label for each transaction index.
              </p>
            </div>
            <span className="text-[11px] px-3 py-1 rounded-full bg-slate-100 text-slate-500 font-mono">
              {rows.length} rows
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-500">
                    Index
                  </th>
                  <th className="border-b border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-500">
                    Prediction
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.length > 0 ? (
                  rows.map((row: any, index: number) => (
                    <tr
                      key={index}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="px-3 py-2 font-mono text-slate-700">
                        {row.index}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                            row.prediction === 1
                              ? "bg-red-50 text-red-600 border border-red-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {row.prediction === 1 ? "Fraud" : "Legit"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={2}
                      className="px-3 py-4 text-center text-slate-500"
                    >
                      ⚠ No prediction rows found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              className="text-xs text-blue-600 hover:underline"
              onClick={() => onNavigate("upload")}
            >
              Run another batch →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
