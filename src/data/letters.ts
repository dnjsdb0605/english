// 알파벳 문제를 만들어요: 이름 듣고 찾기(letterRound), 대문자와 소문자 짝 찾기(pairRound)
import type { Question } from './question.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

/** 이름이 비슷하게 들리는 글자. 작은 스피커로는 가르기 어려워서 한 문제에 함께 내지 않아요. */
export const SOUND_ALIKE = ['BCDEGPTVZ', 'AJKH', 'MN', 'FSX', 'IY', 'QUW'];

const alike = (a: string, b: string) => SOUND_ALIKE.some((g) => g.includes(a) && g.includes(b));

const drawUpper = makeDeck(LETTERS);
const drawLower = makeDeck(LETTERS);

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
  const upper = drawUpper(5);
  const lower = drawLower(5, upper);
  return [...upper.map((x) => question(x, false)), ...lower.map((x) => question(x, true))];
}

/** 뒤집거나 돌리면 똑같이 생긴 소문자 b, d, p, q */
export const TWINS = [...'BDPQ'];
const drawTwins = makeDeck(TWINS);
const drawPairs = makeDeck(LETTERS);

/** 대문자 I와 소문자 l은 거의 똑같이 보여서 서로의 보기에 넣지 않아요. */
const lookSame = (a: string, b: string) => (a === 'I' && b === 'L') || (a === 'L' && b === 'I');

function pair(letter: string, toLower: boolean, others: string[]): Question {
  const low = (x: string) => x.toLowerCase();
  return {
    say: letter,
    show: toLower ? letter : low(letter),
    ask: toLower ? '짝이 되는 소문자를 골라요' : '짝이 되는 대문자를 골라요',
    answer: toLower ? low(letter) : letter,
    choices: shuffle([letter, ...others]).map((x) => (toLower ? low(x) : x)),
  };
}

/** 한 판: 소문자 고르기 4문제, 대문자 고르기 3문제, b·d·p·q 가르기 3문제. 같은 글자는 한 번만 나와요. */
export function pairRound(): Question[] {
  const twins = drawTwins(3);
  const letters = drawPairs(7, twins);
  const others = (x: string) => shuffle(LETTERS.filter((y) => y !== x && !lookSame(x, y))).slice(0, 3);
  return [
    ...letters.map((x, i) => pair(x, i < 4, others(x))),
    ...twins.map((x) => pair(x, true, TWINS.filter((y) => y !== x))),
  ];
}
