// 인쇄해서 푸는 학습지예요. 단원마다 A4 문제 쪽을 만들고, 정답은 문제와 함께 들고 있어요.
// 종이에서는 소리를 들을 수 없어서 그림, 글자, 쓰기 활동으로 내요. (알파벳 이름 듣기만 어른이 읽어 줘요)
import { CHUNK, chunksIn } from './chunk.ts';
import { FIRST, lettersIn } from './first.ts';
import { LETTERS, letterRound, TWINS } from './letters.ts';
import { matchRound } from './match.ts';
import type { Card } from './match.ts';
import { MID } from './mid.ts';
import { DOWN, TONE, TONE_ID, toneOf, UP } from './tone.ts';
import { blanked, MARK, MARK_ID, markOf, marksFor, twoWrong } from './mark.ts';
import { fillLine, hole, OTHER, READINGS, SAME, WRITINGS } from './passage.ts';
import { partsOf, sameBeat, shapesOf, STRESS, STRESS_ID, stressed } from './stress.ts';
import { buildable, mixWords, repliesFor, statementsFor, TALK } from './talk.ts';
import { TEXTS } from './text.ts';
import { clashes, PACKS } from './words.ts';
import type { Word } from './words.ts';
import { shuffle } from '../utils/deck.ts';

/** 문제 하나. answer가 비어 있으면 문제가 아니라 보여 주기만 하는 칸이에요. */
export interface Item {
  /** 그림 낱말 */
  pic?: string;
  /** 그림 아래에 적을 우리말 뜻 */
  ko?: string;
  /** 보여 줄 영어. _는 답을 쓰는 칸이에요 */
  text?: string;
  choices?: string[];
  /** 섞어 놓은 낱말 (문장 만들기) */
  words?: string[];
  answer: string;
}

export type Section =
  /** circle 보기에 ○표 · write 빈칸 쓰기 · mixed 섞인 글자로 낱말 쓰기 · odd 다른 낱말 찾기 · find 같은 글자 모두 찾기
   *  build 낱말로 문장 만들기 · order 알파벳 차례 · partner 짝 글자 쓰기 · color 색칠하기 · number 차례대로 번호 쓰기 */
  | { kind: 'circle' | 'write' | 'mixed' | 'build' | 'odd' | 'find' | 'order' | 'partner' | 'color' | 'number'; ask: string; items: Item[]; /** 문장이 길어서 한 줄에 한 문제씩 놓아요 */ wide?: boolean }
  /** 줄 잇기. 묶음마다 왼쪽 문제와, 섞어 놓은 오른쪽 */
  | { kind: 'match'; ask: string; blocks: { items: Item[]; right: string[] }[] }
  /** 낱말이나 문장 따라 쓰기. again이면 아래에 빈 줄이 한 줄 더 있어요 */
  | { kind: 'copy'; ask: string; words: { en: string; ko: string; pic?: string }[]; again?: boolean }
  /** 그림과 함께 읽는 글 */
  | { kind: 'read'; ask: string; /** 글의 갈래와 제목, 보낸 사람 (5~6학년) */ head?: { label: string; title: string; from?: string }; pages: { pic: string; en: string; ko: string }[] }
  /** 예시문의 말을 바꾸어 내 글 쓰기. bank는 줄마다 골라 쓸 말이에요 */
  | { kind: 'own'; ask: string; title: string; bank: { text: string; words: string[] }[] }
  /** 알파벳 따라 쓰기 */
  | { kind: 'letters'; ask: string; letters: string[] }
  /** 오려서 쓰는 카드 */
  | { kind: 'cards'; ask: string; cards: Card[] };

/** 학습지 한 벌: 쪽마다 활동 한두 가지 */
export type Sheet = Section[][];

/** 흑백으로 인쇄하면 알 수 없는 색깔 낱말. 색깔 단원 밖에서는 내지 않아요. */
const COLORS = PACKS['34-word-color'].filter((w) => w.group === 'color').map((w) => w.en);
const inBlack = (list: Word[]) => list.filter((w) => !COLORS.includes(w.en));

const some = <T,>(list: readonly T[], n: number) => shuffle(list).slice(0, n);
const pic = (w: Word) => ({ pic: w.en, ko: w.ko });

