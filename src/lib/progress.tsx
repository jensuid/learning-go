import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

const STORAGE_KEY = 'ruanggo-progress-v1';

type StoredProgress = {
  completed: string[];
  bookmarks: string[];
  lastLesson: string;
  streak: number;
  lastVisit: string;
  minutes: number;
  quizAnswers: Record<string, number>;
  assessments: Record<string, AssessmentRecord>;
};

export type AssessmentResult = {
  moduleId: string;
  correct: number;
  total: number;
  score: number;
  wrongIds: string[];
  at: string;
  practice?: boolean;
};

type AssessmentRecord = {
  moduleId: string;
  correct: number;
  total: number;
  score: number;
  wrongIds: string[];
  at: string;
  attempts: number;
  bestScore: number;
};

const initialProgress: StoredProgress = {
  completed: [], bookmarks: [], lastLesson: 'hello-go', streak: 1,
  lastVisit: '', minutes: 0, quizAnswers: {}, assessments: {},
};

function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readProgress(): StoredProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialProgress, ...JSON.parse(saved) } : initialProgress;
  } catch {
    return initialProgress;
  }
}

type ProgressContextValue = StoredProgress & {
  toggleComplete: (id: string) => void;
  toggleBookmark: (id: string) => void;
  setLastLesson: (id: string) => void;
  answerQuiz: (id: string, answer: number) => void;
  saveAssessment: (result: AssessmentResult) => void;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(readProgress);

  useEffect(() => {
    const today = localDate();
    setProgress((current) => {
      if (current.lastVisit === today) return current;
      const yesterday = localDate(new Date(Date.now() - 86_400_000));
      return { ...current, lastVisit: today, streak: current.lastVisit === yesterday ? current.streak + 1 : 1 };
    });
    const interval = window.setInterval(() => {
      setProgress((current) => ({ ...current, minutes: current.minutes + 1 }));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const toggleComplete = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      completed: current.completed.includes(id) ? current.completed.filter((item) => item !== id) : [...current.completed, id],
    }));
  }, []);
  const toggleBookmark = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      bookmarks: current.bookmarks.includes(id) ? current.bookmarks.filter((item) => item !== id) : [...current.bookmarks, id],
    }));
  }, []);
  const setLastLesson = useCallback((id: string) => {
    setProgress((current) => current.lastLesson === id ? current : { ...current, lastLesson: id });
  }, []);
  const answerQuiz = useCallback((id: string, answer: number) => {
    setProgress((current) => ({ ...current, quizAnswers: { ...current.quizAnswers, [id]: answer } }));
  }, []);
  const saveAssessment = useCallback((result: AssessmentResult) => {
    setProgress((current) => {
      const previous = current.assessments[result.moduleId];
      if (result.practice) {
        if (!previous) return current;
        return {
          ...current,
          assessments: {
            ...current.assessments,
            [result.moduleId]: { ...previous, wrongIds: result.wrongIds, at: result.at },
          },
        };
      }
      const record: AssessmentRecord = {
        moduleId: result.moduleId,
        correct: result.correct,
        total: result.total,
        score: result.score,
        wrongIds: result.wrongIds,
        at: result.at,
        attempts: (previous?.attempts ?? 0) + 1,
        bestScore: Math.max(previous?.bestScore ?? 0, result.score),
      };
      return { ...current, assessments: { ...current.assessments, [result.moduleId]: record } };
    });
  }, []);
  const resetProgress = useCallback(() => setProgress({ ...initialProgress, lastVisit: localDate() }), []);

  const value = useMemo(() => ({ ...progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, resetProgress }), [progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, resetProgress]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress harus digunakan di dalam ProgressProvider');
  return value;
}
