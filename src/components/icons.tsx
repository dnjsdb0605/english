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

export function SpeakerIcon() {
  return (
    <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
      <path d="M15.5 9q2.5 3 0 6M18.5 6.5q4.5 5.5 0 11" />
    </svg>
  );
}

export function PrintIcon() {
  return (
    <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 13.5h10V21H7z" />
    </svg>
  );
}

/** 단원 화면에서 학습지로 가는 단추 */
export function SheetLink({ id }: { id: string }) {
  return <a className="back sheet-link" href={`#/sheet/${id}`}><PrintIcon />학습지 인쇄</a>;
}

/** 맞음(동그라미)·틀림(엑스) 표시 */
export function Mark({ right }: { right: boolean }) {
  return (
    <svg className="mark" viewBox="0 0 24 24" role="img" aria-label={right ? '정답' : '틀렸어요'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      {right ? <circle cx="12" cy="12" r="8" /> : <path d="M5 5l14 14M19 5 5 19" />}
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </svg>
  );
}
