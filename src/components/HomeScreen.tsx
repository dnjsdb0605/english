import { GRADES, STRANDS, UNITS, unitsOf } from '../data/curriculum.ts';
import type { Grade } from '../data/curriculum.ts';
import { StrandIcon } from './icons.tsx';

interface Props {
  grade: Grade;
  onGrade: (g: Grade) => void;
  stars: Record<string, number>;
}

export function HomeScreen({ grade, onGrade, stars }: Props) {
  return (
    <>
      <h1>오늘은 어떤 영어를 해 볼까요?</h1>
      <div className="grades" role="group" aria-label="학년 고르기">
        {GRADES.map((g) => (
          <button key={g.id} type="button" aria-pressed={g.id === grade} onClick={() => onGrade(g.id)}>
            <b>{g.name}</b>
            <span>{g.note}</span>
          </button>
        ))}
      </div>
      {!UNITS.some((u) => u.grade === grade && u.ready) && (
        <p className="notice">지금 하나씩 만들고 있어요. 무엇을 배울지 먼저 둘러보세요.</p>
      )}
      <ul className="strands">
        {STRANDS.map((s) => {
          const units = unitsOf(grade, s.id);
          const done = units.filter((u) => stars[u.id]).length;
          const open = units.filter((u) => u.ready).length;
          return (
            <li key={s.id}>
              <a className={`strand ${s.id}`} href={`#/${grade}/${s.id}`}>
                <StrandIcon strand={s.id} />
                <span className="strand-text">
                  <b>{s.name}</b>
                  <span>{s.note[grade]}</span>
                  <small>{open ? `${units.length}개 가운데 ${done}개 했어요` : `${units.length}개 준비하고 있어요`}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