/** 무리(group)가 골고루 들어가게 n개를 골라요 */
function spread(list: Word[], n: number): Word[] {
  const groups = shuffle([...new Set(list.map((w) => w.group))]).map((g) => shuffle(list.filter((w) => w.group === g)));
  const out: Word[] = [];
  for (let i = 0; out.length < Math.min(n, list.length); i++) {
    const w = groups[i % groups.length].pop();
    if (w) out.push(w);
  }
  return shuffle(out);
}

const match = (ask: string, blocks: Item[][]): Section => ({
  kind: 'match',
  ask,
  blocks: blocks.map((items) => {
    let right = shuffle(items.map((x) => x.answer));
    // 줄이 모두 나란하면 문제가 되지 않아요
    while (right.every((x, i) => x === items[i].answer)) right = shuffle(right);
    return { items, right };
  }),
});

const copyPages = (list: Word[]): Sheet => {
  const ask = '흐린 글자를 따라 쓰고, 옆에 한 번 더 써요';
  return [list.slice(0, 10), list.slice(10)].map((words) => [{ kind: 'copy', ask, words }]);
};

function abc(): Sheet {
  const order = (up: boolean): Section => {
    const off = some(LETTERS.slice(1), 10);
    return {
      kind: 'order',
      ask: `빈칸에 알맞은 ${up ? '대문자' : '소문자'}를 써요`,
      items: LETTERS.map((x) => {
        const c = up ? x : x.toLowerCase();
        return off.includes(x) ? { answer: c } : { text: c, answer: '' };
      }),
    };
  };
  const listen = letterRound().map(({ choices, answer }): Item => ({ choices, answer }));
  return [[{ kind: 'circle', ask: '읽어 주는 알파벳을 잘 듣고 ○표 해요', items: listen }], [order(true), order(false)]];
}

function pairs(): Sheet {
  // 대문자 I와 소문자 l은 거의 똑같이 보여서 한 묶음에 넣지 않아요
  let all = shuffle(LETTERS);
  const same = (list: string[]) => list.includes('I') && list.includes('L');
  while (same(all.slice(0, 6)) || same(all.slice(6, 12))) all = shuffle(LETTERS);
  const line = (x: string): Item => ({ text: x, answer: x.toLowerCase() });
  const find = (x: string): Item => {
    const low = x.toLowerCase();
    const n = 3 + Math.floor(Math.random() * 3);
    const others = TWINS.filter((y) => y !== x).map((y) => y.toLowerCase());
    const rest = Array.from({ length: 10 - n }, (_, i) => others[i % 3]);
    return { text: low, choices: shuffle([...Array<string>(n).fill(low), ...rest]), answer: `${n}개` };
  };
  return [
    [match('대문자와 소문자의 짝을 줄로 이어요', [all.slice(0, 6).map(line), all.slice(6, 12).map(line)])],
    [
      {
        kind: 'partner',
        ask: '대문자는 소문자로, 소문자는 대문자로 바꿔 써요',
        items: all.slice(12).map((x, i) => (i < 7 ? { text: x, answer: x.toLowerCase() } : { text: x.toLowerCase(), answer: x })),
      },
      { kind: 'find', ask: '앞의 글자와 똑같은 글자를 모두 찾아 ○표 해요', items: shuffle(TWINS).map(find) },
    ],
  ];
}

function first(id: string): Sheet {
  const list = inBlack(FIRST[id]);
  const letters = lettersIn(id);
  const a = spread(list, 10);
  const b = list.filter((w) => !a.includes(w));
  return [
    [{
      kind: 'circle',
      ask: '그림을 영어로 말해 보고, 첫소리 글자에 ○표 해요',
      items: a.map((w) => ({ ...pic(w), choices: shuffle([w.group, ...some(letters.filter((x) => x !== w.group), 3)]), answer: w.group })),
    }],
    [{
      kind: 'write',
      ask: '빈칸에 첫소리 글자를 써서 낱말을 완성해요',
      items: some(b.length < 8 ? [...b, ...some(a, 8 - b.length)] : b, 8).map((w) => ({ ...pic(w), text: `_${w.en.slice(1)}`, answer: w.group })),
    }],
  ];
}

