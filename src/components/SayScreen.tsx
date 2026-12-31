import { useEffect, useRef, useState } from 'react';
import type { Unit } from '../data/curriculum.ts';
import { sayKind, sayLimit, sayParts } from '../data/say.ts';
import { record } from '../utils/record.ts';
import type { Fail, Take } from '../utils/record.ts';
import { hush, speak } from '../utils/speech.ts';
import { Picture } from './Picture.tsx';
import { MicIcon, SpeakerIcon } from './icons.tsx';

const FAILS: Record<Fail, string> = {
  blocked: '마이크를 쓸 수 없게 막혀 있어요. 주소창 옆의 설정에서 마이크를 허용하고 다시 눌러 주세요.',
  missing: '마이크를 찾지 못했어요. 마이크가 있는 기기인지 확인해 주세요.',
  busy: '녹음하지 못했어요. 다시 눌러 주세요. 또 안 되면 마이크를 쓰는 다른 앱을 닫아 주세요.',
  unsupported: '이 화면에서는 녹음할 수 없어요. 크롬이나 사파리에서 열어 주세요.',
};

/** 따라 말하기: 묶음 고르기 → 듣고, 말하고, 견주어 듣기 → 마침. 목소리와 기록은 저장하지 않아요 */
export function SayScreen({ unit }: { unit: Unit }) {
  const parts = sayParts(unit.id);
  const kind = sayKind(unit.id);
  const [part, setPart] = useState<number | null>(null);
  const [at, setAt] = useState(0);
  const [mic, setMic] = useState<'off' | 'asking' | 'on'>('off');
  const [take, setTake] = useState<Take | null>(null);
  const [playing, setPlaying] = useState<'mine' | 'model' | null>(null);
  const [fail, setFail] = useState<Fail | null>(null);
  const [silent, setSilent] = useState(false);
  const [unplayed, setUnplayed] = useState(false);

  const session = useRef<ReturnType<typeof record> | null>(null);
  const url = useRef<string | null>(null);
  const player = useRef<HTMLAudioElement | null>(null);
  const ring = useRef<HTMLButtonElement>(null);
  const compare = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const items = part === null ? [] : parts[part];
  const item = items[at];

  /** 나던 소리를 모두 멈춰요 */
  const quietDown = () => {
    hush();
    if (player.current) {
      player.current.onended = null;
      player.current.pause();
    }
    setPlaying(null);
  };
  /** 녹음한 목소리를 지워요 */
  const forget = () => {
    session.current?.cancel();
    session.current = null;
    player.current?.removeAttribute('src');
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = null;
    setTake(null);
    setMic('off');
    setUnplayed(false);
  };

  useEffect(() => () => {
    hush();
    session.current?.cancel();
    player.current?.pause();
    if (url.current) URL.revokeObjectURL(url.current);
  }, []);
  useEffect(() => {
    if (part !== null) title.current?.focus();
  }, [part, at]);
  useEffect(() => {
    if (take) compare.current?.focus();
  }, [take]);

  const model = (text: string) => {
    setPlaying('model');
    speak(text, (ok) => {
      setSilent(!ok);
      if (!ok) setPlaying(null);
    }, () => setPlaying(null));
  };
  const listen = () => {
    quietDown();
    model(item.en);
  };

  const open = (p: number, i: number) => {
    quietDown();
    forget();
    setPart(p);
    setAt(i);
    if (parts[p][i]) model(parts[p][i].en);
  };

  const talk = () => {
    if (mic === 'on') return session.current?.stop();
    if (mic === 'asking') return;
    quietDown();
    forget();
    setFail(null);
    setMic('asking');
    session.current = record({
      limit: sayLimit(item.en),
      onStart: () => {
        quietDown();
        setMic('on');
      },
      onLevel: (v) => ring.current?.style.setProperty('--level', String(Math.min(1, v * 2.5))),
      onDone: (t) => {
        url.current = t.url;
        setMic('off');
        setTake(t);
      },
      onFail: (why) => {
        setMic('off');
        setFail(why);
      },
    });
  };

  /** 내 목소리를 먼저 들려줘요. 아이패드는 누른 순간에 시작한 소리만 내 주어서, 이 차례가 안전해요 */
  const play = (both: boolean) => {
    if (!take) return;
    quietDown();
    setUnplayed(false);
    const a = (player.current ??= new Audio());
    a.src = take.url;
    a.onended = () => (both ? model(item.en) : setPlaying(null));
    setPlaying('mine');
    a.play().catch((e: unknown) => {
      if (e instanceof DOMException && e.name === 'AbortError') return; // 다른 단추를 눌러 멈춘 때
      setPlaying(null);
      setUnplayed(true);
    });
  };

  const back = <a className="back" href={`#/play/${unit.id}`}>← 단원으로</a>;

  if (part === null)
    return (
      <div className="play">
        {back}
        <section className="quiz-start say-start">
          <p className="hard-badge"><MicIcon />따라 말하기</p>
          <h1>{unit.title}</h1>
          <p>{kind === '낱말' ? '낱말을' : '문장을'} 듣고 따라 말해요. 내 목소리를 녹음해서 원래 소리와 견주어 들어요.</p>
          <ul className="say-parts">
            {parts.map((p, i) => (
              <li key={i}>
                <button type="button" onClick={() => open(i, 0)}>
                  <b>묶음 {i + 1}</b>
                  <span className="en" lang="en">{kind === '낱말' ? p.map((x) => x.en).join(', ') : p[0].en}</span>
                  <small>{kind} {p.length}개</small>
                </button>
              </li>
            ))}
          </ul>
          <p className="say-safe">목소리는 이 기기에서만 들을 수 있어요. 저장하거나 보내지 않고, 다음으로 넘어가면 지워요.</p>
        </section>
      </div>
    );

  if (!item)
    return (
      <div className="play">
        {back}
        <section className="quiz-end">
          <h1 ref={title} tabIndex={-1}>묶음 {part + 1}을 끝까지 했어요</h1>
          <p>다시 해 보고 싶은 {kind === '낱말' ? '낱말을' : '문장을'} 눌러요.</p>
          <ul className="missed">
            {items.map((x, i) => (
              <li key={i}>
                <button type="button" onClick={() => open(part, i)}>
                  <span className="en" lang="en">{x.en}</span>
                  <span className="ko">{x.ko}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="end-buttons">
            {parts[part + 1] && <button type="button" className="main-button" onClick={() => open(part + 1, 0)}>묶음 {part + 2} 하기</button>}
            <button type="button" className={parts[part + 1] ? 'back' : 'main-button'} onClick={() => open(part, 0)}>처음부터 다시</button>
            <button type="button" className="back" onClick={() => setPart(null)}>다른 묶음 고르기</button>
          </div>
        </section>
      </div>
    );

  const busy = mic === 'on'; // 마이크를 묻는 동안에는 다음으로 넘어갈 수 있어요
  const note = fail ? `${FAILS[fail]} 녹음하지 않고 소리 내어 따라 말해도 좋아요.`
    : mic === 'asking' ? '마이크를 써도 되는지 물으면 허용을 눌러 주세요.'
    : mic === 'on' ? `지금 말해요. 다 말하면 다시 눌러요. ${sayLimit(item.en)}초가 지나면 저절로 끝나요.`
    : unplayed ? '녹음한 소리를 틀지 못했어요. 다시 녹음해 주세요.'
    : take?.quiet ? '목소리가 거의 들리지 않았어요. 마이크 가까이에서 다시 말해 봐요.'
    : playing === 'mine' ? '내 목소리예요.'
    : playing === 'model' && take ? '원래 소리예요.'
    : take ? '내 목소리와 원래 소리를 차례로 들어 봐요.'
    : '잘 듣고, 가운데 단추를 눌러 따라 말해요.';

  return (
    <div className="play">
      <div className="quiz-top say-top">
        <button type="button" className="back" onClick={() => { quietDown(); forget(); setPart(null); }}>← 묶음 고르기</button>
        <p><b>{at + 1}</b> / {items.length}</p>
      </div>
      <section className="say-card">
        <Picture word={item.pic} />
        <div>
          <h1 ref={title} tabIndex={-1} className={`en ${kind === '낱말' ? 'say-word' : ''}`} lang="en">{item.show ?? item.en}</h1>
          <p>{item.ko}</p>
        </div>
      </section>
      <div className="say-steps">
        <button type="button" className={`listen ${playing === 'model' ? 'now' : ''}`} disabled={busy} onClick={listen}><SpeakerIcon />원래 소리 듣기</button>
        <button type="button" ref={ring} className={`say-mic ${mic}`} aria-busy={mic === 'asking'} onClick={talk}>
          {mic === 'on' ? <i aria-hidden="true" /> : <MicIcon />}
          {mic === 'on' ? '다 말했어요' : mic === 'asking' ? '기다려요' : take ? '다시 말하기' : '따라 말하기'}
        </button>
        <button type="button" className={`listen ${playing === 'mine' ? 'now' : ''}`} disabled={!take || busy} onClick={() => play(false)}><SpeakerIcon />내 목소리 듣기</button>
      </div>
      <p className="say-note" role="status">{note}</p>
      {silent && (
        <p className="no-sound" role="alert">
          소리가 나지 않았어요. 기기의 소리와 인터넷을 확인하고 다시 눌러 주세요. <a href="./sound-test/">소리 시험해 보기</a>
        </p>
      )}
      <div className="end-buttons say-next">
        {take && !busy && <button type="button" ref={compare} className="main-button" onClick={() => play(true)}>견주어 듣기</button>}
        <button type="button" className="back" disabled={busy} onClick={() => open(part, at + 1)}>{at + 1 < items.length ? '다음' : '마치기'}</button>
      </div>
    </div>
  );
}
