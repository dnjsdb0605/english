import { useEffect, useRef, useState } from 'react';
import { STRANDS, UNITS } from './data/curriculum.ts';
import type { Grade } from './data/curriculum.ts';
import { canHard, hardKey } from './data/hard.ts';
import { canSay } from './data/say.ts';
import { dayKey, finish, streak } from './utils/progress.ts';
import { useProgress } from './utils/useProgress.ts';
import { Account } from './components/Account.tsx';
import { HomeScreen } from './components/HomeScreen.tsx';
import { StrandScreen } from './components/StrandScreen.tsx';
import { Quiz } from './components/Quiz.tsx';
import { GROUPS } from './data/group.ts';
import { PACKS } from './data/words.ts';
import { WordCards } from './components/WordCards.tsx';
import { BingoScreen } from './components/BingoScreen.tsx';
import { ExamScreen } from './components/ExamScreen.tsx';
import { RaceScreen } from './components/RaceScreen.tsx';
import { GroupScreen } from './components/GroupScreen.tsx';
import { SayScreen } from './components/SayScreen.tsx';
import { SheetScreen } from './components/SheetScreen.tsx';
import { MatchScreen } from './components/MatchScreen.tsx';
import { TraceScreen } from './components/TraceScreen.tsx';
import { Star } from './components/icons.tsx';

// 주소: #/ 처음 화면 · #/34/word 갈래 화면 · #/play/34-sound-abc 활동 화면 · #/hard/34-word-food 도전 문제 · #/say/34-word-food 따라 말하기 · #/sheet/34-sound-abc 학습지 · #/cards/34-ask 활동 카드 · #/cards/34-word-food 낱말 카드 · #/bingo/34 빙고 · #/race/34 문장 이어 만들기 · #/test/34 단원 평가 시험지
function readRoute() {
  const [, kind, id] = location.hash.match(/^#\/(play|hard|say|sheet)\/([\w-]+)$/) ?? [];
  const unit = UNITS.find((u) => u.id === id && u.ready);
  if (unit && (kind !== 'hard' || canHard(unit.id)) && (kind !== 'say' || canSay(unit.id))) return { unit, sheet: kind === 'sheet', hard: kind === 'hard', say: kind === 'say' };
  const group = GROUPS.find((x) => location.hash === `#/cards/${x.id}`);
  if (group) return { group, strand: 'talk' as const, sheet: true };
  const pack = UNITS.find((u) => PACKS[u.id] && location.hash === `#/cards/${u.id}`);
  if (pack) return { pack, strand: pack.strand, sheet: true };
  const [, bingo] = location.hash.match(/^#\/bingo\/(34|56)$/) ?? [];
  if (bingo) return { bingo: bingo as Grade, strand: 'word' as const, sheet: true };
  const [, race] = location.hash.match(/^#\/race\/(34|56)$/) ?? [];
  if (race) return { race: race as Grade, strand: 'talk' as const, sheet: false };
  const [, test] = location.hash.match(/^#\/test\/(34|56)$/) ?? [];
  if (test) return { test: test as Grade, strand: 'text' as const, sheet: true };
  const [, g, s] = location.hash.match(/^#\/(34|56)\/(\w+)$/) ?? [];
  const strand = STRANDS.find((x) => x.id === s)?.id;
  return strand ? { grade: g as Grade, strand, sheet: false } : null;
}

export default function App() {
  const { user, progress, change, saveState, message, clearMessage, signOut } = useProgress();
  const [route, setRoute] = useState(readRoute);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const setGrade = (grade: Grade) => change((p) => ({ ...p, grade }));

  const id = route?.unit?.id;
  const Activity = id === '34-sound-trace' ? TraceScreen : id === '34-word-match' ? MatchScreen : Quiz;
  const starCount = Object.values(progress.stars).reduce((a, b) => a + b, 0);

  // 화면마다 바탕색이 달라요 (index.css의 .day, .night, .sound …)
  const tone = route ? (route.unit?.strand ?? route.strand) : progress.grade === '34' ? 'day' : 'night';
  const today = progress.days[dayKey()] ?? 0;

  return (
    <div className={`app ${tone} ${route?.sheet ? 'printing' : ''}`}>
      <header className="top">
        <a className="brand" href="#/">
          <img src="./icon.svg" alt="" width="36" height="36" />
          <span><span className="brand-1you">1you </span>영어교실</span>
        </a>
        <div className="top-right">
        <ul className="stats" aria-label="내 기록">
          <li>연속 <b>{streak(progress.days)}</b>일</li>
          <li>오늘 <b>{today}</b>문제</li>
          <li><Star on />별 <b>{starCount}</b>개</li>
        </ul>
        <Account user={user} saveState={saveState} streak={streak(progress.days)} message={message} onClose={clearMessage} onSignOut={signOut} />
        </div>
      </header>
      <main ref={main} tabIndex={-1}>
        {route?.test ? (
          <ExamScreen key={route.test} grade={route.test} />
        ) : route?.race ? (
          <RaceScreen key={route.race} grade={route.race} />
        ) : route?.bingo ? (
          <BingoScreen key={route.bingo} grade={route.bingo} />
        ) : route?.pack ? (
          <WordCards key={route.pack.id} unit={route.pack} />
        ) : route?.group ? (
          <GroupScreen key={route.group.id} group={route.group} />
        ) : route?.unit && route.sheet ? (
          <SheetScreen key={route.unit.id} unit={route.unit} />
        ) : route?.unit && route.say ? (
          <SayScreen key={`${route.unit.id}-say`} unit={route.unit} />
        ) : route?.unit && route.hard ? (
          <Quiz
            key={hardKey(route.unit.id)}
            unit={route.unit}
            hard
            onFinish={(correct, solved) => change((p) => finish(p, hardKey(route.unit.id), correct, solved), true)}
          />
        ) : route?.unit ? (
          <Activity
            key={route.unit.id}
            unit={route.unit}
            onFinish={(correct, solved) => change((p) => finish(p, route.unit.id, correct, solved), true)}
          />
        ) : route?.grade ? (
          <StrandScreen grade={route.grade} strand={route.strand} stars={progress.stars} />
        ) : (
          <HomeScreen grade={progress.grade} onGrade={setGrade} stars={progress.stars} today={today} />
        )}
      </main>
      <footer>
        <p>{user ? '기록은 내 계정에 저장돼요.' : '기록은 이 기기에만 저장돼요. 만 14세부터는 로그인해서 다른 기기에서도 이어 할 수 있어요.'}</p>
        <p>만든 사람 <a href="https://www.1you.kr/">1you</a></p>
      </footer>
    </div>
  );
}
