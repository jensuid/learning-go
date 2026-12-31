import { describe, expect, it } from 'vitest';
import {
  addDays, applyAssessment, applyQuizAnswer, applyReviews, applyVisit,
  freshProgress, incrementMinutes, initialProgress, localDateKey, toggleInList,
} from './progressModel';

const now = new Date(2027, 0, 10, 9, 0, 0);
const today = localDateKey(now);

function base() {
  return { ...initialProgress };
}

describe('model progres', () => {
  it('membuat date key lokal dan menambah hari', () => {
    expect(localDateKey(new Date(2027, 0, 2))).toBe('2027-01-02');
    expect(localDateKey(addDays(now, 1))).toBe('2027-01-11');
  });

  it('menambah dan menghapus id tanpa memutasi daftar lama', () => {
    const items = ['a'];
    expect(toggleInList(items, 'b')).toEqual(['a', 'b']);
    expect(toggleInList(items, 'a')).toEqual([]);
    expect(items).toEqual(['a']);
  });

  it('menyimpan jawaban kuis tanpa menghapus jawaban lain', () => {
    const progress = { ...base(), quizAnswers: { slices: 1 } };
    const next = applyQuizAnswer(progress, 'maps', 2);
    expect(next.quizAnswers).toEqual({ slices: 1, maps: 2 });
    expect(progress.quizAnswers).toEqual({ slices: 1 });
  });

  it('memperbarui streak harian sesuai hari kunjungan terakhir', () => {
    const yesterday = { ...base(), lastVisit: localDateKey(addDays(now, -1)), streak: 4 };
    const visited = applyVisit(yesterday, now);
    expect(visited.lastVisit).toBe(today);
    expect(visited.streak).toBe(5);
    expect(applyVisit(visited, now)).toBe(visited);

    const lapsed = applyVisit({ ...base(), lastVisit: '2026-12-30', streak: 9 }, now);
    expect(lapsed.lastVisit).toBe(today);
    expect(lapsed.streak).toBe(1);
  });

  it('mencatat ujian penuh, skor terbaik, dan attempt beruntun', () => {
    const result = {
      moduleId: 'fondasi', correct: 8, total: 10, score: 80,
      wrongIds: ['f1', 'f2'], at: '2027-01-10T01:00:00.000Z',
    };
    const first = applyAssessment(base(), result);
    expect(first.assessments.fondasi).toMatchObject({
      attempts: 1, bestScore: 80, score: 80, correct: 8, total: 10, wrongIds: ['f1', 'f2'],
    });

    const second = applyAssessment(first, {
      ...result, correct: 9, score: 90, wrongIds: ['f2'], at: '2027-01-10T02:00:00.000Z',
    });
    expect(second.assessments.fondasi).toMatchObject({
      attempts: 2, bestScore: 90, score: 90, wrongIds: ['f2'],
    });

    const third = applyAssessment(second, {
      ...result, correct: 5, score: 50, wrongIds: ['f9'], at: '2027-01-10T03:00:00.000Z',
    });
    expect(third.assessments.fondasi).toMatchObject({
      attempts: 3, bestScore: 90, score: 50, wrongIds: ['f9'],
    });
  });

  it('latihan soal salah hanya mengubah daftar salah pada ujian yang sudah ada', () => {
    const full = applyAssessment(base(), {
      moduleId: 'fondasi', correct: 8, total: 10, score: 80,
      wrongIds: ['f1', 'f2'], at: '2027-01-10T01:00:00.000Z',
    });
    const practice = applyAssessment(full, {
      moduleId: 'fondasi', correct: 6, total: 10, score: 60,
      wrongIds: ['f2', 'f3'], correctIds: ['f1'], practice: true, at: '2027-01-10T04:00:00.000Z',
    });
    expect(practice.assessments.fondasi).toMatchObject({
      attempts: 1, bestScore: 80, score: 80, correct: 8, total: 10,
      wrongIds: ['f2', 'f3'], at: '2027-01-10T04:00:00.000Z',
    });

    const empty = base();
    expect(applyAssessment(empty, {
      moduleId: 'web', correct: 1, total: 1, score: 100, wrongIds: [],
      practice: true, at: '2027-01-10T05:00:00.000Z',
    })).toBe(empty);
  });

  it('menjadwalkan review dengan interval 1, 3, 7, 14, 30, 60 hari', () => {
    let progress = base();
    const intervals: number[] = [];
    for (let index = 0; index < 7; index += 1) {
      progress = applyReviews(progress, [{ questionId: 'f1', correct: true }], now);
      intervals.push(progress.reviewSchedule.f1.interval);
    }
    expect(intervals).toEqual([1, 3, 7, 14, 30, 60, 60]);
    expect(progress.reviewSchedule.f1).toEqual({
      interval: 60,
      due: localDateKey(addDays(now, 60)),
      lastReviewed: today,
      correctStreak: 7,
    });
  });

  it('mengulang soal salah pada hari berikutnya dan mereset streak', () => {
    let progress = base();
    progress = applyReviews(progress, [{ questionId: 'f1', correct: true }], now);
    const reset = applyReviews(progress, [{ questionId: 'f1', correct: false }], now);
    expect(reset.reviewSchedule.f1).toEqual({
      interval: 1,
      due: localDateKey(addDays(now, 1)),
      lastReviewed: today,
      correctStreak: 0,
    });
  });

  it('mengabaikan daftar review kosong', () => {
    const progress = base();
    expect(applyReviews(progress, [], now)).toBe(progress);
  });

  it('menginkremen menit fokus dan mereset progres dengan tanggal hari ini', () => {
    expect(incrementMinutes({ ...base(), minutes: 9 }).minutes).toBe(10);
    const fresh = freshProgress(now);
    expect(fresh.lastVisit).toBe(today);
    expect(fresh.completed).toEqual([]);
    expect(fresh.assessments).toEqual({});
  });
});
