// 영어 빙고예요. 아홉 칸 판에 낱말을 놓고, 부르는 낱말을 찾아 줄을 만들어요.
import { shuffle } from '../utils/deck.ts';
import { clashes, PACKS } from './words.ts';
import type { Word } from './words.ts';

export const CELLS = 9;
/** 혼자 할 때 만들 줄 수 */
export const GOAL = 3;
/** 가로 셋, 세로 셋, 대각선 둘 */
export const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

/** 빙고에 쓰는 낱말: 그림만 보면 헷갈리는 낱말끼리는 하나만 남겨요. 판과 부르는 낱말이 같은 목록을 써요 */
export const bingoWords = (id: string): Word[] =>
  PACKS[id].reduce<Word[]>((kept, w) => (kept.some((k) => clashes(w.en).includes(k.en)) ? kept : [...kept, w]), []);

export const makeBoard = (id: string): Word[] => shuffle(bingoWords(id)).slice(0, CELLS);

/** 서로 다른 판 여러 장 */
export function makeBoards(id: string, count: number): Word[][] {
  const boards = new Map<string, Word[]>();
  while (boards.size < count) {
    const b = makeBoard(id);
    boards.set(b.map((w) => w.en).join(), b);
  }
  return [...boards.values()];
}

/** 이어진 줄들 */
export const linesOf = (marked: boolean[]): number[][] => LINES.filter((l) => l.every((i) => marked[i]));
