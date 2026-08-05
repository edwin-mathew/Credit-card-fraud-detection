import React from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Activity, 
  Zap,
  Info,
  Mail,
  Lightbulb,
  Home
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onLogout }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'simulation', label: 'Simulator', icon: Zap },
    { id: 'upload', label: 'Upload', icon: UploadCloud },
    { id: 'analysis', label: 'Analysis', icon: Activity },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <div className="w-full h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 fixed top-0 left-0 z-50 shadow-sm">
      {/* Logo Section */}
      <div className="flex items-center gap-3 min-w-fit mr-4">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-blue-500 to-emerald-400 bg-clip-text text-transparent hidden md:block">
          NovaDetect
        </span>
      </div>

      {/* Navigation Items - Horizontal Scrollable */}
      <nav className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap text-sm font-medium ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};