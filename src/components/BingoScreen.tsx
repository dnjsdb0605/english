import { useEffect, useRef, useState } from 'react';
import { bingoWords, GOAL, linesOf, makeBoard, makeBoards } from '../data/bingo.ts';
import { GRADES, unitsOf } from '../data/curriculum.ts';
import type { Grade } from '../data/curriculum.ts';
import { PACKS } from '../data/words.ts';
import type { Word } from '../data/words.ts';
import { shuffle } from '../utils/deck.ts';
import { hush, speak } from '../utils/speech.ts';
import { Page } from './Paper.tsx';
import { Picture } from './Picture.tsx';
import { PrintIcon, SpeakerIcon } from './icons.tsx';

const MODES = [
  ['call', '함께 하기', '선생님이 전자칠판에서 낱말을 불러요'],
  ['solo', '혼자 하기', '소리를 듣고 내 판에서 찾아요'],
  ['print', '빙고판 인쇄', '친구마다 다른 판을 뽑아요'],
] as const;
type Mode = (typeof MODES)[number][0];

interface GameProps {
  id: string;
  say: (text: string) => void;
}

/** 선생님이 부르는 화면: 부른 낱말이 아래에 모여서 빙고를 확인할 수 있어요 */
function Caller({ id, say }: GameProps) {
  const [deck, setDeck] = useState(() => shuffle(bingoWords(id)));
  const [count, setCount] = useState(0);
  /** 바로 보여 줄까, 소리만 들려줄까 */
  const [hide, setHide] = useState(false);
  const [seen, setSeen] = useState(false);
  const now = deck[count - 1] as Word | undefined;
  const open = !hide || seen;

  const next = () => {
    setCount(count + 1);
    setSeen(false);
    say(deck[count].en);
  };
  const restart = () => {
    hush();
    setDeck(shuffle(bingoWords(id)));
    setCount(0);
    setSeen(false);
  };
  const done = hide && !seen ? deck.slice(0, Math.max(0, count - 1)) : deck.slice(0, count);

  return (
    <>
      <section className="b-call" aria-live="polite">
        {!now ? <p className="b-ready">빙고판을 준비했으면 첫 낱말을 불러요.</p>
          : open ? <><Picture word={now.en} /><p><b className="en" lang="en">{now.en}</b><span>{now.ko}</span></p></>
          : <p className="b-ready">잘 듣고 내 판에서 찾아요</p>}
      </section>
      <div className="b-tools">
        <button type="button" className="main-button" onClick={next} disabled={count === deck.length}>{!count ? '첫 낱말 부르기' : count < deck.length ? '다음 낱말' : '모두 불렀어요'}</button>
        {now && <button type="button" className="back" onClick={() => say(now.en)}><SpeakerIcon />다시 듣기</button>}
        {now && !open && <button type="button" className="back" onClick={() => setSeen(true)}>답 보기</button>}
        <button type="button" className="back" aria-pressed={hide} onClick={() => { setHide(!hide); setSeen(!hide); }}>{hide ? '그림과 글자도 보여 주기' : '소리만 들려주기'}</button>
        {count > 0 && <button type="button" className="back" onClick={restart}>처음부터</button>}
      </div>
      <h2 className="b-title">부른 낱말 {count} / {deck.length}</h2>
      <ul className="b-called">
        {done.map((w) => (
          <li key={w.en}><button type="button" onClick={() => say(w.en)}><Picture word={w.en} /><span className="en" lang="en">{w.en}</span></button></li>
        ))}
      </ul>
    </>
  );
}

