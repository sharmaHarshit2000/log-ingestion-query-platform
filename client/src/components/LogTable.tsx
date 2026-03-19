import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Log } from '../types';

interface LogTableProps {
  logs: Log[];
  isLoading: boolean;
  onLogClick: (log: Log) => void;
}

const getLevelBadge = (level: string) => {
  const l = (level || '').toLowerCase();
  const base = "px-3 py-1 rounded-full text-xs font-semibold capitalize inline-block";
  if (l === 'error') return <span className={`${base} bg-red-500/20 text-red-400`}>Error</span>;
  if (l === 'warning' || l === 'warn') return <span className={`${base} bg-amber-500/20 text-amber-400`}>Warning</span>;
  if (l === 'info') return <span className={`${base} bg-blue-500/20 text-blue-400`}>Info</span>;
  if (l === 'success') return <span className={`${base} bg-emerald-500/20 text-emerald-400 border border-emerald-500/10`}>Success</span>;
  return <span className={`${base} bg-slate-500/20 text-slate-300`}>{level}</span>;
};

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  const d = new Date(dateString);
  const ms = String(d.getMilliseconds()).padStart(3, '0');
  return (
    <span>
      {d.toLocaleString()}.<span className="text-slate-400 font-mono text-xs">{ms}</span>
    </span>
  );
};

export const LogTable: React.FC<LogTableProps> = ({ logs, isLoading, onLogClick }) => {
  return (
    <div className="flex-1 rounded-xl overflow-hidden flex flex-col shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)]" style={{ position: 'relative' }}>
      {isLoading && (
        <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center">
          <div className="border-[3px] border-white/10 border-t-blue-500 rounded-full w-6 h-6 animate-spin mb-4"></div>
        </div>
      )}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse whitespace-nowrap" style={{ opacity: isLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
          <thead>
            <tr>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md">Timestamp</th>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md">Level</th>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md" style={{ width: '33%' }}>Message</th>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md">Resource ID</th>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md">Trace ID</th>
              <th className="p-4 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-800/95 sticky top-0 z-10 backdrop-blur-md">More Info</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && !isLoading ? (
              <tr>
                <td colSpan={6} className="text-center p-8 text-slate-500 italic border-b border-slate-800/50">
                  No logs found matching criteria.
                </td>
              </tr>
            ) : (
              logs.map((log, index) => (
                <tr key={log.id || index} className="transition-colors hover:bg-slate-700/50 cursor-pointer group" onClick={() => onLogClick(log)}>
                  <td className="p-3 px-5 text-sm border-b border-slate-800/50 text-slate-200">{formatDate(log.timestamp)}</td>
                  <td className="p-3 px-5 text-sm border-b border-slate-800/50 text-slate-200">{getLevelBadge(log.level)}</td>
                  <td className="p-3 px-5 text-sm border-b border-slate-800/50 text-slate-200">
                    <div className="max-w-48 xl:max-w-xs overflow-hidden text-ellipsis whitespace-nowrap" title={log.message}>
                      {log.message}
                    </div>
                  </td>
                  <td className="p-3 px-5 border-b border-slate-800/50 text-slate-400 font-mono text-xs">{log.resourceId || '-'}</td>
                  <td className="p-3 px-5 border-b border-slate-800/50 text-slate-400 font-mono text-xs">{log.traceId || '-'}</td>
                  <td className="p-3 px-5 text-sm border-b border-slate-800/50 text-slate-200">
                    <span className="text-blue-500 transition-colors flex items-center gap-1 text-xs group-hover:text-blue-400">
                      View details <ArrowRight size={12} />
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
