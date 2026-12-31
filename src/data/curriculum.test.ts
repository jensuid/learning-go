import { describe, expect, it } from 'vitest';
import { allLessons, modules } from './curriculum';

const coreLessonIds = [
  'goroutines', 'channels', 'select', 'sync', 'context',
  'http-server', 'http-client', 'http-retry', 'database',
  'observability', 'performance', 'deployment',
];

const newQuestionIds = [
  'f9', 'f10', 'd9', 'd10', 'a9', 'a10', 'c9', 'c10',
  'w9', 'w10', 'p9', 'p10', 'r9', 'r10',
];

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

describe('data kurikulum', () => {
  it('memuat 7 modul dan 42 materi dengan id unik', () => {
    expect(modules).toHaveLength(7);
    expect(allLessons).toHaveLength(42);
    expect(new Set(allLessons.map((lesson) => lesson.id)).size).toBe(42);
    expect(modules.every((module) => module.lessons.length > 0)).toBe(true);
  });

  it('memuat 70 soal asesmen dan 10 soal per modul', () => {
    const questions = modules.flatMap((module) => module.assessment);
    expect(questions).toHaveLength(70);
    expect(new Set(questions.map((question) => question.id)).size).toBe(70);
    for (const module of modules) expect(module.assessment).toHaveLength(10);
    for (const id of newQuestionIds) {
      expect(questions.some((question) => question.id === id), id).toBe(true);
    }
  });

  it('memvalidasi struktur seluruh soal asesmen', () => {
    for (const module of modules) {
      for (const question of module.assessment) {
        expect(question.question.trim(), question.id).not.toBe('');
        expect(question.options.length, question.id).toBeGreaterThanOrEqual(2);
        expect(new Set(question.options).size, question.id).toBe(question.options.length);
        expect(Number.isInteger(question.answer), question.id).toBe(true);
        expect(question.answer, question.id).toBeGreaterThanOrEqual(0);
        expect(question.answer, question.id).toBeLessThan(question.options.length);
        expect(question.explanation.trim(), question.id).not.toBe('');
      }
    }
  });

  it('memvalidasi kuis dan latihan setiap materi', () => {
    for (const lesson of allLessons) {
      expect(lesson.content.length, lesson.id).toBeGreaterThan(0);
      expect(
        lesson.content.some((paragraph) => paragraph.startsWith('Latihan') || paragraph.startsWith('Tantangan')),
        lesson.id,
      ).toBe(true);
      expect(lesson.quiz.question.trim(), lesson.id).not.toBe('');
      expect(new Set(lesson.quiz.options).size, lesson.id).toBe(lesson.quiz.options.length);
      expect(lesson.quiz.answer, lesson.id).toBeGreaterThanOrEqual(0);
      expect(lesson.quiz.answer, lesson.id).toBeLessThan(lesson.quiz.options.length);
      expect(lesson.quiz.explanation.trim(), lesson.id).not.toBe('');
    }
  });

  it('menjaga kedalaman 12 materi inti dan latihan bertingkatnya', () => {
    for (const id of coreLessonIds) {
      const lesson = allLessons.find((item) => item.id === id);
      expect(lesson, id).toBeDefined();
      if (!lesson) continue;
      const words = wordCount(lesson.content.join(' '));
      expect(words, id).toBeGreaterThanOrEqual(300);
      expect(words, id).toBeLessThanOrEqual(500);
      expect(lesson.content.some((paragraph) => paragraph.startsWith('Latihan dasar:')), id).toBe(true);
      expect(lesson.content.some((paragraph) => paragraph.startsWith('Latihan menengah:')), id).toBe(true);
      expect(lesson.content.some((paragraph) => paragraph.startsWith('Tantangan:')), id).toBe(true);
    }
  });
});
