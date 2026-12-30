// 도전 문제: 그림 도움 없이 듣고 쓰는 한 단계 어려운 문제예요. 낱말, 표현, 5~6학년 읽기 단원에서 나와요.
import type { Question } from './question.ts';
import { hole, READINGS } from './passage.ts';
import { buildable, mixWords, TALK } from './talk.ts';
import type { Line } from './talk.ts';
import { clashes, PACKS } from './words.ts';
import type { Word } from './words.ts';
import { shuffle } from '../utils/deck.ts';

export const canHard = (id: string) => Boolean(PACKS[id] || TALK[id] || READINGS[id]);
/** 도전 별을 저장하는 이름. 단원 별과 같은 자리에 따로 쌓여요 */
export const hardKey = (id: string) => `${id}-hard`;
export const hardHow = (id: string) =>
  PACKS[id] ? '세 낱말을 이어 듣고, 뜻을 고르고, 남는 글자가 섞인 글자판으로 낱말을 써요.'
  : TALK[id] ? '문장을 듣고 뜻을 고르고, 들은 문장을 받아써요. 마지막에는 우리말만 보고 문장을 만들어요.'
  : '글을 보지 않고 듣고 답해요. 빈칸에 낱말을 쓰고, 들은 문장을 받아써요.';

/** 소리가 같아서 듣기만으로는 가를 수 없는 낱말 */
export const SOUND_SAME = [
  ['to', 'two', 'too'], ['for', 'four'], ['their', 'there', "they're"], ['your', "you're"], ['its', "it's"], ['here', 'hear'],
  ['by', 'buy', 'bye'], ['no', 'know'], ['right', 'write'], ['see', 'sea'], ['meet', 'meat'], ['son', 'sun'], ["who's", 'whose'],
  ['our', 'hour'], ['i', 'eye'], ['one', 'won'], ['eight', 'ate'], ['week', 'weak'], ['read', 'red'], ['new', 'knew'], ['be', 'bee'], ['wear', 'where'], ['a', 'an', 'the'], ['can', "can't"], ['is', 'his'],
];
export const bare = (word: string) => word.toLowerCase().replace(/[^a-z']/g, '');
/** we와 we're처럼 끝에 살짝 붙은 소리도 가르기 어려워요 */
export const same = (a: string, b: string) => a.split("'")[0] === b.split("'")[0] || SOUND_SAME.some((g) => g.includes(a) && g.includes(b));

/** 글자판에 넣을 글자: 낱말의 글자에 남는 글자 둘(모음 하나, 자음 하나)을 섞어요 */
const letters = (word: string) => {
  const free = (list: string) => shuffle([...list].filter((x) => !word.toLowerCase().includes(x)))[0];
  return shuffle([...word, free('aeiou'), free('bcdfghklmnprstw')]);
};
/** 문장의 낱말에, 다른 문장에서 온 남는 낱말 하나를 섞어요 */
const dictate = (en: string, ko: string, others: string[]): Question => {
  const own = en.split(' ').map(bare);
  const extra = shuffle(others.flatMap((x) => x.split(' ')).filter((w) => bare(w) && own.every((x) => !same(x, bare(w)))))[0];
  return { ask: '잘 듣고 문장을 받아써요. 남는 낱말이 하나 있어요', say: en, ko, answer: en, choices: [], tiles: shuffle(extra ? [...en.split(' '), extra] : en.split(' ')) };
};
const translate = (en: string, ko: string): Question => ({ ask: '우리말에 맞게 문장을 만들어요', say: en, hint: ko, quiet: true, ko, answer: en, choices: [], tiles: mixWords(en) });

function hardWords(id: string): Question[] {
  const pack = PACKS[id];
  const all = shuffle(pack);
  /** w와 함께 낼 낱말 셋: 같은 무리부터, 서로 헷갈리지 않는 것으로 */
  const withOthers = (w: Word) => {
    const list = [w];
    const rest = shuffle(pack.filter((x) => x !== w));
    for (const x of [...rest.filter((r) => r.group === w.group), ...rest.filter((r) => r.group !== w.group)])
      if (list.length < 4 && list.every((y) => !clashes(y.en).includes(x.en) && y.ko !== x.ko)) list.push(x);
    return list;
  };
  const spell = all.filter((w) => w.en.length >= 3 && w.en.length <= 6).slice(0, 4);
  const rest = all.filter((w) => !spell.includes(w));
  return [
    ...rest.slice(0, 2).map((w): Question => {
      const list = withOthers(w);
      return { ask: '세 낱말을 듣고, 나오지 않은 그림을 골라요', say: list.slice(1).map((x) => x.en).join(', '), after: w.en, word: w.en, ko: w.ko, pictures: true, answer: w.en, choices: shuffle(list).map((x) => x.en) };
    }),
    ...rest.slice(2, 4).map((w): Question => ({ ask: '잘 듣고 뜻을 골라요', say: w.en, word: w.en, ko: w.ko, answer: w.ko, choices: shuffle(withOthers(w)).map((x) => x.ko) })),
    ...rest.slice(4, 6).map((w): Question => ({ ask: '뜻에 맞는 낱말을 골라요', say: w.en, hint: w.ko, quiet: true, ko: w.ko, answer: w.en, choices: shuffle(withOthers(w)).map((x) => x.en) })),
    ...spell.map((w): Question => ({ ask: '잘 듣고 낱말을 써요. 남는 글자가 두 개 있어요', say: w.en, hint: w.ko, ko: w.ko, answer: w.en, choices: [], tiles: letters(w.en) })),
  ];
}

function hardTalk(id: string): Question[] {
  const all = TALK[id];
  const build = shuffle(all.filter(buildable));
  // 너무 긴 문장은 받아쓰기에 내지 않아요
  const heard = build.filter((l) => l.en.split(' ').length <= 8).slice(0, 4);
  const made = build.filter((l) => !heard.includes(l)).slice(0, 3);
  const mean = shuffle(all.filter((l) => !heard.includes(l) && !made.includes(l))).slice(0, 10 - heard.length - made.length);
  const shared = (a: Line, b: Line) => a.en.split(' ').filter((w) => b.en.split(' ').includes(w)).length;
  return [
    ...mean.map((l): Question => {
      const others = shuffle(all.filter((x) => x.ko !== l.ko)).sort((a, b) => shared(b, l) - shared(a, l)).map((x) => x.ko);
      return { ask: '잘 듣고 뜻을 골라요', say: l.en, word: l.en, ko: l.ko, answer: l.ko, choices: shuffle([l.ko, ...[...new Set(others)].slice(0, 3)]) };
    }),
    ...heard.map((l) => dictate(l.en, l.ko, all.filter((x) => x !== l).map((x) => x.en))),
    ...made.map((l) => translate(l.en, l.ko)),
  ];
}

function hardReading(id: string): Question[] {
  const t = READINGS[id];
  const gaps = shuffle(t.gaps).sort((a, b) => Number(a.word.length > 6) - Number(b.word.length > 6)).slice(0, 2);
  // 빈칸 문제에 나온 문장은 받아쓰기와 문장 만들기에 다시 내지 않아요
  const long = shuffle(t.lines.filter((l, i) => l.en.split(' ').length >= 3 && !gaps.some((g) => g.at === i)));
  return [
    ...shuffle(t.asks).slice(0, 4).sort((a, b) => a.at - b.at).map((a): Question => ({
      ask: '글의 한 부분을 듣고 물음에 답해요', say: t.lines.slice(Math.max(0, a.at - 1), a.at + 2).map((l) => l.en).join(' '), line: a.q,
      word: a.answer, ko: a.ko, answer: a.answer, choices: shuffle([a.answer, ...a.wrong]),
    })),
    ...gaps.map((g): Question => {
      const l = t.lines[g.at];
      return { ask: '빈칸에 들어갈 낱말을 써요. 남는 글자가 두 개 있어요', say: l.en, line: hole(l.en, g.word), hint: l.ko, quiet: true, word: l.en, ko: l.ko, answer: g.word, choices: [], tiles: letters(g.word) };
    }),
    ...long.slice(0, 2).map((l) => dictate(l.en, l.ko, t.lines.filter((x) => x !== l).map((x) => x.en))),
    ...long.slice(2, 4).map((l) => translate(l.en, l.ko)),
  ];
}

/** 도전 한 판 (10문제) */
export const hardRound = (id: string): Question[] => (PACKS[id] ? hardWords(id) : TALK[id] ? hardTalk(id) : hardReading(id));
