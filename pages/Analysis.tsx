import React, { useEffect, useState } from "react";
import { ArrowLeft, AlertTriangle, CheckCircle } from "lucide-react";

interface AnalysisProps {
  onNavigate: (page: string, data?: any) => void;
}

const Analysis: React.FC<AnalysisProps> = ({ onNavigate }) => {
  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("results");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.summary && parsed?.rows) {
          setData(parsed);
        }
      }
    } catch (err) {
      console.error("Error loading results:", err);
    }
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FFF9F3] pt-24 p-10 flex flex-col items-center">
        <h2 className="text-xl font-bold text-red-600 mb-3">
          ⚠ No Analysis Available
        </h2>
        <button
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow hover:bg-blue-700"
          onClick={() => onNavigate("upload")}
        >
          Upload CSV to Analyze
        </button>
      </div>
    );
  }

  const { totalRecords, fraudCount, fraudRate } = data.summary;
  const rows = data.rows;

  return (
    <div className="min-h-screen bg-[#FFF9F3] pt-28 px-6">
      {/* Back Button */}
      <button
        onClick={() => onNavigate("dashboard")}
        className="mb-6 text-blue-600 flex items-center gap-2 font-medium"
      >
        <ArrowLeft /> Back to Dashboard
      </button>

      <h1 className="text-4xl font-black text-[#240643] mb-8">
        Detailed Analysis Report
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass p-6 rounded-xl bg-white border shadow-sm">
          <p className="text-sm text-gray-500">Total Transactions</p>
          <p className="text-3xl font-bold text-black">{totalRecords}</p>
        </div>

        <div className="glass p-6 rounded-xl bg-red-50 border border-red-200 shadow-sm">
          <p className="text-sm text-red-600">Frauds Detected</p>
          <p className="text-3xl font-bold text-red-700">{fraudCount}</p>
        </div>

        <div className="glass p-6 rounded-xl bg-amber-50 border border-amber-200 shadow-sm">
          <p className="text-sm text-amber-600">Fraud Rate</p>
          <p className="text-3xl font-bold text-amber-700">
            {(fraudRate * 100).toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="glass p-6 rounded-xl bg-white border shadow-sm">
        <h3 className="font-bold text-lg mb-4">Transaction Classification</h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-center border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Index</th>
                <th className="p-2 border">Prediction</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row: any, i: number) => (
                <tr
                  key={i}
                  className={`border ${
                    row.prediction === 1
                      ? "bg-red-50 text-red-600 font-bold"
                      : "bg-white"
                  }`}
                >
                  <td className="p-2 border font-mono">TXN-{row.index}</td>
                  <td className="p-2 border">
                    {row.prediction === 1 ? (
                      <span className="flex items-center justify-center gap-1">
                        <AlertTriangle size={14} /> FRAUD
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1 text-emerald-600 font-bold">
                        <CheckCircle size={14} /> LEGIT
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-600 mt-4">
          Fraud entries are highlighted in red for quick review.
        </p>
      </div>
    </div>
  );
};

export default Analysis;
