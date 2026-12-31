import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { ROUNDS } from '../data/rounds.ts';
import { FIRST } from '../data/first.ts';
import { CHUNK } from '../data/chunk.ts';
import { MID } from '../data/mid.ts';
import { answerOf, TALK } from '../data/talk.ts';
import { TEXTS } from '../data/text.ts';
import { marked, TONE } from '../data/tone.ts';
import { passagePics, PASSAGES } from '../data/passage.ts';
import { MARK } from '../data/mark.ts';
import { STRESS } from '../data/stress.ts';
import { PACKS } from '../data/words.ts';
import { canHard, hardHow, hardRound } from '../data/hard.ts';
import { canSay } from '../data/say.ts';
import type { Question } from '../data/question.ts';
import { hush, speak } from '../utils/speech.ts';
import { shuffle } from '../utils/deck.ts';
import { starsFor } from '../utils/progress.ts';
import { Picture } from './Picture.tsx';
import { Passage, PassageBox } from './Passage.tsx';
import { Reader } from './Reader.tsx';
import { Tiles } from './Tiles.tsx';
import { Ride } from './street.tsx';
import { Mark, MicIcon, SheetLink, SpeakerIcon, Star } from './icons.tsx';

interface Props {
  unit: Unit;
  /** 도전 문제 */
  hard?: boolean;
  /** 마지막 문제를 풀면 한 번 불러요 */
  onFinish: (correct: number, solved: number) => void;
}

/** 낱말의 한 자리(size 글자)에 children을 넣어 보여 줘요 */
const Split = ({ text, at, size = 1, children }: { text: string; at: number; size?: number; children: ReactNode }) => (
  <>{text.slice(0, at)}{children}{text.slice(at + size)}</>
);

const aloud = (q: Question) => !q.quiet && (!q.show || !!q.listen);

