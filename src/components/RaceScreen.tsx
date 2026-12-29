import { useEffect, useReducer, useRef, useState } from 'react';
import { GRADES, unitsOf } from '../data/curriculum.ts';
import type { Grade } from '../data/curriculum.ts';
import { LENGTHS, makeRace, moveRace, startRace } from '../data/race.ts';
import type { Side } from '../data/race.ts';
import { TALK } from '../data/talk.ts';
import { hush, speak } from '../utils/speech.ts';
import { Picture } from './Picture.tsx';
import { SpeakerIcon } from './icons.tsx';

const TEAMS = ['파랑 팀', '빨강 팀'] as const;
const SIDES: Side[] = [0, 1];
/** 틀린 낱말을 눌렀을 때 쉬는 시간 */
const REST = 1500;

/** 문장 이어 만들기: 두 팀이 한 화면에서 겨뤄요. 별과 기록은 없어요 */
export function RaceScreen({ grade }: { grade: Grade }) {
  const units = unitsOf(grade, 'talk').filter((u) => u.ready && TALK[u.id]);
  const [count, setCount] = useState(LENGTHS[0]);
  const [id, setId] = useState('');
  const [race, move] = useReducer(moveRace, startRace([]));
  const [silent, setSilent] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const now = race.rounds[race.at];
  const over = race.rounds.length > 0 && !now;
  const say = (text: string) => speak(text, (ok) => setSilent(!ok));

  useEffect(() => hush, []);
  useEffect(() => {
    if (race.done !== null) {
      next.current?.focus({ preventScroll: true });
      say(now.line.en);
    }
  }, [race.done]);
  useEffect(() => {
    if (over) title.current?.focus();
  }, [over]);
  const [restA, restB] = race.rest;
  useEffect(() => {
    if (!restA) return;
    const t = window.setTimeout(() => move({ type: 'wake', side: 0 }), REST);
    return () => clearTimeout(t);
  }, [restA]);
  useEffect(() => {
    if (!restB) return;
    const t = window.setTimeout(() => move({ type: 'wake', side: 1 }), REST);
    return () => clearTimeout(t);
  }, [restB]);

  const start = (pick: string) => {
    const rounds = makeRace(pick, grade, count);
    setId(pick);
    move({ type: 'start', rounds });
    say(rounds[0].line.en);
    window.scrollTo(0, 0);
  };
  const quit = () => {
    hush();
    setId('');
    setSilent(false);
    move({ type: 'start', rounds: [] });
  };
  const go = () => {
    const following = race.rounds[race.at + 1];
    move({ type: 'next' });
    if (following) say(following.line.en);
    else hush();
  };

  if (!id)
    return (
      <div className="play">
        <a className="back" href={`#/${grade}/talk`}>← 목록으로</a>
        <section className="quiz-start match-start">
          <h1>문장 이어 만들기</h1>
          <p>{GRADES.find((g) => g.id === grade)!.name} 문장으로 두 팀이 겨뤄요. 문장을 먼저 만드는 팀이 1점을 얻어요.</p>
          <div className="grades" role="group" aria-label="문장 수 고르기">
            {LENGTHS.map((n) => <button key={n} type="button" aria-pressed={n === count} onClick={() => setCount(n)}>문장 {n}개</button>)}
          </div>
          <div className="groups packs">
            <button type="button" onClick={() => start('all')}><Picture word="game" />모두 섞기</button>
            {units.map((u) => <button key={u.id} type="button" onClick={() => start(u.id)}><Picture word={TALK[u.id][0].pic} />{u.title}</button>)}
          </div>
          <p className="hint">넓은 화면이나 전자칠판에서 하면 좋아요.</p>
        </section>
      </div>
    );

  if (over) {
    const [a, b] = race.score;
    return (
      <div className="play">
        <button type="button" className="back" onClick={quit}>← 다시 고르기</button>
        <section className="quiz-end">
          <h1 ref={title} tabIndex={-1}>{a === b ? '두 팀이 비겼어요!' : `${TEAMS[a > b ? 0 : 1]}이 이겼어요!`}</h1>
          <p className="r-final"><b className="r-a">{TEAMS[0]} {a}점</b><b className="r-b">{TEAMS[1]} {b}점</b></p>
          <p>두 팀 모두 잘했어요. 만든 문장을 눌러서 함께 읽어 봐요.</p>
          <ul className="missed">
            {race.rounds.map((r) => <li key={r.line.en}><button type="button" onClick={() => say(r.line.en)}><span className="en" lang="en">{r.line.en}</span><span className="ko">{r.line.ko}</span></button></li>)}
          </ul>
          <div className="end-buttons">
            <button type="button" className="main-button" onClick={() => start(id)}>한 번 더</button>
            <button type="button" className="back" onClick={quit}>다른 문장으로 하기</button>
          </div>
        </section>
      </div>
    );
  }

  const { done } = race;
  return (
    <div className="play race">
      <div className="quiz-top">
        <button type="button" className="back" onClick={quit}>← 다시 고르기</button>
        <p><b>{race.at + 1}</b> / {race.rounds.length}</p>
      </div>
      <section className="r-top">
        <Picture word={now.line.pic} />
        <div>
          <h1>{now.line.ko}</h1>
          <p className="en" lang="en" role="status">{done !== null && now.line.en}</p>
        </div>
        <div className="r-tools">
          <button type="button" className="back" onClick={() => say(now.line.en)}><SpeakerIcon />다시 듣기</button>
          {done === null
            ? <button type="button" className="back" onClick={() => move({ type: 'show' })}>답 보기</button>
            : <button ref={next} type="button" className="main-button" onClick={go}>{race.at + 1 < race.rounds.length ? '다음 문장' : '결과 보기'}</button>}
        </div>
      </section>
      {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 소리가 없어도 놀이는 할 수 있어요. <a href="./sound-test/">소리 시험해 보기</a></p>}
      <div className="r-teams">
        {SIDES.map((side) => {
          const mine = race.used[side];
          return (
            <section key={side} className={`r-team ${side ? 'r-b' : 'r-a'} ${done === side ? 'won' : ''} ${race.rest[side] ? 'rest' : ''}`} aria-label={TEAMS[side]}>
              <h2>{TEAMS[side]}<span>{race.score[side]}점</span></h2>
              <ol className="r-line en" lang="en" aria-label="문장 칸">
                {now.words.map((_, n) => <li key={n} className={mine[n] === undefined ? '' : 'in'}>{mine[n] === undefined ? '' : now.tiles[mine[n]]}</li>)}
              </ol>
              <ul className="r-tiles">
                {now.tiles.map((w, i) => (
                  <li key={i}>
                    {/* 두 사람이 함께 누르면 click이 한쪽만 나요. 그래서 손가락이 닿을 때 바로 받고, click은 키보드로 누른 때만 받아요 */}
                    <button
                      type="button" className="en" lang="en" aria-disabled={done !== null || race.rest[side] || mine.includes(i)}
                      onPointerDown={(e) => e.button === 0 && move({ type: 'tap', side, tile: i })}
                      onClick={(e) => e.detail === 0 && move({ type: 'tap', side, tile: i })}
                    >{w}</button>
                  </li>
                ))}
              </ul>
              <p role="status">{done === side ? '먼저 만들었어요! 1점' : race.rest[side] ? '잠깐! 다시 생각해 봐요' : ''}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
