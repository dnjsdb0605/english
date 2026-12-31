// 따라 말하기: 단원에서 배운 낱말과 문장을 듣고 따라 말해요. 점수는 매기지 않고, 별과 푼 문제 수에도 넣지 않아요.
import { CHUNK } from './chunk.ts';
import { FIRST } from './first.ts';
import { MID } from './mid.ts';
import { READINGS } from './passage.ts';
import { STRESS, stressed } from './stress.ts';
import { TALK } from './talk.ts';
import { TEXTS } from './text.ts';
import { marked, TONE } from './tone.ts';
import { PACKS } from './words.ts';

export interface SayItem {
  en: string;
  ko: string;
  pic: string;
  /** 화면에 보여 줄 모양. 억양은 화살표, 강세는 대문자를 붙여요. 없으면 en이에요 */
  show?: string;
}

const wordsOf = (id: string) => PACKS[id] ?? FIRST[id] ?? MID[id] ?? CHUNK[id] ?? STRESS[id];

/** 낱말을 말하는 단원이면 '낱말', 아니면 '문장' */
export const sayKind = (id: string) => (wordsOf(id) ? '낱말' : '문장');

export function sayItems(id: string): SayItem[] {
  const words = wordsOf(id);
  if (words) return words.map((w) => ({ en: w.en, ko: w.ko, pic: w.en, show: STRESS[id] && stressed(w.en) }));
  if (TONE[id]) return TONE[id].map((l) => ({ en: l.en, ko: l.ko, pic: l.pic, show: marked(l) }));
  return (TALK[id] ?? TEXTS[id]?.pages ?? READINGS[id]?.lines ?? []).map(({ en, ko, pic }) => ({ en, ko, pic }));
}

export const canSay = (id: string) => sayItems(id).length > 0;

/** 한 번에 다섯 개까지, 차례대로 고르게 나눠요 */
export function sayParts(id: string): SayItem[][] {
  const all = sayItems(id);
  const n = Math.ceil(all.length / 5);
  return Array.from({ length: n }, (_, i) => all.slice(Math.round((i * all.length) / n), Math.round(((i + 1) * all.length) / n)));
}

/** 녹음이 저절로 끝나는 시간(초). 천천히 말해도 넉넉하게 줘요 */
export const sayLimit = (en: string) => Math.min(15, 4 + en.split(' ').length);