function mid(id: string): Sheet {
  const list = inBlack(MID[id]);
  const a = spread(list, 10);
  const mix = (w: Word) => {
    let x = shuffle([...w.en]);
    while (x.join('') === w.en) x = shuffle(x);
    return x;
  };
  const b = list.filter((w) => !a.includes(w)).slice(0, 7);
  return [
    [{ kind: 'write', ask: '빈칸에 가운데 글자를 써서 낱말을 완성해요', items: a.map((w) => ({ ...pic(w), text: w.en.replace(w.group, '_'), answer: w.group })) }],
    [{ kind: 'mixed', ask: '섞인 글자를 차례로 놓아 낱말을 써요', items: b.map((w) => ({ ...pic(w), choices: mix(w), answer: w.en })) }],
  ];
}

function end(id: string): Sheet {
  const list = CHUNK[id];
  const groups = shuffle(chunksIn(id));
  const of = (g: string) => shuffle(list.filter((w) => w.group === g));
  const line = groups.map(of);
  return [
    [
      match('끝소리가 같은 낱말끼리 줄로 이어요', [line.slice(0, 3), line.slice(3)].map((half) => half.map(([a, b]) => ({ pic: a.en, text: a.en, answer: b.en })))),
      {
        kind: 'odd',
        ask: '끝소리가 다른 낱말을 하나 찾아 ○표 해요',
        items: groups.map((g) => {
          const w = some(list.filter((x) => x.group !== g), 1)[0];
          return { choices: shuffle([w, ...of(g)]).map((x) => x.en), answer: w.en };
        }),
      },
    ],
    [{ kind: 'write', ask: '빈칸에 끝소리를 써서 낱말을 완성해요', items: spread(list, 10).map((w) => ({ ...pic(w), text: w.en.replace(w.group, '_'), answer: w.group })) }],
  ];
}

function blend(id: string): Sheet {
  const list = CHUNK[id];
  const a = spread(list, 10);
  return [
    [{ kind: 'circle', ask: '그림을 영어로 말해 보고, 들어 있는 소리에 ○표 해요', items: a.map((w) => ({ ...pic(w), choices: chunksIn(id), answer: w.group })) }],
    [{ kind: 'write', ask: '빈칸에 sh, ch, th 가운데 알맞은 것을 써요', items: shuffle(list.filter((w) => !a.includes(w))).map((w) => ({ ...pic(w), text: w.en.replace(w.group, '_'), answer: w.group })) }],
  ];
}

const clashFree = (list: Word[]) => list.every((w) => !clashes(w.en).some((x) => x !== w.en && list.some((y) => y.en === x)));

const circleWords = (list: Word[], pack: Word[]): Section => ({
  kind: 'circle',
  ask: '그림에 맞는 낱말에 ○표 해요',
  items: list.map((w) => {
    const others = some(pack.filter((x) => x.group === w.group && x !== w && !clashes(w.en).includes(x.en)), 2);
    return { pic: w.en, choices: shuffle([w, ...others]).map((x) => x.en), answer: w.en };
  }),
});

function word(id: string): Sheet {
  const pack = PACKS[id];
  if (id === '34-word-color') {
    // 흑백으로 인쇄해도 풀 수 있게 색깔은 직접 칠해요. 흰색과 회색은 색연필로 칠하기 어려워서 줄 잇기에만 내요.
    const colors = pack.filter((w) => w.group === 'color');
    const paint = colors.filter((w) => !['white', 'gray'].includes(w.en));
    const hard = colors.filter((w) => !paint.includes(w));
    return [
      [
        { kind: 'color', ask: '낱말을 읽고 알맞은 색으로 칠해요', items: shuffle(paint).map((w) => ({ text: w.en, answer: w.ko })) },
        match('낱말과 뜻을 줄로 이어요', [0, 1].map((i) => shuffle([hard[i], ...paint.slice(i * 2, i * 2 + 2)]).map((w) => ({ text: w.en, answer: w.ko })))),
      ],
      [circleWords(shuffle(pack.filter((w) => w.group !== 'color')), pack)],
      ...copyPages(pack),
    ];
  }
  // 줄 잇기 한 묶음에는 그림이 헷갈리는 낱말이 함께 나오지 않아요
  let all = shuffle(pack);
  while (!clashFree(all.slice(0, 5)) || !clashFree(all.slice(5, 10))) all = shuffle(pack);
  const line = (w: Word): Item => ({ pic: w.en, answer: w.en });
  return [
    [match('그림과 낱말을 줄로 이어요', [all.slice(0, 5).map(line), all.slice(5, 10).map(line)])],
    [circleWords(all.slice(10), pack)],
    ...copyPages(pack),
  ];
}

