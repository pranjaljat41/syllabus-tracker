"use client";

import { useSyllabus } from "@/hooks/useSyllabus";
import SubjectCard from "@/components/SubjectCard";
import ProgressBar from "@/components/ProgressBar";

export default function HomePage() {
  const { subjects, isLoaded, getSubjectStats, getOverallStats } = useSyllabus();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const overall = getOverallStats();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          UPSC & MPPSC{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Syllabus Tracker
          </span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Track your preparation progress, manage revisions, and ace your exam.
        </p>
      </div>

      {/* Overall Progress Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm p-6 sm:p-8 mb-10">
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-indigo-500/10" />
        <div className="absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-purple-500/10" />

        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Overall Progress</h2>
              <p className="text-sm text-slate-400">
                {overall.completed} of {overall.total} subtopics completed
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-400">{overall.completed}</div>
                <div className="text-slate-500 text-xs">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">{overall.inProgress}</div>
                <div className="text-slate-500 text-xs">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{overall.notStarted}</div>
                <div className="text-slate-500 text-xs">Not Started</div>
              </div>
            </div>
          </div>

          <ProgressBar percentage={overall.percentage} size="lg" />
        </div>
      </div>

      {/* Subject Grid */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Subjects</h2>
        <p className="text-sm text-slate-400 mb-6">Click on a subject to view and track individual topics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map((subject) => {
          const stats = getSubjectStats(subject.id);
          return (
            <SubjectCard
              key={subject.id}
              id={subject.id}
              subject={subject.subject}
              total={stats.total}
              completed={stats.completed}
              inProgress={stats.inProgress}
              percentage={stats.percentage}
            />
          );
        })}
      </div>
    </div>
  );
}
