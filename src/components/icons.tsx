import type { Strand } from '../data/curriculum.ts';

export function Star({ on }: { on: boolean }) {
  return (
    <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"
        fill={on ? '#FBBC04' : '#fff'}
        stroke={on ? '#A87700' : '#8894A8'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 네 갈래 그림 */
export function StrandIcon({ strand }: { strand: Strand }) {
  return (
    <svg className="strand-icon" viewBox="0 0 96 96" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      {strand === 'sound' && (
        <g fill="none" stroke="#1B2433" strokeWidth="6">
          <path d="M12 72 30 24l18 48M18.5 56h23" />
          <circle cx="66" cy="60" r="12" />
          <path d="M78 46v26" />
          <path d="M66 32q8-8 16 0M60 24q14-14 28 0" stroke="#4285F4" />
        </g>
      )}
      {strand === 'word' && (
        <>
          <path d="M48 32c-8-7-30-6-30 18 0 18 13 34 22 34 4 0 5-2 8-2s4 2 8 2c9 0 22-16 22-34 0-24-22-25-30-18z" fill="#EA4335" />
          <path d="M48 32q-1-12 6-20" fill="none" stroke="#1B2433" strokeWidth="6" />
          <path d="M57 21q8-11 20-7-6 12-20 7z" fill="#34A853" />
          <path d="M28 50q0-10 8-11" fill="none" stroke="#fff" strokeWidth="5" />
        </>
      )}
      {strand === 'talk' && (
        <>
          <path d="M22 14h40a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10H36L22 64V52a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" fill="#34A853" />
          <path d="M80 40a8 8 0 0 1 6 8v18a8 8 0 0 1-8 8v11L66 74H50a8 8 0 0 1-8-8" fill="none" stroke="#1B2433" strokeWidth="6" />
          <path d="M27 28h30M27 39h19" stroke="#fff" strokeWidth="5" />
        </>
      )}
      {strand === 'text' && (
        <>
          <path d="M48 26C38 18 24 17 12 20v52c12-3 26-2 36 6 10-8 24-9 36-6V20c-12-3-26-2-36 6z" fill="#FBBC04" />
          <path d="M48 26v52" stroke="#1B2433" strokeWidth="6" />
          <path d="M22 34q9-1 16 3M22 47q9-1 16 3M74 34q-9-1-16 3M74 47q-9-1-16 3" fill="none" stroke="#1B2433" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}

export function SpeakerIcon() {
  return (
    <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
      <path d="M15.5 9q2.5 3 0 6M18.5 6.5q4.5 5.5 0 11" />
    </svg>
  );
}

/** 맞음(동그라미)·틀림(엑스) 표시 */
export function Mark({ right }: { right: boolean }) {
  return (
    <svg className="mark" viewBox="0 0 24 24" role="img" aria-label={right ? '정답' : '틀렸어요'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      {right ? <circle cx="12" cy="12" r="8" /> : <path d="M5 5l14 14M19 5 5 19" />}
    </svg>
  );
}
