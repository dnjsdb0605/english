// 직업, 생김새와 성격 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const PURPLE = '#7E57C2';
const PINK = '#F28BB8';
const STEEL = '#C6CEDB';
const SKY = '#CFE8FF';
const NIGHT = '#23305C';
const HAIR = '#5C3520';
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';
const SAD = 'M-6 11q6-5 12 0';
const SHUT = 'M-10 1q3 3 6 0M4 1q3 3 6 0';

const panel = (fill: string) => box(3, 3, 94, 94, 12, fill);
const spark = (x: number, y: number, r = 6) => shape(`M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z`, '#FFE27A');
const star = (x: number, y: number, k: number, fill = GOLD) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-10l3 6.5 7 1-5 5 1.2 7L0 6l-6.2 3.5 1.2-7-5-5 7-1z" fill="${fill}"/>`;
const heart = (x: number, y: number, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 9C-16-2-9-12 0-5c9-7 16 3 0 14z" fill="${RED}" stroke-width="2"/>`;
const bubble = (x: number, y: number, rx: number, ry: number) => oval(x, y, rx, ry, '#fff');
/** 어른. 얼굴이 조금 길고 어깨가 넓어요. hair는 머리 모양 */
const adult = (x: number, y: number, k: number, coat: string, hair: string, back = '') =>
  `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${back}${shape('M-30 58q0-30 20-32h20q20 2 20 32z', coat)}${box(-6, 14, 12, 16, 4, SKIN)}${oval(0, 0, 17, 21, SKIN)}${hair}${lines('M-6 1v.1M6 1v.1', 5)}${lines('M-5 10q5 4 10 0', 3 / k)}</g>`;
const SHORT_HAIR = shape('M-17 0C-22-20-8-25 2-24s19 6 15 24c-3-3-4-6-5-10-8 3-15 3-22-1-2 4-4 8-7 11z', HAIR);
const LONG_BACK = shape('M-22 34C-30-10-20-26 0-26s30 16 22 60z', HAIR);
const LONG_FRONT = shape('M-17 2C-20-18-8-23 0-23s20 5 17 25c-8-3-14-8-17-15-3 7-9 12-17 15z', HAIR);

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function jobs(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const cap = (x: number, y: number, k: number, fill: string) => `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${shape('M-20 0C-21-22 21-22 20 0z', fill)}${lines('M-24 0h48', 6 / k)}</g>`;
  return {
    singer: draw(kid(44, 42, 1.1, true, PINK, OPEN) + limb('M66 88 62 66') + `<g transform="rotate(-30 62 58)">${box(58, 58, 8, 22, 3, INK) + oval(62, 54, 8, 9, STEEL)}</g>` + hand(64, 68) + lines('M84 34V16l9-3v18', 3) + oval(80, 34, 4.5, 3.5, PURPLE) + oval(89, 31, 4.5, 3.5, PURPLE) + star(12, 18, 0.8) + star(86, 58, 0.6)),
    dancer: draw(panel(NIGHT) + shape('M36 4h28l26 84H10z', '#FFE9A8') + oval(50, 86, 38, 7, '#FFE27A')) + at(P.dance, 12, 10, 0.76),
    driver: at(P.bus, 20, 30, 0.8) + draw(kid(24, 34, 0.7, false, BLUE) + cap(24, 23, 0.72, NIGHT) + oval(24, 74, 15, 15, 'none') + lines('M24 74v14M24 74l-13-6M24 74l13-6', 4) + hand(11, 68) + hand(37, 68)),
    writer: draw(kid(34, 34, 0.9, true, GREEN) + oval(27, 34, 6, 6, 'none') + oval(41, 34, 6, 6, 'none') + lines('M33 34h2') + box(4, 74, 92, 20, 2, WOOD) + shape('M40 76l8-22h38l-6 22z', '#fff') + lines('M52 62h24M50 69h22', 2.5, '#9FB1CC') + limb('M48 76 62 66') + `<path d="M62 64Q66 34 90 22 88 46 66 60z" fill="${SKY}"/>` + lines('M62 66 84 30', 2)),
    painter: draw(kid(32, 42, 0.95, false, PURPLE) + shape('M12 30Q10 10 34 12q26 2 22 14-20-4-44 4z', RED) + oval(34, 11, 3, 3, RED) + box(60, 16, 36, 46, 2, '#fff') + lines('M64 62l-4 30M92 62l4 30', 4, '#8A5030') + plain(shape('M62 46q16-12 32 0v14H62z', GREEN) + oval(86, 26, 5, 5, GOLD)) + shape('M4 78q0-16 18-16 20 0 18 14-2 6-10 5-6 0-6 5 0 6-8 5-12-2-12-13z', '#F6E3B8')) + draw(oval(14, 74, 3, 3, RED) + oval(23, 68, 3, 3, BLUE) + oval(32, 73, 3, 3, GOLD) + limb('M50 84 60 58') + lines('M58 60 72 42', 4, WOOD) + hand(60, 56)),
    farmer: draw(kid(38, 40, 1, false, RED) + shape('M10 30q28-12 56 0-8 6-28 6t-28-6z', GOLD) + shape('M24 27q2-18 14-18t14 18q-14-5-28 0z', GOLD) + lines('M30 66v24M46 66v24', 5, '#2F4B8F') + lines('M80 26v66', 6) + lines('M80 26v66', 2.5, WOOD) + lines('M68 10v14q0 6 12 6t12-6V10M80 10v20', 3.5) + limb('M58 86 78 66') + hand(80, 62)) + at(P.carrot, 2, 66, 0.3),
    baker: draw(kid(36, 44, 1, false, '#fff') + shape('M20 32q-14-4-10-16 6-10 16-6 8-10 20-2 12-4 14 6 4 12-10 16l-2 4H22z', '#fff') + limb('M56 88 70 74') + oval(76, 76, 21, 6, STEEL)) + at(P.bread, 58, 38, 0.38),
    model: draw(shape('M30 97 44 60h12l14 37z', RED) + adult(50, 28, 0.92, PURPLE, LONG_FRONT, LONG_BACK) + limb('M34 62 22 78 36 84') + star(14, 18, 0.9) + star(86, 16, 1.1) + star(88, 52, 0.7) + star(10, 50, 0.6)),
    scientist: draw(kid(34, 42, 1, true, '#fff') + oval(26, 42, 7, 7, SKY) + oval(42, 42, 7, 7, SKY) + lines('M33 42h2M26 42v.1M42 42v.1', 4) + limb('M54 88 68 70')) + at(P.science, 52, 18, 0.52) + draw(hand(70, 68)),
    player: draw(kid(38, 34, 0.95, false, RED, OPEN) + `<text x="38" y="72" text-anchor="middle" font-family="Andika, sans-serif" font-size="16" font-weight="700" fill="#fff" stroke="none">10</text>` + limb('M56 72 70 64')) + at(P.ball, 60, 50, 0.38) + draw(lines('M12 90h76', 4, GREEN)),
    firefighter: draw(kid(38, 46, 1, false, '#E8A020', OPEN) + shape('M12 40q26-10 52 0l-4-8q-4-22-22-22T16 32z', RED) + oval(38, 26, 6, 7, GOLD) + lines('M20 80h36', 5, '#FFF6CF') + limb('M58 88 70 74') + lines('M66 78 88 56', 9) + lines('M66 78 88 56', 4.5, STEEL) + hand(72, 74) + lines('M90 50q-2-14-14-20M95 48q2-16-6-28', 4, '#6BB8F7')),
    staff: draw(kid(40, 38, 1.05, true, GREEN) + box(28, 70, 26, 14, 2, '#fff') + oval(35, 77, 3.5, 3.5, SKIN) + lines('M42 75h8M42 80h6', 2.5) + lines('M34 58l7 12 7-12', 2.5, BLUE) + limb('M62 84 78 60') + hand(79, 57) + box(66, 20, 28, 18, 3, '#fff') + lines('M72 26h16M72 32h10', 3, '#9FB1CC')),

    job: draw(box(4, 4, 44, 44, 6, SKY) + box(52, 4, 44, 44, 6, '#FFE9A8') + box(4, 52, 44, 44, 6, '#D6F0D0') + box(52, 52, 44, 44, 6, '#FAD7E4')) + at(P.doctor, 8, 7, 0.36) + at(P.cook, 56, 7, 0.36) + at(P.police, 8, 55, 0.36) + at(P.pilot, 56, 55, 0.36),
    company: at(P.office, 4, -4, 0.72) + draw(lines('M4 94h92', 4) + kid(22, 68, 0.45, true, RED) + kid(54, 70, 0.45, false, BLUE) + kid(82, 68, 0.45, true, GOLD)),
    dream: draw(box(4, 74, 92, 18, 4, BLUE) + `<g transform="translate(24 66)">${kid(0, 0, 0.68, false, '#fff', 'M-3 9q3 2 6 0', SHUT)}</g>` + shape('M4 80q46-14 92 0v14H4z', BLUE) + bubble(66, 28, 31, 24) + bubble(42, 52, 4.5, 4) + bubble(36, 58, 2.5, 2.5) + star(54, 22, 0.8) + star(84, 34, 0.6)) + at(P.airplane, 54, 12, 0.32),
    future: draw(kid(18, 70, 0.55, false, GREEN) + adult(70, 40, 0.84, BLUE, SHORT_HAIR) + lines('M28 50q4-12 12-15', 5.5, RED) + shape('M49 31 36 30l6 12z', RED) + lines('M4 94h92', 4) + star(28, 18, 0.9) + star(44, 12, 0.6) + star(12, 32, 0.6)),
    hero: draw(shape('M30 58Q2 70 6 96l22-8 8 6zM70 58q28 12 24 38l-22-8-8 6z', RED) + kid(50, 36, 1.05, false, BLUE, 'M-6 8q6 5 12 0', 'M0 0') + shape('M30 34q20-8 40 0-1 11-11 11-6 0-9-6-3 6-9 6-10 0-11-11z', RED) + oval(41, 37, 3, 3, '#fff') + oval(59, 37, 3, 3, '#fff') + star(50, 73, 1.1)),
    medal: draw(shape('M28 4h16l10 32H40zM72 4H56L46 36h14z', BLUE) + oval(50, 62, 30, 30, GOLD) + oval(50, 62, 22, 22, '#FFE27A') + `<text x="50" y="74" text-anchor="middle" font-family="Andika, sans-serif" font-size="32" font-weight="700" fill="#A85F00" stroke="none">1</text>`),
    space: draw(panel(NIGHT) + lines('M16 20v.1M40 12v.1M84 24v.1M14 58v.1M88 62v.1M56 88v.1M30 84v.1', 4.5, '#fff') + oval(24, 38, 11, 11, '#FF9E5E') + `<ellipse cx="24" cy="38" rx="18" ry="5" fill="none" transform="rotate(-20 24 38)" stroke="#FFE27A"/>` + `<g transform="rotate(35 62 54)">${shape('M50 72l-10 14 2-22zM74 72l10 14-2-22z', RED) + shape('M62 16q16 18 13 58H49q-3-40 13-58z', '#fff') + oval(62, 44, 6, 6, '#8FD0FF') + shape('M55 76h14l-7 18z', GOLD)}</g>`),
    helmet: draw(shape('M10 66q-2-50 42-50 38 0 38 42l-4 8H52l-6-10H30l-6 10z', RED) + shape('M46 18q-6 18-4 34M62 18q6 16 4 40', 'none') + lines('M30 24q10-8 22-8', 4, '#F9A79E') + lines('M26 66q4 22 24 22t26-22', 4) + box(42, 82, 14, 8, 2, STEEL)),

    tall: P.tall,
    young: draw(lines('M4 94h92', 4) + adult(72, 44, 0.8, '#9FB1CC', shape('M-17 0C-22-20-8-25 2-24s19 6 15 24c-3-3-4-6-5-10-8 3-15 3-22-1-2 4-4 8-7 11z', '#E8EDF5')) + kid(24, 62, 0.72, true, GOLD, OPEN) + lines('M24 14v14', 9, '#fff') + lines('M24 12v14', 5.5, RED) + shape('M24 38l-8-13h16z', RED)),
    pretty: draw(kid(50, 44, 1.25, true, PINK, 'M-6 8q6 6 12 0', 'M-10 0q3-4 6 0M4 0q3-4 6 0') + [[66, 18], [72, 26], [62, 27], [60, 20], [70, 18]].map(([x, y]) => oval(x, y, 4.5, 4.5, '#fff')).join('') + oval(66, 22, 4, 4, GOLD) + spark(12, 24, 9) + spark(90, 48, 8) + spark(10, 66, 6)),
    rich: draw(kid(50, 34, 0.95, false, PURPLE, OPEN) + shape('M32 20q0-14 18-14t18 14z', INK) + lines('M26 20h48', 5) + shape('M14 94q-6-26 12-30h4q18 4 12 30z', WOOD) + lines('M20 66h16', 4) + shape('M60 94q-6-26 12-30h4q18 4 12 30z', WOOD) + lines('M66 66h16', 4)) + `<text x="28" y="88" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="${INK}">₩</text><text x="74" y="88" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="${INK}">₩</text>`,
    kind: draw(kid(24, 44, 0.85, true, GREEN) + kid(78, 54, 0.7, false, BLUE, 'M-5 8q5 4 10 0') + limb('M40 82 56 74') + heart(52, 22, 1.3)) + at(P.bread, 48, 58, 0.24),
    brave: at(P.lion, 46, 6, 0.54) + draw(kid(24, 46, 0.82, false, RED, 'M-5 8h10') + shape('M8 72Q-2 84 4 96l12-6z', GOLD) + limb('M38 80 52 70') + hand(54, 68) + lines('M4 96h92', 4) + lines('M42 26l-6-4M44 38h-7', 4, '#E0A800')),
    clever: draw(kid(42, 54, 1.05, true, BLUE, OPEN) + oval(78, 24, 15, 15, '#FFE27A') + box(72, 38, 12, 9, 2, STEEL) + lines('M74 26l4 5 4-5', 2.5) + lines('M78 3v-1M58 10l-3-3M96 12l2-2M56 28h-3', 4, '#E0A800')),
    shy: draw(kid(50, 42, 1.25, true, GOLD, 'M-4 11q4 2 8 0', 'M-9 -2v.1M5 -2v.1') + oval(35, 50, 6, 4, '#FF8A7A') + oval(65, 50, 6, 4, '#FF8A7A') + limb('M24 94 38 66M76 94 62 66') + hand(40, 62) + hand(60, 62) + lines('M14 24q4-4 8 0M78 24q4-4 8 0', 3.5, PINK)),
    lazy: at(P.sun, 66, 0, 0.32) + draw(box(6, 46, 88, 34, 10, GREEN) + box(2, 56, 18, 32, 8, GREEN) + box(80, 56, 18, 32, 8, GREEN) + box(16, 66, 68, 20, 6, '#8CD49E') + shape('M38 58h40q8 2 8 10H38z', BLUE) + `<g transform="translate(30 54) rotate(-14)">${kid(0, 0, 0.6, false, BLUE, 'M-3 8q3 4 6 0', SHUT)}</g>` + shape('M44 62h36q6 2 6 10H42z', BLUE)) + `<text x="50" y="36" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#5E77A8">zz</text>`,
    honest: draw(kid(30, 42, 0.95, false, RED, SAD) + limb('M46 78 60 56') + hand(61, 48) + shape('M56 92l6-16 8 6 4-10 8 6-2 14z', BLUE) + shape('M84 92l4-10 8 10z', BLUE) + lines('M6 93h90', 4) + bubble(78, 22, 20, 16)) + `<text x="78" y="26" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${INK}">저예요</text>`,
    funny: draw(kid(50, 48, 1.2, false, GOLD, 'M-8 6q8 0 16 0-1 7-4 7v5q-3 4-6 0v-5q-5-1-6-7z', 'M-9 0q2-4 4 0M5 0q2-4 4 0') + shape('M50 4 66 30H34z', PURPLE) + oval(50, 5, 5, 5, RED) + oval(50, 53, 5, 5, RED) + lines('M12 34l-6-4M12 48H4M88 34l6-4M88 48h8', 4, '#E0A800')),
    cool: draw(kid(48, 42, 1.2, false, INK, 'M-5 9q6 4 11-1', 'M0 0') + shape('M26 36h20l-2 12H31zM50 36h20l-5 12H52z', '#33466F') + lines('M26 37h44', 4) + limb('M72 94 82 70') + hand(82, 64) + lines('M82 60V48', 9) + lines('M82 60V48', 4, SKIN) + spark(16, 22, 8) + spark(90, 26, 7)),
    mad: draw(kid(50, 50, 1.25, false, RED, SAD) + lines('M34 42l10 5M66 42l-10 5', 4.5) + lines('M26 20q-6-6 0-12M50 14q-5-5 0-11M74 20q6-6 0-12', 4.5, RED)),
    sorry: P['say-sorry'],

    man: draw(adult(50, 38, 1.05, '#5E77A8', SHORT_HAIR) + shape('M42 66l8 6 8-6-4 28h-8z', '#fff') + shape('M47 70h6l3 16-6 8-6-8z', RED)),
    woman: draw(adult(50, 38, 1.05, RED, LONG_FRONT, LONG_BACK) + lines('M36 68q14 12 28 0', 3, '#fff')),
    gentleman: draw(adult(50, 44, 1, INK, shape('M-17-4q-2-8 2-12h30q4 4 2 12z', '#9FB1CC')) + box(34, 4, 32, 24, 2, INK) + lines('M36 22h28', 4, RED) + lines('M24 28h52', 6) + lines('M41 50q5-4 9 0 4-4 9 0', 4, '#8A6A50') + shape('M42 70l16 10V70L42 80z', RED)),
    lady: draw(adult(50, 44, 1, PURPLE, LONG_FRONT.replace(HAIR, '#8A5030'), shape('M-21 14C-26-16-14-26 0-26s26 10 21 40z', '#8A5030')) + shape('M8 28q42-14 84 0-10 8-42 8T8 28z', PINK) + shape('M28 24q2-18 22-18t22 18q-22-6-44 0z', PINK) + star(66, 20, 0.7, '#fff') + [38, 44, 50, 56, 62].map((x, i) => oval(x, 70 + [0, 3, 4, 3, 0][i], 3, 3, '#fff')).join('')),
    child: draw(lines('M4 95h92', 4) + lines('M36 76v14M48 76v14', 9) + lines('M36 76v14M48 76v14', 4, BLUE) + kid(42, 48, 0.72, false, GREEN, OPEN) + limb('M54 74 68 62') + hand(69, 60) + lines('M70 60Q74 44 72 34', 2) + oval(72, 20, 13, 16, RED)),
    people: draw(adult(28, 28, 0.62, BLUE, SHORT_HAIR) + adult(72, 28, 0.62, RED, LONG_FRONT, LONG_BACK) + kid(50, 40, 0.62, false, GOLD) + kid(20, 66, 0.62, true, PURPLE) + kid(80, 66, 0.62, false, GREEN) + kid(50, 72, 0.6, true, PINK, OPEN)),
  };
}
