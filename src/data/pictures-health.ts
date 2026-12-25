// 건강과 아픈 곳, 지난 일 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const SKY = '#CFE8FF';
const SEA = '#6BB8F7';
const STEEL = '#C6CEDB';
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';
const SAD = 'M-6 11q6-5 12 0';
const SHUT = 'M-10 1q3 3 6 0M4 1q3 3 6 0';

const panel = (fill: string) => box(3, 3, 94, 94, 12, fill);
const spark = (x: number, y: number, r = 6) => shape(`M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z`, '#FFE27A');
/** 아픈 곳을 알리는 빨간 번개 */
const ouch = (x: number, y: number) => shape(`M${x} ${y}l9-2-3 7 6 1-13 13 3-9-6-1z`, RED);

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function healthy(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  return {
    food: draw(oval(50, 62, 46, 30, '#fff') + oval(50, 62, 36, 22, '#E8EDF5')) + at(P.hamburger, 14, 24, 0.42) + at(P.salad ?? P.apple, 48, 26, 0.38) + at(P.soup, 34, 50, 0.38),
    fruit: at(P.banana, 44, 4, 0.52) + at(P.grape, 2, 20, 0.52) + at(P.apple, 38, 42, 0.54),
    meat: draw(lines('M66 34 86 14', 12) + lines('M66 34 86 14', 6, '#fff') + oval(84, 10, 5.5, 5.5, '#fff') + oval(91, 17, 5.5, 5.5, '#fff') + plain(shape('M66 31l18-18 4 4-18 18z', '#fff')) + shape('M70 30q14 20-4 40-20 22-46 16-18-8-8-32 14-30 40-32 12 0 18 8z', '#B5532E') + shape('M56 32q10 14-4 30-14 14-30 12-6-6 0-20 10-22 34-22z', '#D97B50') + lines('M34 44q-6 6-7 14', 4, '#F3B18F')),
    salt: draw(shape('M32 38h36l8 54H24z', '#EAF5FF') + plain(shape('M29 62h42l4 28.5H25.5z', '#fff')) + shape('M32 38q0-26 18-26t18 26z', STEEL) + lines('M43 24v.1M50 20v.1M57 24v.1M46 31v.1M54 31v.1', 4) + lines('M32 72v.1M40 80v.1M50 72v.1M60 82v.1M66 72v.1M46 86v.1', 3.5, '#9FB1CC')) + `<text x="50" y="57" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="${INK}">소금</text>`,
    sugar: draw(shape('M14 50h72l-8 34q-2 8-10 8H32q-8 0-10-8z', BLUE) + [[24, 32], [42, 30], [60, 32], [33, 14], [51, 13]].map(([x, y]) => box(x, y, 18, 18, 2, '#fff') + lines(`M${x + 5} ${y + 6}v.1M${x + 12} ${y + 11}v.1`, 2.5, '#B9C4D6')).join('')) + `<text x="50" y="76" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#fff">설탕</text>`,
    oil: draw(box(42, 4, 16, 14, 2, RED) + shape('M43 18h14v12q14 8 14 22v36q0 6-6 6H35q-6 0-6-6V52q0-14 14-22z', '#FFF6CF') + plain(shape('M31 50q19-8 38 0v38q0 4.5-4 4.5H35q-4 0-4-4.5z', GOLD)) + shape('M50 56q10 13 0 21-10-8 0-21z', '#fff')),
    weight: draw(lines('M43 62v14M57 62v14', 13) + lines('M43 62v14M57 62v14', 7.5, '#2F4B8F') + kid(50, 24, 0.92, false, GREEN) + box(18, 76, 64, 18, 6, STEEL) + shape('M38 90a12 11 0 0 1 24 0z', '#fff') + lines('M50 90l5-7', 3, RED)),
    bath: P.bath, vegetable: P.vegetable,
    fresh: draw(oval(50, 54, 44, 38, '#DDF0FF')) + at(P.fish, 22, 38, 0.56) + at(P.carrot, 14, 12, 0.36) + at(P.tomato, 50, 12, 0.34) + draw(spark(12, 22, 8) + spark(90, 24, 9) + spark(88, 80, 7) + spark(14, 84, 6)),
    safe: draw(shape('M50 6 88 18v28q0 32-38 48Q12 78 12 46V18z', GREEN) + shape('M50 16 78 25v21q0 23-28 36-28-13-28-36V25z', '#fff')) + draw(kid(50, 48, 0.62, false, BLUE, OPEN) + shape('M36 44q0-16 14-16t14 16z', GOLD) + lines('M33 44h34', 4)),
    warm: draw(kid(50, 34, 1.05, true, '#B5532E', 'M-6 8q6 6 12 0', SHUT) + box(30, 50, 40, 12, 6, RED) + box(58, 56, 10, 24, 3, RED) + shape('M34 74h26v12q0 8-8 8H42q-8 0-8-8z', '#fff') + lines('M60 78q8 0 8 5t-8 5', 4) + hand(32, 84) + hand(66, 86) + lines('M42 68q-4-4 0-8M52 68q-4-4 0-8', 3, '#9FB1CC')),
    dry: draw(lines('M4 34q46 10 92 0', 3) + shape('M22 38h26v46H22z', '#fff') + shape('M56 38h26v36H56z', '#8CD49E') + lines('M22 52h26M22 70h26', 3, BLUE) + box(24, 32, 5, 12, 2, WOOD) + box(41, 32, 5, 12, 2, WOOD) + box(58, 32, 5, 12, 2, WOOD) + box(75, 32, 5, 12, 2, WOOD)) + at(P.sun, 60, -2, 0.32) + draw(lines('M6 60q6-4 12 0M6 72q6-4 12 0M88 56q4-3 8 0M88 68q4-3 8 0', 3.5, '#9FB1CC')),
    full: draw(shape('M20 92q-2-46 30-46t30 46z', GOLD) + oval(50, 28, 19, 20, SKIN) + shape('M31 28C27 8 40 4 52 4s21 6 17 24c-3-3-5-6-6-10-8 3-17 3-25-1-2 4-4 8-7 11z', '#5C3520') + lines('M40 29q3 3 6 0M54 29q3 3 6 0M43 37q7 6 14 0') + limb('M22 72 38 74M78 72 62 74') + hand(41, 74) + hand(59, 74) + oval(86, 90, 12, 4, '#fff') + oval(14, 90, 12, 4, '#fff')),
    exercise: draw(lines('M4 95h92', 4) + lines('M22 42Q-8 96 50 91T78 42', 3.5, RED) + lines('M44 60 38 82M56 60l6 22', 12) + lines('M44 60 38 82M56 60l6 22', 6.5, '#2F4B8F') + shape('M37 40h26v24H37z', GOLD) + limb('M39 44 24 50M61 44l15 6') + hand(22, 46) + hand(78, 46) + oval(50, 24, 14, 15, SKIN) + shape('M36 23C33 7 42 6 51 6s17 4 13 18c-3-2-5-5-6-8-6 2-12 2-17 0-1 3-2 6-5 7z', '#5C3520') + lines('M45 25v.1M55 25v.1', 4.5) + lines('M45 32q5 4 10 0') + lines('M84 70v10M90 66v10M16 70v10M10 66v10', 3, '#9FB1CC')),
    touch: at(P.cat, 2, 26, 0.7) + draw(shape('M98 14 80 16l-22 12q-6 4 0 8l12-3-6 10q4 6 10 1l12-9 12-2z', SKIN) + lines('M50 44l-6-6M58 50l-2-8', 3.5, '#E0A800')),
    smell: draw(kid(34, 46, 1.1, true, GOLD, 'M-4 11q5 3 9 0', SHUT)) + at(P.flower, 58, 34, 0.5) + draw(lines('M58 40q-6-4-2-9t-2-9M70 30q-6-4-2-9t-2-9', 3.5, '#F28BB8')),
    taste: draw(kid(42, 42, 1.15, false, GREEN, 'M-7 6h14') + shape('M40 50h12v7q0 7-6 7t-6-7z', RED) + lines('M54 62 88 78', 8) + lines('M54 62 88 78', 3.5, STEEL) + oval(56, 62, 9, 6, STEEL) + oval(56, 60, 6, 4, GOLD) + hand(88, 78) + spark(74, 24, 8) + spark(86, 42, 6)),
    cut: draw(box(6, 40, 60, 52, 2, '#fff') + `<path d="M12 66h30" stroke-dasharray="5 6" fill="none" stroke="#9FB1CC"/>`) + `<g transform="rotate(-90 62 60) translate(30 24) scale(.66)">${P.scissors}</g>`,
    break: draw(lines('M4 90h92', 4) + shape('M16 40h30l-8 10 8 8-9 10 5 20H26q-7 0-8-8z', BLUE) + shape('M54 38h28l-3 40q-1 8-8 8H52l-6-16 9-10-8-9z', BLUE) + lines('M81 48q14 0 13 11-2 10-14 10', 5) + shape('M44 22l6-10 5 9zM66 24l8-9 2 10z', BLUE) + lines('M28 26l-6-7M50 30v-1M88 30l6-6', 4, '#E0A800')),

    'sick-cold': draw(kid(48, 40, 1.15, true, BLUE, SAD, SHUT) + oval(48, 46, 5, 4, '#FF8A7A') + shape('M50 50q7-6 18-2l10 12-12 10-14-6z', '#fff') + limb('M76 92 72 70') + hand(70, 64) + box(6, 74, 28, 20, 3, '#8CD49E') + shape('M14 74q6-12 12 0z', '#fff') + lines('M84 22q6 4 12 0M84 32q6 4 12 0', 4, SEA)),
    'sick-tooth': draw(kid(46, 42, 1.15, false, GREEN, SAD) + oval(64, 52, 10, 9, '#FF9E8C') + limb('M78 92 72 66') + hand(70, 60)) + at(P.tooth, 72, 2, 0.26) + draw(ouch(76, 32)),
    'sick-leg': draw(oval(28, 28, 14, 15, SKIN) + shape('M14 28C11 11 20 11 29 11s16 5 13 18c-3-2-5-5-6-8-6 2-11 2-16 0-2 3-3 6-6 7z', '#5C3520') + lines('M24 29v.1M34 29v.1', 4.5) + lines('M25 38q4-4 8 0') + shape('M16 74q-4-30 12-30t14 30z', RED) + box(8, 72, 34, 20, 4, WOOD) + lines('M36 70h48', 18) + lines('M36 70h48', 12, '#fff') + lines('M50 64v12M62 64v12M74 64v12', 2.5, '#9FB1CC') + oval(88, 64, 6, 9, SKIN) + ouch(58, 36)),
    'sick-hot': draw(kid(46, 44, 1.15, true, '#7E57C2', SAD, SHUT) + oval(33, 52, 5, 3.5, '#FF8A7A') + oval(59, 52, 5, 3.5, '#FF8A7A') + box(30, 24, 32, 11, 3, '#8FD0FF') + lines('M84 16v44', 13) + lines('M84 16v44', 7, '#fff') + oval(84, 66, 9, 9, RED) + lines('M84 34v30', 4.5, RED) + lines('M18 14q-4-5 0-9M10 26q-4-5 0-9', 3.5, RED)),
    'sick-finger': draw(shape('M24 96 28 62q-14-10-18-22 4-8 12 0l10 10V22q6-8 12 0v20l3-3V14q6-8 12 0v25l3 1V20q6-8 12 0v24l3 2V30q6-7 11 0v30q0 18-12 26v10z', SKIN) + box(44, 14, 18, 17, 4, '#D9A066') + box(49, 18, 8, 9, 1, '#fff') + ouch(72, 2)),
    'past-aunt': draw(box(30, 14, 40, 78, 2, '#BFE0FF') + kid(26, 58, 0.72, false, BLUE, OPEN) + kid(72, 40, 0.95, true, '#F28BB8', OPEN) + oval(72, 16, 9, 7, '#5C3520') + limb('M38 84 54 74M58 74l-4 2') + hand(54, 74) + lines('M4 94h92', 4)),
    'past-fish': draw(panel(SKY) + shape('M3 62q12-5 24 0t24 0 24 0 22 0v23q0 12-12 12H15Q3 97 3 85z', SEA) + box(3, 56, 34, 9, 1, WOOD) + kid(20, 30, 0.55, false, RED) + lines('M30 48 76 18', 3.5, '#8A5030') + lines('M76 18v52', 2) + panel('none')) + at(P.fish, 56, 64, 0.3),
    'past-clean': draw(panel('#FFF1D6') + box(12, 12, 30, 28, 2, SKY) + lines('M27 12v28M12 26h30') + shape('M3 74h94v11q0 12-12 12H15Q3 97 3 85z', WOOD) + panel('none') + kid(66, 38, 0.8, true, BLUE, OPEN) + limb('M54 68 42 58') + lines('M52 34 30 76', 7) + lines('M52 34 30 76', 3, '#8A5030') + shape('M20 72l18 8-6 14-22-8z', GOLD) + hand(42, 56)) + draw(spark(84, 82, 8) + spark(64, 86, 6)),
    'past-cake': draw(kid(22, 32, 0.68, true, GREEN, OPEN) + kid(78, 32, 0.68, false, RED, OPEN) + box(4, 82, 92, 12, 2, WOOD) + box(28, 56, 44, 26, 3, '#FFF1D6') + shape('M28 66V58q0-5 5-5h34q5 0 5 5v8q-5 6-11 0-5 6-11 0-6 6-11 0-6 6-11 0z', '#F28BB8') + [38, 50, 62].map((x) => oval(x, 50, 4, 4, RED)).join('') + limb('M30 60 36 50M70 60l-6-10') + hand(36, 47) + hand(64, 47)),
  };
}
