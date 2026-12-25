// 문장 억양 단원이에요. Yes나 No로 답하는 물음은 끝을 올리고, 무엇·어디를 묻는 말과 보통 문장은 끝을 내려요.
import type { Question } from './question.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const TONE_ID = '56-sound-tone';

export interface ToneLine {
  en: string;
  ko: string;
  pic: string;
  /** 끝을 올려 읽는 문장 */
  up: boolean;
  /** 묻는 말이면 알맞은 대답과 맞지 않는 대답 둘 */
  reply?: string;
  wrong?: [string, string];
}

export const TONE: Record<string, ToneLine[]> = {
  [TONE_ID]: [
    { en: 'Are you ready?', ko: '준비됐어요?', pic: 'race', up: true, reply: 'Yes, I am.', wrong: ["It's a race.", "I'm Mina."] },
    { en: 'Do you like apples?', ko: '사과를 좋아해요?', pic: 'apple', up: true, reply: 'Yes, I do.', wrong: ["They're red.", 'Yes, I am.'] },
    { en: 'Is it raining?', ko: '비가 와요?', pic: 'rain', up: true, reply: 'Yes, it is.', wrong: ['Yes, I can.', "It's Monday."] },
    { en: 'Can you swim?', ko: '수영할 수 있어요?', pic: 'swim', up: true, reply: 'Yes, I can.', wrong: ['Yes, it is.', "It's water."] },
    { en: 'Is this your bag?', ko: '이것은 당신의 가방이에요?', pic: 'bag', up: true, reply: "No, it isn't.", wrong: ["No, I can't.", "It's a desk."] },
    { en: 'Do you have a pen?', ko: '펜이 있어요?', pic: 'pen', up: true, reply: "No, I don't.", wrong: ["No, it isn't.", "It's five o'clock."] },
    { en: "What's your name?", ko: '이름이 뭐예요?', pic: 'say-name', up: false, reply: "I'm Jun.", wrong: ['Yes, I am.', "I'm fine, thank you."] },
    { en: 'How are you?', ko: '어떻게 지내요?', pic: 'say-hello', up: false, reply: "I'm fine, thank you.", wrong: ["I'm Jun.", 'Yes, I do.'] },
    { en: 'What time is it?', ko: '몇 시예요?', pic: 'time#5', up: false, reply: "It's five o'clock.", wrong: ['Yes, it is.', "It's Monday."] },
    { en: 'Where is the bank?', ko: '은행이 어디에 있어요?', pic: 'bank', up: false, reply: "It's next to the school.", wrong: ["No, it isn't.", "It's five o'clock."] },
    { en: "I'm very happy.", ko: '나는 정말 행복해요', pic: 'happy', up: false },
    { en: 'I like milk.', ko: '나는 우유를 좋아해요', pic: 'milk', up: false },
  ],
};

export const UP = '끝을 올려요 ↗';
export const DOWN = '끝을 내려요 ↘';
export const toneOf = (l: ToneLine) => (l.up ? UP : DOWN);
export const marked = (l: ToneLine) => `${l.en} ${l.up ? '↗' : '↘'}`;

/** 끝을 올리는 문장 하나와 내리는 문장 둘 (l이 내리는 문장이면 거꾸로) */
export const oddTone = (l: ToneLine) => shuffle([l, ...shuffle(TONE[TONE_ID].filter((x) => x.up !== l.up)).slice(0, 2)]).map((x) => x.en);

const deck = makeDeck(TONE[TONE_ID]);

/** 한 판: 끝을 올리는지 내리는지 4문제, 올리는(내리는) 문장 찾기 3문제, 묻는 말에 답하기 3문제 */
export function toneRound(): Question[] {
  const list = deck(10);
  const asks = list.filter((l) => l.reply).slice(0, 3);
  return [...list.filter((l) => !asks.includes(l)), ...asks].map((l, i): Question => {
    const q = { ko: l.ko, word: marked(l), after: l.en };
    if (i < 4) return { ...q, ask: '잘 듣고, 문장 끝을 어떻게 읽는지 골라요', say: l.en, show: l.pic, showPicture: true, line: l.en, listen: true, answer: toneOf(l), choices: [UP, DOWN] };
    if (i < 7) {
      const choices = oddTone(l);
      return { ...q, ask: `끝을 ${l.up ? '올려' : '내려'} 읽는 문장을 골라요`, say: choices.join(' '), show: l.up ? '↗' : '↘', answer: l.en, choices };
    }
    return { ...q, ask: '잘 듣고 알맞은 대답을 골라요', say: l.en, show: l.pic, showPicture: true, listen: true, word: `${l.en} ${l.reply}`, after: `${l.en} ${l.reply}`, answer: l.reply!, choices: shuffle([l.reply!, ...l.wrong!]) };
  });
}
