// 가족과 사람, 몸 그림이에요. 가로세로 100 칸 안에 그려요.
// 몸은 배우는 곳만 주황색으로 칠하고 나머지는 회색으로 둬요. 가족은 사진틀에서 그 사람만 색을 칠해요.
import { box, draw, eyes, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';

const HAIR = '#5C3520';
const PALE = '#E3E7EE';
const ON = '#FF9A4D';

/** 가슴까지 보이는 사람: 뒷머리, 옷, 얼굴, 앞머리와 모자 */
const person = (behind: string, clothes: string, front: string, details = '') =>
  draw(
    behind + shape('M12 97q0-24 26-27h24q26 3 26 27z', clothes) + shape('M41 60h18v12q-9 9-18 0z', SKIN) + details + oval(50, 43, 21, 23, SKIN) +
      eyes(42, 58, 45) + lines('M43 55q7 6 14 0') + plain(oval(36, 52, 4, 2.5, '#FF9C94') + oval(64, 52, 4, 2.5, '#FF9C94')) + front,
  );
const shortHair = (color: string) => shape('M28 44C24 22 36 14 52 14c18 0 24 14 20 30-3-6-5-9-6-13-9 3-20 3-29-1-3 4-6 8-9 14z', color);
const longBack = (color: string) => shape('M26 72C18 34 28 12 50 12s32 22 24 60z', color);
const parted = (color: string) => shape('M28 44c0-18 10-28 22-28s22 10 22 28c-10-3-18-10-22-18-4 8-12 15-22 18z', color);

type Kin = 'father' | 'mother' | 'brother' | 'sister';
const KIN: Record<Kin, [number, number, string]> = { father: [31, 30, '#4C8BF5'], mother: [69, 30, '#EA4335'], brother: [33, 71, '#34A853'], sister: [67, 71, '#FFC21A'] };
/** 가족사진. 고른 사람만 색을 칠해요 */
const photo = (...who: Kin[]) => {
  const one = (k: Kin) => {
    const [x, y, wear] = KIN[k];
    const on = who.includes(k);
    const [skin, hair, shirt] = on ? [SKIN, HAIR, wear] : ['#EEF1F6', '#C3CAD6', '#D5DAE4'];
    const kid = k === 'brother' || k === 'sister';
    const back = k === 'mother' ? shape('M-15 14C-19-8-10-17 0-17s19 9 15 31z', hair) : k === 'sister' ? oval(-16, 2, 5, 8, hair) + oval(16, 2, 5, 8, hair) : '';
    const top = k === 'mother' || k === 'sister' ? 'M-13 0c0-10 6-15 13-15s13 5 13 15c-6-1-11-5-13-9-2 4-7 8-13 9z' : 'M-13 1c-3-11 4-17 13-17s16 6 13 17c-2-3-3-5-4-8-6 2-12 2-18 0-1 3-2 5-4 8z';
    const face = on ? lines('M-5 2v.1M5 2v.1', 4.5) + lines('M-4 7q4 3 8 0', 2) : '';
    const dad = k === 'father' ? lines('M-5 6q5-3 10 0', 3.5, hair) : '';
    return `<g transform="translate(${x} ${y}) scale(${kid ? 0.9 : 1})" stroke="${on ? INK : '#8894A8'}" stroke-width="2.4">${back}${shape('M-20 24q1-12 13-12h14q12 0 13 12z', shirt)}${oval(0, 0, 13, 14, skin)}${shape(top, hair)}${on ? face : ''}${dad}</g>`;
  };
  return draw(box(4, 4, 92, 92, 6, '#C99A62') + box(10, 10, 80, 80, 2, '#fff') + (['father', 'mother', 'brother', 'sister'] as Kin[]).map(one).join('') + box(10, 10, 80, 80, 2, 'none'));
};

const arrow = (d: string) => lines(d, 5);
/** 앞에서 본 얼굴: 머리카락과 얼굴 색을 정해요 */
const front = (hair: string, face: string) =>
  shape('M22 96q2-14 18-16h20q16 2 18 16z', '#EEF1F6') + shape('M42 70h16v14H42z', PALE) + shape('M20 60C12 24 26 6 50 6s38 18 30 54z', hair) + oval(50, 47, 26, 30, face) +
  shape('M23 44c0-20 12-30 27-30s27 10 27 30c-12-4-21-11-27-20-6 9-15 16-27 20z', hair) + eyes(40, 60, 50) + lines('M42 63q8 6 16 0');
/** 손바닥. index: 둘째 손가락 색 */
const palm = (fill: string, index = fill) =>
  shape('M32 94V74L14 56c-6-7 3-14 9-8l11 10V24c0-9 12-9 12 0v24h2V15c0-9 12-9 12 0v33h2V21c0-9 11-9 11 0v29h2V33c0-8 10-8 10 0v29c0 12-5 16-9 22v10z', fill) +
  shape('M34 50V24c0-9 12-9 12 0v26z', index);

export const PEOPLE: Record<string, string> = {
  father: photo('father'),
  mother: photo('mother'),
  brother: photo('brother'),
  sister: photo('sister'),
  parent: photo('father', 'mother'),
  family: photo('father', 'mother', 'brother', 'sister'),
  baby: draw(
    shape('M18 97c0-16 12-22 32-22s32 6 32 22z', '#9CCBFF') + oval(17, 50, 6, 8, SKIN) + oval(83, 50, 6, 8, SKIN) + oval(50, 48, 33, 32, SKIN) + lines('M50 17c-10-2-10-12-1-11 7 1 6 8 0 8', 4, HAIR) +
      eyes(37, 63, 48) + plain(oval(29, 58, 6, 4, '#FF9C94') + oval(71, 58, 6, 4, '#FF9C94')) + oval(50, 63, 11, 7, '#FFC21A') + oval(50, 63, 4, 4, '#fff'),
  ),
  grandfather: person(
    '', '#8A6BB8',
    shape('M29 46c0 26 8 34 21 34s21-8 21-34c-4 5-7 7-11 7-4-3-16-3-20 0-4 0-7-2-11-7z', '#fff') + lines('M44 60q6 4 12 0') + shape('M29 44c-8-4-8-16 0-20-2 6 1 10 3 12zM71 44c8-4 8-16 0-20 2 6-1 10-3 12z', '#fff') +
      `<g fill="none">${oval(41, 44, 7, 7, 'none')}${oval(59, 44, 7, 7, 'none')}</g>` + lines('M48 44h4') + lines('M36 33q5-4 9-1M64 33q-5-4-9-1', 4, '#C6CEDB'),
  ),
  friend: draw(
    [[27, '#34A853', HAIR], [73, '#FFC21A', '#2A2A33']].map(([x, wear, hair], i) => `<g transform="translate(${x} 38)">${i ? oval(-18, 4, 6, 10, hair as string) + oval(18, 4, 6, 10, hair as string) : ''}${shape('M-21 58V38q0-14 14-15H7q14 1 14 15v20z', wear as string)}${oval(0, 0, 17, 18, SKIN)}${shape(i ? 'M-17 0c0-13 8-20 17-20s17 7 17 20c-8-2-14-6-17-12-3 6-9 10-17 12z' : 'M-17 1c-4-15 5-22 17-22s20 8 17 22c-3-4-4-7-5-11-8 3-16 3-24 0-1 4-2 7-5 11z', hair as string)}${eyes(-6, 6, 3)}${lines('M-6 9q6 5 12 0')}</g>`).join('') +
      lines('M36 68q14 12 28 0', 13) + lines('M36 68q14 12 28 0', 8, SKIN) + shape('M50 26c-7-4-9-8-7-11 2-3 5-3 7 0 2-3 5-3 7 0 2 3 0 7-7 11z', '#EA4335'),
  ),
  teacher: draw(
    box(4, 8, 92, 56, 3, '#C99A62') + box(9, 13, 82, 46, 1, '#2E7D55') + lines('M16 24h18M16 34h12', 4, '#fff') + lines('M88 26 64 44', 4, '#F0CC9C') +
      shape('M22 97V84q2-14 18-15h16q14 1 16 15v13z', '#EA4335') + lines('M62 76q12-6 6-32', 12) + lines('M62 76q12-6 6-32', 7, '#EA4335') + oval(67, 43, 5, 5, SKIN) +
      shape('M31 58c-4-20 4-30 17-30s21 10 17 30z', HAIR) + oval(48, 48, 14, 16, SKIN) + shape('M33 46c0-12 7-18 15-18s15 6 15 18c-7-2-12-6-15-11-3 5-8 9-15 11z', HAIR) + eyes(43, 54, 49) + lines('M44 56q4 3 8 0'),
  ),
  boy: draw(
    oval(18, 52, 6, 8, SKIN) + oval(82, 52, 6, 8, SKIN) + oval(50, 50, 32, 34, SKIN) + shape('M18 48C12 18 32 8 52 8c22 0 34 14 30 40-5-5-7-10-9-16-14 5-32 5-45-1-3 6-6 12-10 17z', '#2A2A33') +
      eyes(38, 62, 56) + lines('M42 69q8 7 16 0') + plain(oval(30, 66, 5, 3, '#FF9C94') + oval(70, 66, 5, 3, '#FF9C94')),
  ),
  queen: person(
    longBack(HAIR), '#C2408F', parted(HAIR) + shape('M31 24 27 4l13 9L50 1l10 12 13-9-4 20q-19-7-38 0z', '#FFC21A') + oval(50, 15, 3, 3.5, '#EA4335'),
    lines('M34 74q16 14 32 0', 4, '#fff') + lines('M38 78v.1M46 81v.1M54 81v.1M62 78v.1', 7, '#FFD84D'),
  ),
  prince: person(
    shape('M10 97 24 68h52l14 29z', '#EA4335'), '#4C8BF5', shortHair('#C98A2B') + shape('M35 18l-2-14 9 6 8-8 8 8 9-6-2 14q-15-5-30 0z', '#FFC21A') + oval(50, 12, 2.5, 2.5, '#EA4335'),
    lines('M50 76v20', 3, '#FFD84D') + lines('M36 80h8M56 80h8', 5, '#FFD84D'),
  ),
  doctor: person(
    longBack('#2A2A33'), '#fff', parted('#2A2A33'), shape('M42 71l8 14 8-14 6 2-14 24-14-24z', '#9CCBFF') + lines('M36 72q0 18 12 18M64 72v8', 4, '#3B4658') + oval(64, 85, 6, 6, '#C6CEDB') + lines('M48 90v.1', 9, '#3B4658'),
  ),
  nurse: person(
    '', '#8FD3C8', shortHair(HAIR) + shape('M30 25 33 7h34l3 18q-20-7-40 0z', '#fff') + lines('M50 10v9M45.5 14.5h9', 4, '#EA4335'),
    shape('M42 71l8 11 8-11z', SKIN) + box(62, 80, 16, 12, 2, '#fff') + lines('M65 86h10', 3, '#EA4335'),
  ),
  cook: person(
    '', '#fff', shape('M31 32c-3 4-3 8-3 12 3-2 4-5 5-9zM69 32c3 4 3 8 3 12-3-2-4-5-5-9z', HAIR) + shape('M32 34V22c-12-2-10-18 3-17 5-6 25-6 30 0 13-1 15 15 3 17v12q-18-5-36 0z', '#fff') + lines('M42 25v-7M58 25v-7', 2.5),
    shape('M36 70q14 12 28 0l-6 14H42z', '#EA4335') + lines('M44 90v.1M56 90v.1', 6),
  ),
  pilot: person(
    '', '#1F3E8A', shape('M30 36c-3 3-3 7-2 10 3-2 4-5 5-9zM70 36c3 3 3 7 2 10-3-2-4-5-5-9z', HAIR) + shape('M22 24C22 10 36 6 50 6s28 4 28 18l-6 8H28z', '#1F3E8A') + shape('M27 31q23-7 46 0l2 6q-25-6-50 0z', '#1B2433') + shape('M50 13l3 5 9 1-9 3-3 4-3-4-9-3 9-1z', '#FFC21A'),
    shape('M40 71l10 10 10-10 4 2-14 22-14-22z', '#fff') + shape('M50 80l4 6-4 11-4-11z', '#1B2433') + lines('M18 86h12M70 86h12', 4, '#FFC21A'),
  ),
  police: person(
    '', '#4C8BF5', shape('M30 38c-3 3-3 6-2 9 3-2 4-5 5-9zM70 38c3 3 3 6 2 9-3-2-4-5-5-9z', '#2A2A33') + shape('M20 20q30-18 60 0l-8 13H28z', '#1F57C0') + box(28, 28, 44, 7, 2, '#fff') + shape('M28 35h44l4 5q-26-7-52 0z', '#1B2433') + shape('M50 12l6 3v5q0 5-6 7-6-2-6-7v-5z', '#FFC21A'),
    shape('M40 71l10 9 10-9z', '#fff') + shape('M50 80l4 5-4 12-4-12z', '#1B2433') + shape('M70 78l6 2v5q0 5-6 7-6-2-6-7v-5z', '#FFC21A'),
  ),

  head: draw(shape('M10 97q0-20 26-23h18q26 3 26 23z', PALE) + shape('M37 62h16v14H37z', PALE) + oval(45, 40, 25, 29, ON) + eyes(36, 54, 42) + lines('M38 54q7 5 14 0') + arrow('M96 38H78M85 31l-7 7 7 7')),
  face: draw(front(PALE, ON) + arrow('M96 54H81M87 47l-7 7 7 7')),
  hair: draw(front(ON, '#F4F6FA') + arrow('M97 14 82 22M84 13l-3 9 9 2')),
  neck: draw(
    shape('M4 97q2-20 32-24h20q32 4 32 24z', PALE) + shape('M35 48h22v26q-11 10-22 0z', ON) + oval(46, 31, 24, 27, PALE) + eyes(37, 55, 33) + lines('M39 44q7 5 14 0') + arrow('M94 64H64M71 57l-7 7 7 7'),
  ),
  eye: draw(
    plain(oval(50, 50, 46, 46, SKIN)) + lines('M18 26q30-18 64 0', 8, HAIR) + shape('M8 54q42-42 84 0-42 38-84 0z', '#fff') + oval(50, 53, 17, 17, '#8A5A34') + oval(50, 53, 8, 8, INK) + lines('M56 47v.1', 7, '#fff') + lines('M8 54q42-42 84 0', 5) + lines('M16 45l-7-6M30 36l-4-8M70 36l4-8M84 45l7-6', 4),
  ),
  ear: draw(
    plain(oval(40, 50, 38, 46, SKIN)) + shape('M34 40C26 14 48 4 64 12c20 10 20 38 6 52-8 8-8 24-22 26-14 1-16-14-14-26z', '#F9BE94') + lines('M42 34c0-14 16-18 23-8 6 10 0 20-8 26-5 4-3 10-9 14M46 48q10-4 10-14', 4, '#B9764C') + lines('M84 34q6 12 0 26M93 26q10 20 0 42', 4, '#8894A8'),
  ),
  mouth: draw(
    plain(oval(50, 50, 46, 46, SKIN)) + shape('M14 36q36-12 72 0-2 44-36 46-34-2-36-46z', '#E8536B') + shape('M22 40q28-8 56 0-3 34-28 36-25-2-28-36z', '#7A1F2E') + shape('M24 40q26-7 52 0l-2 10q-24 5-48 0z', '#fff') + shape('M32 67q18-14 36 0-7 9-18 9t-18-9z', '#FF8FA0'),
  ),
  tooth: draw(shape('M50 22C38 10 14 12 14 38c0 18 8 22 11 38 2 12 5 18 10 17 7-2 5-27 15-27s8 25 15 27c5 1 8-5 10-17 3-16 11-20 11-38 0-26-24-28-36-16z', '#fff') + lines('M27 30q-4 6-3 14', 5, '#BFE0FF') + lines('M50 22q5 5 11 5')),
  hand: draw(palm(ON) + lines('M42 76q12-4 22 2', 2.5)),
  finger: draw(palm(PALE, ON) + arrow('M8 20h18M19 13l7 7-7 7')),
  arm: draw(
    shape('M6 97V62q0-14 14-16h24v51z', PALE) + shape('M14 34h14v14H14z', PALE) + oval(22, 24, 16, 18, PALE) + eyes(20, 31, 25) + lines('M20 33q5 3 9 0') +
      lines('M42 58 68 70 74 38', 22) + lines('M42 58 68 70 74 38', 16, ON) + oval(75, 30, 10, 10, ON) + lines('M70 28h9M70 33h8', 2) + arrow('M94 90 82 80M84 90l-3-11 11 2'),
  ),
  foot: draw(shape('M26 4h30l-2 44c2 12 14 16 28 22 12 5 12 18 0 19H30C16 89 18 74 22 62z', ON) + plain(shape('M24.5 2h33v8h-33z', '#fff')) + shape('M22 2h38l-2 20H24z', '#4C8BF5') + lines('M72 88v-9M80 88v-8M64 88v-9', 2.5) + oval(34, 58, 4, 4, '#F5803A') + arrow('M94 44 82 60M81 50l1 10 9-2')),
  body: draw(
    lines('M50 30v14M42 47 22 66M58 47l20 19M44 72 38 91M56 72l6 19', 15) + lines('M44 46h12v24H44z', 25) + lines('M50 30v14M42 47 22 66M58 47l20 19M44 72 38 91M56 72l6 19', 9.5, ON) + lines('M44 46h12v24H44z', 19.5, ON) +
      shape('M34.5 64h31l1 16H53l-3-6-3 6H33.5z', '#4C8BF5') + oval(50, 19, 15, 16, ON) + eyes(44, 56, 19) + lines('M44 26q6 4 12 0'),
  ),
  back: draw(
    lines('M30 48 16 90M70 48l14 42', 16) + lines('M30 48 16 90M70 48l14 42', 10.5, PALE) + shape('M43 32h14v12H43z', PALE) + shape('M26 44q24-8 48 0l-5 53H31z', ON) + lines('M50 50v38M38 58q-2 10 5 15M62 58q2 10-5 15', 3, '#B0560F') + oval(50, 20, 16, 17, '#8894A8') + arrow('M97 34 78 56M77 45l0 12 11-1'),
  ),
  bone: draw(`<g transform="rotate(-38 50 50)">${shape('M24 42c-6-14-22-6-16 6-10 8 2 22 12 14h60c10 8 22-6 12-14 6-12-10-20-16-6z', '#FFF8E6')}${lines('M30 49h36', 3, '#DCCFAE')}</g>`),
  heart: draw(
    shape('M12 97V54q2-16 24-18h28q22 2 24 18v43z', PALE) + shape('M42 28h16v12q-8 6-16 0z', PALE) + oval(50, 17, 13, 14, PALE) + shape('M57 86C38 74 34 64 40 56c5-6 13-5 17 2 4-7 12-8 17-2 6 8 2 18-17 30z', '#EA4335') + lines('M44 60q-2 5 2 9', 4, '#FFB3AC') + lines('M30 60q-5 9 0 18M84 56q5 11 0 22', 3, '#EA4335'),
  ),
  blood: draw(shape('M62 6C82 32 88 44 88 56a26 26 0 0 1-52 0c0-12 6-24 26-50z', '#E53935') + lines('M46 56q0 10 8 14', 5, '#FFB3AC') + shape('M22 50c9 12 12 18 12 24a12 12 0 0 1-24 0c0-6 3-12 12-24z', '#E53935')),
};
