import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  applyAssessment, applyQuizAnswer, applyReviews, applyVisit, freshProgress,
  incrementMinutes, initialProgress, STORAGE_KEY, toggleInList,
} from './progressModel';
import type { AssessmentResult, StoredProgress } from './progressModel';

export { localDateKey } from './progressModel';
export type { AssessmentResult, ReviewScheduleEntry } from './progressModel';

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
    setProgress((current) => applyVisit(current));
    const interval = window.setInterval(() => {
      setProgress((current) => incrementMinutes(current));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const toggleComplete = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      completed: toggleInList(current.completed, id),
    }));
  }, []);
  const toggleBookmark = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      bookmarks: toggleInList(current.bookmarks, id),
    }));
  }, []);
  const setLastLesson = useCallback((id: string) => {
    setProgress((current) => current.lastLesson === id ? current : { ...current, lastLesson: id });
  }, []);
  const answerQuiz = useCallback((id: string, answer: number) => {
    setProgress((current) => applyQuizAnswer(current, id, answer));
  }, []);
  const saveAssessment = useCallback((result: AssessmentResult) => {
    setProgress((current) => applyAssessment(current, result));
  }, []);
  const recordReviews = useCallback((reviews: { questionId: string; correct: boolean }[]) => {
    setProgress((current) => applyReviews(current, reviews));
  }, []);
  const toggleProjectCheck = useCallback((id: string) => {
    setProgress((current) => ({
      ...current,
      projectChecks: { ...current.projectChecks, [id]: !current.projectChecks[id] },
    }));
  }, []);
  const resetProgress = useCallback(() => setProgress(freshProgress()), []);

  const value = useMemo(() => ({ ...progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, recordReviews, toggleProjectCheck, resetProgress }), [progress, toggleComplete, toggleBookmark, setLastLesson, answerQuiz, saveAssessment, recordReviews, toggleProjectCheck, resetProgress]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress harus digunakan di dalam ProgressProvider');
  return value;
}
