"use client";

import { useState } from "react";
import { useWeeklyLogs } from "@/hooks/useWeeklyLogs";

const SUBJECT_OPTIONS = [
  "Polity",
  "History",
  "Geography",
  "Economy",
  "Environment",
  "Science & Tech",
  "Ethics",
  "Essay",
  "MP Specific",
];

export default function LogsPage() {
  const { logs, isLoaded, addLog, deleteLog, getTotalHours, getWeeklyHours } = useWeeklyLogs();

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [topic, setTopic] = useState("");
  const [hours, setHours] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !hours) return;
    addLog({
      date,
      subject,
      topic: topic.trim(),
      hoursStudied: parseFloat(hours),
    });
    setTopic("");
    setHours("");
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-2">
          Weekly{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Study Log
          </span>
        </h1>
        <p className="text-slate-400 text-sm">Track your daily study hours and maintain consistency</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 p-6">
          <div className="text-sm text-slate-400 mb-1">This Week</div>
          <div className="text-3xl font-bold text-indigo-400">
            {getWeeklyHours().toFixed(1)}
            <span className="text-lg text-slate-500 ml-1">hrs</span>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-6">
          <div className="text-sm text-slate-400 mb-1">All Time</div>
          <div className="text-3xl font-bold text-purple-400">
            {getTotalHours().toFixed(1)}
            <span className="text-lg text-slate-500 ml-1">hrs</span>
          </div>
        </div>
      </div>

      {/* Log Form */}
      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 backdrop-blur-sm p-6 mb-8">
        <h2 className="text-lg font-bold text-white mb-4">Log Study Session</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer"
              required
            >
              {SUBJECT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Fundamental Rights"
              className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Hours</label>
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="24"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="2.5"
              className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              required
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
            >
              + Add Log
            </button>
          </div>
        </form>
      </div>

      {/* Log Table */}
      <div className="rounded-2xl border border-slate-700/50 overflow-hidden bg-slate-800/30 backdrop-blur-sm">
        <div className="px-6 py-4 bg-slate-800/50 border-b border-slate-700/50">
          <h2 className="text-base font-bold text-white">Study History</h2>
          <p className="text-xs text-slate-500 mt-0.5">{logs.length} entries logged</p>
        </div>

        {logs.length === 0 ? (
          <div className="py-16 text-center text-slate-500">
            <p className="text-lg mb-1">No study logs yet</p>
            <p className="text-sm">Start logging your study sessions above!</p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700/30">
                    <th className="text-left px-6 py-3">Date</th>
                    <th className="text-left px-4 py-3">Subject</th>
                    <th className="text-left px-4 py-3">Topic</th>
                    <th className="text-center px-4 py-3">Hours</th>
                    <th className="text-center px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/30">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-3 text-sm text-slate-300">
                        {new Date(log.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-indigo-300">{log.subject}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-300">{log.topic}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm font-semibold text-emerald-400">
                          {log.hoursStudied}h
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => deleteLog(log.id)}
                          className="text-red-400/60 hover:text-red-400 transition-colors text-sm"
                          title="Delete log"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-slate-700/30">
              {logs.map((log) => (
                <div key={log.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-medium text-white">{log.topic}</div>
                      <div className="text-xs text-indigo-400 mt-0.5">{log.subject}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-emerald-400">{log.hoursStudied}h</span>
                      <button
                        onClick={() => deleteLog(log.id)}
                        className="text-red-400/60 hover:text-red-400 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {new Date(log.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
