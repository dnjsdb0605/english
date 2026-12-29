// 문장 이어 만들기: 두 팀이 같은 문장을 놓고 먼저 만드는 쪽이 1점을 얻어요.
import { shuffle } from '../utils/deck.ts';
import type { Grade } from './curriculum.ts';
import { mixWords, TALK } from './talk.ts';
import type { Line } from './talk.ts';

export interface RaceRound {
  line: Line;
  words: string[];
  /** 섞은 낱말. 두 팀이 똑같은 차례로 봐요 */
  tiles: string[];
}
/** 고를 수 있는 문장 수. 한 단원에 쓸 문장이 가장 적을 때도 모자라지 않아요 */
export const LENGTHS = [5, 7];

/** 낱말이 셋보다 적으면 너무 쉽고, 아홉보다 많으면 칸이 좁아요 */
export const raceLines = (id: string, grade: Grade): Line[] =>
  Object.keys(TALK).filter((k) => (id === 'all' ? k.startsWith(grade) : k === id)).flatMap((k) => TALK[k])
    .filter((l) => {
      const n = l.en.split(' ').length;
      return n >= 3 && n <= 9;
    });

export const makeRace = (id: string, grade: Grade, count: number): RaceRound[] =>
  shuffle(raceLines(id, grade)).slice(0, count).map((line) => ({ line, words: line.en.split(' '), tiles: mixWords(line.en) }));

export type Side = 0 | 1;
export interface Race {
  rounds: RaceRound[];
  at: number;
  /** 팀마다 놓은 낱말의 자리 번호 */
  used: [number[], number[]];
  /** 틀린 낱말을 누르면 잠깐 쉬어요 */
  rest: [boolean, boolean];
  score: [number, number];
  /** 이번 문장이 끝났나: 먼저 만든 팀, 또는 답만 본 것 */
  done: Side | 'shown' | null;
}
export type Move = { type: 'tap'; side: Side; tile: number } | { type: 'wake'; side: Side } | { type: 'show' } | { type: 'next' } | { type: 'start'; rounds: RaceRound[] };

export const startRace = (rounds: RaceRound[]): Race => ({ rounds, at: 0, used: [[], []], rest: [false, false], score: [0, 0], done: null });
const put = <T,>(pair: [T, T], side: Side, value: T): [T, T] => (side ? [pair[0], value] : [value, pair[1]]);

export function moveRace(r: Race, m: Move): Race {
  if (m.type === 'start') return startRace(m.rounds);
  if (m.type === 'next') return r.done === null ? r : { ...r, at: r.at + 1, used: [[], []], rest: [false, false], done: null };
  if (m.type === 'wake') return { ...r, rest: put(r.rest, m.side, false) };
  if (r.done !== null || r.at >= r.rounds.length) return r;
  if (m.type === 'show') return { ...r, done: 'shown' };
  const { words, tiles } = r.rounds[r.at];
  const mine = r.used[m.side];
  if (r.rest[m.side] || mine.includes(m.tile)) return r;
  if (tiles[m.tile] !== words[mine.length]) return { ...r, rest: put(r.rest, m.side, true) };
  const all = [...mine, m.tile];
  const used = put(r.used, m.side, all);
  return all.length < words.length ? { ...r, used } : { ...r, used, done: m.side, score: put(r.score, m.side, r.score[m.side] + 1) };
}
