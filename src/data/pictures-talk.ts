// 표현 단원 그림이에요. 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';

const HAIR = '#5C3520';
const BLUE = '#4C8BF5';
const RED = '#EA4335';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#A8643A';

export const limb = (d: string, color = SKIN) => lines(d, 13) + lines(d, 7.5, color);
/** 가슴까지 보이는 아이. (x, y)는 얼굴 가운데, k는 크기 */
export const kid = (x: number, y: number, k: number, girl: boolean, shirt: string, mouth = 'M-6 8q6 6 12 0', eyes = 'M-7 0v.1M7 0v.1') =>
  `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">` +
  (girl ? oval(-20, 6, 7, 11, HAIR) + oval(20, 6, 7, 11, HAIR) : '') + shape('M-22 46q0-24 16-26H6q16 2 16 26z', shirt) + oval(0, 0, 19, 20, SKIN) +
  shape(girl ? 'M-19 2C-22-18-8-22 0-22s22 4 19 24c-8-2-15-7-19-14-4 7-11 12-19 14z' : 'M-19 0C-23-20-10-24 2-24s21 6 17 24c-3-3-5-6-6-10-8 3-17 3-25-1-2 4-4 8-7 11z', HAIR) +
  lines(eyes, 5) + lines(mouth, 3 / k) + '</g>';
const wave = (d: string) => lines(d, 3.5, '#E0A800');
export const hand = (x: number, y: number) => oval(x, y, 7, 8, SKIN);

