import React from 'react';
import { Shield, Lock, Zap, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
          About NovaDetect
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Pioneering locally-executed, unsupervised machine learning for next-generation financial security.
        </p>
      </div>

      {/* Mission Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-2xl border border-slate-200 bg-white">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <Zap className="text-blue-600" />
            What is NovaDetect?
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NovaDetect is an advanced <strong>Credit Card Fraud Detection System</strong> designed to operate entirely offline. Unlike traditional rule-based systems, NovaDetect utilizes <strong>Unsupervised Learning algorithms</strong> (specifically Isolation Forest and Autoencoders) to identify anomalies in high-dimensional transaction data without needing pre-labeled examples of fraud.
          </p>
          <p className="text-slate-600 leading-relaxed">
            It allows financial analysts to upload Kaggle datasets, visualize data distributions, and simulate transactions in real-time, all within a secure, local environment developed in VS Code.
          </p>
        </div>

        <div className="glass p-8 rounded-2xl border border-slate-200 bg-white">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <Shield className="text-emerald-500" />
            Why You Need It
          </h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="mt-1 min-w-[20px]"><Lock className="w-5 h-5 text-blue-600" /></div>
              <div>
                <h4 className="text-slate-800 font-bold">Data Privacy First</h4>
                <p className="text-sm text-slate-500">Your sensitive financial data never leaves your machine. Processing happens locally using Python and React.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 min-w-[20px]"><Zap className="w-5 h-5 text-blue-600" /></div>
              <div>
                <h4 className="text-slate-800 font-bold">Zero-Day Fraud Detection</h4>
                <p className="text-sm text-slate-500">Detects new, previously unseen fraud patterns that traditional rule-based engines miss.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 min-w-[20px]"><Globe className="w-5 h-5 text-purple-500" /></div>
              <div>
                <h4 className="text-slate-800 font-bold">Offline Capability</h4>
                <p className="text-sm text-slate-500">Full functionality without an internet connection, ensuring reliability in air-gapped environments.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-slate-200">
        <p className="text-slate-400">
          Developed with <span className="text-red-500">♥</span> in VS Code using Kaggle Datasets.
        </p>
      </div>
    </div>
  );
};