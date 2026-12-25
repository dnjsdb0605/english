// 낱말의 가운데 소리(짧은 모음) 단원이에요. 듣고 모음을 고르고, 글자를 놓아 낱말을 만들어요.
import type { Question } from './question.ts';
import type { Word } from './words.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const VOWELS = [...'aeiou'];

const make = (vowel: string, rows: [string, string][]): Word[] => rows.map(([en, ko]) => ({ en, ko, group: vowel }));

/** 단원마다 낱말 18개. group이 가운데 모음이에요. 모음 하나가 짧게 소리 나는 낱말만 넣어요. */
export const MID: Record<string, Word[]> = {
  '34-sound-mid1': [
    ...make('a', [
      ['cat', '고양이'], ['bag', '가방'], ['map', '지도'], ['hat', '모자'], ['jam', '잼'], ['bat', '박쥐'],
      ['cap', '야구 모자'], ['fan', '선풍기'], ['sad', '슬픈'],
    ]),
    ...make('e', [
      ['bed', '침대'], ['red', '빨간색'], ['pen', '펜'], ['leg', '다리'], ['ten', '열'], ['yes', '네'],
      ['bell', '종'], ['desk', '책상'], ['tent', '텐트'],
    ]),
  ],
  '34-sound-mid2': [
    ...make('i', [['pig', '돼지'], ['big', '큰'], ['sit', '앉다'], ['six', '여섯'], ['lip', '입술'], ['milk', '우유']]),
    ...make('o', [['dog', '개'], ['fox', '여우'], ['box', '상자'], ['hot', '더운'], ['sock', '양말'], ['rock', '바위']]),
    ...make('u', [['cup', '컵'], ['bus', '버스'], ['sun', '해'], ['duck', '오리'], ['run', '달리다'], ['drum', '북']]),
  ],
};

export const vowelsIn = (id: string) => [...new Set(MID[id].map((w) => w.group))];

const decks = Object.fromEntries(
  Object.keys(MID).map((id) => [
    id,
    Object.fromEntries(vowelsIn(id).map((v) => [v, makeDeck(MID[id].filter((w) => w.group === v))])),
  ]),
);

/** 한 판: 빈칸에 가운데 글자 넣기 4문제, 듣고 낱말 고르기 2문제, 글자 놓기 4문제. 모음이 골고루 나와요. */
export function midRound(id: string): Question[] {
  const vowels = shuffle(vowelsIn(id));
  const each = Math.floor(10 / vowels.length);
  const words = shuffle(vowels.flatMap((v, i) => decks[id][v](each + (i < 10 % vowels.length ? 1 : 0))));

  return words.map((w, i): Question => {
    const q = { say: w.en, word: w.en, ko: w.ko };
    const others = shuffle(VOWELS.filter((v) => v !== w.group));
    if (i < 4)
      return {
        ...q, ask: '빈칸에 들어갈 글자를 골라요', show: w.en.replace(w.group, '_'), listen: true,
        answer: w.group, choices: shuffle([w.group, ...others.slice(0, 3)]),
      };
    if (i < 6) {
      const far = shuffle(MID[id].filter((x) => x.group !== w.group)).slice(0, 2);
      const near = shuffle(MID[id].filter((x) => x.group === w.group && x !== w)).slice(0, 1);
      return { ...q, ask: '잘 듣고 낱말을 골라요', answer: w.en, choices: shuffle([w, ...far, ...near]).map((x) => x.en) };
    }
    return {
      ...q, ask: '글자를 차례로 놓아 낱말을 만들어요', show: w.en, showPicture: true, listen: true,
      answer: w.en, choices: [], tiles: shuffle([...w.en, others[0]]),
    };
  });
}