export const SPEAK: Record<string, string> = {
  'say-hello': draw(kid(42, 42, 1.15, true, RED) + limb('M66 88 82 64') + hand(83, 50) + lines('M79 44v-7M84 43v-8M89 45l2-7', 5) + lines('M79 44v-7M84 43v-8M89 45l2-7', 2, SKIN) + wave('M70 40q-3-6 0-12M97 58q3-6 0-12')),
  'say-name': draw(kid(50, 34, 1.1, false, BLUE) + box(24, 66, 52, 26, 4, '#fff') + plain(box(25.5, 67.5, 49, 7, 2, RED)) + `<text x="50" y="88.5" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="${INK}" stroke="none">Jun</text>`),
  'say-morning': draw(plain(shape('M4 60h92v24q0 10-10 10H14Q4 94 4 84z', '#A9DE8C')) + oval(74, 32, 14, 14, GOLD) + lines('M74 12V6M54 32h-6M94 32h4M60 18l-4-4M88 18l4-4', 4, '#E0A800') + kid(34, 50, 0.95, false, BLUE) + limb('M54 86 66 70') + hand(68, 60)),
  'say-night': draw(box(4, 4, 92, 92, 14, '#23305C') + shape('M76 12a17 17 0 1 0 12 28 15 15 0 0 1-12-28z', '#FFE27A') + lines('M20 18v.1M44 14v.1M56 34v.1', 5, '#fff') + box(14, 56, 48, 22, 6, '#fff') + `<g transform="translate(38 58)">${oval(0, 0, 16, 16, SKIN) + shape('M-16 0C-18-16-8-20 0-20s18 4 16 20c-6-2-12-6-16-11-4 5-10 9-16 11z', HAIR) + lines('M-9 2q3 3 6 0M4 2q3 3 6 0M-3 9q3 2 6 0')}</g>` + shape('M8 72h84v18H8z', BLUE)),
  'say-bye': draw(lines('M4 92h92', 4) + limb('M32 72 24 90M42 72l8 18', '#2F4B8F') + lines('M37 50v16', 25) + lines('M37 50v16', 19, GREEN) + box(20, 42, 20, 26, 6, GOLD) + limb('M44 50 62 34') + hand(65, 25) + oval(36, 26, 14, 15, SKIN) + shape('M22 28C18 10 28 8 38 8s16 8 12 18c-6 0-10-3-12-6-4 6-10 8-16 8z', HAIR) + lines('M43 27v.1', 5) + lines('M42 33q3 2 5 0') + wave('M76 32q3-6 0-12M54 20q-3-4 0-9') + kid(84, 66, 0.55, true, RED)),
  'say-meet': draw(kid(22, 34, 0.85, true, RED) + kid(78, 34, 0.85, false, BLUE) + limb('M22 74 50 70') + limb('M78 74 50 70') + oval(50, 70, 9, 7, SKIN) + lines('M50 54v-8M38 58l-5-5M62 58l5-5', 3.5, '#E0A800')),
  'say-thanks': draw(kid(50, 32, 1.05, true, GOLD, 'M-7 7q7 8 14 0', 'M-10 1q3-4 6 0M4 1q3-4 6 0') + box(28, 62, 44, 32, 2, RED) + lines('M50 62v32M28 74h44', 6) + lines('M50 62v32M28 74h44', 2.5, '#fff') + shape('M50 62l-13-9v13zM50 62l13-9v13z', '#fff') + hand(25, 80) + hand(75, 80)),
  'say-sorry': draw(kid(44, 42, 1.1, false, GREEN, 'M-6 11q6-5 12 0', 'M-10 0q3 3 6 0M4 0q3 3 6 0') + hand(37, 84) + hand(51, 84) + shape('M78 22q6 9 0 14-7-5 0-14z', '#6BB8F7') + shape('M68 92l3-16 8 5 5-9 8 7-1 13z', '#8FD0FF') + lines('M64 93h32', 4)),
  'do-open': draw(box(30, 8, 50, 84, 2, '#BFE0FF') + plain(shape('M31.5 62h47v28.5h-47z', '#A9DE8C')) + shape('M30 8 12 18v82l18-8z', WOOD) + oval(17, 58, 2.5, 3, GOLD) + box(30, 8, 50, 84, 2, 'none') + lines('M6 92h88', 4) + lines('M92 50H50M62 38 48 50l14 12', 6, RED)),
  'do-close': draw(box(10, 10, 80, 72, 2, '#8FD0FF') + box(10, 10, 40, 72, 1, '#CDE8FF') + box(50, 10, 40, 72, 1, '#CDE8FF') + lines('M50 10v72', 7) + lines('M50 10v72', 2.5, '#fff') + box(4, 82, 92, 9, 2, WOOD) + lines('M18 46h22M33 38l8 8-8 8M82 46H60M67 38l-8 8 8 8', 6, RED)),
  'do-listen': draw(kid(40, 40, 1.15, true, GREEN) + oval(62, 42, 8, 11, SKIN) + limb('M58 90 72 64') + oval(71, 52, 7, 11, SKIN) + lines('M84 34q8 8 0 18M91 26q14 16 0 34', 4.5, RED)),
  'do-wash': draw(lines('M50 6v10q0 6 12 6h8v12', 14) + lines('M50 6v10q0 6 12 6h8v12', 8, '#C6CEDB') + lines('M34 8h32', 7) + lines('M70 40v22', 9, '#6BB8F7') + shape('M8 62q24-10 44-4l22 4q10 2 8 10H60l-8 8q-20 6-44 2z', SKIN) + shape('M92 70q-22-6-36 4l-12 10q-4 8 8 8 20 2 40-2z', SKIN) + [[30, 56, 6], [44, 50, 5], [58, 60, 6], [82, 58, 5], [24, 44, 4], [86, 46, 3.5]].map(([x, y, r]) => oval(x, y, r, r, '#DDF0FF')).join('')),
  'do-come': draw(kid(34, 40, 1.05, false, RED) + limb('M54 86 70 66') + shape('M62 58q-3-8 4-10l12-4q8-2 9 6l1 8q-2 9-12 9-10 0-14-9z', SKIN) + lines('M70 47v8M77 45v9M83 46v9', 2.5) + lines('M96 84q-6 12-24 9M78 86l-7 7 8 5', 5, GREEN)),
};
