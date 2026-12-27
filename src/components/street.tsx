// 영어 거리 그림이에요. 갈래마다 가게가 하나씩 있고, 문제를 풀면 동물 친구가 버스에 타요.
// 빛은 왼쪽 위에서 와요. 그래서 건물 오른쪽에 그늘(.shade)이 있어요. 창문 색은 index.css의 --win이 정해요.
import type { ReactNode } from 'react';
import type { Strand } from '../data/curriculum.ts';
import { TEXTS } from '../data/text.ts';
import { passagePics, PASSAGES } from '../data/passage.ts';
import { MARK } from '../data/mark.ts';
import { TONE } from '../data/tone.ts';
import { TALK } from '../data/talk.ts';
import { pictureOf, PICTURES } from '../data/pictures.ts';

/** 버스에 타는 순서 */
export const RIDERS = ['rabbit', 'bear', 'cat', 'pig', 'lion', 'dog', 'elephant', 'fox', 'monkey', 'tiger', 'mouse', 'cow'];

function Put({ word, x, y, size }: { word: string; x: number; y: number; size: number }) {
  return <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: pictureOf(word) ?? '' }} />;
}

const Sign = ({ x, y, w, children }: { x: number; y: number; w: number; children: string }) => (
  <>
    <rect x={x} y={y} width={w} height="48" rx="10" fill="#fff" />
    <text className="sign" x={x + w / 2} y={y + 36} textAnchor="middle">{children}</text>
  </>
);

const Block = ({ x, y, color, children }: { x: number; y: number; color: string; children: string }) => (
  <>
    <rect x={x} y={y} width="32" height="32" rx="6" fill={color} />
    <text className="block" x={x + 16} y={y + 24} textAnchor="middle">{children}</text>
  </>
);

const Bubble = ({ x, y, w, tail, children }: { x: number; y: number; w: number; tail: number; children: string }) => (
  <>
    <path
      d={`M${x + 12} ${y}h${w - 24}a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H${x + tail + 14}l-10 15-4-15H${x + 12}a12 12 0 0 1-12-12V${y + 12}a12 12 0 0 1 12-12z`}
      fill="#fff"
    />
    <text className="bubble" x={x + w / 2} y={y + 31} textAnchor="middle">{children}</text>
  </>
);

