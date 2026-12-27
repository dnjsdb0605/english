import type { ReactNode } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { NAMES } from '../data/mark.ts';
import { answersOf } from '../data/sheets.ts';
import type { Item, Section, Sheet } from '../data/sheets.ts';
import { PICTURES } from '../data/pictures.ts';
import { glyph } from '../data/strokes.ts';
import type { Pt } from '../data/strokes.ts';
import { Picture } from './Picture.tsx';

const points = (s: Pt[]) => (s.length > 1 ? s : [s[0], s[0]]).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

/** 획마다 시작하는 곳의 번호. 앞 번호와 겹치면 획을 따라 조금 옮겨요 */
function starts(strokes: Pt[][]): Pt[] {
  const out: Pt[] = [];
  for (const s of strokes) out.push(s.find(([x, y]) => out.every(([a, b]) => Math.hypot(a - x, b - y) > 14.5)) ?? s[0]);
  return out;
}

/** 네 줄 칸. 흐린 글자(on)를 자리(at)에 놓아요 */
/** 따라 쓰는 줄의 너비. 긴 문장이 있으면 끝에 여백이 남게 넓혀요 */
const copyWidth = (words: { en: string }[]) => Math.max(1100, ...words.map((w) => [...w.en].reduce((sum, c) => sum + glyph(c).width + 1, 40)));

export function Rules({ width, texts }: { width: number; texts: { text: string; at: number; model?: boolean }[] }) {
  return (
    <svg className="rules" viewBox={`0 12 ${width} 106`} aria-hidden="true">
      {[20, 50, 80, 110].map((y) => <path key={y} className={y === 80 ? 'base' : ''} d={`M0 ${y}H${width}`} />)}
      {texts.map(({ text, at, model }) => {
        let x = at;
        return [...text].map((c, i) => {
          const { width: w, strokes } = glyph(c);
          const left = x;
          x += w + 1;
          return (
            <g key={`${at}-${i}`} transform={`translate(${left} 0)`} className={model ? 'model' : 'pale'}>
              {strokes.map((s, k) => <polyline key={k} points={points(s)} />)}
              {model && starts(strokes).map(([a, b], k) => (
                <g key={k} className="no"><circle cx={a} cy={b} r="7" /><text x={a} y={b + 4} textAnchor="middle">{k + 1}</text></g>
              ))}
            </g>
          );
        });
      })}
    </svg>
  );
}

const Pic = ({ x }: { x: Item }) => (
  <span className="p-pic">{x.pic && <Picture word={x.pic} label={x.ko ?? x.pic} />}{x.ko && <small>{x.ko}</small>}</span>
);

const Boxes = ({ n }: { n: number }) => <span className="p-box" style={{ width: `calc(var(--mm) * ${n === 1 ? 11 : 6 + n * 7})` }} role="img" aria-label="쓰는 칸" />;

