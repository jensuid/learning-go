export const STORAGE_KEY = 'ruanggo-progress-v1';
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30, 60] as const;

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

export type AssessmentRecord = {
  moduleId: string;
  correct: number;
  total: number;
  score: number;
  wrongIds: string[];
  at: string;
  attempts: number;
  bestScore: number;
};

export type StoredProgress = {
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

export type ReviewInput = { questionId: string; correct: boolean };

export const initialProgress: StoredProgress = {
  completed: [], bookmarks: [], lastLesson: 'hello-go', streak: 1,
  lastVisit: '', minutes: 0, quizAnswers: {}, assessments: {}, reviewSchedule: {}, projectChecks: {},
};

export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function toggleInList(items: string[], id: string) {
  return items.includes(id) ? items.filter((item) => item !== id) : [...items, id];
}

export function applyQuizAnswer(progress: StoredProgress, id: string, answer: number): StoredProgress {
  return { ...progress, quizAnswers: { ...progress.quizAnswers, [id]: answer } };
}

export function applyAssessment(progress: StoredProgress, result: AssessmentResult): StoredProgress {
  const previous = progress.assessments[result.moduleId];
  if (result.practice) {
    if (!previous) return progress;
    const correctIds = new Set(result.correctIds ?? []);
    const merged = previous.wrongIds.filter((id) => !correctIds.has(id));
    for (const id of result.wrongIds) {
      if (!merged.includes(id)) merged.push(id);
    }
    return {
      ...progress,
      assessments: {
        ...progress.assessments,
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
  return { ...progress, assessments: { ...progress.assessments, [result.moduleId]: record } };
}

export function applyReviews(progress: StoredProgress, reviews: ReviewInput[], now = new Date()): StoredProgress {
  if (reviews.length === 0) return progress;
  const schedule = { ...progress.reviewSchedule };
  for (const review of reviews) {
    const previous = schedule[review.questionId];
    const lastReviewed = localDateKey(now);
    if (review.correct) {
      const correctStreak = (previous?.correctStreak ?? 0) + 1;
      const interval = REVIEW_INTERVALS[Math.min(correctStreak - 1, REVIEW_INTERVALS.length - 1)];
      schedule[review.questionId] = {
        interval,
        due: localDateKey(addDays(now, interval)),
        lastReviewed,
        correctStreak,
      };
    } else {
      schedule[review.questionId] = {
        interval: 1,
        due: localDateKey(addDays(now, 1)),
        lastReviewed,
        correctStreak: 0,
      };
    }
  }
  return { ...progress, reviewSchedule: schedule };
}

export function applyVisit(progress: StoredProgress, now = new Date()): StoredProgress {
  const today = localDateKey(now);
  if (progress.lastVisit === today) return progress;
  const yesterday = localDateKey(addDays(now, -1));
  return {
    ...progress,
    lastVisit: today,
    streak: progress.lastVisit === yesterday ? progress.streak + 1 : 1,
  };
}

export function incrementMinutes(progress: StoredProgress): StoredProgress {
  return { ...progress, minutes: progress.minutes + 1 };
}

export function freshProgress(now = new Date()): StoredProgress {
  return { ...initialProgress, lastVisit: localDateKey(now) };
}
