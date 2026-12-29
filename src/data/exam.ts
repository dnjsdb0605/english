// 단원 평가 시험지: 고른 단원에서 듣기, 고르기, 읽기, 쓰기 문제를 골고루 뽑아요.
import { clashes, PACKS } from './words.ts';
import type { Word } from './words.ts';
import { buildable, mixWords, picturesFor, repliesFor, statementsFor, TALK } from './talk.ts';
import type { Line } from './talk.ts';
import { READINGS } from './passage.ts';
import type { Reading } from './passage.ts';
import { shuffle } from '../utils/deck.ts';

export interface ExamQ {
  /** hear 듣고 그림 · hearReply 듣고 대답 · name 그림 보고 낱말 · mean 낱말 뜻 · say 그림과 문장 · read 글 읽기 · spell 낱말 쓰기 · build 문장 쓰기 */
  kind: 'hear' | 'hearReply' | 'name' | 'mean' | 'say' | 'read' | 'spell' | 'build';
  ask: string;
  /** 선생님이 읽어 줄 말과 뜻 */
  script?: { en: string; ko: string };
  pic?: string;
  ko?: string;
  text?: string;
  choices?: string[];
  words?: string[];
  answer: string;
  /** 어느 단원에서 나왔나 */
  from: string;
}
export interface Exam {
  /** 듣기, 고르기, 읽기, 쓰기 차례 */
  list: ExamQ[];
  reading?: Reading;
}

export const COUNTS = [10, 20];
export const MARKS = ['①', '②', '③', '④'];
export const canTest = (id: string) => Boolean(PACKS[id] || TALK[id] || READINGS[id]);

/** 흑백으로 인쇄하면 알 수 없는 색깔 낱말은 내지 않아요 */
const words = (id: string): Word[] => (PACKS[id] ?? []).filter((w) => w.group !== 'color');
/** 고른 단원에서 낼 수 있는 문제 수. 같은 낱말과 문장은 한 번만 내요 (읽기 글은 빼고 세요) */
export const roomOf = (ids: string[]) => ids.reduce((n, id) => n + words(id).length + (TALK[id]?.length ?? 0), 0);

type Source = { from: string; w?: Word; l?: Line };

/** 쓰기 문제의 답이 다른 문제의 보기에 보이는 곳의 수 */
const leaks = ({ list }: Exam) => {
  const wrote = list.filter((q) => q.kind === 'spell' || q.kind === 'build').map((q) => q.answer);
  return list.filter((q) => q.choices?.some((c) => wrote.includes(c))).length;
};
/** 보기에 쓰기 답이 보이지 않는 시험지가 나올 때까지 다시 뽑아요 */
export function makeExam(ids: string[], count: number): Exam {
  let best = draw(ids, count);
  for (let i = 0; i < 200 && leaks(best); i++) {
    const next = draw(ids, count);
    if (leaks(next) < leaks(best)) best = next;
  }
  return best;
}

