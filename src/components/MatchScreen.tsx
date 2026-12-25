import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { MATCH_PACKS, matchRound, matchScore, PAIRS } from '../data/match.ts';
import type { Card } from '../data/match.ts';
import { starsFor } from '../utils/progress.ts';
import { hush, speak } from '../utils/speech.ts';
import { Picture } from './Picture.tsx';
import { Ride } from './street.tsx';
import { SheetLink, Star } from './icons.tsx';

interface Props {
  unit: Unit;
  /** 짝을 모두 찾으면 한 번 불러요 */
  onFinish: (correct: number, solved: number) => void;
}

/** 짝 맞추기: 묶음 고르기 → 카드 12장 뒤집기 → 결과 */
export function MatchScreen({ unit, onFinish }: Props) {
  const [pack, setPack] = useState('');
  const [cards, setCards] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]); // 지금 뒤집어 본 카드 (두 장까지)
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const [over, setOver] = useState(false);
  const [silent, setSilent] = useState(false);
  const timer = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(
    () => () => {
      hush();
      clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (pack) title.current?.focus({ preventScroll: !over });
  }, [pack, cards, over]);

  const say = (text: string) => speak(text, (ok) => setSilent(!ok));

  const start = (id: string) => {
    clearTimeout(timer.current);
    hush();
    setPack(id);
    setCards(id ? matchRound(id) : []);
    setOpen([]);
    setFound([]);
    setTries(0);
    setOver(false);
    window.scrollTo(0, 0);
  };

  const tap = (i: number) => {
    const card = cards[i];
    const word = card.word.en;
    if (found.includes(word)) return say(word);
    clearTimeout(timer.current);
    // 짝이 아닌 두 장이 보일 때 누르면 두 장을 덮고 새 카드를 뒤집어요.
    const before = open.length === 2 ? [] : open;
    if (open.length === 2 && open.includes(i)) return setOpen([]);
    if (card.face === 'word') say(word);
    if (before.includes(i)) return;
    const now = [...before, i];
    if (now.length === 1) return setOpen(now);

    const turned = tries + 1;
    setTries(turned);
    if (cards[now[0]].word !== card.word) {
      setOpen(now);
      timer.current = window.setTimeout(() => setOpen([]), 2200);
      return;
    }
    say(word);
    const all = [...found, word];
    setFound(all);
    setOpen([]);
    if (all.length === PAIRS) {
      onFinish(matchScore(turned), PAIRS);
      timer.current = window.setTimeout(() => setOver(true), 1300); // 마지막 짝을 볼 시간을 줘요
    }
  };

  const list = `#/${unit.grade}/${unit.strand}`;
  const back = <a className="back" href={list}>← 목록으로</a>;
  const noSound = silent && (
    <p className="no-sound" role="alert">
      소리가 나지 않았어요. 기기의 소리와 인터넷을 확인하고 다시 눌러 주세요. <a href="./sound-test/">소리 시험해 보기</a>
    </p>
  );

  if (!pack)
    return (
      <div className="play">
        {back}
        <section className="quiz-start match-start">
          <h1>{unit.title}</h1>
          <p>카드를 두 장씩 뒤집어서 그림과 낱말의 짝을 찾아요. 어떤 낱말로 해 볼까요?</p>
          <div className="groups packs">
            {MATCH_PACKS.map((p) => (
              <button key={p.id} type="button" onClick={() => start(p.id)}>
                <Picture word={p.id === 'all' ? 'color' : p.words[0].en} />
                {p.title}
              </button>
            ))}
          </div>
          <p className="hint">낱말 카드를 뒤집으면 소리가 나와요. 기기의 소리를 켜 주세요.</p>
          <SheetLink id={unit.id} />
        </section>
      </div>
    );

  if (over) {
    const stars = starsFor(matchScore(tries));
    return (
      <div className="play">
        {back}
        <section className="quiz-end">
          <Ride marks={found.map(() => true)} total={PAIRS} />
          <div className="big-stars" role="img" aria-label={`별 3개 가운데 ${stars}개`}>
            {[1, 2, 3].map((i) => <Star key={i} on={i <= stars} />)}
          </div>
          <h1 ref={title} tabIndex={-1}>{tries}번 만에 짝을 모두 찾았어요</h1>
          <p>{stars === 3 ? '카드 자리를 정말 잘 기억했어요!' : `${stars === 2 ? 12 : 16}번 안에 찾으면 별을 더 받아요.`} 낱말을 눌러서 다시 들어 봐요.</p>
          <ul className="missed">
            {found.map((en) => (
              <li key={en}>
                <button type="button" onClick={() => say(en)}>
                  <span className="en" lang="en">{en}</span>
                  <span className="ko">{cards.find((c) => c.word.en === en)!.word.ko}</span>
                </button>
              </li>
            ))}
          </ul>
          {noSound}
          <div className="end-buttons">
            <button type="button" className="main-button" onClick={() => start(pack)}>한 번 더</button>
            <button type="button" className="back" onClick={() => start('')}>다른 낱말로 하기</button>
          </div>
        </section>
      </div>
    );
  }

  const last = cards.find((c) => c.word.en === found.at(-1))?.word;
  const message =
    open.length === 2 ? '짝이 아니에요. 자리를 잘 기억해요.'
    : open.length === 1 ? '짝이 되는 카드를 찾아요.'
    : last ? <>찾았어요! <span className="en" lang="en">{last.en}</span> {last.ko}</>
    : '카드를 한 장 뒤집어 봐요.';

  return (
    <div className="play">
      <div className="quiz-top">
        {back}
        <Ride marks={found.map(() => true)} total={PAIRS} />
        <p><b>{tries}</b>번</p>
      </div>
      <h1 className="ask" ref={title} tabIndex={-1}>그림과 낱말의 짝을 찾아요</h1>
      <ul className="match">
        {cards.map((c, i) => {
          const done = found.includes(c.word.en);
          const up = done || open.includes(i);
          const state = done ? 'done' : open.length === 2 && up ? 'miss' : '';
          const name = c.face === 'picture' ? `${c.word.ko} 그림` : c.word.en;
          return (
            <li key={i}>
              <button type="button" className={`flip ${up ? 'up' : ''} ${state}`} aria-label={`${i + 1}번 카드${up ? `, ${name}` : ''}${done ? ', 찾았어요' : ''}`} onClick={() => tap(i)}>
                <span className="flip-in">
                  <span className="flip-back"><Star on /></span>
                  {/* 덮인 카드의 답이 화면 읽기나 코드에서 먼저 보이지 않게, 뒤집었을 때만 넣어요 */}
                  <span className="flip-front">
                    {up && (c.face === 'picture'
                      ? <Picture word={c.word.en} />
                      : <span className="en" lang="en" style={{ '--n': Math.max(5, c.word.en.length) } as CSSProperties}>{c.word.en}</span>)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {noSound}
      <p className="match-say" role="status">{message}</p>
    </div>
  );
}
