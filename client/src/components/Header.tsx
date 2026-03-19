import React from 'react';
import { Activity, RefreshCw, LogOut } from 'lucide-react';

interface HeaderProps {
  isPolling: boolean;
  onTogglePolling: (polling: boolean) => void;
  onSearch: () => void;
  role: string | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isPolling, onTogglePolling, onSearch, role, onLogout }) => {
  return (
    <header className="flex flex-col md:flex-row justify-between md:items-center p-4 md:px-6 md:py-4 z-50 border-b border-white/10 bg-slate-800/70 backdrop-blur-md rounded-xl mb-4 gap-4">
      <div className="flex items-center gap-3 text-2xl font-bold">
        <Activity className="text-blue-500" size={24} />
        <h1 className="bg-linear-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">Log Ingestor & Query</h1>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 md:gap-4 md:justify-end">
        {role && (
          <div className="flex items-center gap-4 md:pr-4 md:border-r border-white/10 w-full md:w-auto justify-between md:justify-start mb-2 md:mb-0">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Role: <span className={role === 'admin' ? 'text-amber-500 ml-1' : 'text-sky-400 ml-1'}>{role}</span>
            </span>
            <button className="p-2 bg-slate-700/50 hover:bg-slate-700/80 rounded-md text-white transition-colors flex items-center justify-center" onClick={onLogout} title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            {isPolling && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isPolling ? 'bg-emerald-500' : 'bg-slate-500'}`}></span>
          </div>
          <span className="text-sm font-medium text-slate-300">Live Polling</span>
          
          <label className="relative inline-flex items-center cursor-pointer ml-2">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={isPolling} 
              onChange={(e) => onTogglePolling(e.target.checked)} 
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <button className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm ml-2" onClick={onSearch}>
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>
    </header>
  );
};
