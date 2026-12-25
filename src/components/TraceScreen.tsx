import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { BOARD, GROUPS, STROKES, lettersOf } from '../data/strokes.ts';
import type { Pt } from '../data/strokes.ts';
import { drag, lift, newTrace, press, traceScore } from '../utils/trace.ts';
import { starsFor } from '../utils/progress.ts';
import { hush, speak } from '../utils/speech.ts';
import { Ride } from './street.tsx';
import { SheetLink, SpeakerIcon, Star } from './icons.tsx';

interface Props {
  unit: Unit;
  /** 마지막 글자를 쓰면 한 번 불러요 */
  onFinish: (correct: number, solved: number) => void;
}

/** 획순대로 잘 씀, 여러 번 고쳐 가며 씀, 건너뜀 */
type Mark = 'clean' | 'written' | 'skip';

const score = (marks: Mark[]) => ({
  clean: marks.filter((m) => m === 'clean').length,
  written: marks.filter((m) => m !== 'skip').length,
});

const line = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const range = (g: string) => `${g[0]} ~ ${g.at(-1)}`;

/** 따라 쓰기: 묶음 고르기 → 글자마다 획순대로 긋기 → 결과 */
export function TraceScreen({ unit, onFinish }: Props) {
  const [group, setGroup] = useState('');
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [trace, setTrace] = useState(newTrace);
  const [demo, setDemo] = useState<{ stroke: number; at: number } | null>(null);
  const [silent, setSilent] = useState(false);
  // 손가락이 빠르면 화면이 다시 그려지기 전에 다음 자리가 와요. 그래서 최신 값을 따로 들고 있어요.
  const now = useRef(trace);
  const frame = useRef(0);
  const next = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const letters = lettersOf(group);
  const letter = letters[at] as string | undefined;
  const strokes = letter ? STROKES[letter] : [];
  const done = marks.length > at;
  const over = group !== '' && !letter;

  useEffect(
    () => () => {
      hush();
      cancelAnimationFrame(frame.current);
    },
    [],
  );
  useEffect(() => {
    if (over || !done) title.current?.focus({ preventScroll: !over });
    else next.current?.focus();
  }, [over, done, at, group]);

  const say = (x: string) => speak(x.toUpperCase(), (ok) => setSilent(!ok));
  const put = (t: typeof trace) => {
    now.current = t;
    setTrace(t);
  };
  const stopDemo = () => {
    cancelAnimationFrame(frame.current);
    setDemo(null);
  };

  const open = (g: string, i: number) => {
    stopDemo();
    put(newTrace());
    setGroup(g);
    setAt(i);
    window.scrollTo(0, 0); // 휴대폰에서 칸 윗부분이 잘리지 않게 해요
    const x = lettersOf(g)[i];
    if (x) say(x);
    else hush();
  };
  const start = (g: string) => {
    setMarks([]);
    open(g, 0);
  };

  const complete = (mark: Mark) => {
    const all = [...marks, mark];
    setMarks(all);
    const { clean, written } = score(all);
    if (all.length === letters.length && written) onFinish(traceScore(clean, written, all.length), written);
  };

  const move = (t: typeof trace) => {
    if (t === now.current) return;
    put(t);
    if (t.stroke === strokes.length && !done) complete(t.misses <= 1 ? 'clean' : 'written');
  };
  const spot = (e: PointerEvent<SVGSVGElement>): Pt => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    return [p.x, p.y];
  };
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (done || !e.isPrimary || e.button !== 0) return;
    if (demo) stopDemo();
    e.currentTarget.setPointerCapture(e.pointerId);
    move(press(now.current, strokes, spot(e)));
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.isPrimary && now.current.last && !done) move(drag(now.current, strokes, spot(e)));
  };
  const onUp = (e: PointerEvent<SVGSVGElement>) => {
    if (e.isPrimary && now.current.last) put(lift(now.current));
  };

  const showHow = () => {
    stopDemo();
    let t0 = 0;
    const lengths = strokes.map((s) => s.length + 14); // 획 사이에 조금 쉬어요
    const tick = (time: number) => {
      t0 ||= time;
      let n = Math.floor((time - t0) / 22);
      let stroke = 0;
      while (stroke < lengths.length && n >= lengths[stroke]) n -= lengths[stroke++];
      if (stroke === lengths.length) return setDemo(null);
      setDemo({ stroke, at: Math.min(n, strokes[stroke].length - 1) });
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const list = `#/${unit.grade}/${unit.strand}`;
  const back = <a className="back" href={list}>← 목록으로</a>;

  const rides = marks.map((m) => m !== 'skip');

  if (!group)
    return (
      <div className="play">
        {back}
        <section className="quiz-start">
          <p className="board-sign en" lang="en">{unit.en}</p>
          <h1>{unit.title}</h1>
          <p>초록 점에서 시작해 화살표를 따라 그어요. 대문자와 소문자를 차례로 써요.</p>
          <ul className="groups" aria-label="쓸 글자 고르기">
            {GROUPS.map((g) => (
              <li key={g}>
                <button type="button" className="en" lang="en" onClick={() => start(g)}>{range(g)}</button>
              </li>
            ))}
          </ul>
          <SheetLink id={unit.id} />
        </section>
      </div>
    );

  if (!letter) {
    const { clean, written } = score(marks);
    const stars = starsFor(traceScore(clean, written, marks.length));
    const following = GROUPS[GROUPS.indexOf(group) + 1];
    return (
      <div className="play">
        {back}
        <section className="quiz-end">
          <Ride marks={rides} total={marks.length} />
          <div className="big-stars" role="img" aria-label={`별 3개 가운데 ${stars}개`}>
            {[1, 2, 3].map((i) => <Star key={i} on={i <= stars} />)}
          </div>
          <h1 ref={title} tabIndex={-1}>글자 {written}개를 썼어요</h1>
          <p>{clean === marks.length ? '모두 획순대로 잘 썼어요!' : `${clean ? `${clean}개를 획순대로 잘 썼어요. ` : ''}한 번 더 쓰면 더 잘할 수 있어요.`}</p>
          <div className="end-buttons">
            {following && <button type="button" className="main-button" onClick={() => start(following)}>다음 글자 {range(following)}</button>}
            <button type="button" className={following ? 'back' : 'main-button'} onClick={() => start(group)}>한 번 더</button>
            <button type="button" className="back" onClick={() => setGroup('')}>다른 글자 고르기</button>
          </div>
        </section>
      </div>
    );
  }

  const cur = demo ?? { stroke: trace.stroke, at: trace.at };
  const s = strokes[cur.stroke] as Pt[] | undefined;
  const head = s?.[cur.at];
  const tip = s?.[Math.min(cur.at + 8, s.length - 1)];
  const angle = head && tip ? (Math.atan2(tip[1] - head[1], tip[0] - head[0]) * 180) / Math.PI : 0;
  const big = letter !== letter.toLowerCase();

  return (
    <div className="play">
      <div className="quiz-top">
        {back}
        <Ride marks={rides} total={letters.length} />
        <p><b>{at + 1}</b> / {letters.length}</p>
      </div>
      <div className="trace">
        <svg
          className="board"
          viewBox={`0 8 ${BOARD} 108`}
          role="img"
          aria-label={`${big ? '대문자' : '소문자'} ${letter} 따라 쓰는 칸`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {[20, 50, 80, 110].map((y) => <path key={y} className={y === 80 ? 'rule base' : 'rule'} d={`M0 ${y}H${BOARD}`} />)}
          <g className="guide">{strokes.map((x, i) => <polyline key={i} points={line(x.length > 1 ? x : [x[0], x[0]])} />)}</g>
          <g className="ink">
            {strokes.slice(0, cur.stroke).map((x, i) => <polyline key={i} points={line(x.length > 1 ? x : [x[0], x[0]])} />)}
            {s && cur.at > 0 && <polyline points={line(s.slice(0, cur.at + 1))} />}
          </g>
          {s && head && (
            <>
              {s.length > 1 && <polyline className="way" points={line(s.slice(cur.at))} />}
              <g transform={`translate(${head[0]} ${head[1]})`}>
                {s.length > 1 && s.length - cur.at > 6 && <path className="arrow" transform={`rotate(${angle})`} d="M9 -4.5 16 0 9 4.5z" />}
                <circle className="dot" r="6.5" />
                <text className="dot-number" y="3" textAnchor="middle">{cur.stroke + 1}</text>
              </g>
            </>
          )}
        </svg>
        <div className="trace-side">
          <h1 ref={title} tabIndex={-1}>{big ? '대문자' : '소문자'} <span className="en" lang="en">{letter}</span></h1>
          <p className="trace-status" role="status">
            {done
              ? marks[at] === 'clean' ? '잘 썼어요!' : '끝까지 썼어요!'
              : demo ? '이렇게 써요.'
              : trace.hint === 'start' ? '초록 점에서 시작해요.'
              : trace.hint === 'lost' ? '길을 벗어났어요. 초록 점부터 이어서 그어요.'
              : strokes[trace.stroke]?.length === 1 ? '초록 점을 콕 찍어요.'
              : `${trace.stroke + 1}번째 획이에요. 모두 ${strokes.length}획이에요.`}
          </p>
          <div className="trace-tools">
            <button type="button" className="listen" onClick={() => say(letter)}><SpeakerIcon />소리 듣기</button>
            {!done && <button type="button" className="back" onClick={showHow}>쓰는 법 보기</button>}
          </div>
          {done ? (
            <button ref={next} type="button" className="main-button" onClick={() => open(group, at + 1)}>
              {at + 1 < letters.length ? '다음 글자' : '결과 보기'}
            </button>
          ) : (
            <button
              type="button"
              className="skip"
              onClick={() => {
                complete('skip');
                open(group, at + 1);
              }}
            >
              건너뛰기
            </button>
          )}
          {silent && (
            <p className="no-sound" role="alert">
              소리가 나지 않았어요. 기기의 소리를 확인해 주세요. 글자는 그대로 쓸 수 있어요.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
