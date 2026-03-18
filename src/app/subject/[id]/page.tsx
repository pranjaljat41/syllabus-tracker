"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { useSyllabus } from "@/hooks/useSyllabus";
import { Status } from "@/types";
import ProgressBar from "@/components/ProgressBar";
import StatusBadge from "@/components/StatusBadge";

export default function SubjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    isLoaded,
    getSubjectById,
    getSubjectStats,
    updateSubtopicStatus,
    incrementRevision,
    togglePYQ,
  } = useSyllabus();

  const [statusFilter, setStatusFilter] = useState<Status | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const subject = getSubjectById(id);
  const stats = getSubjectStats(id);

  const filteredTopics = useMemo(() => {
    if (!subject) return [];
    return subject.topics
      .map((topic) => ({
        ...topic,
        subtopics: topic.subtopics.filter((sub) => {
          const matchesStatus = statusFilter === "All" || sub.status === statusFilter;
          const matchesSearch =
            searchQuery === "" ||
            sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            topic.topic.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesStatus && matchesSearch;
        }),
      }))
      .filter((topic) => topic.subtopics.length > 0);
  }, [subject, statusFilter, searchQuery]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Subject Not Found</h1>
        <Link href="/" className="text-indigo-400 hover:text-indigo-300 underline">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white">{subject.subject}</h1>
            <p className="text-sm text-slate-400 mt-1">
              {stats.completed} of {stats.total} subtopics completed
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-center bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2">
              <div className="text-lg font-bold text-emerald-400">{stats.completed}</div>
              <div className="text-emerald-400/60 text-xs">Done</div>
            </div>
            <div className="text-center bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2">
              <div className="text-lg font-bold text-amber-400">{stats.inProgress}</div>
              <div className="text-amber-400/60 text-xs">Active</div>
            </div>
            <div className="text-center bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">
              <div className="text-lg font-bold text-red-400">{stats.notStarted}</div>
              <div className="text-red-400/60 text-xs">Pending</div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <ProgressBar percentage={stats.percentage} size="md" />
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
          />
        </div>

        <div className="flex gap-2">
          {(["All", "Not Started", "In Progress", "Completed"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                statusFilter === filter
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-300 hover:bg-slate-700/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Topics List */}
      {filteredTopics.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-lg">No topics match your filters</p>
          <button
            onClick={() => {
              setStatusFilter("All");
              setSearchQuery("");
            }}
            className="mt-2 text-indigo-400 hover:text-indigo-300 text-sm underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredTopics.map((topic, topicIdx) => {
            // find the original topic index in the full subject
            const originalTopicIdx = subject.topics.findIndex((t) => t.topic === topic.topic);
            return (
              <div
                key={topic.topic}
                className="rounded-2xl border border-slate-700/50 overflow-hidden bg-slate-800/30 backdrop-blur-sm"
              >
                <div className="px-6 py-4 bg-slate-800/50 border-b border-slate-700/50">
                  <h3 className="text-base font-bold text-white">{topic.topic}</h3>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700/30">
                        <th className="text-left px-6 py-3">Subtopic</th>
                        <th className="text-left px-4 py-3">Status</th>
                        <th className="text-center px-4 py-3">Revisions</th>
                        <th className="text-center px-4 py-3">PYQ</th>
                        <th className="text-left px-4 py-3">Last Studied</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/30">
                      {topic.subtopics.map((sub) => {
                        const originalSubIdx = subject.topics[originalTopicIdx].subtopics.findIndex(
                          (s) => s.name === sub.name
                        );
                        return (
                          <tr
                            key={sub.name}
                            className="group hover:bg-slate-700/20 transition-colors"
                          >
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={sub.status === "Completed"}
                                  onChange={() => {
                                    updateSubtopicStatus(
                                      id,
                                      originalTopicIdx,
                                      originalSubIdx,
                                      sub.status === "Completed" ? "Not Started" : "Completed"
                                    );
                                  }}
                                  className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 cursor-pointer"
                                />
                                <span
                                  className={`text-sm ${
                                    sub.status === "Completed"
                                      ? "text-slate-500 line-through"
                                      : "text-slate-200"
                                  }`}
                                >
                                  {sub.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <select
                                value={sub.status}
                                onChange={(e) =>
                                  updateSubtopicStatus(
                                    id,
                                    originalTopicIdx,
                                    originalSubIdx,
                                    e.target.value as Status
                                  )
                                }
                                className="text-xs bg-slate-700/50 border border-slate-600/50 rounded-lg px-2 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                              >
                                <option value="Not Started">Not Started</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <span className="text-sm font-mono text-slate-300 min-w-[1.5rem] text-center">
                                  {sub.revisionCount}
                                </span>
                                <button
                                  onClick={() => incrementRevision(id, originalTopicIdx, originalSubIdx)}
                                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 hover:text-indigo-300 transition-colors text-sm font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <button
                                onClick={() => togglePYQ(id, originalTopicIdx, originalSubIdx)}
                                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                                  sub.pyqPracticed
                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                    : "bg-slate-700/50 text-slate-500 border border-slate-600/30 hover:text-slate-400"
                                }`}
                              >
                                {sub.pyqPracticed ? "Yes ✓" : "No"}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-500">
                              {sub.lastStudied
                                ? new Date(sub.lastStudied).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })
                                : "—"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden divide-y divide-slate-700/30">
                  {topic.subtopics.map((sub) => {
                    const originalSubIdx = subject.topics[originalTopicIdx].subtopics.findIndex(
                      (s) => s.name === sub.name
                    );
                    return (
                      <div key={sub.name} className="p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={sub.status === "Completed"}
                            onChange={() => {
                              updateSubtopicStatus(
                                id,
                                originalTopicIdx,
                                originalSubIdx,
                                sub.status === "Completed" ? "Not Started" : "Completed"
                              );
                            }}
                            className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500 cursor-pointer"
                          />
                          <span
                            className={`text-sm font-medium ${
                              sub.status === "Completed"
                                ? "text-slate-500 line-through"
                                : "text-slate-200"
                            }`}
                          >
                            {sub.name}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pl-7">
                          <StatusBadge status={sub.status} />
                          <select
                            value={sub.status}
                            onChange={(e) =>
                              updateSubtopicStatus(
                                id,
                                originalTopicIdx,
                                originalSubIdx,
                                e.target.value as Status
                              )
                            }
                            className="text-xs bg-slate-700/50 border border-slate-600/50 rounded-lg px-2 py-1 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>

                        <div className="flex items-center gap-4 pl-7 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-500">Rev:</span>
                            <span className="text-slate-300 font-mono">{sub.revisionCount}</span>
                            <button
                              onClick={() => incrementRevision(id, originalTopicIdx, originalSubIdx)}
                              className="ml-1 w-6 h-6 flex items-center justify-center rounded bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 text-xs font-bold"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => togglePYQ(id, originalTopicIdx, originalSubIdx)}
                            className={`px-2 py-0.5 rounded text-xs ${
                              sub.pyqPracticed
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-slate-700/50 text-slate-500"
                            }`}
                          >
                            PYQ: {sub.pyqPracticed ? "Yes ✓" : "No"}
                          </button>
                          {sub.lastStudied && (
                            <span className="text-slate-500">
                              {new Date(sub.lastStudied).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                              })}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
