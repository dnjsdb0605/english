// 기기에 들어 있는 목소리로 영어를 읽어요. 바깥 서버나 AI를 부르지 않아요.
// 아이패드는 손가락으로 누른 순간에 바로 speak()를 불러야 소리가 나요.

const RATE = 0.85;
/** 또렷한 미국 영어 목소리. 맥에는 장난 목소리도 섞여 있어서 이름으로 골라요. */
const GOOD = ['Samantha', 'Aria', 'Jenny', 'Zira', 'Google US English'];

const synth = typeof window === 'undefined' ? undefined : window.speechSynthesis;
synth?.getVoices(); // 크롬은 처음 부를 때 목소리 목록을 준비하기 시작해요

let current: SpeechSynthesisUtterance | null = null; // 붙잡아 두지 않으면 크롬에서 소리가 끊길 수 있어요
let since = 0;
let timer = 0;

function pickVoice(): SpeechSynthesisVoice | undefined {
  const en = synth!.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
  const us = en.filter((v) => /^en[-_]US/i.test(v.lang));
  for (const name of GOOD) {
    const v = us.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return us.find((v) => v.default) ?? (us.length ? undefined : en[0]);
}

/** 영어를 읽어요. 소리가 나기 시작하면 onResult(true), 나지 않으면 onResult(false)를 불러요. 끝까지 읽으면 onEnd(true), 읽다가 끊기면 onEnd(false)를 불러요. 다른 소리로 바뀐 때는 부르지 않아요. */
export function speak(text: string, onResult: (ok: boolean) => void, onEnd?: (whole: boolean) => void): void {
  if (!synth) return onResult(false);
  // 같은 소리가 나는 중이면 그대로 둬요. 크롬은 끊고 다시 읽으면 몇 초씩 늦어질 때가 있어요.
  if (current?.text === text && Date.now() - since < 4000) return;
  clearTimeout(timer);
  const busy = synth.speaking || synth.pending;
  if (busy) synth.cancel();

  const u = new SpeechSynthesisUtterance(text);
  current = u;
  since = Date.now();
  const voice = pickVoice();
  if (voice) u.voice = voice;
  u.lang = voice?.lang.replace('_', '-') ?? 'en-US';
  u.rate = RATE;

  let told = false;
  let started = false;
  const tell = (ok: boolean) => {
    if (told || current !== u) return;
    told = true;
    clearTimeout(timer);
    onResult(ok);
  };
  u.onstart = () => {
    started = true;
    tell(true);
  };
  const done = () => {
    if (current === u) current = null;
  };
  u.onend = () => {
    const whole = started && current === u;
    tell(false); // 시작한 적 없이 끝난 때만 전해져요
    done();
    if (whole) onEnd?.(true);
  };
  u.onerror = (e) => {
    if (e.error !== 'canceled' && e.error !== 'interrupted') tell(false);
    const cut = current === u;
    done();
    if (cut) onEnd?.(false);
  };
  timer = window.setTimeout(() => tell(false), 6000);

  if (busy) window.setTimeout(() => current === u && synth.speak(u), 60);
  else synth.speak(u);
}

/** 화면을 떠날 때 소리를 멈춰요. */
export function hush(): void {
  current = null;
  clearTimeout(timer);
  synth?.cancel();
}
