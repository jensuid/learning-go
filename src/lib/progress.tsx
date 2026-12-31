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
  reviewSchedule: Record<string, ReviewScheduleEntry>;
  projectChecks: Record<string, boolean>;
};

export type AssessmentResult = {
  moduleId: string;
  correct: number;
  total: number;
  score: number;
  wrongIds: string[];
  at: string;
  practice?: boolean;
  correctIds?: string[];
};

export type ReviewScheduleEntry = {
  interval: number;
  due: string;
  lastReviewed: string;
  correctStreak: number;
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
  lastVisit: '', minutes: 0, quizAnswers: {}, assessments: {}, reviewSchedule: {}, projectChecks: {},
};

export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

const REVIEW_INTERVALS = [1, 3, 7, 14, 30, 60];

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
  recordReviews: (reviews: { questionId: string; correct: boolean }[]) => void;
  toggleProjectCheck: (id: string) => void;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(readProgress);

  useEffect(() => {
    const today = localDateKey();
    setProgress((current) => {
      if (current.lastVisit === today) return current;
      const yesterday = localDateKey(new Date(Date.now() - 86_400_000));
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
        const correctIds = new Set(result.correctIds ?? []);
        const merged = previous.wrongIds.filter((id) => !correctIds.has(id));
        for (const id of result.wrongIds) {
          if (!merged.includes(id)) merged.push(id);
        }
        return {
          ...current,
          assessments: {
            ...current.assessments,
            [result.moduleId]: { ...previous, wrongIds: merged, at: result.at },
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
  const recordReviews = useCallback((reviews: { questionId: string; correct: boolean }[]) => {
    if (reviews.length === 0) return;
    setProgress((current) => {
      const schedule = { ...current.reviewSchedule };
      for (const review of reviews) {
        const previous = schedule[review.questionId];
        if (review.correct) {
          const correctStreak = (previous?.correctStreak ?? 0) + 1;
          const interval = REVIEW_INTERVALS[Math.min(correctStreak - 1, REVIEW_INTERVALS.length - 1)];
          schedule[review.questionId] = {
            interval,
            due: localDateKey(addDays(new Date(), interval)),
            lastReviewed: localDateKey(),
            correctStreak,
          };
        } else {
          schedule[review.questionId] = {
            interval: 1,
            due: localDateKey(addDays(new Date(), 1)),
            lastReviewed: localDateKey(),
            correctStreak: 0,
          };
        }
      }
      return { ...current, reviewSchedule: schedule };
    });
  }, []);
  const toggleProjectCheck = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      projectChecks: { ...current.projectChecks, [id]: !current.projectChecks[id] },
    }));
  }, []);
  const resetProgress = useCallback(() => setProgress({ ...initialProgress, lastVisit: localDateKey() }), []);

  const value = useMemo(() => ({ ...progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, recordReviews, toggleProjectCheck, resetProgress }), [progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, recordReviews, toggleProjectCheck, resetProgress]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress harus digunakan di dalam ProgressProvider');
  return value;
}
