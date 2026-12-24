import { useEffect, useRef, useState } from 'react';
import { STRANDS } from './data/curriculum.ts';
import type { Grade } from './data/curriculum.ts';
import { dayKey, load, save, streak } from './utils/progress.ts';
import type { Progress } from './utils/progress.ts';
import { HomeScreen } from './components/HomeScreen.tsx';
import { StrandScreen } from './components/StrandScreen.tsx';
import { Star } from './components/icons.tsx';

// 주소: #/ 처음 화면 · #/34/word 갈래 화면
function readRoute() {
  const [, g, s] = location.hash.match(/^#\/(34|56)\/(\w+)$/) ?? [];
  const strand = STRANDS.find((x) => x.id === s)?.id;
  return strand ? { grade: g as Grade, strand } : null;
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(load);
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

  const setGrade = (grade: Grade) => {
    const next = { ...progress, grade };
    save(next);
    setProgress(next);
  };

  const starCount = Object.values(progress.stars).reduce((a, b) => a + b, 0);

  return (
    <>
      <header className="top">
        <a className="brand" href="#/">
          <img src="./icon.svg" alt="" width="36" height="36" />
          1you 영어교실
        </a>
        <ul className="stats" aria-label="내 기록">
          <li>연속 <b>{streak(progress.days)}</b>일</li>
          <li>오늘 <b>{progress.days[dayKey()] ?? 0}</b>문제</li>
          <li><Star on />별 <b>{starCount}</b>개</li>
        </ul>
      </header>
      <main ref={main} tabIndex={-1}>
        {route ? (
          <StrandScreen grade={route.grade} strand={route.strand} stars={progress.stars} />
        ) : (
          <HomeScreen grade={progress.grade} onGrade={setGrade} stars={progress.stars} />
        )}
      </main>
      <footer>
        <p>기록은 이 기기에만 저장돼요.</p>
        <p>만든 사람 <a href="https://www.1you.kr/">1you</a></p>
      </footer>
    </>
  );
}
