import React, { useState } from "react";
import { sendToBackend } from "../services/mlService";
import { UploadCloud, Database, AlertTriangle, CheckCircle } from "lucide-react";

export default function Upload({ onNavigate }: any) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a CSV file!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await sendToBackend(file);

      console.log("Prediction Response:", results);

      // 🔥 Save results so Dashboard + Analysis can read
      localStorage.setItem("fraud_results", JSON.stringify(results));

      alert("Upload successful ✔");

      // Navigate → results page with data
      onNavigate("results", results);

    } catch (err: any) {
      console.error("Upload Error:", err);
      setError("Upload failed. Please check backend and CSV format.");
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F3] p-6 md:p-10 pt-[150px] flex flex-col items-center">
      <div className="w-full max-w-6xl space-y-8 animate-fade-in">

        {/* Title */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-black text-[#240643]">
            Dataset Management
          </h2>
          <p className="text-[#5C2B0D] max-w-2xl">
            Upload the Kaggle{" "}
            <code className="font-mono bg-amber-100 px-1 rounded">
              creditcard.csv
            </code>{" "}
            file to run fraud detection using your trained NovaDetect model.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Upload Card */}
          <div className="glass rounded-3xl border-2 border-dashed border-[#E8E2D9] bg-white p-8 flex flex-col items-center justify-center text-center shadow-sm hover:border-[#FF6E30] transition-colors">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 border border-blue-100">
              <UploadCloud className="w-10 h-10 text-blue-600" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Drag & Drop Dataset
            </h3>
            <p className="text-slate-500 mb-6">
              Expecting Kaggle{" "}
              <code className="font-mono bg-slate-100 px-1 rounded">
                creditcard.csv
              </code>
              . Only <span className="font-semibold">CSV</span> files are supported.
            </p>

            {/* File input */}
            <input
              type="file"
              accept=".csv"
              id="file-upload"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <label
              htmlFor="file-upload"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer transition-colors shadow-md shadow-blue-500/20"
            >
              Select CSV File
            </label>

            {file && (
              <p className="mt-4 text-sm text-slate-600">
                Selected:{" "}
                <span className="font-mono text-blue-700">{file.name}</span>
              </p>
            )}

            <button
              onClick={handleUpload}
              disabled={loading || !file}
              className="mt-6 w-full md:w-auto px-8 py-3 rounded-xl font-bold text-white bg-[#FF6E30] hover:bg-[#FF3D00] shadow-lg shadow-[#FF6E30]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Analyzing..." : "Upload & Analyze"}
            </button>

            {error && (
              <p className="mt-4 text-sm text-red-600 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {error}
              </p>
            )}
          </div>

          {/* Side Info Card */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-800">
                <Database className="w-5 h-5 text-slate-500" />
                Dataset Requirements
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• File format: <span className="font-mono">.csv</span></li>
                <li>• Must contain: <code className="font-mono">Time, V1..V28, Amount</code></li>
                <li>• Large files may take a few seconds.</li>
              </ul>
            </div>

            <div className="glass p-6 rounded-3xl border border-emerald-200 bg-emerald-50/70 flex gap-3 items-start">
              <CheckCircle className="w-6 h-6 text-emerald-600 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-800 text-sm mb-1">
                  Model Connected
                </h4>
                <p className="text-xs text-emerald-700">
                  Backend predicts Fraud / Legit directly on your machine.
                </p>
              </div>
            </div>

            <div className="glass p-4 rounded-2xl border border-amber-100 bg-amber-50/70 text-xs text-amber-800">
              ⚠ Ensure FastAPI running on{" "}
              <code className="font-mono">http://localhost:8000</code>.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