/** 혼자 하기: 들은 낱말의 그림을 찾아요. 세 줄을 만들면 끝나요 */
function Solo({ id, say }: GameProps) {
  const make = () => {
    const board = makeBoard(id);
    return { board, calls: shuffle(board) };
  };
  const [{ board, calls }, setGame] = useState(make);
  const [started, setStarted] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);

  const now = calls[found.length] as Word | undefined;
  const lines = linesOf(board.map((w) => found.includes(w.en)));
  const over = lines.length >= GOAL;
  useEffect(() => {
    if (over) title.current?.focus();
  }, [over]);

  const start = () => {
    setStarted(true);
    say(calls[0].en);
  };
  const again = () => {
    const game = make();
    setGame(game);
    setFound([]);
    setMiss(null);
    setMisses(0);
    say(game.calls[0].en);
  };
  const tap = (w: Word) => {
    if (over || !now || !started) return;
    if (found.includes(w.en)) return say(w.en);
    if (w !== now) {
      setMiss(w.en);
      setMisses(misses + 1);
      return say(now.en);
    }
    const all = [...found, w.en];
    setFound(all);
    setMiss(null);
    const following = calls[all.length];
    if (linesOf(board.map((x) => all.includes(x.en))).length < GOAL && following) say(following.en);
    else hush();
  };

  return (
    <div className="b-solo">
      <div className="b-side">
        {over ? (
          <>
            <h2 ref={title} tabIndex={-1}>빙고! {lines.length}줄을 만들었어요</h2>
            <p>낱말 {found.length}개를 찾았어요.{misses ? ` ${misses}번 헷갈렸어요. 한 번 더 해 볼까요?` : ' 한 번도 헷갈리지 않았어요!'}</p>
            <button type="button" className="main-button" onClick={again}>새 판으로 하기</button>
          </>
        ) : !started ? (
          <>
            <h2>소리를 듣고 그림을 찾아요</h2>
            <p>찾은 그림이 {GOAL}줄로 이어지면 빙고예요. 가로, 세로, 대각선 모두 돼요.</p>
            <button type="button" className="main-button" onClick={start}>시작해요</button>
          </>
        ) : (
          <>
            <h2>빙고 {lines.length} / {GOAL}줄</h2>
            <button type="button" className="listen" onClick={() => say(now!.en)}><SpeakerIcon />다시 듣기</button>
            <p role="status">{miss ? <>그건 <span className="en" lang="en">{miss}</span>예요. 다시 들어 봐요.</> : found.length ? <><span className="en" lang="en">{found.at(-1)}</span> 찾았어요!</> : '들은 낱말의 그림을 눌러요.'}</p>
          </>
        )}
      </div>
      <ul className="b-board">
        {board.map((w, i) => {
          const on = found.includes(w.en);
          return (
            <li key={w.en}>
              <button type="button" className={`${on ? 'on' : ''} ${lines.some((l) => l.includes(i)) ? 'line-on' : ''}`} aria-pressed={on} disabled={!started} onClick={() => tap(w)}>
                <Picture word={w.en} label={w.ko} />
                {on && <span className="en" lang="en">{w.en}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const PER = 4;
const SIZES = [4, 8, 12, 16, 20, 24, 28, 32];

/** 빙고판 인쇄: A4 한 장에 네 판. 마지막 쪽은 선생님이 부른 낱말을 표시하는 종이예요 */
function Boards({ id, title }: { id: string; title: string }) {
  const [count, setCount] = useState(24);
  const [face, setFace] = useState<'picture' | 'word'>('picture');
  const [boards, setBoards] = useState(() => makeBoards(id, 24));
  const change = (n: number) => {
    setCount(n);
    setBoards(makeBoards(id, n));
  };
  useEffect(() => {
    const before = document.title;
    document.title = `영어 빙고판 ${title}`;
    return () => {
      document.title = before;
    };
  }, [title]);
  const pages = Array.from({ length: count / PER }, (_, i) => boards.slice(i * PER, (i + 1) * PER));
  const total = pages.length + 1;
  return (
    <>
      <div className="sheet-bar">
        <p>모두 다른 빙고판 {count}장, A4 {total}쪽이에요. 마지막 쪽은 선생님용 낱말 목록이에요.</p>
        <div className="grades faces" role="group" aria-label="빙고판 모양 고르기">
          <button type="button" aria-pressed={face === 'picture'} onClick={() => setFace('picture')}>그림 판</button>
          <button type="button" aria-pressed={face === 'word'} onClick={() => setFace('word')}>글자 판</button>
        </div>
        <label className="sheet-pack">판 수<select value={count} onChange={(e) => change(+e.target.value)}>{SIZES.map((n) => <option key={n} value={n}>{n}장</option>)}</select></label>
        <div className="sheet-tools">
          <button type="button" className="main-button" onClick={() => window.print()}><PrintIcon />인쇄하기</button>
          <button type="button" className="back" onClick={() => change(count)}>새 판으로 바꾸기</button>
        </div>
        <p className="hint">인쇄 창이 열리지 않으면 크롬이나 엣지에서 열어 주세요.</p>
      </div>
      <div className="papers">
        {pages.map((list, p) => (
          <Page key={p} title={`영어 빙고: ${title}`} right={null} foot={`${p + 1} / ${total}쪽`}>
            <div className="p-act b-sheet">
              {list.map((b, k) => (
                <section key={k}>
                  <h2><b>빙고판 {p * PER + k + 1}</b><span>이름</span></h2>
                  <ul>{b.map((w) => <li key={w.en}>{face === 'picture' ? <Picture word={w.en} label={w.ko} /> : <b className={w.en.length > 8 ? 'en tight' : 'en'} lang="en">{w.en}</b>}</li>)}</ul>
                </section>
              ))}
            </div>
          </Page>
        ))}
        <Page title={`영어 빙고: ${title}`} right={<span>선생님용</span>} foot={`${total} / ${total}쪽`}>
          <div className="p-act">
            <h2>차례를 섞어 부르고, 부른 낱말에 ✓표 해요</h2>
            <ul className="b-list">{bingoWords(id).map((w) => <li key={w.en}><i role="img" aria-label="표시하는 칸" /><Picture word={w.en} /><b className="en" lang="en">{w.en}</b><span>{w.ko}</span></li>)}</ul>
          </div>
        </Page>
      </div>
    </>
  );
}

/** 영어 빙고: 묶음 고르기 → 함께 하기, 혼자 하기, 인쇄. 별과 기록은 없어요 */
export function BingoScreen({ grade }: { grade: Grade }) {
  const units = unitsOf(grade, 'word').filter((u) => u.ready && PACKS[u.id]);
  const [mode, setMode] = useState<Mode>('call');
  const [id, setId] = useState('');
  const [silent, setSilent] = useState(false);
  useEffect(() => hush, []);
  const say = (text: string) => speak(text, (ok) => setSilent(!ok));
  const unit = units.find((u) => u.id === id);
  const go = (next: string) => {
    hush();
    setSilent(false);
    setId(next);
    window.scrollTo(0, 0);
  };

  if (!unit)
    return (
      <div className="play">
        <a className="back" href={`#/${grade}/word`}>← 목록으로</a>
        <section className="quiz-start match-start">
          <h1>영어 빙고</h1>
          <p>{GRADES.find((g) => g.id === grade)!.name} 낱말로 해요. 먼저 어떻게 할지 고르고, 낱말 묶음을 눌러요.</p>
          <div className="b-modes" role="group" aria-label="하는 방법 고르기">
            {MODES.map(([m, name, note]) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}><b>{name}</b><span>{note}</span></button>)}
          </div>
          <div className="groups packs">
            {units.map((u) => <button key={u.id} type="button" onClick={() => go(u.id)}><Picture word={PACKS[u.id][0].en} />{u.title}</button>)}
          </div>
        </section>
      </div>
    );

  return (
    <div className={mode === 'print' ? 'play sheet' : 'play bingo'}>
      <div className="b-head sheet-bar">
        <button type="button" className="back" onClick={() => go('')}>← 다시 고르기</button>
        <h1>영어 빙고: {unit.title}</h1>
      </div>
      {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 기기의 소리와 인터넷을 확인하고 다시 눌러 주세요. <a href="./sound-test/">소리 시험해 보기</a></p>}
      {mode === 'call' ? <Caller id={id} say={say} /> : mode === 'solo' ? <Solo id={id} say={say} /> : <Boards id={id} title={unit.title} />}
    </div>
  );
}
