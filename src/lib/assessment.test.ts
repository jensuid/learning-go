import { describe, expect, it } from 'vitest';
import { modules } from '../data/curriculum';
import { buildOptionOrders, shuffledOptionOrder } from './assessment';

function isPermutation(order: number[], length: number) {
  return order.length === length
    && [...order].sort((a, b) => a - b).every((value, index) => value === index);
}

describe('pengacakan opsi asesmen', () => {
  it('menghasilkan permutasi indeks yang lengkap', () => {
    for (const length of [0, 1, 2, 3, 4, 10]) {
      expect(isPermutation(shuffledOptionOrder(length), length)).toBe(true);
    }
  });

  it('memberi urutan stabil untuk sumber acak yang sama', () => {
    expect(shuffledOptionOrder(5, () => 0.42)).toEqual(shuffledOptionOrder(5, () => 0.42));
  });

  it('menggunakan sumber acak untuk mengubah posisi opsi', () => {
    expect(shuffledOptionOrder(4, () => 0)).toEqual([1, 2, 3, 0]);
  });

  it('membuat urutan untuk semua soal yang diberikan', () => {
    const questions = modules.flatMap((module) => module.assessment);
    const orders = buildOptionOrders(questions);
    expect(Object.keys(orders)).toHaveLength(questions.length);
    for (const question of questions) {
      const order = orders[question.id];
      expect(order, question.id).toBeDefined();
      expect(isPermutation(order, question.options.length), question.id).toBe(true);
    }
  });
});
