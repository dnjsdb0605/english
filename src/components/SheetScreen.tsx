import { useEffect, useRef, useState } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { MATCH_PACKS } from '../data/match.ts';
import { answersOf, SHEETS } from '../data/sheets.ts';
import { Papers } from './Paper.tsx';
import { PrintIcon } from './icons.tsx';

const make = (id: string, pack: string) => ({ sheet: SHEETS[id](pack), no: 100 + Math.floor(Math.random() * 900) });

/** 학습지 화면: 인쇄될 모습을 그대로 보여 주고 인쇄해요 */
export function SheetScreen({ unit }: { unit: Unit }) {
  const cards = unit.id === '34-word-match';
  const [pack, setPack] = useState(cards ? MATCH_PACKS[0].id : '');
  const [set, setSet] = useState(() => make(unit.id, pack));
  const [answers, setAnswers] = useState(true);
  const title = useRef<HTMLHeadingElement>(null);
  const solvable = set.sheet.some((p) => p.some((s) => answersOf(s).length));
  const pages = set.sheet.length;

  // PDF로 저장할 때 파일 이름이 되어요
  useEffect(() => {
    const before = document.title;
    document.title = `영어 학습지 ${unit.title}`;
    return () => {
      document.title = before;
    };
  }, [unit]);

  const change = (p: string) => {
    setPack(p);
    setSet(make(unit.id, p));
  };

  return (
    <div className="play sheet">
      <div className="sheet-bar">
        <a className="back" href={`#/play/${unit.id}`}>← 단원으로</a>
        <h1 ref={title}>{unit.title} 학습지</h1>
        <p>
          {cards ? `카드 놀이 ${pages}벌이에요. 두꺼운 종이에 인쇄하면 더 좋아요.` : `A4 ${pages}쪽이에요.${solvable ? ' 마지막에 정답이 한 쪽 있어요.' : ''}`}
          {unit.id === '34-sound-abc' && ' 1쪽은 선생님이나 부모님이 정답 쪽의 글자를 차례로 읽어 주세요.'}
          {unit.id === '34-word-color' && ' 1쪽을 풀 때는 색연필이 있어야 해요.'}
          {cards && ['34-word-color', 'all'].includes(pack) && ' 색깔 카드가 있어서 컬러로 인쇄해야 해요.'}
        </p>
        {cards && (
          <label className="sheet-pack">
            낱말 고르기
            <select value={pack} onChange={(e) => change(e.target.value)}>
              {MATCH_PACKS.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </label>
        )}
        <div className="sheet-tools">
          <button type="button" className="main-button" onClick={() => window.print()}><PrintIcon />인쇄하기</button>
          {(solvable || cards) && <button type="button" className="back" onClick={() => change(pack)}>{cards ? '다른 카드로 바꾸기' : '새 문제로 바꾸기'}</button>}
          {solvable && (
            <label className="sheet-check">
              <input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} />
              정답도 인쇄
            </label>
          )}
        </div>
        <p className="hint">인쇄 창이 열리지 않으면 크롬이나 엣지에서 열어 주세요.</p>
      </div>
      <Papers unit={unit} sheet={set.sheet} no={set.no} answers={answers} />
    </div>
  );
}
