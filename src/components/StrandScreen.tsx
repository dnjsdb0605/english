import { GRADES, STRANDS, unitsOf } from '../data/curriculum.ts';
import type { Grade, Strand } from '../data/curriculum.ts';
import { PACKS } from '../data/words.ts';
import { hardKey } from '../data/hard.ts';
import { GROUPS } from '../data/group.ts';
import { Picture } from './Picture.tsx';
import { PrintIcon, Star } from './icons.tsx';
import { Shop, UnitArt } from './street.tsx';

interface Props {
  grade: Grade;
  strand: Strand;
  stars: Record<string, number>;
}

/** 가게 안: 열린 단원은 그림 카드로, 아직 없는 단원은 아래에 목록으로 보여 줘요 */
export function StrandScreen({ grade, strand, stars }: Props) {
  const s = STRANDS.find((x) => x.id === strand)!;
  const g = GRADES.find((x) => x.id === grade)!;
  const units = unitsOf(grade, strand);
  const ready = units.filter((u) => u.ready);
  const soon = units.filter((u) => !u.ready);
  return (
    <>
      <div className="front">
        <div>
          <a className="back" href="#/">← 거리로 나가기</a>
          <p>{g.name}</p>
          <h1>{s.name}</h1>
          <p className="front-note">{s.note[grade]}</p>
        </div>
        <Shop strand={strand} />
      </div>
      {ready.length > 0 && (
        <ul className="units">
          {ready.map((u) => {
            const n = stars[u.id] ?? 0;
            const more = stars[hardKey(u.id)] ?? 0;
            return (
              <li key={u.id}>
                <a className="unit" href={`#/play/${u.id}`}>
                  <UnitArt id={u.id} en={u.en} />
                  <b>{u.title}</b>
                  <span className="unit-stars" role="img" aria-label={`별 3개 가운데 ${n}개`}>
                    {[1, 2, 3].map((i) => <Star key={i} on={i <= n} />)}
                  </span>
                  {more > 0 && <small className="unit-hard">도전 <Star on /><span>별 {more}개</span></small>}
                </a>
              </li>
            );
          })}
        </ul>
      )}
      {strand === 'talk' && (
        <div className="soon bingo-row">
          <a className="bingo-link" href={`#/race/${grade}`}><Picture word="game" /><span><b>문장 이어 만들기</b>두 팀이 전자칠판에서 낱말을 차례로 눌러 겨뤄요</span></a>
        </div>
      )}
      {strand === 'word' && (
        <div className="soon bingo-row">
          <a className="bingo-link" href={`#/bingo/${grade}`}><Picture word="game" /><span><b>영어 빙고</b>전자칠판에서 함께 하거나, 혼자 하거나, 빙고판을 인쇄해요</span></a>
        </div>
      )}
      {ready.length > 0 && (
        <section className="soon print-list">
          <h2><PrintIcon />인쇄해서 푸는 학습지</h2>
          <ul>
            {ready.map((u) => <li key={u.id}><a href={`#/sheet/${u.id}`}>{u.title}</a></li>)}
          </ul>
        </section>
      )}
      {strand === 'word' && (
        <section className="soon print-list">
          <h2><PrintIcon />오려서 쓰는 낱말 카드</h2>
          <ul>
            {ready.filter((u) => PACKS[u.id]).map((u) => <li key={u.id}><a href={`#/cards/${u.id}`}>{u.title} 카드</a></li>)}
          </ul>
        </section>
      )}
      {strand === 'talk' && (
        <section className="soon print-list">
          <h2><PrintIcon />짝·모둠 활동 카드 (선생님용)</h2>
          <ul>
            {GROUPS.filter((x) => x.grade === grade).map((x) => <li key={x.id}><a href={`#/cards/${x.id}`}>{x.title} · {x.who}</a></li>)}
          </ul>
        </section>
      )}
      {soon.length > 0 && (
        <section className="soon">
          <h2>곧 나와요</h2>
          <ul>
            {soon.map((u) => (
              <li key={u.id}>
                <b>{u.title}</b>
                <span className="en" lang="en">{u.en}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
