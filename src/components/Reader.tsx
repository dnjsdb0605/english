import { useState } from 'react';
import type { Text } from '../data/text.ts';
import { hush, speak } from '../utils/speech.ts';
import { Picture } from './Picture.tsx';
import { SpeakerIcon } from './icons.tsx';

/** 손뼉을 치는 낱말을 굵게 보여 줘요 */
const Beats = ({ en, beats }: { en: string; beats: number[] }) => (
  <>{en.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}{beats.includes(i) ? <b>{w}</b> : w}</span>)}</>
);

/** 문제를 풀기 전에 글을 읽는 화면. 찬트는 한눈에, 이야기는 한 쪽씩 넘겨요 */
export function Reader({ text, onSound }: { text: Text; onSound: (ok: boolean) => void }) {
  const { pages, kind } = text;
  const [at, setAt] = useState(0);
  /** 이어 듣기로 읽고 있는 중 */
  const [playing, setPlaying] = useState(false);
  const page = pages[at];

  const read = (i: number, on: boolean) => {
    setAt(i);
    setPlaying(on);
    speak(
      pages[i].en,
      (ok) => {
        onSound(ok);
        if (!ok) setPlaying(false);
      },
      (whole) => {
        if (whole && on && i + 1 < pages.length) read(i + 1, true);
        else setPlaying(false);
      },
    );
  };
  const all = () => {
    hush();
    if (playing) setPlaying(false);
    else read(0, true);
  };

  const listenAll = <button type="button" className="back" onClick={all}><SpeakerIcon />{playing ? '멈추기' : '처음부터 이어 듣기'}</button>;

  if (kind === 'chant')
    return (
      <>
        <p className="read-bar">{listenAll}</p>
        <ul className="lines chant">
          {pages.map((p, i) => (
            <li key={p.pic}>
              <button type="button" className={`card ${playing && i === at ? 'now' : ''}`} onClick={() => read(i, false)}>
                <Picture word={p.pic} />
                <span className="line-text">
                  <span className="en" lang="en"><Beats en={p.en} beats={p.beats!} /></span>
                  <span>{p.ko}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </>
    );

  return (
    <section className="book" aria-label="그림 이야기">
      <Picture word={page.pic} label={page.ko} />
      <div className="book-page">
        <p className="en" lang="en">{page.en}</p>
        <p>{page.ko}</p>
        <div className="book-listen">
          <button type="button" className="back" onClick={() => read(at, false)}><SpeakerIcon />이 쪽 듣기</button>
          {listenAll}
        </div>
        <div className="book-turn">
          <button type="button" className="back" disabled={at === 0} onClick={() => read(at - 1, false)}>← 앞 쪽</button>
          <span role="status">{at + 1} / {pages.length}쪽</span>
          <button type="button" className="main-button" disabled={at === pages.length - 1} onClick={() => read(at + 1, false)}>다음 쪽</button>
        </div>
      </div>
    </section>
  );
}
