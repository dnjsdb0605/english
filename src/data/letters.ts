// 알파벳 이름 듣고 찾기 문제를 만들어요.
import type { Question } from './question.ts';

export const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

/** 이름이 비슷하게 들리는 글자. 작은 스피커로는 가르기 어려워서 한 문제에 함께 내지 않아요. */
export const SOUND_ALIKE = ['BCDEGPTVZ', 'AJKH', 'MN', 'FSX', 'IY', 'QUW'];

const alike = (a: string, b: string) => SOUND_ALIKE.some((g) => g.includes(a) && g.includes(b));

export function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 26개를 다 만난 뒤에 다시 섞어요. 여러 판을 하면 모든 글자가 골고루 나와요.
const decks: Record<'upper' | 'lower', string[]> = { upper: [], lower: [] };

function draw(kind: 'upper' | 'lower', count: number, used: string[]): string[] {
  const out: string[] = [];
  while (out.length < count) {
    let i = decks[kind].findIndex((x) => !used.includes(x) && !out.includes(x));
    if (i < 0) {
      decks[kind].push(...shuffle(LETTERS));
      i = decks[kind].findIndex((x) => !used.includes(x) && !out.includes(x));
    }
    out.push(...decks[kind].splice(i, 1));
  }
  return out;
}

function question(letter: string, lower: boolean): Question {
  const others = shuffle(LETTERS.filter((x) => x !== letter && !alike(x, letter))).slice(0, 3);
  const show = (x: string) => (lower ? x.toLowerCase() : x);
  return {
    say: letter, // 소문자 a는 낱말 a로 읽힐 수 있어서 늘 대문자로 읽혀요
    ask: lower ? '잘 듣고 소문자를 골라요' : '잘 듣고 대문자를 골라요',
    answer: show(letter),
    choices: shuffle([letter, ...others]).map(show),
  };
}

/** 한 판: 대문자 5문제, 소문자 5문제. 한 판에 같은 글자는 한 번만 나와요. */
export function letterRound(): Question[] {
  const upper = draw('upper', 5, []);
  const lower = draw('lower', 5, upper);
  return [...upper.map((x) => question(x, false)), ...lower.map((x) => question(x, true))];
}