const SHOPS: Record<Strand, ReactNode> = {
  sound: (
    <>
      <path d="M128 62h16v44h-16z" fill="#1F57C0" />
      <path d="M84 40h24l58-28v78l-58-26H84a12 12 0 0 1 0-24z" fill="#fff" />
      <path d="M108 40v24" fill="none" />
      <path d="M182 34q12 17 0 34M200 22q22 29 0 58" fill="none" strokeWidth="6" />
      <path d="M30 116h220v204H30z" fill="#4C8BF5" />
      <path className="shade" d="M222 116h28v204h-28z" />
      <path d="M18 102h244v18H18z" fill="#1F57C0" />
      <Sign x={44} y={132} w={192}>SOUNDS</Sign>
      <rect className="win" x="46" y="196" width="124" height="92" rx="6" />
      <Put word="rabbit" x={76} y={192} size={64} />
      <Block x={52} y={256} color="#EA4335">A</Block>
      <Block x={92} y={256} color="#FBBC04">B</Block>
      <Block x={132} y={256} color="#34A853">C</Block>
      <path d="M40 288h136v9H40z" fill="#1F57C0" />
      <path d="M186 320V222a24 24 0 0 1 48 0v98z" fill="#173E8C" />
      <circle className="win" cx="210" cy="228" r="13" />
      <path d="M222 270v10" strokeWidth="5" stroke="#FBBC04" />
    </>
  ),
  word: (
    <>
      <path d="M24 84h40V66h152v18h40v236H24z" fill="#FF8A3D" />
      <path className="shade" d="M228 84h28v236h-28z" />
      <Sign x={46} y={92} w={188}>WORDS</Sign>
      <rect className="win" x="38" y="190" width="204" height="86" />
      <Put word="pig" x={166} y={206} size={70} />
      <Put word="apple" x={42} y={232} size={42} />
      <Put word="banana" x={84} y={230} size={42} />
      <Put word="carrot" x={128} y={232} size={42} />
      <path d="M32 274h216v46H32z" fill="#B96A33" />
      <path d="M32 289h216M32 304h216M104 274v46M176 274v46" fill="none" />
      <path d="M26 152h228l14 38a19 14 0 0 1-36.5 0 19 14 0 0 1-36.5 0 19 14 0 0 1-36.5 0 19 14 0 0 1-37 0 19 14 0 0 1-36.5 0 19 14 0 0 1-36.5 0 19 14 0 0 1-36.5 0z" fill="#fff" />
      {[0, 2, 4, 6].map((i) => (
        <path key={i} d={`M${26 + i * 32.6} 152h32.6l${(i + 1 - 3.5) * 4} 38a18.3 14 0 0 1-36.6 0z`} fill="#D9381E" />
      ))}
    </>
  ),
  talk: (
    <>
      <path d="M30 126h220v194H30z" fill="#3DBB6C" />
      <path className="shade" d="M222 126h28v194h-28z" />
      <path d="M12 130 140 46l128 84z" fill="#17713A" />
      <path d="M118 84h38v14a19 17 0 0 1-38 0zM156 88h7a7 7 0 0 1 0 14h-8" fill="#fff" />
      <path d="M130 77q-4-5 0-9M143 77q-4-5 0-9" fill="none" stroke="#fff" />
      <Sign x={62} y={140} w={156}>TALK</Sign>
      <rect className="win" x="42" y="204" width="66" height="74" rx="6" />
      <Put word="bear" x={45} y={218} size={60} />
      <rect className="win" x="172" y="204" width="66" height="74" rx="6" />
      <Put word="fox" x={175} y={218} size={60} />
      <path d="M36 278h78v9H36zM166 278h78v9h-78z" fill="#17713A" />
      <path d="M118 320v-108h44v108z" fill="#0F4F28" />
      <path className="win" d="M126 222h28v36h-28z" />
      <path d="M152 276v9" strokeWidth="5" stroke="#FBBC04" />
      <Bubble x={2} y={26} w={96} tail={56}>Hello!</Bubble>
      <Bubble x={202} y={34} w={62} tail={16}>Hi!</Bubble>
    </>
  ),
  text: (
    <>
      <path d="M34 26C76 14 116 20 140 40c24-20 64-26 106-14v82H34z" fill="#5E35B1" />
      <path d="M44 20c38-9 76-4 96 16 20-20 58-25 96-16v74c-38-9-76-4-96 16-20-20-58-25-96-16z" fill="#fff" />
      <path d="M140 36v74" fill="none" />
      <path d="M60 38q34-4 62 9M60 54q34-4 62 9M60 70q34-4 62 9M220 38q-34-4-62 9M220 54q-34-4-62 9M220 70q-34-4-62 9" fill="none" stroke="#A9B1C2" strokeWidth="4" />
      <path d="M30 118h220v202H30z" fill="#9B74E8" />
      <path className="shade" d="M222 118h28v202h-28z" />
      <path d="M18 106h244v16H18z" fill="#5E35B1" />
      <Sign x={48} y={134} w={184}>BOOKS</Sign>
      <rect className="win" x="46" y="198" width="124" height="90" rx="6" />
      <Put word="elephant" x={74} y={194} size={70} />
      <path d="M50 288v-34h13v34zM63 288v-42h12v42zM142 288v-40h12v40z" fill="#EA4335" />
      <path d="M75 288v-26h64v26z" fill="#fff" />
      <path d="M107 262v26M84 271h14M116 271h14M84 279h14M116 279h14" fill="none" strokeWidth="2.5" />
      <path d="M154 288v-34h12v34z" fill="#34A853" />
      <path d="M40 288h136v9H40z" fill="#5E35B1" />
      <path d="M186 320V214h48v106z" fill="#3D2280" />
      <path className="win" d="M194 224h32v40h-32z" />
      <path d="M224 278v10" strokeWidth="5" stroke="#FBBC04" />
    </>
  ),
};

