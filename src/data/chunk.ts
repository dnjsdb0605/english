// 끝소리가 같은 낱말(cat, hat, bat)과 함께 나는 소리(sh, ch, th) 단원이에요. group이 배우는 소리 덩이예요.
import type { Question } from './question.ts';
import type { Word } from './words.ts';
import { makeDeck, shuffle } from '../utils/deck.ts';

const make = (group: string, rows: [string, string][]): Word[] => rows.map(([en, ko]) => ({ en, ko, group }));

/** 단원마다 낱말 18개 */
export const CHUNK: Record<string, Word[]> = {
  '34-sound-end': [
    ...make('at', [['cat', '고양이'], ['hat', '모자'], ['bat', '박쥐']]),
    ...make('all', [['ball', '공'], ['wall', '벽'], ['tall', '키가 큰']]),
    ...make('ing', [['king', '왕'], ['ring', '반지'], ['sing', '노래하다']]),
    ...make('ee', [['bee', '벌'], ['tree', '나무'], ['three', '셋']]),
    ...make('ook', [['book', '책'], ['cook', '요리사'], ['look', '보다']]),
    ...make('and', [['hand', '손'], ['sand', '모래'], ['stand', '서다']]),
  ],
  '34-sound-blend': [
    ...make('sh', [['ship', '배'], ['shoe', '신발'], ['shirt', '셔츠'], ['shop', '가게'], ['fish', '물고기'], ['brush', '붓']]),
    ...make('ch', [['chair', '의자'], ['cheese', '치즈'], ['chicken', '닭'], ['lunch', '점심'], ['beach', '바닷가'], ['watch', '손목시계']]),
    ...make('th', [['three', '셋'], ['think', '생각하다'], ['bath', '목욕'], ['tooth', '이'], ['mouth', '입'], ['math', '수학']]),
  ],
};

export const chunksIn = (id: string) => [...new Set(CHUNK[id].map((w) => w.group))];

const decks = Object.fromEntries(
  Object.keys(CHUNK).map((id) => [
    id,
    Object.fromEntries(chunksIn(id).map((g) => [g, makeDeck(CHUNK[id].filter((w) => w.group === g))])),
  ]),
);

/** 소리 덩이가 골고루 나오게 낱말 10개를 뽑아요 */
function ten(id: string): Word[] {
  const groups = shuffle(chunksIn(id));
  const count = (i: number) => Math.floor(10 / groups.length) + (i < 10 % groups.length ? 1 : 0);
  return shuffle(groups.flatMap((g, i) => decks[id][g](count(i))));
}
const pickSome = <T,>(list: T[], n: number) => shuffle(list).slice(0, n);
const blankOf = (w: Word) => w.en.replace(w.group, '_');

/** 끝소리: 끝소리가 같은 낱말 고르기 4문제, 끝소리 채우기 3문제, 끝소리가 다른 낱말 찾기 3문제 */
export function endRound(id: string): Question[] {
  const all = CHUNK[id];
  return ten(id).map((w, i): Question => {
    const groups = chunksIn(id).filter((g) => g !== w.group);
    const base = { word: w.en, ko: w.ko, after: w.en };
    if (i < 4) {
      const twin = pickSome(all.filter((x) => x.group === w.group && x !== w), 1)[0];
      const others = pickSome(groups, 3).map((g) => pickSome(all.filter((x) => x.group === g), 1)[0]);
      return { ...base, ask: '끝소리가 같은 낱말을 골라요', say: twin.en, show: twin.en, listen: true, answer: w.en, choices: shuffle([w, ...others]).map((x) => x.en) };
    }
    if (i < 7)
      return { ...base, ask: '빈칸에 들어갈 끝소리를 골라요', say: w.en, show: blankOf(w), listen: true, answer: w.group, choices: shuffle([w.group, ...pickSome(groups, 3)]) };
    const g = pickSome(groups, 1)[0];
    const choices = shuffle([w, ...all.filter((x) => x.group === g)]).map((x) => x.en);
    return { ...base, ask: '끝소리가 다른 낱말을 하나 찾아요', say: choices.join(', '), answer: w.en, choices };
  });
}

/** 함께 나는 소리: 듣고 소리 덩이 고르기 4문제, 빈칸 채우기 3문제, 듣고 낱말 고르기 3문제 */
export function blendRound(id: string): Question[] {
  const all = CHUNK[id];
  const groups = chunksIn(id);
  return ten(id).map((w, i): Question => {
    const q = { say: w.en, word: w.en, ko: w.ko };
    if (i < 4) return { ...q, ask: '어떤 소리가 들어 있나요?', show: w.en, showPicture: true, listen: true, answer: w.group, choices: groups };
    if (i < 7) return { ...q, ask: '빈칸에 들어갈 글자를 골라요', show: blankOf(w), listen: true, answer: w.group, choices: groups };
    const others = [...groups.filter((g) => g !== w.group), w.group].map((g) => pickSome(all.filter((x) => x.group === g && x !== w), 1)[0]);
    return { ...q, ask: '잘 듣고 낱말을 골라요', answer: w.en, choices: shuffle([w, ...others]).map((x) => x.en) };
  });
}
