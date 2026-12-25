// 하루 일과와 학교 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { clockAt } from './pictures-make.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const WATER = '#8FD0FF';

const word = (t: string, x: number, y: number, size: number, fill = INK) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-size="${size}" font-weight="700" fill="${fill}" stroke="none">${t}</text>`;
const bubble = (x: number, y: number, rx: number, ry: number) => oval(x, y, rx, ry, '#fff') + shape(`M${x - 14} ${y + ry - 5}l-5 13 14-9z`, '#fff') + plain(oval(x - 8, y + ry - 6, 8, 4, '#fff'));
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';
const SHUT = 'M-10 1q3 3 6 0M4 1q3 3 6 0';

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function days(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const sky = (top: string, ground: string) => draw(box(3, 3, 94, 94, 12, top) + shape('M3 68q24-12 47-4t47-2v23q0 12-12 12H15Q3 97 3 85z', ground));
  const clock = (h: number) => at(clockAt(h), 6, 6, 0.4);
  const home = (window: string) => draw(shape('M50 60 68 44l18 16v24H50z', '#FFF1D6') + shape('M45 61 68 40l23 21z', RED) + box(62, 64, 12, 11, 1, window));
  const table = shape('M3 74h94v11q0 12-12 12H15Q3 97 3 85z', WOOD);
  const stop = lines('M84 88V34', 6) + lines('M84 88V34', 2, '#fff') + oval(84, 28, 11, 11, BLUE) + word('BUS', 84, 31.5, 10, '#fff');
  const road = box(3, 3, 94, 94, 12, '#CFE8FF') + shape('M3 74h94v11q0 12-12 12H15Q3 97 3 85z', '#A7AFBD');

  return {
    morning: sky('#FFE9A8', '#A9DE8C') + draw(shape('M14 65a20 20 0 0 1 38-1z', GOLD) + lines('M33 38v-6M12 48l-4-3M54 48l5-4', 4, '#E0A800')) + at(P.tree, 58, 36, 0.38) + at(clockAt(7), 56, 6, 0.36),
    afternoon: sky('#BFE3FF', '#A9DE8C') + draw(oval(70, 26, 13, 13, GOLD) + lines('M70 7v-1M89 26h2M84 12l2-2M56 12l-2-2M51 26h-2M84 40l2 2', 4, '#E0A800')) + clock(2) + at(P.tree, 10, 46, 0.42) + at(P.ball, 58, 66, 0.2),
    evening: sky('#F7A072', '#6E7F6A') + draw(plain(box(5, 5, 90, 22, 10, '#8D6BB5')) + shape('M12 66a15 15 0 0 1 29-2z', '#FF6B3D')) + home('#FFE27A') + clock(6),
    night: draw(box(3, 3, 94, 94, 12, '#23305C') + shape('M3 72q24-10 47-4t47-2v19q0 12-12 12H15Q3 97 3 85z', '#33466F') + shape('M80 10a17 17 0 1 0 12 28 15 15 0 0 1-12-28z', '#FFE27A') + lines('M54 14v.1M58 40v.1M30 56v.1M12 58v.1', 5, '#fff')) + home('#3C4A72') + clock(10),
    early: draw(road + stop) + at(P.bus, 2, 14, 0.34) + draw(kid(58, 52, 0.7, true, RED) + lines('M42 36h8M46 32l5 4-5 4', 3.5, GREEN)),
    late: draw(road + stop) + at(P.bus, 60, 38, 0.38) + at(P.run, 0, 34, 0.56) + draw(shape('M46 22q5 8 0 11-6-3 0-11z', '#6BB8F7') + shape('M14 20q5 8 0 11-6-3 0-11z', '#6BB8F7')),
    breakfast: draw(box(3, 3, 94, 94, 12, '#FFF6CF') + table + shape('M40 30a10 10 0 0 1 20 0z', GOLD) + lines('M50 14v-4M36 20l-3-3M64 20l3-3', 3.5, '#E0A800') + oval(44, 72, 34, 13, '#fff')) + at(P.egg, 14, 44, 0.36) + at(P.bread, 42, 36, 0.38) + at(P.milk, 70, 40, 0.34),
    dinner: draw(box(3, 3, 94, 94, 12, '#FFE3C4') + table + box(32, 8, 36, 30, 3, '#23305C') + shape('M52 13a8 8 0 1 0 7 14 7 7 0 0 1-7-14z', '#FFE27A') + shape('M8 60q4-14 17-14t17 14z', '#fff') + shape('M6 60h38q-2 20-12 22H18Q8 80 6 60z', BLUE)) + at(P.soup, 46, 38, 0.44) + draw(lines('M10 90h34M10 94h34', 3, '#8A5030')),
    homework: draw(box(8, 12, 56, 76, 4, '#fff') + lines('M18 28h36M18 42h36M18 56h22', 4, '#9FB1CC') + lines('M8 22h-4M8 38h-4M8 54h-4M8 70h-4', 4)) + at(P.house, 52, 2, 0.46) + at(P.pencil, 42, 46, 0.5),
    wake: draw(box(3, 3, 94, 94, 12, '#FFF6CF') + limb('M34 60 16 42M62 60 80 42') + kid(48, 40, 0.8, false, GREEN, OPEN) + lines('M8 58v34M92 70v22', 7, INK) + box(8, 66, 84, 22, 6, BLUE) + lines('M10 74h80', 3, '#fff')) + at(P.sun, 4, 4, 0.28) + at(P.clock, 70, 6, 0.26),
    wash: draw(kid(50, 36, 1.05, true, GREEN, 'M-6 8q6 6 12 0', SHUT) + limb('M20 84 32 50M80 84 68 50') + hand(33, 46) + hand(67, 46) + [[24, 34, 5], [76, 32, 6], [30, 22, 4], [70, 18, 4], [40, 54, 5], [60, 55, 5], [50, 60, 4]].map(([x, y, r]) => oval(x, y, r, r, '#DDF0FF')).join('') + shape('M12 78h76l-8 18H20z', '#fff') + lines('M18 84q8-5 16 0t16 0 16 0 14 0', 4, '#6BB8F7')),
    eat: draw(kid(40, 38, 1.15, false, RED, OPEN) + shape('M50 74h40q-3 20-14 20H64q-11 0-14-20z', BLUE) + shape('M52 74q4-10 18-10t18 10z', '#fff') + lines('M80 60 54 50', 7) + lines('M80 60 54 50', 3, '#C6CEDB') + oval(53, 50, 6, 4, '#C6CEDB') + hand(82, 61)),
    drink: draw(kid(38, 42, 1.15, true, GOLD, 'M6 8h6', SHUT) + limb('M62 90 74 64') + `<g transform="rotate(-62 66 48)">${shape('M54 32h26l-4 32H58z', '#EAF5FF') + plain(shape('M57 44h20l-2.5 18h-15z', '#6BB8F7'))}</g>` + hand(74, 56)),
    study: draw(box(3, 3, 94, 94, 12, '#FFF1D6') + kid(50, 34, 0.95, false, BLUE, 'M-4 9h8', 'M-7 2v.1M7 2v.1') + table + box(8, 60, 22, 7, 1, RED) + box(10, 53, 20, 7, 1, GREEN) + box(8, 67, 24, 7, 1, GOLD) + lines('M88 74V46l-12-8', 4) + shape('M66 44l12-12 8 10z', GOLD)) + at(P.book, 32, 56, 0.4),
    read: draw(kid(50, 30, 1.05, true, GREEN, 'M-5 8q5 4 10 0', 'M-7 3v.1M7 3v.1')) + at(P.book, 14, 36, 0.72) + draw(hand(16, 74) + hand(84, 74)),
    write: draw(box(8, 10, 66, 80, 4, '#fff') + lines('M18 58h46M18 74h46', 2.5, '#9FB1CC')) + word('abc', 38, 40, 26, '#2F6FE4') + draw(`<g transform="rotate(35 62 52)">${shape('M57 8h11v36l-5.5 11L57 44z', GOLD) + shape('M59.5 49h6l-3 6z', INK)}</g>` + shape('M98 96 62 62q-4-9 5-10l12-6q9-1 12 7l7 12z', SKIN) + lines('M66 60l10-4M69 66l10-4', 2.5)),
    play: draw(box(3, 3, 94, 94, 12, '#CFE8FF') + shape('M3 72h94v13q0 12-12 12H15Q3 97 3 85z', '#A9DE8C') + kid(24, 42, 0.8, true, RED, OPEN) + kid(76, 42, 0.8, false, BLUE, OPEN) + box(36, 74, 14, 14, 2, RED) + box(50, 74, 14, 14, 2, GOLD) + box(43, 60, 14, 14, 2, GREEN) + shape('M42 60l8-13 8 13z', '#7E57C2')),
    sleep: draw(lines('M8 40v50M92 66v24', 8) + lines('M8 40v50M92 66v24', 3, WOOD) + box(10, 54, 34, 18, 7, '#fff') + `<g transform="translate(30 50)">${kid(0, 0, 0.85, false, '#fff', 'M-3 9q3 2 6 0', SHUT)}</g>` + shape('M8 68q30-10 84 0v16H8z', BLUE)) + word('z', 58, 38, 20, '#5E77A8') + word('z', 72, 28, 26, '#5E77A8') + word('z', 86, 16, 18, '#5E77A8'),
    work: draw(box(3, 3, 94, 94, 12, '#E8EDF5') + kid(50, 32, 1, false, '#33466F', 'M-5 8q5 3 10 0') + shape('M46 53h8l3 14-7 6-7-6z', RED) + table + shape('M26 58h48l5 26H21z', '#C6CEDB') + oval(50, 71, 4, 4, '#fff')),

    science: draw(shape('M40 10h20v28l26 44q4 12-8 12H22q-12 0-8-12l26-44z', '#EAF5FF') + plain(shape('M31 60h38l14 24q2 8-6 8H23q-8 0-6-8z', GREEN)) + lines('M34 10h32', 6) + oval(42, 74, 5, 5, '#CFF3D6') + oval(58, 82, 6, 6, '#CFF3D6') + oval(56, 66, 3, 3, '#CFF3D6')),
    music: draw(lines('M34 74V20l44-10v52', 7) + shape('M34 20 78 10v12L34 32z', INK) + oval(24, 76, 13, 10, '#7E57C2') + oval(68, 64, 13, 10, '#7E57C2')),
    art: P.color + draw(`<g transform="rotate(40 74 70)">${box(70, 46, 8, 44, 2, WOOD) + box(69, 36, 10, 12, 1, '#C6CEDB') + shape('M69 36q-1-12 5-18 6 6 5 18z', RED)}</g>`),
    history: draw(box(10, 14, 80, 72, 2, '#F6E3B8') + box(4, 8, 92, 10, 5, WOOD) + box(4, 82, 92, 10, 5, WOOD) + shape('M18 44q10-2 14-12h36q4 10 14 12l-4 5H22z', '#4F6A8F') + box(28, 49, 44, 20, 0, RED) + box(44, 54, 12, 15, 0, '#7A2E22') + box(22, 69, 56, 6, 0, '#C6CEDB')),
    library: draw(box(6, 6, 88, 88, 3, WOOD) + plain(box(12, 12, 76, 22, 1, '#7A4A2B') + box(12, 40, 76, 22, 1, '#7A4A2B') + box(12, 68, 76, 20, 1, '#7A4A2B')) +
      [12, 40, 68].map((y, r) => [0, 1, 2, 3, 4, 5].map((i) => box(14 + i * 12, y + 3 + ((i + r) % 3) * 2, 10, (r === 2 ? 17 : 19) - ((i + r) % 3) * 2, 1, [RED, BLUE, GOLD, GREEN, '#fff', '#F28BB8'][(i + r * 2) % 6])).join('')).join('')),
    club: draw(kid(20, 48, 0.72, true, RED) + kid(80, 48, 0.72, false, BLUE) + kid(50, 40, 0.8, false, GREEN, OPEN) + limb('M20 84 48 82M80 84 52 82') + oval(50, 82, 10, 7, SKIN) + lines('M50 20V6', 4) + shape('M50 5l22 6-22 7z', GOLD) + lines('M34 70l-5-5M66 70l5-5', 3.5, '#E0A800')),
    textbook: draw(shape('M20 10h58q6 0 6 6v68H26q-8 0-8 6V14q0-4 2-4z', GREEN) + shape('M84 84v8H25q-6 0-6-4t7-4z', '#fff') + lines('M28 10v74', 3) + box(38, 22, 36, 22, 3, '#fff')) + word('5-1', 56, 39, 17) + draw(shape('M56 54l16 22H40z', GOLD)),
    test: draw(box(16, 6, 68, 88, 4, '#fff') + lines('M28 48h30M28 62h30M28 76h30', 4, '#9FB1CC') + lines('M66 46l4 5 8-10M66 60l4 5 8-10M66 74l4 5 8-10', 4, RED) + lines('M28 36q22-5 44 0', 3, RED)) + word('100', 50, 31, 25, '#C5281C'),
    computer: draw(box(8, 10, 84, 56, 5, '#33466F') + box(15, 17, 70, 42, 2, WATER) + shape('M44 66h12l3 10H41z', '#C6CEDB') + box(18, 78, 64, 14, 4, '#E8EDF5') + lines('M26 85h.1M36 85h.1M46 85h.1M56 85h.1M66 85h.1M74 85h.1', 5) + shape('M44 28l16 14-7 1 4 8-4 2-4-8-5 5z', '#fff')),
    number: draw(box(6, 44, 42, 42, 6, RED) + box(52, 44, 42, 42, 6, BLUE) + box(29, 4, 42, 38, 6, GOLD)) + word('1', 27, 77, 34, '#fff') + word('2', 73, 77, 34, '#fff') + word('3', 50, 35, 32),
    teach: draw(box(6, 6, 88, 52, 3, '#2F6B4F')) + word('1+2=3', 64, 34, 17, '#fff') + draw(kid(26, 34, 0.75, true, RED, OPEN) + limb('M36 62 50 46') + [30, 56, 82].map((x) => shape(`M${x - 13} 97q0-10 6-12h14q6 2 6 12z`, BLUE) + oval(x, 78, 11, 12, '#5C3520')).join('')),
    ask: draw(kid(36, 52, 0.95, false, BLUE, OPEN) + limb('M56 92 64 62') + hand(65, 52) + bubble(74, 24, 22, 18)) + word('?', 74, 34, 28, '#2F6FE4'),
    answer: draw(kid(34, 54, 0.95, true, GREEN, OPEN) + bubble(68, 26, 28, 21) + oval(68, 26, 11, 11, 'none') + lines('M68 15a11 11 0 1 0 .1 0', 5.5, '#1E7E3A')),
    draw: draw(box(6, 12, 70, 76, 3, '#fff')) + at(P.house, 12, 22, 0.42) + draw(lines('M14 74q20-10 44-4', 5, GREEN) + `<g transform="rotate(35 64 60)">${box(58, 20, 12, 38, 2, GREEN) + shape('M58 58h12l-6 12z', '#8CD49E')}</g>` + shape('M98 98 66 70q-4-9 5-10l12-6q9-1 12 7l5 12z', SKIN) + lines('M70 68l10-4M73 74l10-4', 2.5)),
    listen: P['do-listen'],
    speak: draw(kid(34, 48, 1.05, false, RED, OPEN) + bubble(72, 24, 24, 17) + lines('M58 19h28M58 28h18', 4.5, '#5E77A8') + lines('M60 54q6 5 0 12M68 49q10 11 0 23', 4, '#E0A800')),
    english: draw(oval(38, 60, 32, 32, WATER) + shape('M20 44q10-12 22-10l4 10-12 6-2 12-10-2zM48 62l16-4q2 16-12 26l-8-8z', GREEN) + bubble(68, 24, 27, 18)) + word('ABC', 68, 31, 20, '#C5281C'),
  };
}
