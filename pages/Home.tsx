import React, { useState } from 'react';
import { Reorder } from 'framer-motion';
import { Rocket, LayoutDashboard, Activity, Zap, Shield, ArrowRight, Lock, Brain } from 'lucide-react';
import { Header } from "../components/Header"; // ✅ FIXED named import

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [items, setItems] = useState(['orange', 'purple', 'hero', 'green', 'blue']);

  const renderCard = (id: string) => {
    switch (id) {
      case 'orange':
        return (
          <div
            onClick={() => onNavigate('simulation')}
            className="h-full w-full bg-gradient-to-br from-[#FF6E30] to-[#FF3D00] rounded-[32px] p-8 relative overflow-hidden group cursor-pointer shadow-xl shadow-orange-500/20 transition-transform hover:scale-[1.02]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl md:text-5xl font-black text-[#2D1B0D] tracking-tight mb-2">Start</h3>
                <p className="text-[#5C2B0D] font-medium text-lg">Run Fraud Detection</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors"></div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight className="w-12 h-12 text-white/50" />
            </div>
          </div>
        );
      case 'purple':
        return (
          <div
            onClick={() => onNavigate('dashboard')}
            className="h-full w-full bg-gradient-to-br from-[#D68BF8] to-[#B066FF] rounded-[32px] p-8 relative overflow-hidden group cursor-pointer shadow-xl shadow-purple-500/20 transition-transform hover:scale-[1.02]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl md:text-5xl font-black text-[#2A0D45] tracking-tight mb-2">Stats</h3>
                <p className="text-[#4A1D75] font-medium text-lg">View Live Dashboard</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <LayoutDashboard className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="absolute -right-10 top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        );
      case 'green':
        return (
          <div className="h-full w-full bg-[#022D26] rounded-[32px] p-8 relative overflow-hidden group cursor-default shadow-xl shadow-emerald-900/20">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl md:text-5xl font-black text-[#E2F7F2] tracking-tight mb-2">System</h3>
                <p className="text-[#6BAFA3] font-medium text-lg">Local Node Status</p>
              </div>
              <div className="flex items-center gap-3 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-emerald-100 font-mono font-bold">ONLINE</span>
              </div>
            </div>
            <Activity className="absolute -bottom-4 -right-4 w-40 h-40 text-emerald-900/20" />
          </div>
        );
      case 'blue':
        return (
          <div
            onClick={() => onNavigate('insights')}
            className="h-full w-full bg-[#100A56] rounded-[32px] p-8 relative overflow-hidden group cursor-pointer shadow-xl shadow-blue-900/20 transition-transform hover:scale-[1.02]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-2">Insights</h3>
                <p className="text-indigo-200 font-medium text-lg">AI Recommendations</p>
              </div>
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
                <Zap className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-transparent to-indigo-500/20"></div>
          </div>
        );
      case 'hero':
        return (
          <div className="h-full w-full bg-[#FBF7F1] rounded-[32px] p-8 flex flex-col items-center justify-center text-center border-4 border-[#240643]">
            <Shield className="w-24 h-24 text-[#FF6E30] mb-6" />
            <h1 className="text-6xl md:text-7xl font-black text-[#240643] leading-[0.85] tracking-tighter mb-4">
              THE <br /> INTELLIGENT <br />
              <span className="text-[#FF6E30]">SHIELD</span>
            </h1>
            <p className="text-[#100A56] font-bold text-lg max-w-xs">
              Unsupervised Anomaly Detection for Secure Transactions
            </p>
            <div className="mt-8 flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF6E30]"></span>
              <span className="w-3 h-3 rounded-full bg-[#D68BF8]"></span>
              <span className="w-3 h-3 rounded-full bg-[#022D26]"></span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-full w-full bg-[#FFF9F3] pt-32">

      {/* ⭐ Header stays fixed and visible */}
      <Header onNavigate={onNavigate} />

      <div className="p-4 md:p-8 flex flex-col items-center gap-20 pt-32">

        {/* Cards Section */}
        <Reorder.Group
          axis="y"
          values={items}
          onReorder={setItems}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full auto-rows-[300px] md:auto-rows-[360px]"
        >
          {items.map((item) => (
            <Reorder.Item
              key={item}
              value={item}
              className={`${item === 'hero' ? 'md:row-span-2 lg:col-start-2 lg:row-start-1 lg:row-end-3' : ''} rounded-[32px]`}
              whileDrag={{ scale: 1.05, zIndex: 50 }}
            >
              {renderCard(item)}
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {/* Why NovaDetect */}
        <div className="max-w-7xl w-full space-y-12 pb-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-[#240643] mb-4">Why NovaDetect?</h2>
            <p className="text-xl text-[#5C2B0D] max-w-2xl mx-auto font-medium">
              The only fraud detection system that runs entirely on your device, ensuring maximum privacy.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
