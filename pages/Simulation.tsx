import React from "react";
import { Wrench } from "lucide-react";

export default function Simulator() {
  return (
    <div className="min-h-screen bg-[#FFF9F3] flex flex-col items-center justify-center pt-24">
      <Wrench className="w-20 h-20 text-blue-600 mb-6" />
      <h1 className="text-4xl font-black text-[#240643]">Coming Soon</h1>
      <p className="text-[#5C2B0D] mt-2 text-lg">
        The Fraud Simulation Engine is under development 🛠️
      </p>

      <div className="mt-6 text-sm text-slate-500 bg-white p-3 rounded-2xl border shadow-sm">
        Stay tuned for live anomaly sandbox and model tuning features 🚀
      </div>
    </div>
  );
}
