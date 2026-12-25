// 낱말의 첫소리 단원이에요. 기기 목소리는 낱글자 소리를 내지 못해서(b를 “비”로 읽어요) 늘 낱말로 들려줘요.
// c와 k처럼 소리가 같은 글자는 한 단원에 함께 넣지 않아요. br, ch처럼 자음이 이어지는 낱말도 넣지 않아요.
import type { Question } from './question.ts';
import type { Word } from './words.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

const make = (rows: [string, string][]): Word[] => rows.map(([en, ko]) => ({ en, ko, group: en[0] }));

/** 단원마다 낱말 18개. group이 첫 글자예요. 새 낱말에는 pictures.ts에 그림도 함께 넣어요. */
export const FIRST: Record<string, Word[]> = {
  '34-sound-first1': make([
    ['bag', '가방'], ['bear', '곰'], ['banana', '바나나'],
    ['cat', '고양이'], ['cow', '소'], ['carrot', '당근'],
    ['dog', '개'], ['duck', '오리'], ['door', '문'],
    ['fish', '물고기'], ['fox', '여우'], ['fork', '포크'],
    ['game', '게임'], ['girl', '여자아이'], ['guitar', '기타'],
    ['hat', '모자'], ['horse', '말'], ['hamburger', '햄버거'],
  ]),
  '34-sound-first2': make([
    ['jam', '잼'], ['juice', '주스'], ['jacket', '재킷'],
    ['king', '왕'], ['key', '열쇠'], ['kick', '차다'],
    ['lion', '사자'], ['leg', '다리'], ['letter', '편지'],
    ['map', '지도'], ['milk', '우유'], ['monkey', '원숭이'],
    ['nose', '코'], ['nine', '아홉'], ['notebook', '공책'],
    ['pig', '돼지'], ['pizza', '피자'], ['potato', '감자'],
  ]),
  '34-sound-first3': make([
    ['red', '빨간색'], ['rabbit', '토끼'], ['robot', '로봇'],
    ['sun', '해'], ['sock', '양말'], ['soup', '수프'],
    ['tape', '테이프'], ['tiger', '호랑이'], ['tomato', '토마토'],
    ['violin', '바이올린'], ['video', '동영상'], ['vegetable', '채소'],
    ['window', '창문'], ['water', '물'], ['watermelon', '수박'],
    ['yellow', '노란색'], ['yes', '네'], ['zoo', '동물원'],
  ]),
};

export const lettersIn = (id: string) => [...new Set(FIRST[id].map((w) => w.group))];

/** 빈칸 문제에는 휴대폰에서도 한 줄에 들어가는 짧은 낱말만 내요. */
const SHORT = 6;

const decks = Object.fromEntries(
  Object.keys(FIRST).map((id) => [
    id,
    Object.fromEntries(lettersIn(id).map((x) => [x, makeDeck(FIRST[id].filter((w) => w.group === x))])),
  ]),
);

/**
 * 한 판: 그림 보고 듣고 첫 글자 고르기 4문제, 빈칸에 첫 글자 넣기 3문제, 듣고 낱말 고르기 3문제.
 * 단원의 글자가 모두 한 번 넘게 나오고, 같은 낱말은 한 번만 나와요.
 */
export function firstRound(id: string): Question[] {
  const letters = lettersIn(id);
  const many = letters.filter((x) => FIRST[id].filter((w) => w.group === x).length > 1);
  const twice = shuffle(many).slice(0, 10 - letters.length);
  const words = shuffle(letters.flatMap((x) => decks[id][x](twice.includes(x) ? 2 : 1)));
  const blanks = words.filter((w) => w.en.length <= SHORT).slice(0, 3);
  const rest = words.filter((w) => !blanks.includes(w));

  return [...rest.slice(0, 4), ...blanks, ...rest.slice(4)].map((w, i): Question => {
    const others = shuffle(letters.filter((x) => x !== w.group)).slice(0, 3);
    const q = { say: w.en, word: w.en, ko: w.ko };
    if (i < 7) {
      const pick = { ...q, answer: w.group, choices: shuffle([w.group, ...others]), listen: true };
      return i < 4
        ? { ...pick, ask: '잘 듣고 첫소리 글자를 골라요', show: w.en, showPicture: true }
        : { ...pick, ask: '빈칸에 들어갈 글자를 골라요', show: `_${w.en.slice(1)}` };
    }
    const wrong = others.map((x) => shuffle(FIRST[id].filter((y) => y.group === x))[0].en);
    return { ...q, ask: '첫소리를 잘 듣고 낱말을 골라요', answer: w.en, choices: shuffle([w.en, ...wrong]) };
  });
}
