// 낱말에서 세게 읽는 곳(강세) 단원이에요. 낱말을 덩이로 나누고, 세게 읽는 덩이만 대문자로 적어요.
import type { Question } from './question.ts';
import type { Word } from './words.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const STRESS_ID = '56-sound-stress';

/** 낱말 → 덩이. 나누는 곳은 영어 사전을 따라요 */
const ROWS: [string, string][] = [
  ['TI-ger', '호랑이'], ['DOC-tor', '의사'], ['WIN-dow', '창문'], ['PEN-cil', '연필'],
  ['EL-e-phant', '코끼리'], ['HOS-pi-tal', '병원'], ['HAM-burg-er', '햄버거'], ['BAS-ket-ball', '농구'],
  ['gui-TAR', '기타'], ['be-HIND', '뒤에'],
  ['ba-NAN-a', '바나나'], ['to-MA-to', '토마토'], ['po-TA-to', '감자'], ['com-PUT-er', '컴퓨터'], ['um-BREL-la', '우산'], ['pi-AN-o', '피아노'],
  ['vi-o-LIN', '바이올린'], ['af-ter-NOON', '오후'],
];
const joined = (parts: string) => parts.replaceAll('-', '');
const PARTS: Record<string, string[]> = Object.fromEntries(ROWS.map(([p]) => [joined(p).toLowerCase(), p.toLowerCase().split('-')]));

/** 세게 읽는 덩이의 차례 (0부터) */
export const STRONG: Record<string, number> = Object.fromEntries(
  ROWS.map(([p]) => [joined(p).toLowerCase(), p.split('-').findIndex((x) => x === x.toUpperCase())]),
);
export const partsOf = (en: string) => PARTS[en];

/** group은 세게 읽는 덩이예요 */
export const STRESS: Record<string, Word[]> = {
  [STRESS_ID]: ROWS.map(([p, ko]) => {
    const en = joined(p).toLowerCase();
    return { en, ko, group: PARTS[en][STRONG[en]] };
  }),
};

/** n번째 덩이를 세게 읽는 모양: ba · NAN · a */
export const stressed = (en: string, n = STRONG[en]) => PARTS[en].map((x, i) => (i === n ? x.toUpperCase() : x)).join(' · ');
/** 고를 모양 모두: 세게 읽는 곳만 달라요 */
export const shapesOf = (en: string) => PARTS[en].map((_, n) => stressed(en, n));

/** 세 덩이 낱말 가운데 세게 읽는 곳이 하나씩 다른 보기 셋. 하나만 en과 같아요 */
export function sameBeat(en: string): { answer: string; choices: string[] } {
  const long = STRESS[STRESS_ID].map((w) => w.en).filter((x) => x !== en && PARTS[x].length === 3);
  const choices = [0, 1, 2].map((n) => shuffle(long.filter((x) => STRONG[x] === n))[0]);
  return { answer: choices[STRONG[en]], choices: shuffle(choices) };
}

const deck = makeDeck(STRESS[STRESS_ID]);

/** 한 판: 듣고 세게 읽는 곳 고르기 4문제, 세게 읽는 곳이 같은 낱말 고르기 3문제, 먼저 읽어 보고 고르기 3문제 */
export function stressRound(): Question[] {
  const list = deck(10);
  const same = list.filter((w) => PARTS[w.en].length === 3).slice(0, 3);
  const rest = list.filter((w) => !same.includes(w));
  return [...rest.slice(0, 4), ...same, ...rest.slice(4)].map((w, i): Question => {
    if (i >= 4 && i < 7) {
      const { answer, choices } = sameBeat(w.en);
      const ko = STRESS[STRESS_ID].find((x) => x.en === answer)!.ko;
      return { ask: '세게 읽는 곳이 같은 낱말을 골라요', say: w.en, show: stressed(w.en), listen: true, ko, word: stressed(answer), after: answer, answer, choices };
    }
    const q = { say: w.en, show: w.en, ko: w.ko, answer: stressed(w.en), choices: shapesOf(w.en) };
    return i < 4
      ? { ...q, ask: '잘 듣고, 세게 읽는 곳을 골라요', showPicture: true, listen: true }
      : { ...q, ask: '소리 내어 읽어 보고, 세게 읽는 곳을 골라요' };
  });
}
