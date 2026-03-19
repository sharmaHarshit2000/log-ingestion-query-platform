import React from 'react';
import { Filter } from 'lucide-react';
import { QueryParams } from '../types';

interface SidebarFiltersProps {
  filters: Partial<QueryParams>;
  onFilterChange: (filters: Partial<QueryParams>) => void;
  onApply: () => void;
  onClear: () => void;
}

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({ filters, onFilterChange, onApply, onClear }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply();
  };

  return (
    <aside className="order-2 lg:order-1 w-full lg:w-80 p-5 lg:p-6 flex flex-col gap-5 overflow-y-auto border-t lg:border border-white/10 lg:bg-slate-800/70 lg:backdrop-blur-md lg:rounded-xl lg:m-6 lg:mr-0 shrink-0 custom-scrollbar">
      <h2 className="text-lg font-semibold text-slate-50 flex items-center gap-2 mb-2">
        <Filter size={20} />
        Filters
      </h2>
      
      <form className="flex flex-col gap-3 lg:gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">Message (Full Text / Regex)</label>
          <input 
            type="text" 
            name="message" 
            className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full transition-all focus:outline-none focus:ring-1 focus:border-blue-500" 
            placeholder="e.g. Failed to connect..." 
            value={filters.message || ''}
            onChange={handleChange}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-3 lg:gap-4">
          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-xs font-semibold text-slate-400">Level</label>
            <select name="level" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full transition-all focus:outline-none focus:ring-1 focus:border-blue-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-size-[1em] bg-position-[right_0.5rem_center] bg-no-repeat pr-8" value={filters.level || ''} onChange={handleChange}>
              <option value="">All</option>
              <option value="info">Info</option>
              <option value="error">Error</option>
              <option value="warning">Warning</option>
              <option value="success">Success</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-xs font-semibold text-slate-400">Resource ID</label>
            <input type="text" name="resourceId" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" placeholder="server-1234" value={filters.resourceId || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">Trace ID</label>
          <input type="text" name="traceId" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" placeholder="abc-xyz-123" value={filters.traceId || ''} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-3 lg:gap-4">
          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-xs font-semibold text-slate-400">Span ID</label>
            <input type="text" name="spanId" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" placeholder="span-456" value={filters.spanId || ''} onChange={handleChange} />
          </div>
          <div className="flex flex-col gap-1.5 mb-1">
            <label className="text-xs font-semibold text-slate-400">Commit</label>
            <input type="text" name="commit" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" placeholder="5e5342f" value={filters.commit || ''} onChange={handleChange} />
          </div>
        </div>
        
        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">Parent Resource ID</label>
          <input type="text" name="parentResourceId" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" placeholder="server-0987" value={filters.parentResourceId || ''} onChange={handleChange} />
        </div>

        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">Logs per Page</label>
          <select name="limit" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-size-[1em] bg-position-[right_0.5rem_center] bg-no-repeat pr-8" value={filters.limit || 10} onChange={handleChange}>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>

        <div className="h-px bg-slate-700 my-2 lg:col-span-full"></div>
        <h3 className="text-sm font-semibold text-slate-300 lg:col-span-full">Date Range</h3>
        
        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">Start Time</label>
          <input type="datetime-local" step="1" name="startTime" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" value={filters.startTime || ''} onChange={handleChange} />
        </div>
        <div className="flex flex-col gap-1.5 mb-1">
          <label className="text-xs font-semibold text-slate-400">End Time</label>
          <input type="datetime-local" step="1" name="endTime" className="bg-slate-900 border border-slate-700 text-slate-50 px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:border-blue-500" value={filters.endTime || ''} onChange={handleChange} />
        </div>
        
        <div className="flex gap-3 mt-4 lg:col-span-full">
          <button type="button" className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm" onClick={onClear}>Clear</button>
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm">Apply</button>
        </div>
      </form>
    </aside>
  );
};