function draw(ids: string[], count: number): Exam {
  const pools = shuffle(ids.filter((id) => !READINGS[id])).map((from) => ({
    used: 0,
    left: shuffle<Source>([...words(from).map((w) => ({ from, w })), ...(TALK[from] ?? []).map((l) => ({ from, l }))]),
  }));
  /** 가장 적게 나온 단원에서 하나를 꺼내요 */
  const take = (fits: (s: Source) => boolean = () => true): Source | undefined => {
    const pool = [...pools].sort((a, b) => a.used - b.used).find((p) => p.left.some(fits));
    if (!pool) return undefined;
    pool.used++;
    return pool.left.splice(pool.left.findIndex(fits), 1)[0];
  };
  const spells = (s: Source) => Boolean(s.w && s.w.en.length >= 3 && s.w.en.length <= 7);
  const builds = (s: Source) => Boolean(s.l && buildable(s.l));

  const writing: Source[] = [];
  for (let i = 0; i < count / 5; i++) {
    const [a, b] = i % 2 ? [builds, spells] : [spells, builds];
    writing.push((take(a) ?? take(b))!);
  }
  // 쓰기 문제의 답이 다른 문제의 보기에 나오지 않게 해요
  const secret = new Set(writing.map((s) => s.w?.en ?? s.l!.en));
  const free = (make: () => string[]) => {
    let list = make();
    for (let i = 0; i < 40 && list.some((x) => secret.has(x)); i++) list = make();
    return list;
  };
  const otherWords = ({ from, w }: Source) => {
    const fits = shuffle(words(from).filter((x) => x !== w && !secret.has(x.en) && !clashes(w!.en).includes(x.en)));
    return [...fits.filter((x) => x.group === w!.group), ...fits.filter((x) => x.group !== w!.group)].slice(0, 3);
  };
  const reply = ({ from, l }: Source) => free(() => (l!.reply || l!.wrong ? repliesFor(from, l!) : statementsFor(from, l!)));

  const hearing = Array.from({ length: (count * 3) / 10 }, (_, i): ExamQ => {
    const s = take()!;
    const { from, w, l } = s;
    if (w) return { kind: 'hear', from, ask: '잘 듣고 알맞은 그림을 골라요.', script: w, choices: shuffle([w, ...otherWords(s)]).map((x) => x.en), answer: w.en };
    if (l!.ask && i % 2) return { kind: 'hearReply', from, ask: '잘 듣고 알맞은 대답을 골라요.', script: { en: l!.ask, ko: l!.askKo! }, pic: l!.pic, choices: reply(s), answer: l!.reply ?? l!.en };
    return { kind: 'hear', from, ask: '잘 듣고 알맞은 그림을 골라요.', script: l!, choices: picturesFor(from, l!), answer: l!.pic };
  });

  const readId = shuffle(ids.filter((id) => READINGS[id]))[0];
  const reading = readId ? READINGS[readId] : undefined;
  const reads: ExamQ[] = reading
    ? [
        { kind: 'read', from: readId, ask: '무엇에 대한 글인지 골라요.', choices: shuffle(reading.topic), answer: reading.topic[0] },
        ...shuffle(reading.asks).slice(0, count / 10).sort((a, b) => a.at - b.at)
          .map((q): ExamQ => ({ kind: 'read', from: readId, ask: '글을 읽고 알맞은 답을 골라요.', text: q.q, choices: shuffle([q.answer, ...q.wrong]), answer: q.answer })),
      ]
    : [];

  let turn = 0;
  const choosing = Array.from({ length: count - writing.length - hearing.length - reads.length }, (): ExamQ => {
    const s = take()!;
    const { from, w, l } = s;
    if (l) {
      const base = { kind: 'say' as const, from, pic: l.pic, choices: reply(s), answer: l.reply ?? l.en };
      return l.ask ? { ...base, ask: '그림을 보고 알맞은 대답을 골라요.', text: l.ask } : { ...base, ask: '그림에 맞는 문장을 골라요.', choices: free(() => statementsFor(from, l)), answer: l.en };
    }
    const all = shuffle([w!, ...otherWords(s)]);
    return turn++ % 2
      ? { kind: 'mean', from, ask: '낱말의 뜻을 골라요.', text: w!.en, choices: all.map((x) => x.ko), answer: w!.ko }
      : { kind: 'name', from, ask: '그림에 맞는 낱말을 골라요.', pic: w!.en, choices: all.map((x) => x.en), answer: w!.en };
  });

  const writes = writing.map(({ from, w, l }): ExamQ =>
    w
      ? { kind: 'spell', from, ask: '그림에 맞는 낱말을 써요.', pic: w.en, ko: w.ko, text: w.en[0] + '_'.repeat(w.en.length - 1), answer: w.en }
      : { kind: 'build', from, ask: '낱말을 차례로 놓아 문장을 써요.', pic: l!.pic, ko: l!.ko, words: mixWords(l!.en), answer: l!.en });
  const ORDER = ['hear', 'hearReply', 'name', 'mean', 'say', 'read', 'spell', 'build'];
  const sorted = (list: ExamQ[]) => [...list].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
  return { list: [...sorted(hearing), ...sorted(choosing), ...reads, ...sorted(writes)], reading };
}

/** 두 단으로 놓을 때 문제 하나의 높이(mm). 종이에서 잰 값보다 조금 크게 잡아요 */
const rows = (length: number, perRow: number) => Math.ceil(length / perRow);
export function heightOf(q: ExamQ): number {
  const long = (list: string[]) => list.reduce((n, c) => n + 1 + rows(c.length, 35) * 6.5, 0);
  if (q.kind === 'hear') return 34;
  if (q.kind === 'name') return 37;
  if (q.kind === 'mean') return 36;
  if (q.kind === 'spell') return 29;
  if (q.kind === 'read') return 9 + (q.text ? 2 + rows(q.text.length, 28) * 6.5 : 0) + long(q.choices!);
  if (q.kind === 'build') return 42 + rows(q.words!.reduce((n, w) => n + w.length * 2.7 + 8, 0), 95) * 9.6;
  return 31 + long(q.choices!);
}
export const heightOfReading = (r: Reading) => 25 + rows(r.lines.map((l) => l.en).join(' ').length, 29) * 6.9;

export type Block = { q: ExamQ; no: number } | { reading: Reading };
const GAP = 5;
/** 문제를 단에 차례로 담아요. 첫 쪽은 범위를 적는 자리만큼 낮아요 */
export function columnsOf({ list, reading }: Exam, first = 240, rest = 252): Block[][] {
  const blocks: Block[] = list.map((q, i) => ({ q, no: i + 1 }));
  const at = list.findIndex((q) => q.kind === 'read');
  if (reading && at >= 0) blocks.splice(at, 0, { reading });
  const cols: Block[][] = [[]];
  let full = 0;
  blocks.forEach((b, i) => {
    const own = 'q' in b ? heightOf(b.q) : heightOfReading(b.reading);
    // 글만 단 끝에 혼자 남지 않게 첫 문제까지 함께 재요
    const next = blocks[i + 1];
    const need = 'q' in b || !next || !('q' in next) ? own : own + GAP + heightOf(next.q);
    if (cols.at(-1)!.length && full + need > (cols.length <= 2 ? first : rest)) {
      cols.push([]);
      full = 0;
    }
    cols.at(-1)!.push(b);
    full += own + GAP;
  });
  return cols;
}
