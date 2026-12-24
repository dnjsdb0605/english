// 진도는 이 기기(localStorage)에만 저장해요. 키와 형식은 바꾸지 않고 더하기만 해요.
import type { Grade } from '../data/curriculum.ts';

const KEY = 'english_v1';

export interface Progress {
  v: 1;
  grade: Grade;
  /** 단원 id마다 가장 많이 받은 별 (1~3) */
  stars: Record<string, number>;
  /** 날짜(2026-12-25)마다 푼 문제 수 */
  days: Record<string, number>;
}

export const blank = (): Progress => ({ v: 1, grade: '34', stars: {}, days: {} });

const isObj = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);
const numbers = (x: unknown): Record<string, number> =>
  isObj(x)
    ? Object.fromEntries(Object.entries(x).filter((e): e is [string, number] => Number.isFinite(e[1]) && (e[1] as number) > 0))
    : {};

/** 저장된 글을 읽어요. 모르는 값은 그대로 두고, 망가진 값은 빈 값으로 바꿔요. */
export function parse(raw: string | null): Progress {
  try {
    const x: unknown = JSON.parse(raw ?? '');
    if (!isObj(x)) return blank();
    return { ...x, v: 1, grade: x.grade === '56' ? '56' : '34', stars: numbers(x.stars), days: numbers(x.days) };
  } catch {
    return blank();
  }
}

export function load(): Progress {
  try {
    return parse(localStorage.getItem(KEY));
  } catch {
    return blank();
  }
}

export function save(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // 저장이 막힌 브라우저에서도 공부는 할 수 있어요.
  }
}

/** 그 기기 시각으로 오늘 날짜 */
export const dayKey = (d = new Date()): string => d.toLocaleDateString('sv-SE');

/** 연속으로 공부한 날. 오늘 아직 안 했으면 어제까지 세요. */
export function streak(days: Record<string, number>, now = new Date()): number {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[dayKey(d)] > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** 10문제 가운데 맞힌 수로 별을 정해요. */
export const starsFor = (correct: number): number => (correct >= 10 ? 3 : correct >= 8 ? 2 : correct >= 6 ? 1 : 0);

/** 한 판을 마치면 불러요. 별은 줄어들지 않아요. */
export function finish(p: Progress, unitId: string, correct: number, solved: number, now = new Date()): Progress {
  const s = Math.max(p.stars[unitId] ?? 0, starsFor(correct));
  const k = dayKey(now);
  return {
    ...p,
    stars: s ? { ...p.stars, [unitId]: s } : p.stars,
    days: { ...p.days, [k]: (p.days[k] ?? 0) + solved },
  };
}
