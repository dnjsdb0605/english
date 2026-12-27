import { useEffect, useState } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { PACKS } from '../data/words.ts';
import { Page } from './Paper.tsx';
import { Picture } from './Picture.tsx';
import { PrintIcon } from './icons.tsx';

const FACES = [['both', '그림과 글자'], ['picture', '그림만'], ['word', '글자만']] as const;
type Face = (typeof FACES)[number][0];
/** A4 한 장에 놓는 카드 수 */
const PER = 8;

/** 낱말 카드: 오려서 쓰는 큰 카드. 남는 칸은 낱말을 직접 써넣는 카드가 돼요 */
export function WordCards({ unit }: { unit: Unit }) {
  const [face, setFace] = useState<Face>('both');
  const words = PACKS[unit.id];
  const pages = Array.from({ length: Math.ceil(words.length / PER) }, (_, i) => words.slice(i * PER, (i + 1) * PER));
  useEffect(() => {
    const before = document.title;
    document.title = `영어 낱말 카드 ${unit.title}`;
    return () => {
      document.title = before;
    };
  }, [unit]);
  return (
    <div className="play sheet">
      <div className="sheet-bar">
        <a className="back" href={`#/${unit.grade}/word`}>← 목록으로</a>
        <h1>{unit.title} 낱말 카드</h1>
        <p>낱말 {words.length}개, A4 {pages.length}쪽이에요. 두꺼운 종이에 인쇄하면 더 좋아요.{unit.id === '34-word-color' && ' 색깔 카드가 있어서 컬러로 인쇄해야 해요.'}</p>
        <div className="grades faces" role="group" aria-label="카드 모양 고르기">
          {FACES.map(([id, name]) => <button key={id} type="button" aria-pressed={face === id} onClick={() => setFace(id)}>{name}</button>)}
        </div>
        <div className="sheet-tools">
          <button type="button" className="main-button" onClick={() => window.print()}><PrintIcon />인쇄하기</button>
        </div>
        <p className="hint">인쇄 창이 열리지 않으면 크롬이나 엣지에서 열어 주세요.</p>
      </div>
      <div className="papers">
        {pages.map((list, i) => (
          <Page key={i} title={`${unit.title} 낱말 카드`} right={null} foot={`${i + 1} / ${pages.length}쪽`}>
            <div className="p-act">
              <h2>선을 따라 오려서 써요</h2>
              <ul className={`g-cards w-cards ${face === 'picture' ? 'picture-only' : face}`}>
                {list.map((w) => (
                  <li key={w.en}>
                    {face !== 'word' && <Picture word={w.en} label={w.ko} />}
                    {face !== 'picture' && <b className="en" lang="en">{w.en}</b>}
                    {face === 'both' && <small>{w.ko}</small>}
                  </li>
                ))}
                {Array.from({ length: PER - list.length }, (_, k) => <li key={k}><i>내가 만드는 카드</i></li>)}
              </ul>
            </div>
          </Page>
        ))}
      </div>
    </div>
  );
}
