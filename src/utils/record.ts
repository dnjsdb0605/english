// 따라 말하기 녹음이에요. 목소리는 이 화면의 메모리에만 잠깐 두고, 저장하거나 보내지 않아요.
// 녹음이 끝나면 바로 마이크를 꺼요. 켜 둔 채로는 아이패드에서 다른 소리가 작아져요.

export type Fail = 'blocked' | 'missing' | 'busy' | 'unsupported';
export interface Take {
  /** 다 쓰면 URL.revokeObjectURL로 지워요 */
  url: string;
  /** 마이크에 소리가 거의 들어오지 않았어요 */
  quiet: boolean;
}
interface Options {
  /** 저절로 끝나는 시간(초) */
  limit: number;
  onStart: () => void;
  /** 지금 목소리 크기 (0~1) */
  onLevel: (level: number) => void;
  onDone: (take: Take) => void;
  onFail: (why: Fail) => void;
}

const reason = (e: unknown): Fail => {
  const name = e instanceof Error || e instanceof DOMException ? e.name : '';
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'blocked';
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'missing';
  if (name === 'NotReadableError' || name === 'AbortError') return 'busy';
  return 'unsupported';
};

/** 단추를 누른 순간에 바로 불러요. stop은 녹음을 마치고, cancel은 버려요 */
export function record({ limit, onStart, onLevel, onDone, onFail }: Options): { stop: () => void; cancel: () => void } {
  let dropped = false;
  let recorder: MediaRecorder | null = null;
  let stream: MediaStream | null = null;
  let meter: AudioContext | null = null;
  let timer = 0;
  let frame = 0;

  const close = () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
    if (meter && meter.state !== 'closed') void meter.close();
    meter = null;
  };
  const fail = (why: Fail) => {
    close();
    if (!dropped) onFail(why);
    dropped = true;
  };
  const stop = () => {
    if (recorder?.state === 'recording') recorder.stop();
  };
  const handle = {
    stop,
    cancel: () => {
      dropped = true;
      stop();
      close();
    },
  };

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    fail('unsupported');
    return handle;
  }
  try {
    meter = new AudioContext(); // 아이패드는 누른 순간에 만들어야 움직여요
  } catch {
    // 크기 표시만 없고 녹음은 돼요
  }

  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((s) => {
      stream = s;
      if (dropped) return close();
      const chunks: Blob[] = [];
      let peak = 0;
      let measured = false;

      if (meter) {
        const ear = meter.createAnalyser();
        ear.fftSize = 1024;
        meter.createMediaStreamSource(s).connect(ear);
        const wave = new Uint8Array(ear.fftSize);
        const look = () => {
          if (!meter) return;
          if (meter.state === 'running') {
            measured = true;
            ear.getByteTimeDomainData(wave);
            const loud = wave.reduce((m, v) => Math.max(m, Math.abs(v - 128)), 0) / 128;
            peak = Math.max(peak, loud);
            onLevel(loud);
          }
          frame = requestAnimationFrame(look);
        };
        look();
      }

      recorder = new MediaRecorder(s);
      const type = () => recorder?.mimeType || chunks[0]?.type;
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onerror = () => fail('busy');
      recorder.onstop = () => {
        close();
        if (dropped) return;
        if (chunks.reduce((n, c) => n + c.size, 0) < 200) return fail('busy'); // 머리말만 있고 소리가 없어요
        dropped = true;
        onDone({ url: URL.createObjectURL(new Blob(chunks, { type: type() })), quiet: measured && peak < 0.03 });
      };
      recorder.onstart = () => {
        if (dropped) return;
        timer = window.setTimeout(stop, limit * 1000);
        onStart();
      };
      recorder.start();
    })
    .catch((e) => fail(reason(e)));
  return handle;
}