/** 강세: 세게 읽는 곳에 ○표, 세게 읽는 곳이 같은 낱말에 ○표, 따라 쓰기 */
function stress(): Sheet {
  const list = shuffle(STRESS[STRESS_ID]);
  const long = list.filter((w) => partsOf(w.en).length === 3);
  const same = long.slice(0, 5);
  return [
    [{ kind: 'circle', ask: '소리 내어 읽어 보고, 세게 읽는 곳을 바르게 나타낸 것에 ○표 해요', items: some(list, 10).map((w) => ({ ...pic(w), choices: shapesOf(w.en), answer: stressed(w.en) })) }],
    [{ kind: 'circle', wide: true, ask: '파란 낱말과 세게 읽는 곳이 같은 낱말에 ○표 해요', items: same.map((w) => ({ pic: w.en, text: stressed(w.en), ...sameBeat(w.en) })) }],
    [{ kind: 'copy', ask: '세게 읽는 곳을 힘주어 읽으며 따라 써요', words: STRESS[STRESS_ID].slice(0, 9) }],
    [{ kind: 'copy', ask: '세게 읽는 곳을 힘주어 읽으며 따라 써요', words: STRESS[STRESS_ID].slice(9) }],
  ];
}

/** 억양: 끝을 올리는지 내리는지, 묻는 말에 알맞은 대답, 따라 쓰기 */
function tone(): Sheet {
  const list = shuffle(TONE[TONE_ID]);
  const copy = (from: number): Section[] => [{ kind: 'copy', ask: '끝을 올리거나 내려 읽으며 따라 써요', words: TONE[TONE_ID].slice(from, from + 6), again: true }];
  return [
    [{ kind: 'circle', ask: '소리 내어 읽어 보고, 문장 끝을 어떻게 읽는지 ○표 해요', items: some(list, 10).map((l) => ({ pic: l.pic, text: l.en, choices: [UP, DOWN], answer: toneOf(l) })) }],
    [{ kind: 'circle', wide: true, ask: '묻는 말을 읽고, 알맞은 대답에 ○표 해요', items: some(list.filter((l) => l.reply), 5).map((l) => ({ pic: l.pic, text: l.en, choices: shuffle([l.reply!, ...l.wrong!]), answer: l.reply! })) }],
    copy(0),
    copy(6),
  ];
}

/** 문장 부호: 빈칸에 부호 쓰기, 바른 문장 찾기, 틀린 곳 고쳐 쓰기, 따라 쓰기 */
function mark(): Sheet {
  const all = MARK[MARK_ID];
  const copy = (from: number): Section[] => [{ kind: 'copy', ask: '대문자와 문장 부호를 살펴보며 따라 써요', words: all.slice(from, from + 6), again: true }];
  return [
    [{ kind: 'write', wide: true, ask: '빈칸에 알맞은 문장 부호( . ? , )를 써요', items: some(all, 8).map((l) => ({ pic: l.pic, text: blanked(l), answer: markOf(l) })) }],
    [{ kind: 'circle', wide: true, ask: '바르게 쓴 문장에 ○표 해요', items: some(all, 6).map((l) => ({ pic: l.pic, choices: marksFor(l), answer: l.en })) }],
    [{ kind: 'build', ask: '틀린 곳이 두 군데 있어요. 바르게 고쳐 써요', items: some(all, 5).map((l) => ({ pic: l.pic, ko: l.ko, words: [twoWrong(l)], answer: l.en })) }],
    copy(0),
    copy(6),
  ];
}

