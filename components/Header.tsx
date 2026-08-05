import React from "react";
import {
  Home,
  LayoutDashboard,
  BrainCircuit,
  Lightbulb,
  Info,
  Rocket,
  LockKeyhole,
} from "lucide-react";

interface HeaderProps {
  role: string;
  onSwitchRole: (r: string) => void;
  onLogout: () => void;
  onNavigate: (p: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSwitchRole,
  onLogout,
  onNavigate,
}) => {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <div
        className="text-xl font-extrabold bg-gradient-to-r from-[#7C3AED] to-[#5A2BB8] text-transparent bg-clip-text cursor-pointer"
        onClick={() => onNavigate("home")}
      >
        NovaDetect
      </div>

      {/* Navigation */}
      <div className="flex gap-8 text-sm font-semibold text-gray-700">
        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("home")}>
          <Home size={18} /> Home
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("dashboard")}>
          <LayoutDashboard size={18} /> Dashboard
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("simulation")}>
          <Rocket size={18} /> Simulator
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("upload")}>
          <LockKeyhole size={18} /> Upload
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("analysis")}>
          <BrainCircuit size={18} /> Analysis
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("insights")}>
          <Lightbulb size={18} /> Insights
        </button>

        <button className="hover:text-black flex items-center gap-1" onClick={() => onNavigate("about")}>
          <Info size={18} /> About
        </button>

        {/* Coming soon */}
        <button disabled className="opacity-50 cursor-not-allowed flex items-center gap-1">
          Contact
        </button>
      </div>
    </div>
  );
};
