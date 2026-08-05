import React, { useState } from "react";
import Upload from "./pages/Upload";
import Results from "./pages/Results";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import Dashboard from "./pages/Dashboard";
import { Insights } from "./pages/Insights";
import Simulator from "./pages/Simulation"; // <-- FIXED IMPORT
import { Header } from "./components/Header";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [role, setRole] = useState("Analyst");
  const [predictionData, setPredictionData] = useState<any>(null);

  const handleNavigate = (page: string, data?: any) => {
    if (data) setPredictionData(data);
    setActivePage(page);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F3]">
      <Header
        role={role}
        activePage={activePage}
        onSwitchRole={(r) => setRole(r)}
        onLogout={() => handleNavigate("home")}
        onNavigate={handleNavigate}
      />

      {/* Prevent content behind navbar */}
      <div className="h-[100px]"></div>

      {activePage === "home" && <Home onNavigate={handleNavigate} />}
      {activePage === "upload" && <Upload onNavigate={handleNavigate} />}
      {activePage === "results" && predictionData && (
        <Results results={predictionData} onNavigate={handleNavigate} />
      )}
      {activePage === "dashboard" && <Dashboard onNavigate={handleNavigate} />}
      {activePage === "insights" && <Insights />}
      {activePage === "simulation" && <Simulator />} {/* ✔ FIXED */}
      {activePage === "about" && <About />}
    </div>
  );
}
