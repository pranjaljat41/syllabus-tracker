export type Status = "Not Started" | "In Progress" | "Completed";

export interface SubtopicProgress {
  name: string;
  status: Status;
  revisionCount: number;
  pyqPracticed: boolean;
  lastStudied: string | null; // ISO date string
}

export interface TopicData {
  topic: string;
  subtopics: SubtopicProgress[];
}

export interface SubjectData {
  id: string;
  subject: string;
  topics: TopicData[];
}

export interface WeeklyLog {
  id: string;
  date: string;
  subject: string;
  topic: string;
  hoursStudied: number;
}