/** 갈래 가게 */
export function Shop({ strand }: { strand: Strand }) {
  return (
    <svg className="shop-art" viewBox="0 0 280 322" aria-hidden="true" stroke="#1B2433" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      {SHOPS[strand]}
    </svg>
  );
}

/** 이층 버스. 창문 열 개에 riders만큼 친구가 타요. */
export function Bus({ riders }: { riders: number }) {
  const n = Math.min(10, riders);
  return (
    <svg className="bus" viewBox="0 0 560 206" role="img" aria-label={`이층 버스에 동물 친구 ${n}명이 타고 있어요`}>
      <ellipse cx="280" cy="194" rx="262" ry="10" fill="#000" opacity=".18" />
      <g stroke="#1B2433" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M28 6h484c18 0 28 12 30 30l8 92v44a10 10 0 0 1-10 10H22a14 14 0 0 1-14-14V26A20 20 0 0 1 28 6z" fill="#E5392E" />
        <path d="M8 86h538l2 14H8z" fill="#fff" />
        <path d="M480 22h28c10 0 15 6 16 16l4 38h-48zM480 110h50l2 34h-52z" fill="#CFE9FF" />
        {Array.from({ length: 10 }, (_, i) => {
          const x = 24 + (i % 5) * 89;
          const y = i < 5 ? 20 : 106;
          return (
            <g key={i}>
              <rect x={x} y={y} width="78" height="58" rx="10" fill={i < n ? '#DDF0FF' : '#8FB4D6'} />
              {i < n && <g className="rider" style={{ animationDelay: `${i * 60}ms` }}><Put word={RIDERS[i]} x={x + 12} y={y + 3} size={54} /></g>}
            </g>
          );
        })}
        <path d="M534 150h14v12h-12z" fill="#FFE27A" />
        {[108, 436].map((x) => (
          <g key={x}>
            <circle cx={x} cy="180" r="22" fill="#2A3040" />
            <circle cx={x} cy="180" r="9" fill="#D9DEE8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** 구름(낮), 별과 달(저녁). 제목 뒤에 깔려요. */
export function Sky() {
  return (
    <svg className="sky" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path className="day-only" fill="#fff" d="M846 118a26 26 0 0 1 48-14 34 34 0 0 1 62 6 22 22 0 0 1 4 44H848a18 18 0 0 1-2-36zM60 236a24 24 0 0 1 44-12 32 32 0 0 1 58 6 20 20 0 0 1 4 40H62a17 17 0 0 1-2-34zM1452 214a24 24 0 0 1 44-12 32 32 0 0 1 58 6 20 20 0 0 1 4 40h-104a17 17 0 0 1-2-34z" />
      <g className="night-only">
        <path d="M940 74a40 40 0 1 0 38 58 34 34 0 0 1-38-58z" fill="#FFE38A" />
        <path d="M70 90v.1M150 230v.1M500 250v.1M610 40v.1M790 60v.1M820 210v.1M1060 40v.1M1090 226v.1M1340 60v.1M1480 130v.1M1560 250v.1M30 290v.1" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** 먼 곳의 집들 */
export function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path
        className="far"
        d="M0 300V170h70v-40h60v40h50v-70l40-30 40 30v100h60v-60h90v30h50V90h70v80h60v-50h80v-30h30v30h60v80h50V80l45-36 45 36v90h70v-60h80v40h50V96h90v74h60v-50h60v-40h60v70h50v-40l40-30 40 30v60h50v130z"
      />
    </svg>
  );
}

/** 풀고 있는 문제 수를 보여 주는 긴 버스. 맞힌 문제의 창문에 친구가 타요. */
export function Ride({ marks, total }: { marks: boolean[]; total: number }) {
  const got = marks.filter(Boolean).length;
  return (
    <div className="ride" role="img" aria-label={`${total}개 가운데 ${marks.length}개를 했어요. 친구 ${got}명이 탔어요.`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={marks[i] === undefined ? (i === marks.length ? 'seat now' : 'seat') : marks[i] ? 'seat in' : 'seat out'}>
          {marks[i] && <svg className="rider" viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: PICTURES[RIDERS[i % RIDERS.length]] }} />}
        </span>
      ))}
    </div>
  );
}

/** 단원 카드의 그림 */
export function UnitArt({ id, en }: { id: string; en: string }) {
  const words = id === '34-word-match' ? [] : TALK[id]?.slice(0, 3).map((l) => l.pic) ?? TEXTS[id]?.pages.slice(0, 3).map((p) => p.pic) ?? (PASSAGES[id] && [...new Map(passagePics(id).map((p) => [p.pic, p])).keys()].slice(id.includes('write') ? 0 : 1).slice(0, 3)) ?? (TONE[id] ?? MARK[id])?.slice(0, 3).map((l) => l.pic) ?? en.split(', ').filter((w) => PICTURES[w]);
  return (
    <svg className="unit-art" viewBox="0 0 240 120" aria-hidden="true" stroke="#1B2433" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      {id === '34-sound-abc' && (
        <>
          <g transform="translate(26 36) scale(1.9)"><Block x={0} y={0} color="#EA4335">A</Block><Block x={33} y={0} color="#FBBC04">B</Block></g>
          <g transform="translate(152 36) scale(1.9)"><Block x={0} y={0} color="#34A853">C</Block></g>
        </>
      )}
      {id === '34-sound-pair' && (
        <>
          <path d="M18 14h92v92H18z" fill="#fff" /><path d="M130 14h92v92h-92z" fill="#fff" />
          <path d="M110 60h20" strokeWidth="8" />
          <text className="pair-letter" x="64" y="86" textAnchor="middle">B</text>
          <text className="pair-letter" x="176" y="86" textAnchor="middle">b</text>
        </>
      )}
      {id === '34-sound-trace' && (
        <>
          <path d="M24 8h150v104H24z" fill="#fff" />
          <path d="M24 32h150M24 60h150M24 112h150" fill="none" stroke="#B9C4D6" strokeWidth="2" /><path d="M24 88h150" fill="none" stroke="#4285F4" />
          <path d="M112 66a15 14 0 1 0 0 17M114 60v28" fill="none" stroke="#C9D3E3" strokeWidth="9" />
          <path d="M112 66a15 14 0 1 0 0 17" fill="none" strokeWidth="9" />
          <path d="M122 84l8-22 52-52 16 16-52 52z" fill="#FFC21A" /><path d="M122 84l8-22 16 16z" fill="#F4DDBB" /><path d="M172 20l16 16 10-10-16-16z" fill="#F79AC0" />
        </>
      )}
      {id === '34-word-match' && (
        <>
          <g transform="rotate(-6 44 60)"><rect x="12" y="16" width="64" height="88" rx="10" fill="#B0400A" /><path d="M44 42l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="#FBBC04" /></g>
          <rect x="88" y="14" width="66" height="90" rx="10" fill="#fff" /><Put word="rabbit" x={94} y={32} size={54} />
          <g transform="rotate(5 196 60)"><rect x="164" y="16" width="66" height="88" rx="10" fill="#fff" /><text x="197" y="67" textAnchor="middle" className="match-word">rabbit</text></g>
        </>
      )}
      {words.slice(0, 3).map((w, i) => (
        <g key={w}><circle cx={48 + i * 72} cy="60" r="42" fill="#fff" stroke="none" /><Put word={w} x={18 + i * 72} y={30} size={60} /></g>
      ))}
    </svg>
  );
}
