"use client";

import { useState, useEffect, useCallback } from "react";
import { WeeklyLog } from "@/types";

const STORAGE_KEY = "syllabus-tracker-weekly-logs";

export function useWeeklyLogs() {
  const [logs, setLogs] = useState<WeeklyLog[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setLogs(JSON.parse(stored));
      }
    } catch {
      setLogs([]);
    }
    setIsLoaded(true);
  }, []);

  const persist = useCallback((data: WeeklyLog[]) => {
    setLogs(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const addLog = useCallback(
    (log: Omit<WeeklyLog, "id">) => {
      const newLog: WeeklyLog = { ...log, id: Date.now().toString() };
      persist([newLog, ...logs]);
    },
    [logs, persist]
  );

  const deleteLog = useCallback(
    (id: string) => {
      persist(logs.filter((l) => l.id !== id));
    },
    [logs, persist]
  );

  const getTotalHours = useCallback(() => {
    return logs.reduce((sum, l) => sum + l.hoursStudied, 0);
  }, [logs]);

  const getWeeklyHours = useCallback(() => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);

    return logs
      .filter((l) => new Date(l.date) >= weekStart)
      .reduce((sum, l) => sum + l.hoursStudied, 0);
  }, [logs]);

  return {
    logs,
    isLoaded,
    addLog,
    deleteLog,
    getTotalHours,
    getWeeklyHours,
  };
}