/** 읽기: 글 읽기, 답하기, 같은지 다른지와 빈칸, 차례, 따라 쓰기 */
function reading(id: string): Sheet {
  const t = READINGS[id];
  const { label, title, from } = t;
  const copy = (list: typeof t.lines): Section[] => [{ kind: 'copy', ask: '흐린 문장을 따라 쓰고, 아래에 한 번 더 써요', words: list, again: true }];
  let mixed = shuffle(t.lines);
  while (mixed.every((l, i) => l === t.lines[i])) mixed = shuffle(t.lines);
  return [
    [{ kind: 'read', ask: '제목과 그림을 먼저 보고, 글을 소리 내어 읽어요', head: { label, title, from }, pages: t.lines.map((l) => ({ ...l, ko: '' })) }],
    [{ kind: 'circle', wide: true, ask: '글을 다시 읽고, 알맞은 대답에 ○표 해요', items: shuffle(t.asks).map((a) => ({ pic: t.lines[a.at].pic, text: a.q, choices: shuffle([a.answer, ...a.wrong]), answer: a.answer })) }],
    [
      { kind: 'circle', wide: true, ask: '글과 같은지 다른지 ○표 해요', items: shuffle(t.facts).map((f) => ({ text: f.en, choices: [SAME, OTHER], answer: f.same ? SAME : OTHER })) },
      { kind: 'write', wide: true, ask: '글에서 낱말을 찾아 빈칸에 써요', items: shuffle(t.gaps).map((g) => ({ pic: t.lines[g.at].pic, text: hole(t.lines[g.at].en, g.word), answer: g.word })) },
    ],
    ...(t.steps ? [[{ kind: 'number', ask: '일이 일어난 차례대로 1부터 8까지 번호를 써요', items: mixed.map((l) => ({ pic: l.pic, answer: String(t.lines.indexOf(l) + 1) })) } satisfies Section]] : []),
    copy(t.lines.slice(0, 4)),
    copy(t.lines.slice(4)),
  ];
}

/** 쓰기: 예시문 읽기, 빈칸에 들어갈 말, 문장 만들기, 따라 쓰기, 내 글 쓰기 */
function writing(id: string): Sheet {
  const t = WRITINGS[id];
  const model = t.lines.map((l) => fillLine(l));
  return [
    [{ kind: 'read', ask: '예시문을 소리 내어 읽어요', head: { label: t.label, title: t.title }, pages: model }],
    [{
      kind: 'circle', wide: true, ask: '그림에 맞게 빈칸에 들어갈 말에 ○표 해요',
      items: some(t.lines.filter((l) => l.slots), 5).map((l) => {
        const n = Math.floor(Math.random() * l.slots!.length);
        return { pic: l.slots![n][2], ko: l.slots![n][1], text: l.en.replace('{}', '____'), choices: shuffle([l.slots![n], ...some(l.slots!.filter((_, i) => i !== n), 2)]).map((s) => s[0]), answer: l.slots![n][0] };
      }),
    }],
    [{ kind: 'build', ask: '낱말을 차례로 놓아 문장을 써요', items: some(model.filter((l) => l.en.split(' ').length > 2), 5).map((l) => ({ pic: l.pic, ko: l.ko, words: mixWords(l.en), answer: l.en })) }],
    [{ kind: 'copy', ask: '예시문을 따라 써요', words: model, again: true }],
    [{ kind: 'own', ask: `말을 바꾸어 나의 ${t.label}${/[가-힣]$/.test(t.label) && (t.label.charCodeAt(t.label.length - 1) - 0xac00) % 28 ? '을' : '를'} 써요`, title: t.title, bank: t.lines.map((l) => ({ text: l.en.replace('{}', '____'), words: (l.slots ?? []).map((s) => s[0]) })) }],
  ];
}

function talk(id: string): Sheet {
  const wide = id.startsWith('56');
  const all = shuffle(TALK[id]);
  const asked = all.filter((l) => l.ask).slice(0, 4);
  const rest = all.filter((l) => !asked.includes(l));
  const copy = (list: typeof all): Section[] => [{ kind: 'copy', ask: '흐린 문장을 따라 쓰고, 아래에 한 번 더 써요', words: list, again: true }];
  const say: Section = { kind: 'circle', wide, ask: '그림에 맞는 문장에 ○표 해요', items: rest.map((l) => ({ pic: l.pic, choices: statementsFor(id, l), answer: l.en })) };
  const reply: Section = {
    kind: 'circle', wide,
    ask: '그림을 보고, 알맞은 대답에 ○표 해요',
    items: asked.map((l) => ({ pic: l.pic, text: l.ask, choices: repliesFor(id, l), answer: l.reply ?? l.en })),
  };
  return [
    // 5~6학년은 문장이 길어서 활동마다 한 쪽씩 써요
    ...(wide ? [[say], [reply]] : [asked.length ? [say, reply] : [say]]),
    [{
      kind: 'build',
      ask: '낱말을 차례로 놓아 문장을 써요',
      items: some(all.filter(buildable), wide ? 5 : 6).map((l) => ({ pic: l.pic, ko: l.ko, words: mixWords(l.en), answer: l.en })),
    }],
    copy(TALK[id].slice(0, 5)),
    copy(TALK[id].slice(5)),
  ];
}

