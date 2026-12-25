// 낱말 카드 짝 맞추기예요. 낱말 묶음에서 여섯 낱말을 뽑아 그림 카드와 낱말 카드를 한 장씩 만들어요.
import { UNITS } from './curriculum.ts';
import { PACKS } from './words.ts';
import type { Word } from './words.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

export const PAIRS = 6;

export interface Card {
  word: Word;
  /** 그림 카드인지 낱말 카드인지 */
  face: 'picture' | 'word';
}

/** 고를 수 있는 묶음. 새 낱말 묶음을 열면 저절로 늘어나요. 마지막은 모두 섞은 묶음이에요. */
export const MATCH_PACKS = [
  ...Object.keys(PACKS).map((id) => ({ id, title: UNITS.find((u) => u.id === id)!.title, words: PACKS[id] })),
  { id: 'all', title: '모두 섞어서', words: Object.values(PACKS).flat() },
];

/** 그림만 보면 헷갈리는 낱말은 한 판에 함께 넣지 않아요. */
export const CLASH = [['mouth', 'lip'], ['head', 'face'], ['boy', 'brother'], ['girl', 'sister'], ['parent', 'family'], ['circle', 'ball']];
const clashes = (w: Word) => CLASH.filter((c) => c.includes(w.en)).flat();

const decks = Object.fromEntries(MATCH_PACKS.map((p) => [p.id, makeDeck(p.words)]));

export function matchRound(id: string): Card[] {
  const { words } = MATCH_PACKS.find((p) => p.id === id)!;
  const chosen: Word[] = [];
  while (chosen.length < PAIRS) {
    const no = chosen.flatMap(clashes);
    chosen.push(...decks[id](1, words.filter((w) => chosen.includes(w) || no.includes(w.en))));
  }
  return shuffle(chosen.flatMap((word): Card[] => [{ word, face: 'picture' }, { word, face: 'word' }]));
}

/** 카드를 두 장씩 뒤집은 횟수로 점수(10점 가운데)를 정해요. 끝까지 찾으면 별 하나는 꼭 받아요.
 * 열두 장을 모두 본 뒤(6번) 자리를 다 기억해서 찾으면(6번) 12번이라, 12번까지 별 세 개예요. */
export const matchScore = (tries: number): number => (tries <= 12 ? 10 : tries <= 16 ? 8 : 6);
