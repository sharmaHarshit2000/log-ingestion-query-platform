import React, { useState, useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { SidebarFilters } from "./components/SidebarFilters";
import { LogTable } from "./components/LogTable";
import { Pagination } from "./components/Pagination";
import { LogModal } from "./components/LogModal";
import { Login } from "./components/Login";
import { Log, QueryParams } from "./types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const App: React.FC = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [filters, setFilters] = useState<Partial<QueryParams>>({
    page: 1,
    limit: 10,
  });
  const [isPolling, setIsPolling] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [role, setRole] = useState<string | null>(
    localStorage.getItem("user_role"),
  );

  const fetchLogs = useCallback(
    async (currentFilters: Partial<QueryParams>, hideLoader = false) => {
      if (!role) return;
      if (!hideLoader) setIsLoading(true);
      try {
        const params = new URLSearchParams();

        Object.entries(currentFilters).forEach(([key, value]) => {
          if (value) {
            if (key === "startTime" || key === "endTime") {
              params.append(key, new Date(value as string).toISOString());
            } else {
              params.append(key, String(value));
            }
          }
        });

        const response = await fetch(`${API_URL}/search?${params.toString()}`, {
          headers: {
            "x-role": role,
          },
        });
        if (response.status === 401) {
          setRole(null);
          localStorage.removeItem("user_role");
          throw new Error("Unauthorized role");
        }

        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        setLogs(data);
      } catch (error) {
        console.error("Failed to fetch logs", error);
        if (!hideLoader) alert("Failed to fetch logs. Is the server running?");
      } finally {
        if (!hideLoader) setIsLoading(false);
      }
    },
    [role],
  );

  useEffect(() => {
    if (role) {
      fetchLogs(filters);
    }
  }, [role]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPolling) {
      interval = setInterval(() => {
        fetchLogs(filters, true);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isPolling, filters, fetchLogs]);

  const handleFilterChange = (newFilters: Partial<QueryParams>) => {
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    const defaultFilters = {
      ...filters,
      page: 1,
      limit: Number(filters.limit || 10),
    };
    setFilters(defaultFilters);
    fetchLogs(defaultFilters);
    if (isPolling) setIsPolling(false);
  };

  const handleClearFilters = () => {
    const clearedFilters = { page: 1, limit: 10 };
    setFilters(clearedFilters);
    fetchLogs(clearedFilters);
  };

  const handlePrevPage = () => {
    if ((filters.page || 1) > 1) {
      const newFilters = { ...filters, page: (filters.page || 1) - 1 };
      setFilters(newFilters);
      fetchLogs(newFilters);
    }
  };

  const handleNextPage = () => {
    const newFilters = { ...filters, page: (filters.page || 1) + 1 };
    setFilters(newFilters);
    fetchLogs(newFilters);
  };

  if (!role) {
    return (
      <Login
        onLogin={(r) => {
          setRole(r);
          localStorage.setItem("user_role", r);
        }}
      />
    );
  }

  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem("user_role");
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen overflow-y-auto lg:overflow-hidden bg-slate-950 text-slate-50 font-sans">
      <SidebarFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />

      <main className="order-1 lg:order-2 flex-1 p-4 lg:p-6 flex flex-col min-h-dvh lg:min-h-0 overflow-hidden min-w-0">
        <Header
          isPolling={isPolling}
          onTogglePolling={setIsPolling}
          onSearch={handleApplyFilters}
          role={role}
          onLogout={handleLogout}
        />

        <LogTable
          logs={logs}
          isLoading={isLoading}
          onLogClick={setSelectedLog}
        />

        <Pagination
          currentPage={filters.page || 1}
          hasMore={logs.length === Number(filters.limit || 10)}
          totalVisible={logs.length}
          onPrev={handlePrevPage}
          onNext={handleNextPage}
        />
      </main>

      <LogModal log={selectedLog} onClose={() => setSelectedLog(null)} />
    </div>
  );
};

export default App;
