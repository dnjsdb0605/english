import { useState } from 'react';
import type { Question } from '../data/question.ts';

interface Props {
  q: Question;
  /** 다 놓은 낱말. 아직이면 없어요 */
  picked?: string;
  onDone: (word: string) => void;
}

/** 글자 놓기: 아래 글자를 눌러 빈칸을 차례로 채워요. 놓은 글자를 누르면 다시 내려와요. 다 채우면 바로 채점해요. */
export function Tiles({ q, picked, onDone }: Props) {
  const tiles = q.tiles!;
  const [used, setUsed] = useState<number[]>([]); // 놓은 글자의 자리 번호 (차례대로)

  // 문장이면 낱말을, 낱말이면 글자를 하나씩 놓아요
  const line = q.answer.includes(' ');
  const rights = line ? q.answer.split(' ') : [...q.answer];

  const put = (i: number) => {
    if (picked || used.includes(i)) return;
    const all = [...used, i];
    setUsed(all);
    if (all.length === rights.length) onDone(all.map((x) => tiles[x]).join(line ? ' ' : ''));
  };

  return (
    <div className={line ? 'build line' : rights.length > 3 || tiles.length > rights.length ? 'build spell' : 'build'}>
      <ol className="slots" aria-label={line ? '문장 칸' : '낱말 칸'}>
        {rights.map((right, n) => {
          const letter = used[n] === undefined ? '' : tiles[used[n]];
          const state = !picked ? '' : letter === right ? 'right' : 'wrong';
          return (
            <li key={n}>
              <button
                type="button"
                className={`slot en ${state}`}
                lang="en"
                aria-label={letter ? `${n + 1}번째 칸 ${letter}${picked ? '' : ', 누르면 빼요'}` : `${n + 1}번째 빈칸`}
                disabled={!letter || !!picked}
                onClick={() => setUsed(used.filter((_, k) => k !== n))}
              >
                {letter}
              </button>
            </li>
          );
        })}
      </ol>
      <ul className="tiles" aria-label={line ? '놓을 낱말' : '놓을 글자'}>
        {tiles.map((x, i) => (
          <li key={i}>
            {/* disabled로 바꾸면 키보드 자리를 잃어서 aria-disabled를 써요 */}
            <button type="button" className="tile en" lang="en" aria-disabled={!!picked || used.includes(i)} onClick={() => put(i)}>{x}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
