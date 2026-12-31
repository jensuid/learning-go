import type { AssessmentQuestion } from '../data/curriculum';

export function shuffledOptionOrder(optionCount: number, random: () => number = Math.random): number[] {
  const order = Array.from({ length: optionCount }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

export function buildOptionOrders(questions: AssessmentQuestion[]): Record<string, number[]> {
  return Object.fromEntries(
    questions.map((question) => [question.id, shuffledOptionOrder(question.options.length)]),
  );
}
