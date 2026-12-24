import { GRADES, STRANDS, unitsOf } from '../data/curriculum.ts';
import type { Grade, Strand } from '../data/curriculum.ts';
import { Star, StrandIcon } from './icons.tsx';

interface Props {
  grade: Grade;
  strand: Strand;
  stars: Record<string, number>;
}

export function StrandScreen({ grade, strand, stars }: Props) {
  const s = STRANDS.find((x) => x.id === strand)!;
  const g = GRADES.find((x) => x.id === grade)!;
  return (
    <>
      <a className="back" href="#/">← 처음으로</a>
      <div className="strand-head">
        <StrandIcon strand={strand} />
        <div>
          <p>{g.name}</p>
          <h1>{s.name}</h1>
        </div>
      </div>
      <ul className="units">
        {unitsOf(grade, strand).map((u) => {
          const n = stars[u.id] ?? 0;
          const text = (
            <span className="unit-text">
              <span className="en" lang="en">{u.en}</span>
              <span>{u.title}</span>
            </span>
          );
          return (
            <li key={u.id}>
              {u.ready ? (
                <a className="unit" href={`#/play/${u.id}`}>
                  {text}
                  <span className="unit-stars" role="img" aria-label={`별 3개 가운데 ${n}개`}>
                    {[1, 2, 3].map((i) => <Star key={i} on={i <= n} />)}
                  </span>
                </a>
              ) : (
                <div className="unit soon">
                  {text}
                  <span className="soon-tag">곧 나와요</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
