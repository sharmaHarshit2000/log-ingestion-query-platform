import React from 'react';
import { Shield, Eye } from 'lucide-react';

interface LoginProps {
  onLogin: (role: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="fixed inset-0 backdrop-blur-md bg-slate-950/85 z-20 flex flex-col items-center justify-center p-4">
      <div className="bg-slate-800/70 backdrop-blur-md border border-white/10 p-10 rounded-2xl w-full max-w-sm text-center shadow-2xl">
        <h2 className="bg-linear-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent text-3xl font-bold mb-2">Log Ingestor</h2>
        <p className="text-slate-400 mb-8 text-sm">Please select your role to continue</p>
        
        <div className="flex flex-col gap-4">
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-3 p-4 rounded-xl font-medium transition-colors w-full justify-start pl-6 text-base" 
            onClick={() => onLogin('admin')}
          >
            <Shield size={20} className="text-blue-200" />
            <span>Login as <strong>Admin</strong></span>
          </button>
          
          <button 
            className="bg-slate-700 hover:bg-slate-600 border border-slate-600 flex items-center gap-3 text-white p-4 rounded-xl font-medium transition-colors w-full justify-start pl-6 text-base" 
            onClick={() => onLogin('viewer')}
          >
            <Eye size={20} className="text-slate-300" />
            <span>Login as <strong>Viewer</strong></span>
          </button>
        </div>
        
        <div className="mt-8 text-xs text-slate-500 text-left bg-slate-900/50 p-4 rounded-xl">
          <p className="mb-2"><strong className="text-slate-300">Admin:</strong> Full access to all logs including errors</p>
          <p><strong className="text-slate-300">Viewer:</strong> Restricted from viewing Error logs</p>
        </div>
      </div>
    </div>
  );
};