/** 활동 하나 */
function Activity({ s }: { s: Section }) {
  if (s.kind === 'match') {
    let n = 0;
    return (
      <div className="p-match">
        {s.blocks.map((b, i) => (
          <ul key={i}>
            {b.items.map((x, k) => (
              <li key={k}>
                <i>{++n}</i>
                <span className="p-left">{x.pic && <Picture word={x.pic} label={x.pic} />}{x.text && <b className="en" lang="en">{x.text}</b>}</span>
                <span className="p-dot" /><span className="p-dot" />
                <b className="en p-right">{b.right[k]}</b>
              </li>
            ))}
          </ul>
        ))}
      </div>
    );
  }
  if (s.kind === 'copy')
    return (
      <ul className="p-copy">
        {s.words.map((w) => (
          <li key={w.en}>
            <Pic x={{ ko: w.ko, pic: w.pic ?? w.en, answer: '' }} />
            <span className="p-lines"><Rules width={copyWidth(s.words)} texts={[{ text: w.en, at: 12 }]} />{s.again && <Rules width={copyWidth(s.words)} texts={[]} />}</span>
          </li>
        ))}
      </ul>
    );
  if (s.kind === 'own')
    return (
      <div className="p-own">
        <ul className="en" lang="en">{s.bank.map((b) => <li key={b.text}><b>{b.text}</b>{b.words.length > 0 && <span>{b.words.join(' · ')}</span>}</li>)}</ul>
        <b className="en p-own-title" lang="en">{s.title}</b>
        {s.bank.map((b) => <Rules key={b.text} width={1100} texts={[]} />)}
      </div>
    );
  if (s.kind === 'read')
    return (
      <>
      {s.head && <p className="p-doc"><span>{s.head.label}</span><b className="en" lang="en">{s.head.title}</b>{s.head.from && <i className="en" lang="en">From {s.head.from}</i>}</p>}
      <ol className={s.head ? 'p-read p-one' : 'p-read'}>
        {s.pages.map((p, i) => (
          <li key={i}>
            <Picture word={p.pic} />
            <span><b className="en" lang="en">{p.en}</b>{p.ko && <small>{p.ko}</small>}</span>
          </li>
        ))}
      </ol>
      </>
    );
  if (s.kind === 'number')
    return (
      <ul className="p-number">
        {s.items.map((x, i) => <li key={i}><Picture word={x.pic!} /><Boxes n={1} /></li>)}
      </ul>
    );
  if (s.kind === 'letters')
    return (
      <ul className="p-letters">
        {s.letters.map((x) => (
          <li key={x}>
            {[x, x.toLowerCase()].map((c) => (
              <Rules key={c} width={330} texts={[{ text: c, at: 12, model: true }, { text: c, at: 94 }]} />
            ))}
          </li>
        ))}
      </ul>
    );
  if (s.kind === 'cards')
    return (
      <ul className="p-cards">
        {s.cards.map((c, i) => (
          <li key={i}>
            {c.face === 'picture' ? <Picture word={c.word.en} label={c.word.ko} /> : <><b className="en" lang="en">{c.word.en}</b><small>{c.word.ko}</small></>}
          </li>
        ))}
      </ul>
    );
  if (s.kind === 'order')
    return (
      <ul className="p-order en" lang="en">
        {s.items.map((x, i) => <li key={i} className={x.answer ? 'empty' : ''}>{x.text}</li>)}
      </ul>
    );
  if (s.kind === 'color')
    return (
      <ul className="p-color">
        {s.items.map((x) => (
          <li key={x.text}>
            <svg className="picture" viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PICTURES[x.text!].replace(/fill="#[0-9A-Fa-f]{3,6}"/g, 'fill="#fff"') }} />
            <b className="en" lang="en">{x.text}</b>
          </li>
        ))}
      </ul>
    );
  const letters = s.items[0].choices?.every((c) => c.length < 3);
  return (
    <ol className={`p-list p-${s.kind} ${s.items[0].choices?.some((c) => c.includes(' ')) ? 'p-long' : ''} ${s.wide ? 'p-wide' : ''} ${letters ? 'p-short' : ''} ${s.items[0].pic ? '' : 'p-plain'}`}>
      {s.items.map((x, i) => (
        <li key={i}>
          <i>{i + 1}</i>
          {x.pic && <Pic x={x} />}
          {s.kind === 'write' && (
            <b className="en p-word" lang="en">{x.text!.split('_')[0]}<Boxes n={x.answer.length} />{x.text!.split('_')[1]}</b>
          )}
          {(s.kind === 'partner' || s.kind === 'find') && <b className="en p-key" lang="en">{x.text}</b>}
          {s.kind === 'partner' && <Boxes n={1} />}
          {x.choices && (
            <span className="p-choices en" lang="en">{s.kind === 'circle' && x.text && <em>{x.text}</em>}{x.choices.map((c, k) => <b key={k}>{c}</b>)}</span>
          )}
          {s.kind === 'build' && (
            <span className="p-lines">
              <span className="p-chips en" lang="en">{x.words!.map((c, k) => <b key={k}>{c}</b>)}</span>
              <Rules width={1100} texts={[]} />
            </span>
          )}
          {s.kind === 'mixed' && <span className="p-cells" role="img" aria-label="쓰는 칸">{[...x.answer].map((_, k) => <span key={k} />)}</span>}
        </li>
      ))}
    </ol>
  );
}

export function Page({ title, right, foot, children }: { title: string; right: ReactNode; foot: string; children: ReactNode }) {
  return (
    <section className="paper" aria-label={foot}>
      <div className="p-in">
        <header><b>{title}</b>{right}</header>
        {children}
        <p className="p-foot"><span>1you 영어교실 · s.1you.kr/영어</span><span>{foot}</span></p>
      </div>
    </section>
  );
}

const name = <span className="p-name"><span>학년</span><span>반</span><span>이름</span></span>;

/** 학습지 한 벌의 모든 쪽. no는 문제지와 정답을 짝지을 번호예요 */
export function Papers({ unit, sheet, no, answers }: { unit: Unit; sheet: Sheet; no: number; answers: boolean }) {
  const total = sheet.length;
  const solved = sheet.flatMap((page, i) => page.map((s, k) => ({ s, at: `${i + 1}쪽${page.length > 1 ? ` ${k + 1}번째 활동` : ''}`, list: answersOf(s) }))).filter((x) => x.list.length);
  return (
    <div className="papers">
      {sheet.map((page, i) => (
        <Page key={i} title={unit.title} right={page[0].kind === 'cards' ? null : name} foot={`${solved.length ? `문제지 ${no} · ` : ''}${i + 1} / ${total}쪽`}>
          {page.map((s, k) => (
            <div key={k} className="p-act">
              <h2>{s.ask}</h2>
              <Activity s={s} />
            </div>
          ))}
        </Page>
      ))}
      {answers && solved.length > 0 && (
        <Page title={`${unit.title} 정답`} right={<span>선생님용</span>} foot={`문제지 ${no} 정답`}>
          {solved.map(({ s, at, list }, i) => (
            <div key={i} className="p-act p-answers">
              <h2>{at}. {s.ask}</h2>
              <ol className={list.some((x) => x.length > 34) ? 'one' : list.some((x) => x.length > 24) ? 'wide' : list.some((x) => x.length > 12 || (x.length > 7 && /[–↗↘]/.test(x))) ? 'long' : ''}>{list.map((x, k) => <li key={k}><i>{k + 1}</i><b className="en" lang="en">{NAMES[x] ?? x}</b></li>)}</ol>
            </div>
          ))}
        </Page>
      )}
    </div>
  );
}
