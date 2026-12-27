// 대문자와 문장 부호 단원이에요. 문장마다 고칠 곳이 하나뿐이고 답도 하나예요.
import type { Question } from './question.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const MARK_ID = '56-sound-mark';

export interface MarkLine {
  en: string;
  ko: string;
  pic: string;
  /** 꼭 대문자로 써야 하는 낱말 (문장 첫 낱말, I, 이름, 요일) */
  cap: string;
}

export const MARK: Record<string, MarkLine[]> = {
  [MARK_ID]: [
    { en: 'My dog is big.', ko: '내 개는 커요', pic: 'dog', cap: 'My' },
    { en: 'His name is Jun.', ko: '그의 이름은 준이에요', pic: 'say-name', cap: 'Jun' },
    { en: 'I play soccer on Monday.', ko: '나는 월요일에 축구를 해요', pic: 'soccer', cap: 'Monday' },
    { en: 'We swim on Sunday.', ko: '우리는 일요일에 수영해요', pic: 'swim', cap: 'Sunday' },
    { en: 'Are you ready?', ko: '준비됐어요?', pic: 'race', cap: 'Are' },
    { en: 'What time is it?', ko: '몇 시예요?', pic: 'time#5', cap: 'What' },
    { en: 'Can I go home?', ko: '집에 가도 돼요?', pic: 'house', cap: 'I' },
    { en: 'Do you like pizza?', ko: '피자를 좋아해요?', pic: 'pizza', cap: 'Do' },
    { en: 'Where is the bank?', ko: '은행이 어디에 있어요?', pic: 'bank', cap: 'Where' },
    { en: 'I like apples, milk and bread.', ko: '나는 사과, 우유, 빵을 좋아해요', pic: 'milk', cap: 'I' },
    { en: 'He has a cat, a dog and a bird.', ko: '그는 고양이, 개, 새를 길러요', pic: 'bird', cap: 'He' },
    { en: 'She can sing, dance and swim.', ko: '그녀는 노래, 춤, 수영을 할 수 있어요', pic: 'sing', cap: 'She' },
  ],
};

export const NAMES: Record<string, string> = { '.': '. 마침표', '?': '? 물음표', ',': ', 쉼표' };
/** 빈칸으로 둘 문장 부호: 쉼표가 있으면 쉼표, 없으면 문장 끝 부호 */
export const markOf = (l: MarkLine) => (l.en.includes(',') ? ',' : l.en.at(-1)!);
export const blanked = (l: MarkLine) => (l.en.includes(',') ? l.en.replace(',', '_') : `${l.en.slice(0, -1)}_`);
/** 대문자로 쓸 낱말을 소문자로 잘못 쓴 문장 */
export const lowCap = (l: MarkLine) => l.en.split(' ').map((w) => (w.replace(/[.,?]/g, '') === l.cap ? w.toLowerCase() : w)).join(' ');
/** 묻는 말에 마침표를 찍거나, 마침표를 빠뜨린 문장 */
const badEnd = (en: string) => (en.endsWith('?') ? `${en.slice(0, -1)}.` : en.slice(0, -1));
export const marksFor = (l: MarkLine) => shuffle([l.en, lowCap(l), badEnd(l.en)]);
/** 두 곳을 모두 고쳐야 하는 문장 (학습지) */
export const twoWrong = (l: MarkLine) => badEnd(lowCap(l));
const wordsIn = (l: MarkLine) => [...new Set(lowCap(l).replace(/[.,?]/g, '').split(' '))];

const deck = makeDeck(MARK[MARK_ID]);

/** 한 판: 빈칸에 문장 부호 넣기 4문제, 바르게 쓴 문장 찾기 3문제, 대문자로 고칠 낱말 찾기 3문제 */
export function markRound(): Question[] {
  const list = deck(10);
  const comma = list.filter((l) => l.en.includes(',')).slice(0, 2);
  const rest = list.filter((l) => !comma.includes(l));
  const first = shuffle([...comma, ...rest.slice(0, 4 - comma.length)]);
  return [...first, ...rest.slice(4 - comma.length)].map((l, i): Question => {
    const q = { say: l.en, ko: l.ko, word: l.en, listen: true };
    if (i < 4) return { ...q, ask: '빈칸에 알맞은 문장 부호를 골라요', show: blanked(l), fill: markOf(l), answer: NAMES[markOf(l)], choices: Object.values(NAMES) };
    if (i < 7) return { ...q, ask: '바르게 쓴 문장을 골라요', show: l.pic, showPicture: true, answer: l.en, choices: marksFor(l) };
    const low = l.cap.toLowerCase();
    return { ...q, ask: '대문자로 고쳐야 할 낱말을 골라요', show: l.pic, showPicture: true, line: lowCap(l), answer: low, choices: shuffle([low, ...shuffle(wordsIn(l).filter((w) => w !== low)).slice(0, 2)]) };
  });
}
