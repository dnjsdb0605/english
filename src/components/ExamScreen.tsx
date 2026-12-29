import { useEffect, useMemo, useState } from 'react';
import { GRADES, STRANDS, unitsOf } from '../data/curriculum.ts';
import type { Grade } from '../data/curriculum.ts';
import { canTest, columnsOf, COUNTS, makeExam, MARKS, roomOf } from '../data/exam.ts';
import type { Block, ExamQ } from '../data/exam.ts';
import { hush, speak } from '../utils/speech.ts';
import { Page } from './Paper.tsx';
import { Picture } from './Picture.tsx';
import { PrintIcon, SpeakerIcon } from './icons.tsx';

const english = (text: string) => /[a-z]/i.test(text);
const markOf = (q: ExamQ) => (q.choices ? MARKS[q.choices.indexOf(q.answer)] : '');

function Choices({ q }: { q: ExamQ }) {
  return (
    <ol className={`x-choices x-${q.kind}`}>
      {q.choices!.map((c, i) => (
        <li key={i}><i>{MARKS[i]}</i>{q.kind === 'hear' ? <Picture word={c} label={`${i + 1}번 그림`} /> : <span className={english(c) ? 'en' : ''} lang={english(c) ? 'en' : undefined}>{c}</span>}</li>
      ))}
    </ol>
  );
}

function Problem({ q, no }: { q: ExamQ; no: number }) {
  return (
    <section className="x-q" data-kind={q.kind}>
      <h2><b>{no}.</b> {q.ask}</h2>
      {q.kind === 'name' ? (
        <div className="x-row"><Picture word={q.pic!} label="문제 그림" /><Choices q={q} /></div>
      ) : (
        <>
          {q.pic && (
            <div className="x-row">
              <Picture word={q.pic} label="문제 그림" />
              <div>
                {q.ko && <p>{q.ko}</p>}
                {q.kind === 'spell' && <p className="x-spell en" lang="en">{[...q.text!].map((c, i) => <b key={i}>{c === '_' ? '' : c}</b>)}</p>}
                {q.kind === 'say' && q.text && <p className="x-bubble en" lang="en">{q.text}</p>}
                {q.kind === 'hearReply' && <p className="x-bubble">들려주는 말을 들어요.</p>}
              </div>
            </div>
          )}
          {['mean', 'read'].includes(q.kind) && q.text && <p className="x-text en" lang="en">{q.text}</p>}
          {q.choices && <Choices q={q} />}
          {q.words && <><p className="x-words en" lang="en">{q.words.map((w, i) => <span key={i}>{w}</span>)}</p><p className="x-line" /></>}
        </>
      )}
    </section>
  );
}

const Column = ({ blocks }: { blocks: Block[] }) => (
  <div className="x-col">
    {blocks.map((b) => 'q' in b ? <Problem key={b.no} q={b.q} no={b.no} /> : (
      <section key="reading" className="x-reading">
        <h2>다음 글을 읽고 물음에 답해요.</h2>
        <div><p><small>{b.reading.label}</small><b className="en" lang="en">{b.reading.title}</b></p><p className="en" lang="en">{b.reading.lines.map((l) => l.en).join(' ')}</p></div>
      </section>
    ))}
  </div>
);

const NAME = <span className="p-name"><span>학년</span><span>반</span><span>이름</span></span>;
const number = () => 100 + Math.floor(Math.random() * 900);

