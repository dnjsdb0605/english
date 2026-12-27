import { useEffect } from 'react';
import { GRADES } from '../data/curriculum.ts';
import type { Group, GroupPage } from '../data/group.ts';
import { Page, Rules } from './Paper.tsx';
import { Picture } from './Picture.tsx';
import { PrintIcon } from './icons.tsx';

const Blank = () => <span className="g-blank" role="img" aria-label="쓰는 칸" />;

function Sheet({ p }: { p: GroupPage }) {
  if (p.kind === 'cards')
    return (
      <ul className="g-cards">
        {p.cards.map((c, i) => (
          <li key={i} className={c.pics?.length === 2 ? 'two' : c.pics ? '' : 'say'}>
            {c.tag && <i>{c.tag}</i>}
            {c.pics && <span className="g-pics">{c.pics.map((x) => <Picture key={x} word={x} />)}</span>}
            <span className="g-text">{c.en ? <><b className="en" lang="en">{c.en}</b><small>{c.ko}</small></> : <b>{c.ko}</b>}</span>
          </li>
        ))}
      </ul>
    );
  if (p.kind === 'gap')
    return (
      <ul className="g-gap">
        {p.items.map((x) => (
          <li key={x.en}>
            {x.count
              ? <span className="g-many" role="img" aria-label={`${x.en} ${x.count}`}>{Array.from({ length: x.count }, (_, i) => <Picture key={i} word={x.pic} />)}</span>
              : <><Picture word={x.pic} /><Blank /></>}
            <b className="en" lang="en">{x.en}</b>
          </li>
        ))}
      </ul>
    );
  if (p.kind === 'survey')
    return (
      <ul className="g-survey">
        {p.items.map((x) => (
          <li key={x.en}><Picture word={x.pic} /><b className="en" lang="en">{x.en}</b><small>{x.ko}</small><span>이름</span></li>
        ))}
      </ul>
    );
  return (
    <ul className="g-plan">
      {p.rows.map((r) => (
        <li key={r.en}>
          <p><b className="en" lang="en">{r.en}</b><small>{r.ko}</small><span>말하는 사람</span></p>
          {Array.from({ length: r.lines }, (_, i) => <Rules key={i} width={1100} texts={[]} />)}
        </li>
      ))}
    </ul>
  );
}

/** 짝·모둠 활동 카드: 안내 한 쪽과 오려 쓰는 카드를 그대로 보여 주고 인쇄해요 */
export function GroupScreen({ group: g }: { group: Group }) {
  const total = g.pages.length + 1;
  useEffect(() => {
    const before = document.title;
    document.title = `영어 활동 카드 ${g.title}`;
    return () => {
      document.title = before;
    };
  }, [g]);
  return (
    <div className="play sheet">
      <div className="sheet-bar">
        <a className="back" href={`#/${g.grade}/talk`}>← 목록으로</a>
        <h1>{g.title}</h1>
        <p>A4 {total}쪽이에요. 첫 쪽은 선생님이 보는 안내예요.{g.pages.some((p) => p.kind === 'cards') && ' 카드는 두꺼운 종이에 인쇄하면 더 좋아요.'}</p>
        <div className="sheet-tools">
          <button type="button" className="main-button" onClick={() => window.print()}><PrintIcon />인쇄하기</button>
        </div>
        <p className="hint">인쇄 창이 열리지 않으면 크롬이나 엣지에서 열어 주세요.</p>
      </div>
      <div className="papers">
        <Page title={g.title} right={<span>선생님용 안내</span>} foot={`1 / ${total}쪽`}>
          <div className="g-guide">
            <ul className="g-facts">
              <li><b>학년</b>{GRADES.find((x) => x.id === g.grade)!.name}</li><li><b>인원</b>{g.who}</li><li><b>시간</b>{g.minutes}분쯤</li>
            </ul>
            <section><h2>기르는 힘</h2><p>{g.goal}</p></section>
            <section><h2>준비</h2><p>{g.ready}</p></section>
            <section><h2>활동 순서</h2><ol>{g.steps.map((s, i) => <li key={s}><i>{i + 1}</i><span>{s}</span></li>)}</ol></section>
            <section><h2>함께 쓰는 말</h2><ul className="g-talk">{g.talk.map(([en, ko]) => <li key={en}><b className="en" lang="en">{en}</b><span>{ko}</span></li>)}</ul></section>
            <section><h2>서로 지키는 약속</h2><ul className="g-manners">{g.manners.map((m) => <li key={m}>{m}</li>)}</ul></section>
          </div>
        </Page>
        {g.pages.map((p, i) => (
          <Page key={i} title={p.kind === 'gap' ? `${g.title} ${p.side}` : g.title} right={p.kind === 'cards' ? null : <span className="p-name"><span>{p.kind === 'plan' ? '모둠' : '이름'}</span></span>} foot={`${i + 2} / ${total}쪽`}>
            <div className="p-act"><h2>{p.ask}</h2><Sheet p={p} /></div>
          </Page>
        ))}
      </div>
    </div>
  );
}
