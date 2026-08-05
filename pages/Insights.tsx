import React, { useEffect, useState } from "react";
import { AlertTriangle, Brain, TrendingUp, Shield } from "lucide-react";

export const Insights: React.FC = () => {
  const [fraudRate, setFraudRate] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("results");
    if (stored) {
      const data = JSON.parse(stored);
      const fr = Number((data.summary.fraudRate * 100).toFixed(2));
      setFraudRate(fr);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F3] p-6 md:p-10 pt-40">
      {/* 👆 Increased spacing to avoid overlap with header + status bar */}

      <h1 className="text-3xl md:text-4xl font-black text-[#240643] mt-6">
        AI Fraud Insights
      </h1>

      <p className="text-[#5C2B0D] mb-10">
        Adaptive insights based on your latest uploaded dataset.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Fraud Risk Card */}
        <div className="glass bg-white border p-6 rounded-3xl shadow">
          <AlertTriangle className="w-10 h-10 text-red-600 mb-3" />
          <h2 className="text-xl font-bold text-red-700">Fraud Risk Level</h2>
          <p className="mt-2 text-slate-700">🚨 Suspicious activity detected.</p>
          <p className="mt-3 font-bold text-red-600 text-2xl">{fraudRate}%</p>
        </div>

        {/* AI Suggestion Card */}
        <div className="glass bg-white border p-6 rounded-3xl shadow">
          <Brain className="w-10 h-10 text-blue-600 mb-3" />
          <h2 className="text-xl font-bold text-blue-700">AI Suggestion</h2>
          <p className="mt-2 text-slate-700">
            Improve checks for unusual spending behavior.
          </p>
        </div>

        {/* Model Strength Card */}
        <div className="glass bg-white border p-6 rounded-3xl shadow">
          <TrendingUp className="w-10 h-10 text-green-600 mb-3" />
          <h2 className="text-xl font-bold text-green-700">Model Strength</h2>
          <p className="mt-2 text-slate-700">
            Isolation Forest effectively catches anomalies.
          </p>
          <p className="mt-3 font-bold text-green-600 text-2xl">High Accuracy</p>
        </div>

      </div>

      {/* Security Enhancements Section */}
      <div className="glass bg-white border p-6 rounded-3xl shadow">
        <Shield className="w-10 h-10 text-purple-600 mb-3" />
        <h2 className="text-xl font-bold text-purple-700">
          Security Enhancements
        </h2>

        <ul className="mt-4 space-y-3 text-slate-700">
          <li>🔹 Multi-factor checks for risky locations</li>
          <li>🔹 Monitor spending spikes vs history</li>
          <li>🔹 Alert on repeated failed attempts</li>
          <li>🔹 Real-time cardholder verification</li>
        </ul>
      </div>

    </div>
  );
};
