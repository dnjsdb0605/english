import { useState } from 'react';
import { fillLine, READINGS, WRITINGS } from '../data/passage.ts';
import { hush, speak } from '../utils/speech.ts';
import { Picture } from './Picture.tsx';
import { SpeakerIcon } from './icons.tsx';

interface Props {
  id: string;
  onSound: (ok: boolean) => void;
}

/** 문제를 풀 때 펴 보는 글. 좁은 화면에서는 접어 두고 눌러서 펴요 */
export function PassageBox({ id }: { id: string }) {
  const t = READINGS[id];
  return (
    <details className="passage" open={window.innerWidth > 700}>
      <summary>글 보기</summary>
      <p className="en" lang="en"><b>{t.title}</b> {t.lines.map((l) => l.en).join(' ')}{t.from && ` – ${t.from}`}</p>
    </details>
  );
}

/** 읽기: 한 장짜리 글. 쓰기: 색칠한 말을 바꾸어 내 글을 만들어요 */
export function Passage({ id, onSound }: Props) {
  const reading = READINGS[id];
  const writing = WRITINGS[id];
  const { label, title } = reading ?? writing;
  const [korean, setKorean] = useState(!reading);
  const [picks, setPicks] = useState<number[]>(() => (writing?.lines ?? []).map(() => 0));
  /** 이어 듣기로 읽고 있는 줄 */
  const [now, setNow] = useState(-1);

  const lines = reading?.lines ?? writing.lines.map((l, i) => fillLine(l, picks[i]));
  const read = (i: number, on: boolean) => {
    setNow(on ? i : -1);
    speak(
      lines[i].en,
      (ok) => {
        onSound(ok);
        if (!ok) setNow(-1);
      },
      (whole) => {
        if (whole && on && i + 1 < lines.length) read(i + 1, true);
        else setNow(-1);
      },
    );
  };
  const all = () => {
    hush();
    if (now >= 0) setNow(-1);
    else read(0, true);
  };
  const choose = (i: number, n: number) => {
    hush();
    setNow(-1);
    setPicks(picks.map((x, k) => (k === i ? n : x)));
  };

  return (
    <section className="doc" aria-label={label}>
      <header>
        <span>{label}</span>
        <h2 className="en" lang="en">{title}</h2>
      </header>
      <p className="read-bar">
        <button type="button" className="back" onClick={all}><SpeakerIcon />{now >= 0 ? '멈추기' : '처음부터 이어 듣기'}</button>
        <button type="button" className="back" aria-pressed={korean} onClick={() => setKorean(!korean)}>{korean ? '우리말 가리기' : '우리말 보기'}</button>
      </p>
      <ul className={reading ? 'lines' : 'lines own'}>
        {lines.map((l, i) => {
          const slots = writing?.lines[i].slots;
          const word = slots?.[picks[i]][0];
          const cut = word ? writing.lines[i].en.indexOf('{}') : 0;
          return (
            <li key={i}>
              <button type="button" className={`card ${now === i ? 'now' : ''}`} onClick={() => read(i, false)}>
                <Picture word={l.pic} />
                <span className="line-text">
                  <span className="en" lang="en">{word ? <>{l.en.slice(0, cut)}<mark>{word}</mark>{l.en.slice(cut + word.length)}</> : l.en}</span>
                  {korean && <span>{l.ko}</span>}
                </span>
              </button>
              {slots && (
                <div className="slots-row" role="group" aria-label={`${i + 1}번째 줄에 넣을 말`}>
                  {slots.map((s, n) => (
                    <button key={s[0]} type="button" className="swap" aria-pressed={n === picks[i]} onClick={() => choose(i, n)}>
                      <span className="en" lang="en">{s[0]}</span>{korean && <small>{s[1]}</small>}
                    </button>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {reading?.from && <p className="from en" lang="en">From {reading.from}</p>}
    </section>
  );
}