/** 고르기 틀(듣고 고르기, 보고 고르기): 시작 → 10문제 → 결과 */
export function Quiz({ unit, hard, onFinish }: Props) {
  const round = hard ? { how: hardHow(unit.id), make: () => hardRound(unit.id) } : ROUNDS[unit.id];
  const [questions, setQuestions] = useState<Question[]>([]);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  /** 틀린 문제만 다시 푸는 중인가. 이때는 별과 기록을 바꾸지 않아요 */
  const [again, setAgain] = useState(false);
  const [silent, setSilent] = useState(false);
  const listen = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const asking = useRef<HTMLHeadingElement>(null);

  const q = questions[at] as Question | undefined;
  const picked = picks[at] as string | undefined;
  const over = questions.length > 0 && !q;

  useEffect(() => hush, []);
  useEffect(() => {
    if (picked) next.current?.focus();
    else if (q) (listen.current ?? asking.current)?.focus();
    else if (over) title.current?.focus();
  }, [q, picked, over]);

  const say = (text: string) => speak(text, (ok) => setSilent(!ok));

  const start = () => {
    setAgain(false);
    play(round.make());
  };

  /** 틀린 문제만 순서와 보기를 섞어 다시 풀어요. 두 갈래 보기와 강세 보기는 차례를 그대로 둬요 */
  const retry = (missed: Question[]) => {
    setAgain(true);
    play(shuffle(missed).map((x) => (x.choices.length > 2 && !x.choices.some((c) => c.includes('·')) ? { ...x, choices: shuffle(x.choices) } : x)));
  };

  const play = (list: Question[]) => {
    setQuestions(list);
    setAt(0);
    setPicks([]);
    if (aloud(list[0])) say(list[0].say);
  };

  const pick = (choice: string) => {
    if (!q || picked) return;
    const all = [...picks, choice];
    setPicks(all);
    if (q.show || q.quiet || choice !== q.answer) say(q.after ?? q.say);
    if (!again && all.length === questions.length) onFinish(all.filter((x, i) => x === questions[i].answer).length, all.length);
  };

  const go = () => {
    setAt(at + 1);
    const following = questions[at + 1];
    if (following && aloud(following)) say(following.say);
    else hush();
  };

  const list = `#/${unit.grade}/${unit.strand}`;
  const back = <a className="back" href={list}>← 목록으로</a>;
  const noSound = silent && (
    <p className="no-sound" role="alert">
      소리가 나지 않았어요. 기기의 소리와 인터넷을 확인하고 다시 눌러 주세요. <a href="./sound-test/">소리 시험해 보기</a>
    </p>
  );

  const words = PACKS[unit.id] ?? FIRST[unit.id] ?? MID[unit.id] ?? CHUNK[unit.id] ?? STRESS[unit.id];
  const talk = TALK[unit.id];
  const text = TEXTS[unit.id];
  // 문장 카드로 보여 주는 소리 단원: 억양은 화살표를 붙이고, 문장 부호는 문장 그대로 보여 줘요
  const tone = TONE[unit.id]?.map((l) => ({ ...l, text: marked(l) })) ?? MARK[unit.id]?.map((l) => ({ ...l, text: l.en }));
  const passage = PASSAGES[unit.id];
  const byLetter = !PACKS[unit.id]; // 소리 단원은 배우는 글자(group)를 눈에 띄게 보여 줘요
  const meaning = (en: string) => words?.find((w) => w.en === en)?.ko ?? talk?.find((l) => l.pic === en)?.ko ?? text?.pages.find((p) => p.pic === en)?.ko ?? tone?.find((l) => l.pic === en)?.ko ?? passagePics(unit.id).find((l) => l.pic === en)?.ko;

  const marks = picks.map((x, i) => x === questions[i].answer);

  const packHead = (
    <section className="pack-head">
      <div>
        <h1>{unit.title}</h1>
        <p>{round.how}</p>
      </div>
      <div className="head-buttons">
        <button type="button" className="main-button" onClick={start}>문제 풀어요</button>
        {canHard(unit.id) && <a className="back" href={`#/hard/${unit.id}`}><Star on />도전 문제</a>}
        {canSay(unit.id) && <a className="back" href={`#/say/${unit.id}`}><MicIcon />따라 말하기</a>}
        <SheetLink id={unit.id} />
      </div>
    </section>
  );

  if (!questions.length && hard)
    return (
      <div className="play">
        {back}
        <section className="quiz-start">
          <p className="hard-badge"><Star on />도전 문제</p>
          <h1>{unit.title}</h1>
          <p>{round.how} 10문제가 나와요.</p>
          <button type="button" className="main-button" onClick={start}>도전해요</button>
          <p className="hint">소리가 나와요. 기기의 소리를 켜 주세요.</p>
          <a className="back" href={`#/play/${unit.id}`}>{passage ? '글' : talk ? '문장' : '낱말'} 먼저 볼래요</a>
        </section>
      </div>
    );

  if (!questions.length && passage)
    return (
      <div className="play">
        {back}
        {packHead}
        {noSound}
        <Passage id={unit.id} onSound={(ok) => setSilent(!ok)} />
      </div>
    );

  if (!questions.length && text)
    return (
      <div className="play">
        {back}
        {packHead}
        {noSound}
        <Reader text={text} onSound={(ok) => setSilent(!ok)} />
      </div>
    );

  if (!questions.length && talk)
    return (
      <div className="play">
        {back}
        {packHead}
        {noSound}
        <ul className="lines">
          {talk.map((l) => (
            <li key={l.en}>
              <button type="button" className="card" onClick={() => say(l.ask ? `${l.ask} ${answerOf(l)}` : l.en)}>
                <Picture word={l.pic} />
                <span className="line-text">
                  {l.ask && <span className="en asks" lang="en">{l.ask}</span>}
                  <span className="en" lang="en">{answerOf(l)}</span>
                  <span>{l.askKo ? `${l.askKo} ${l.ko}` : l.ko}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  if (!questions.length && tone)
    return (
      <div className="play">
        {back}
        {packHead}
        {noSound}
        <ul className="lines">
          {tone.map((l) => (
            <li key={l.en}>
              <button type="button" className="card" onClick={() => say(l.en)}>
                <Picture word={l.pic} />
                <span className="line-text">
                  <span className="en" lang="en">{l.text}</span>
                  <span>{l.ko}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  if (!questions.length && words)
    return (
      <div className="play">
        {back}
        {packHead}
        {noSound}
        <ul className={byLetter ? 'cards by-letter' : 'cards'}>
          {words.map((w) => (
            <li key={w.en}>
              <button type="button" className="card" onClick={() => say(w.en)}>
                <Picture word={w.en} />
                <span className="en" lang="en">{byLetter ? <Split text={w.en} at={w.en.indexOf(w.group)} size={w.group.length}><b>{w.group}</b></Split> : w.en}</span>
                <span>{w.ko}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  if (!questions.length)
    return (
      <div className="play">
        {back}
        <section className="quiz-start">
          <p className="board-sign en" lang="en">{unit.en}</p>
          <h1>{unit.title}</h1>
          <p>{round.how}</p>
          <button type="button" className="main-button" onClick={start}>시작해요</button>
          <p className="hint">소리가 나와요. 기기의 소리를 켜 주세요.</p>
          <SheetLink id={unit.id} />
        </section>
      </div>
    );

  if (!q) {
    const correct = marks.filter(Boolean).length;
    const missed = questions.filter((x, i) => picks[i] !== x.answer);
    const stars = starsFor(correct);
    return (
      <div className="play">
        {back}
        <section className="quiz-end">
          <Ride marks={marks} total={questions.length} />
          {!again && <div className="big-stars" role="img" aria-label={`별 3개 가운데 ${stars}개`}>
            {[1, 2, 3].map((i) => <Star key={i} on={i <= stars} />)}
          </div>}
          <h1 ref={title} tabIndex={-1}>{again ? '다시 푼 ' : ''}{questions.length}문제 가운데 {correct}문제를 맞혔어요</h1>
          {again && !missed.length && <p>틀린 문제를 모두 다시 맞혔어요. 정말 잘했어요!</p>}
          {!again && stars === 0 && <p>6문제를 맞히면 별을 받아요. 한 번 더 들어 봐요.</p>}
          {missed.length > 0 && (
            <>
              <p>틀린 {talk || text || tone || passage ? '문장을' : words ? '낱말을' : '글자를'} 눌러서 다시 들어 봐요.</p>
              <ul className="missed">
                {missed.map((x) => (
                  <li key={questions.indexOf(x)}>
                    <button type="button" onClick={() => say(x.after ?? x.say)}>
                      <span className="en" lang="en">{x.show && !x.ko && `${x.show} `}{x.word ?? x.answer}</span>
                      {x.ko && <span className="ko">{x.ko}</span>}
                    </button>
                  </li>
                ))}
              </ul>
              {noSound}
            </>
          )}
          <div className="end-buttons">
            {missed.length > 0 && <button type="button" className="main-button" onClick={() => retry(missed)}>틀린 문제 다시 풀기</button>}
            <button type="button" className={missed.length ? 'back' : 'main-button'} onClick={start}>{again ? '새 문제 풀기' : '한 번 더'}</button>
            {!hard && stars >= 2 && canHard(unit.id) && <a className="back" href={`#/hard/${unit.id}`}><Star on />도전 문제 풀기</a>}
            {hard && <a className="back" href={`#/play/${unit.id}`}>{passage ? '글' : talk ? '문장' : '낱말'} 다시 보기</a>}
            <a className="back" href={list}>다른 단원 보기</a>
          </div>
        </section>
      </div>
    );
  }

  const right = picked === q.answer;
  const beat = !!q.show?.includes('·'); // 강세 단원: 덩이로 나눈 낱말은 길어서 한 줄을 다 써요
  return (
    <div className="play">
      <div className="quiz-top">
        {back}
        <Ride marks={marks} total={questions.length} />
        <p><b>{at + 1}</b> / {questions.length}</p>
      </div>
      {q.passage && <PassageBox id={q.passage} />}
      <h1 ref={asking} tabIndex={-1} className="ask">{q.ask}</h1>
      <div className={beat ? 'prompt beat' : q.fill ? 'prompt fill' : 'prompt'}>
        {q.show && (q.showPicture
          ? <Picture word={q.show} label={meaning(q.show)} />
          : <p className={`show en ${q.ko ? 'word' : ''}`} lang="en">
              {q.show.includes('_')
                ? <Split text={q.show} at={q.show.indexOf('_')}><span className={(q.fill ?? q.answer).length > 1 ? 'blank wide' : 'blank'}>{picked ? q.fill ?? q.answer : <span role="img" aria-label="빈칸">&nbsp;</span>}</span></Split>
                : q.show}
            </p>)}
        {q.quiet && <p className="show word ko-only">{q.hint}</p>}
        {!q.quiet && <button ref={listen} type="button" className={q.show ? 'listen' : 'listen big'} onClick={() => say(q.say)}>
          <SpeakerIcon />{aloud(q) ? '다시 듣기' : '소리 듣기'}
        </button>}
      </div>
      {q.hint && !q.quiet && <p className="hint-ko">{q.hint}</p>}
      {q.line && (
        <p className="line en" lang="en">
          {q.line.includes('_') ? <Split text={q.line} at={q.line.indexOf('_')}><span className="blank">{picked ? q.answer : <span role="img" aria-label="빈칸">&nbsp;</span>}</span></Split> : q.line}
        </p>
      )}
      {q.tiles && <Tiles key={at} q={q} picked={picked} onDone={pick} />}
      <ul className={`choices ${beat || q.choices.some((c) => c.includes(' ')) ? 'sentences' : `n${q.choices.length}`}`} hidden={!!q.tiles}>
        {q.choices.map((c) => {
          const state = !picked ? '' : c === q.answer ? 'right' : c === picked ? 'wrong' : 'rest';
          return (
            <li key={c}>
              <button type="button" className={`choice en ${c.length > 1 && !q.pictures ? 'word' : ''} ${state}`} lang={/[가-힣]/.test(c) ? undefined : 'en'} disabled={!!picked} onClick={() => pick(c)}>
                {q.pictures ? <Picture word={c} label={meaning(c)} /> : c}
                {(state === 'right' || state === 'wrong') && <Mark right={state === 'right'} />}
              </button>
            </li>
          );
        })}
      </ul>
      {noSound}
      <div className="answer">
        <p role="status">
          {picked && (right ? '맞았어요!' : '정답:')}
          {picked && (q.ko || !right) && <> <span className="en" lang="en">{q.word ?? q.answer}</span> {q.ko}</>}
          {picked && !right && aloud(q) && `${/[.!?]$/.test(q.ko ?? q.word ?? q.answer) ? '' : '.'} 다시 들어 봐요.`}
        </p>
        {picked && q.quiet && <button type="button" className="listen" onClick={() => say(q.say)}><SpeakerIcon />소리 듣기</button>}
        {picked && (
          <button ref={next} type="button" className="main-button" onClick={go}>
            {at + 1 < questions.length ? '다음 문제' : '결과 보기'}
          </button>
        )}
      </div>
    </div>
  );
}
