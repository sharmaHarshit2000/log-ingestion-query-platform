import React from 'react';
import { FileText, X } from 'lucide-react';
import { Log } from '../types';

interface LogModalProps {
  log: Log | null;
  onClose: () => void;
}

export const LogModal: React.FC<LogModalProps> = ({ log, onClose }) => {
  if (!log) return null;

  return (
    <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${log ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={onClose}>
      <div className={`bg-slate-800 border border-slate-700 w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden transition-transform duration-300 ${log ? 'scale-100' : 'scale-95'}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b border-slate-700 bg-slate-800/50">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <FileText size={20} />
            Log Details
          </h3>
          <button className="bg-transparent border-none text-slate-400 cursor-pointer transition-colors hover:text-white" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <pre className="bg-slate-950 p-4 rounded-lg font-mono text-sm text-emerald-400 overflow-x-auto">
            {JSON.stringify(log, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
