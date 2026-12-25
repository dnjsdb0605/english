// 낱말 묶음이에요. 낱말은 english-plan/words.txt에서 고르고, 묶음끼리 겹치지 않게 20개씩 넣어요.
// 새 낱말에는 pictures.ts에 그림도 함께 넣어요.
import type { Question } from './question.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export interface Word {
  en: string;
  ko: string;
  /** 보기는 같은 무리에서 골라요. 색깔 문제에는 색깔만 나와요. */
  group: string;
}

const make = (group: string, rows: [string, string][]): Word[] => rows.map(([en, ko]) => ({ en, ko, group }));

export const PACKS: Record<string, Word[]> = {
  '34-word-color': [
    ...make('color', [
      ['red', '빨간색'], ['blue', '파란색'], ['yellow', '노란색'], ['green', '초록색'], ['orange', '주황색'],
      ['pink', '분홍색'], ['brown', '갈색'], ['black', '검은색'], ['white', '흰색'], ['gray', '회색'],
    ]),
    ...make('look', [
      ['big', '큰'], ['small', '작은'], ['long', '긴'], ['short', '짧은'], ['light', '밝은'],
      ['dark', '어두운'], ['circle', '동그라미'], ['star', '별'], ['line', '선'], ['color', '색깔'],
    ]),
  ],
  '34-word-animal': make('animal', [
    ['dog', '개'], ['cat', '고양이'], ['rabbit', '토끼'], ['mouse', '쥐'], ['pig', '돼지'],
    ['cow', '소'], ['horse', '말'], ['chicken', '닭'], ['duck', '오리'], ['bird', '새'],
    ['fish', '물고기'], ['bee', '벌'], ['bat', '박쥐'], ['fox', '여우'], ['bear', '곰'],
    ['lion', '사자'], ['tiger', '호랑이'], ['monkey', '원숭이'], ['elephant', '코끼리'], ['tail', '꼬리'],
  ]),
  '34-word-food': make('food', [
    ['apple', '사과'], ['banana', '바나나'], ['grape', '포도'], ['watermelon', '수박'], ['tomato', '토마토'],
    ['potato', '감자'], ['carrot', '당근'], ['bread', '빵'], ['egg', '달걀'], ['cheese', '치즈'],
    ['milk', '우유'], ['water', '물'], ['juice', '주스'], ['soup', '수프'], ['salad', '샐러드'],
    ['pizza', '피자'], ['hamburger', '햄버거'], ['sandwich', '샌드위치'], ['cookie', '쿠키'], ['candy', '사탕'],
  ]),
};

const decks = Object.fromEntries(Object.entries(PACKS).map(([id, words]) => [id, makeDeck(words)]));

/** 한 판: 듣고 그림 고르기 4문제, 읽고 그림 고르기 3문제, 그림 보고 낱말 고르기 3문제. 두 판이면 20개를 모두 만나요. */
export function wordRound(id: string): Question[] {
  return decks[id](10).map((w, i): Question => {
    const others = shuffle(PACKS[id].filter((x) => x.group === w.group && x !== w)).slice(0, 3);
    const q = { say: w.en, ko: w.ko, answer: w.en, choices: shuffle([w, ...others]).map((x) => x.en) };
    if (i < 4) return { ...q, ask: '잘 듣고 그림을 골라요', pictures: true };
    if (i < 7) return { ...q, ask: '낱말을 읽고 그림을 골라요', show: w.en, pictures: true };
    return { ...q, ask: '그림에 맞는 낱말을 골라요', show: w.en, showPicture: true };
  });
}