function text(id: string): Sheet {
  const { kind, pages, asks } = TEXTS[id];
  const name = kind === 'chant' ? '찬트' : '이야기';
  const copy = (list: typeof pages): Section[] => [
    { kind: 'copy', ask: '흐린 문장을 따라 쓰고, 아래에 한 번 더 써요', words: list.map((p) => ({ en: p.short, ko: p.shortKo, pic: p.pic })), again: true },
  ];
  let mixed = shuffle(pages);
  while (mixed.every((p, i) => p === pages[i])) mixed = shuffle(pages);
  return [
    [{ kind: 'read', ask: kind === 'chant' ? '손뼉을 치며 찬트를 읽어요' : '그림을 보며 이야기를 읽어요', pages }],
    [{ kind: 'circle', ask: `${name}를 다시 읽고, 알맞은 대답에 ○표 해요`, items: some(asks, 6).map((a) => ({ pic: pages[a.page].pic, text: a.q, choices: shuffle([a.answer, ...a.wrong]), answer: a.answer })) }],
    [{ kind: 'number', ask: `${name}에 나온 차례대로 1부터 8까지 번호를 써요`, items: mixed.map((p) => ({ pic: p.pic, answer: String(pages.indexOf(p) + 1) })) }],
    copy(pages.slice(0, 4)),
    copy(pages.slice(4)),
  ];
}

const trace = (): Sheet =>
  [[0, 7], [7, 14], [14, 20], [20, 26]].map(([from, to]) => [
    { kind: 'letters', ask: '번호 차례대로 따라 쓰고, 남은 칸에 더 써요', letters: LETTERS.slice(from, to) },
  ]);

const cards = (pack: string): Sheet =>
  [0, 1].map(() => [{ kind: 'cards', ask: '선을 따라 오려서 뒤집어 놓고, 그림과 낱말의 짝을 찾아요', cards: matchRound(pack) }]);

/** 단원 id마다 학습지를 만드는 함수. 열린 단원은 모두 있어야 해요. 낱말 묶음은 저절로 들어가요. */
export const SHEETS: Record<string, (pack: string) => Sheet> = {
  '34-sound-abc': abc,
  '34-sound-pair': pairs,
  '34-sound-trace': trace,
  ...Object.fromEntries(Object.keys(FIRST).map((id) => [id, () => first(id)])),
  ...Object.fromEntries(Object.keys(MID).map((id) => [id, () => mid(id)])),
  '34-sound-end': () => end('34-sound-end'),
  '34-sound-blend': () => blend('34-sound-blend'),
  [STRESS_ID]: stress,
  [TONE_ID]: tone,
  [MARK_ID]: mark,
  ...Object.fromEntries(Object.keys(PACKS).map((id) => [id, () => word(id)])),
  ...Object.fromEntries(Object.keys(TALK).map((id) => [id, () => talk(id)])),
  ...Object.fromEntries(Object.keys(TEXTS).map((id) => [id, () => text(id)])),
  ...Object.fromEntries(Object.keys(READINGS).map((id) => [id, () => reading(id)])),
  ...Object.fromEntries(Object.keys(WRITINGS).map((id) => [id, () => writing(id)])),
  '34-word-match': cards,
};

/** 활동 하나의 정답 목록 */
export const answersOf = (s: Section): string[] => {
  const items = s.kind === 'match' ? s.blocks.flatMap((b) => b.items) : 'items' in s ? s.items : [];
  return items.filter((x) => x.answer).map((x) => (s.kind === 'match' && x.text ? `${x.text} – ${x.answer}` : s.kind === 'color' ? `${x.text} – ${x.answer}` : x.answer));
};
