import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  hasMore: boolean;
  totalVisible: number;
  onPrev: () => void;
  onNext: () => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, hasMore, totalVisible, onPrev, onNext }) => {
  return (
    <div className="bg-slate-800/90 px-6 py-3 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
      <span className="text-sm text-slate-400">
        Page {currentPage} • Showing {totalVisible} logs
      </span>
      <div className="flex gap-2">
        <button 
          className="p-2 bg-slate-700/50 hover:bg-slate-700/80 rounded-md text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
          onClick={onPrev} 
          disabled={currentPage === 1}
        >
          <ChevronLeft size={16} />
        </button>
        <button 
          className="p-2 bg-slate-700/50 hover:bg-slate-700/80 rounded-md text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
          onClick={onNext} 
          disabled={!hasMore}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