/** 단원 평가: 단원을 골라 시험지를 만들고 인쇄해요. 별과 기록은 없어요 */
export function ExamScreen({ grade }: { grade: Grade }) {
  const groups = useMemo(() => STRANDS.map((s) => ({ ...s, units: unitsOf(grade, s.id).filter((u) => u.ready && canTest(u.id)) })).filter((s) => s.units.length), [grade]);
  const units = groups.flatMap((s) => s.units);
  const [set, setSet] = useState(() => {
    const ids = ['word', 'talk'].map((s) => unitsOf(grade, s as 'word' | 'talk').find((u) => u.ready && canTest(u.id))!.id);
    return { ids, count: 20, no: number(), exam: makeExam(ids, 20) };
  });
  const [answers, setAnswers] = useState(true);
  const [silent, setSilent] = useState(false);
  useEffect(() => {
    const before = document.title;
    document.title = `영어 단원 평가 ${set.no}`;
    return () => {
      document.title = before;
    };
  }, [set.no]);
  useEffect(() => hush, []);

  const change = (ids: string[], want: number) => {
    hush();
    const room = roomOf(ids);
    const count = room >= want ? want : COUNTS[0];
    setSet({ ids, count, no: number(), exam: room >= count ? makeExam(ids, count) : { list: [] } });
  };
  const toggle = (id: string) => change(units.map((u) => u.id).filter((x) => (x === id ? !set.ids.includes(x) : set.ids.includes(x))), set.count);

  const { list } = set.exam;
  const cols = columnsOf(set.exam);
  const pages = Array.from({ length: list.length ? Math.ceil(cols.length / 2) : 0 }, (_, i) => cols.slice(i * 2, i * 2 + 2));
  const hears = list.filter((q) => q.script);
  const names = units.filter((u) => set.ids.includes(u.id)).map((u) => u.title);
  const range = names.slice(0, 4).join(', ') + (names.length > 4 ? ` 외 ${names.length - 4}단원` : '');

  return (
    <div className="play sheet">
      <div className="sheet-bar exam-bar">
        <a className="back" href="#/">← 거리로 나가기</a>
        <h1>단원 평가 시험지</h1>
        <p>{GRADES.find((g) => g.id === grade)!.name} 시험지예요. 배운 단원을 고르면 듣기, 고르기, {grade === '56' && '읽기, '}쓰기 문제를 섞어 만들어요.</p>
        {groups.map((s) => (
          <fieldset key={s.id}>
            <legend>{s.name}</legend>
            {s.units.map((u) => <label key={u.id}><input type="checkbox" checked={set.ids.includes(u.id)} onChange={() => toggle(u.id)} />{u.title}</label>)}
          </fieldset>
        ))}
        <div className="grades" role="group" aria-label="문제 수 고르기">
          {COUNTS.map((n) => <button key={n} type="button" aria-pressed={n === set.count} disabled={roomOf(set.ids) < n} onClick={() => change(set.ids, n)}>{n}문제</button>)}
        </div>
        <p role="status">
          {list.length ? `한 문제에 ${100 / set.count}점이고, 문제지는 A4 ${pages.length}쪽이에요. 선생님용 듣기 대본과 정답이 한 쪽 더 있어요.` : '낱말이나 표현 단원을 하나 넘게 골라 주세요.'}
          {list.length > 0 && roomOf(set.ids) < COUNTS[1] && ' 20문제를 내려면 낱말이나 표현 단원을 더 골라 주세요.'}
        </p>
        {set.ids.includes('34-word-color') && <p className="hint">색깔은 흑백으로 인쇄하면 알아볼 수 없어서, ‘색깔과 모양’에서는 모양 낱말만 내요.</p>}
        {list.length > 0 && (
          <>
            <div className="sheet-tools">
              <button type="button" className="main-button" onClick={() => window.print()}><PrintIcon />인쇄하기</button>
              <button type="button" className="back" onClick={() => change(set.ids, set.count)}>새 문제로 바꾸기</button>
              <label className="sheet-check"><input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} />대본과 정답도 인쇄</label>
            </div>
            <div className="exam-hear">
              <b>듣기 문제 들려주기</b>
              {hears.map((q) => {
                const no = list.indexOf(q) + 1;
                return <button key={no} type="button" className="back" onClick={() => speak(q.script!.en, (ok) => setSilent(!ok))}><SpeakerIcon />{no}번</button>;
              })}
            </div>
            <p className="hint">누를 때마다 한 번씩 들려줘요. 선생님이 대본을 보고 직접 읽어도 돼요.</p>
            {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 대본을 보고 읽어 주세요. <a href="./sound-test/">소리 시험해 보기</a></p>}
          </>
        )}
        <p className="hint">인쇄 창이 열리지 않으면 크롬이나 엣지에서 열어 주세요.</p>
      </div>
      {list.length > 0 && (
        <div className="papers">
          {pages.map((two, i) => (
            <Page key={i} title="영어 단원 평가" right={i ? null : NAME} foot={`문제지 ${set.no} · ${i + 1} / ${pages.length}쪽`}>
              {i === 0 && <div className="x-top"><p>범위: {range}</p><p>점수<b>/ 100</b></p></div>}
              <div className="p-act x-cols">{two.map((c, k) => <Column key={k} blocks={c} />)}</div>
            </Page>
          ))}
          {answers && (
            <Page title="듣기 대본과 정답" right={<span>선생님용</span>} foot={`문제지 ${set.no}의 정답`}>
              <div className="p-act x-key">
                <h2>듣기 대본 (두 번씩 읽어 주세요)</h2>
                <ul className="x-script">{hears.map((q, i) => <li key={i}><i>{i + 1}</i><b className="en" lang="en">{q.script!.en}</b><span>{q.script!.ko}</span></li>)}</ul>
                <h2>정답 (한 문제에 {100 / set.count}점)</h2>
                <ol className="x-answers">
                  {list.map((q, i) => (
                    <li key={i}><i>{i + 1}</i>{markOf(q) && <b>{markOf(q)}</b>}{q.kind !== 'hear' && <span className={english(q.answer) ? 'en' : ''} lang={english(q.answer) ? 'en' : undefined}>{q.answer}</span>}</li>
                  ))}
                </ol>
              </div>
            </Page>
          )}
        </div>
      )}
    </div>
  );
}
