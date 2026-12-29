import { GRADES, STRANDS, UNITS, unitsOf } from '../data/curriculum.ts';
import type { Grade } from '../data/curriculum.ts';
import { Bus, Shop, Sky, Skyline } from './street.tsx';
import { Picture } from './Picture.tsx';
import { Star } from './icons.tsx';

interface Props {
  grade: Grade;
  onGrade: (g: Grade) => void;
  stars: Record<string, number>;
  /** 오늘 푼 문제 수 */
  today: number;
}

/** 영어 거리: 가게 네 곳이 네 갈래이고, 오늘 푼 문제만큼 버스에 친구가 타요 */
export function HomeScreen({ grade, onGrade, stars, today }: Props) {
  const open = UNITS.some((u) => u.grade === grade && u.ready);
  return (
    <>
      <Sky />
      <section className="hello">
        <div>
          <h1>영어 거리에 놀러 와요!</h1>
          <p>{open ? '가게를 골라 들어가 보세요.' : '이 거리의 가게는 아직 준비하고 있어요. 무엇을 배울지 둘러보세요.'}</p>
        </div>
        <div className="grades" role="group" aria-label="학년 고르기">
          {GRADES.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === grade} onClick={() => onGrade(g.id)}>{g.name}</button>
          ))}
        </div>
      </section>
      <div className="street">
        <Skyline />
        <ul className="shops">
          {STRANDS.map((s) => {
            const units = unitsOf(grade, s.id);
            const ready = units.filter((u) => u.ready).length;
            const got = units.reduce((n, u) => n + (stars[u.id] ?? 0), 0);
            return (
              <li key={s.id}>
                <a className="shop" href={`#/${grade}/${s.id}`}>
                  <Shop strand={s.id} />
                  <span className="shop-text">
                    <b>{s.name}</b>
                    <span className="shop-note">{s.note[grade]}</span>
                    <small>{ready ? <>단원 {ready}개 열림{got > 0 && <> · <Star on />{got}</>}</> : `단원 ${units.length}개 준비 중`}</small>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <section className="road">
        <Bus riders={today} />
        <p>
          <b>{today === 0 ? '아직 빈 버스예요' : today < 10 ? `오늘 친구 ${today}명이 탔어요` : '버스가 꽉 찼어요!'}</b>
          {today < 10 ? '한 문제를 풀면 동물 친구가 한 명씩 타요.' : `오늘 ${today}문제를 풀었어요. 정말 멋져요.`}
        </p>
      </section>
      {open && (
        <div className="exam-row">
          <a className="bingo-link" href={`#/test/${grade}`}><Picture word="pencil" /><span><b>단원 평가 시험지</b>배운 단원을 골라 시험지를 만들고 인쇄해요</span></a>
        </div>
      )}
    </>
  );
}
