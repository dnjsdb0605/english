// 진도는 이 기기(localStorage)에 저장해요. 키와 형식은 바꾸지 않고 더하기만 해요.
// 로그인하지 않은 진도는 english_v1, 로그인한 사람의 진도는 english_v1:<계정 번호>에 따로 둬요.
import type { Grade } from '../data/curriculum.ts';

const KEY = 'english_v1';
const keyOf = (userId?: string) => (userId ? `${KEY}:${userId}` : KEY);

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

export function load(userId?: string): Progress {
  try {
    return parse(localStorage.getItem(keyOf(userId)));
  } catch {
    return blank();
  }
}

export function save(p: Progress, userId?: string): void {
  try {
    localStorage.setItem(keyOf(userId), JSON.stringify(p));
  } catch {
    // 저장이 막힌 브라우저에서도 공부는 할 수 있어요.
  }
}

/** 로그아웃하면 그 사람의 진도를 이 기기에서 지워요. */
export function drop(userId: string): void {
  try {
    localStorage.removeItem(keyOf(userId));
  } catch {
    // 저장이 막힌 브라우저예요.
  }
}

const larger = (a: Record<string, number>, b: Record<string, number>) => {
  const out = { ...a };
  for (const [k, n] of Object.entries(b)) out[k] = Math.max(out[k] ?? 0, n);
  return out;
};

/** 두 진도를 합쳐요. 별과 날짜별 문제 수는 큰 쪽, 고른 학년은 b의 것. 여러 번 합쳐도 결과가 같아요. */
export const merge = (a: Progress, b: Progress): Progress => ({
  ...a, ...b, stars: larger(a.stars, b.stars), days: larger(a.days, b.days),
});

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
