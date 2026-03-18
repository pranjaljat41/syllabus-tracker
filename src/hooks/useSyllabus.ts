"use client";

import { useState, useEffect, useCallback } from "react";
import { SubjectData, Status } from "@/types";
import { initialSubjects } from "@/data/initialData";

const STORAGE_KEY = "syllabus-tracker-data";

export function useSyllabus() {
  const [subjects, setSubjects] = useState<SubjectData[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSubjects(JSON.parse(stored));
      } else {
        setSubjects(initialSubjects);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSubjects));
      }
    } catch {
      setSubjects(initialSubjects);
    }
    setIsLoaded(true);
  }, []);

  // Persist to localStorage on every change
  const persist = useCallback((data: SubjectData[]) => {
    setSubjects(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const updateSubtopicStatus = useCallback(
    (subjectId: string, topicIndex: number, subtopicIndex: number, status: Status) => {
      const updated = subjects.map((s) => {
        if (s.id !== subjectId) return s;
        const newTopics = s.topics.map((t, ti) => {
          if (ti !== topicIndex) return t;
          const newSubs = t.subtopics.map((sub, si) => {
            if (si !== subtopicIndex) return sub;
            return {
              ...sub,
              status,
              lastStudied: status !== "Not Started" ? new Date().toISOString() : sub.lastStudied,
            };
          });
          return { ...t, subtopics: newSubs };
        });
        return { ...s, topics: newTopics };
      });
      persist(updated);
    },
    [subjects, persist]
  );

  const incrementRevision = useCallback(
    (subjectId: string, topicIndex: number, subtopicIndex: number) => {
      const updated = subjects.map((s) => {
        if (s.id !== subjectId) return s;
        const newTopics = s.topics.map((t, ti) => {
          if (ti !== topicIndex) return t;
          const newSubs = t.subtopics.map((sub, si) => {
            if (si !== subtopicIndex) return sub;
            return {
              ...sub,
              revisionCount: sub.revisionCount + 1,
              lastStudied: new Date().toISOString(),
            };
          });
          return { ...t, subtopics: newSubs };
        });
        return { ...s, topics: newTopics };
      });
      persist(updated);
    },
    [subjects, persist]
  );

  const togglePYQ = useCallback(
    (subjectId: string, topicIndex: number, subtopicIndex: number) => {
      const updated = subjects.map((s) => {
        if (s.id !== subjectId) return s;
        const newTopics = s.topics.map((t, ti) => {
          if (ti !== topicIndex) return t;
          const newSubs = t.subtopics.map((sub, si) => {
            if (si !== subtopicIndex) return sub;
            return { ...sub, pyqPracticed: !sub.pyqPracticed };
          });
          return { ...t, subtopics: newSubs };
        });
        return { ...s, topics: newTopics };
      });
      persist(updated);
    },
    [subjects, persist]
  );

  const getSubjectById = useCallback(
    (id: string) => subjects.find((s) => s.id === id),
    [subjects]
  );

  const getSubjectStats = useCallback(
    (subjectId: string) => {
      const subject = subjects.find((s) => s.id === subjectId);
      if (!subject) return { total: 0, completed: 0, inProgress: 0, notStarted: 0, percentage: 0 };

      let total = 0, completed = 0, inProgress = 0, notStarted = 0;
      subject.topics.forEach((t) => {
        t.subtopics.forEach((sub) => {
          total++;
          if (sub.status === "Completed") completed++;
          else if (sub.status === "In Progress") inProgress++;
          else notStarted++;
        });
      });

      return {
        total,
        completed,
        inProgress,
        notStarted,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    },
    [subjects]
  );

  const getOverallStats = useCallback(() => {
    let total = 0, completed = 0, inProgress = 0, notStarted = 0;
    subjects.forEach((s) => {
      s.topics.forEach((t) => {
        t.subtopics.forEach((sub) => {
          total++;
          if (sub.status === "Completed") completed++;
          else if (sub.status === "In Progress") inProgress++;
          else notStarted++;
        });
      });
    });
    return {
      total,
      completed,
      inProgress,
      notStarted,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [subjects]);

  const resetAllProgress = useCallback(() => {
    persist(initialSubjects);
  }, [persist]);

  return {
    subjects,
    isLoaded,
    updateSubtopicStatus,
    incrementRevision,
    togglePYQ,
    getSubjectById,
    getSubjectStats,
    getOverallStats,
    resetAllProgress,
  };
}
