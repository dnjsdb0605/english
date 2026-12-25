// 물건 사기와 여행 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const SKY = '#CFE8FF';
const GRASS = '#A9DE8C';
const SEA = '#6BB8F7';
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';

const panel = (fill: string) => box(3, 3, 94, 94, 12, fill);
const rim = box(3, 3, 94, 94, 12, 'none');
const floor = (fill: string, y = 70) => shape(`M3 ${y}h94v${85 - y}q0 12-12 12H15Q3 97 3 85z`, fill);
const num = (t: string, x: number, y: number, size: number, fill = INK) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-size="${size}" font-weight="700" fill="${fill}" stroke="none">${t}</text>`;
const coin = (x: number, y: number, r = 9) => oval(x, y, r, r, GOLD) + oval(x, y, r * 0.55, r * 0.55, '#FFE27A');
const bill = (x: number, y: number, w = 40, h = 22) => box(x, y, w, h, 2, '#8CD49E') + oval(x + w / 2, y + h / 2, h * 0.28, h * 0.28, '#fff') + lines(`M${x + 5} ${y + h / 2}h.1M${x + w - 5} ${y + h / 2}h.1`, 4);
/** 끈이 달린 값표. (x, y)는 왼쪽 위 */
const tag = (x: number, y: number, w: number, t: string, size = 15) => shape(`M${x} ${y + 12}l12-12h${w - 12}v24h-${w - 12}z`, '#FFE27A') + oval(x + 11, y + 12, 2.6, 2.6, '#fff') + num(t, x + w / 2 + 6, y + 17.5, size);
const sign = (inner: string) => lines('M34 30 50 12l16 18', 3) + oval(50, 11, 3.5, 3.5, '#C6CEDB') + box(12, 30, 76, 52, 6, '#fff') + inner;
const gift = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${box(14, 40, 72, 52, 3, RED) + box(8, 28, 84, 18, 3, '#F26B5E') + box(43, 28, 14, 64, 0, GOLD) + shape('M50 28q-26 2-26-12 12-14 26 12zM50 28q26 2 26-12-12-14-26 12z', GOLD)}</g>`;
const compass = (deg: number) => oval(50, 50, 44, 44, '#fff') + [['북', 50, 21], ['동', 83, 55], ['남', 50, 89], ['서', 17, 55]].map(([t, x, y], i) => num(t as string, x as number, y as number, 14, i * 90 === deg ? '#C5281C' : '#7B8AA3')).join('') + `<g transform="rotate(${deg} 50 50)">${lines('M50 64V42', 11) + lines('M50 64V42', 5, RED) + shape('M50 26 63 45H37z', RED)}</g>`;

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function shopping(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const blueBag = P.bag;
  const plane = (x: number, y: number, k: number) => at(P.airplane, x, y, k);
  const pin = (x: number, y: number) => shape(`M${x} ${y}q-11-13-11-20a11 11 0 0 1 22 0q0 7-11 20z`, RED) + oval(x, y - 20, 4, 4, '#fff');

  return {
    money: draw(bill(8, 14, 66, 34) + bill(20, 28, 66, 34) + coin(26, 78, 13) + coin(52, 80, 13) + coin(78, 76, 13)),
    sale: draw(sign(num('50%', 41, 63, 20, '#C5281C') + lines('M75 44v22M68 59l7 8 7-8', 4.5, RED))),
    size: at(P.shirt, 2, 40, 0.34) + at(P.shirt, 26, 26, 0.46) + at(P.shirt, 54, 8, 0.5) + draw(lines('M8 86h84', 5) + lines('M8 80v12M22 82v8M36 82v8M50 80v12M64 82v8M78 82v8M92 80v12', 3)),
    cost: draw(`<g transform="rotate(-20 50 50)">${shape('M8 50 30 24h60v52H30z', '#FFE27A') + oval(27, 50, 5, 5, '#fff') + num('₩', 60, 63, 36)}</g>` + lines('M20 60Q4 76 14 92', 3)),
    cheap: at(P.apple, 6, 6, 0.6) + draw(tag(44, 58, 50, '100', 19) + lines('M44 70q-8-4-8-14', 2.5)) + draw(coin(16, 82, 10)),
    customer: draw(kid(42, 34, 1, true, GREEN) + limb('M58 66 72 60') + shape('M52 62h44l-6 30H58z', WOOD) + lines('M56 72h36M58 82h32M66 62v30M82 62v30', 2.5) + lines('M58 62q16-26 32 0', 4)) + at(P.bread, 58, 42, 0.2) + at(P.apple, 74, 42, 0.2),
    card: draw(`<g transform="rotate(-12 50 50)">${box(8, 22, 84, 56, 7, BLUE) + plain(box(9.5, 33, 81, 10, 0, INK)) + box(18, 52, 16, 12, 2, GOLD) + lines('M44 58h34M44 67h20', 4, '#fff')}</g>`),
    present: draw(gift(0, 0, 1)),
    bill: draw(shape('M22 6h56v86l-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6z', '#fff') + lines('M32 20h20M32 32h16M32 44h20', 4, '#9FB1CC') + lines('M62 20h7M62 32h7M62 44h7', 4) + lines('M30 55h40', 2.5)) + draw(num('₩', 38, 74, 16) + lines('M50 68h20', 6, RED)),

    buy: draw(kid(24, 40, 0.85, true, GREEN) + box(46, 72, 52, 22, 2, WOOD) + limb('M38 72 58 58') + bill(54, 48, 26, 15)) + at(P.toy, 68, 38, 0.32),
    sell: draw(lines('M10 38v54M90 38v54', 4) + shape('M4 34 14 12h72l10 22z', '#fff') + shape('M14 12h15l-6 22H4zM43 12h14v22H43zM71 12h15l10 22H77z', RED) + kid(50, 52, 0.62, false, BLUE, OPEN) + box(8, 70, 84, 22, 2, WOOD) + limb('M62 74 72 62')) + at(P.apple, 66, 38, 0.24) + at(P.bread, 14, 48, 0.24),
    pay: draw(box(56, 40, 40, 30, 3, '#5E77A8') + box(62, 46, 28, 11, 1, '#CFF3D6') + box(50, 68, 48, 24, 3, '#33466F') + lines('M60 80h28', 4, '#fff') + shape('M2 58h20l14 4q10 3 9 10-2 6-10 6l-13 8H2z', SKIN) + bill(28, 48, 30, 18) + coin(46, 24, 8) + lines('M46 36v5', 3)),
    choose: at(P.ball, 4, 8, 0.3) + at(P.doll, 36, 6, 0.32) + at(P.toy, 68, 8, 0.3) + draw(lines('M4 44h92', 5, WOOD) + oval(52, 24, 20, 20, 'none') + lines('M52 4a20 20 0 1 0 .1 0', 4.5, RED) + kid(26, 68, 0.62, true, GOLD) + limb('M40 90 50 62') + hand(51, 56)),
    carry: draw(kid(50, 26, 0.85, false, GREEN) + lines('M40 66 36 92M60 66l4 26', 9) + lines('M40 66 36 92M60 66l4 26', 4, '#2F4B8F') + box(24, 46, 52, 32, 3, WOOD) + lines('M24 57h52M50 46v11', 3) + hand(24, 64) + hand(76, 64)),
    wear: draw(kid(50, 28, 0.95, false, RED, OPEN)) + at(P.jacket, 14, 38, 0.72) + draw(lines('M12 40v18M4 50l8 9 8-9M88 40v18M80 50l8 9 8-9', 4.5, '#E0A800')),
    open: P['do-open'],
    close: P['do-close'],
    need: draw(kid(32, 60, 0.85, false, BLUE, 'M-6 11q6-5 12 0') + oval(72, 26, 25, 21, '#fff') + oval(52, 48, 4, 3.5, '#fff') + oval(46, 55, 2.5, 2.5, '#fff') + lines('M8 10 5 18M22 6l-3 8M36 14l-3 8M10 32l-3 8M94 60l-3 8M78 66l-3 8M66 82l-3 8M88 84l-3 8', 4, SEA)) + at(P.umbrella, 56, 9, 0.33),
    change: at(P.shirt, 2, 26, 0.42) + at(P.shirt.replaceAll(/#4C8BF5|#4285F4/g, RED), 56, 26, 0.42) + draw(lines('M28 16q22-14 44 0M72 82q-22 14-44 0', 5, GREEN) + lines('M72 4v13H59M28 94V81h13', 5, GREEN)),

    trip: draw(box(20, 34, 60, 50, 7, RED) + lines('M38 34V18h24v16', 9) + lines('M38 34V18h24v16', 4, '#C6CEDB') + lines('M34 36v46M66 36v46', 3) + oval(32, 90, 5, 5, INK) + oval(68, 90, 5, 5, INK) + oval(50, 58, 9, 9, GOLD)) + plane(64, 2, 0.34),
    beach: P.beach,
    holiday: draw(box(8, 14, 70, 72, 5, '#fff') + shape('M8 34V19q0-5 5-5h60q5 0 5 5v15z', BLUE) + lines('M26 8v12M60 8v12', 6) + num('1', 43, 74, 38, '#D8301F')) + at(P.sun, 58, 54, 0.4),
    country: draw(panel(SEA) + shape('M22 30q14-14 28-6 14-8 24 6 12 10 4 24-2 18-20 22-10 12-22 2-18-4-16-20-8-16 2-28z', GRASS) + lines('M50 62V22', 4) + shape('M50 20h26l-6 8 6 8H50z', RED) + oval(50, 63, 4, 4, GOLD)),
    world: draw(oval(50, 50, 43, 43, '#8FD0FF') + shape('M18 26q14-16 32-15l4 13-14 8-3 14-14-2-11 8q-4-14 6-26zM30 56l16 4 4 12-10 18Q26 84 22 72zM62 32l22-8q12 20 8 36l-14 4-6-10-12-4zM66 74l12-2-8 12-10 4z', GREEN)),
    lake: draw(panel(SKY) + shape('M3 48 26 20l18 24 14-16 39 26v31q0 12-12 12H15Q3 97 3 85z', '#8DBB7A') + shape('M3 54h94v31q0 12-12 12H15Q3 97 3 85z', GRASS) + oval(50, 74, 37, 15, SEA) + lines('M30 70h14M54 78h16M40 82h8', 3, '#fff') + rim) + at(P.tree, 2, 34, 0.26) + at(P.duck, 56, 54, 0.2),
    sand: P.sand,
    album: draw(shape('M50 20Q30 10 6 14v66q24-4 44 6 20-10 44-6V14q-24-4-44 6z', '#fff') + lines('M50 20v66') + box(13, 22, 28, 22, 1, SKY) + box(13, 50, 28, 22, 1, '#FFE9A8') + box(59, 22, 28, 22, 1, GRASS) + box(59, 50, 28, 22, 1, SKY)) + at(P.mountain, 17, 23, 0.2) + at(P.house, 17, 51, 0.2) + at(P.flower, 63, 23, 0.2) + at(P.boat, 63, 51, 0.2),
    north: draw(compass(0)), east: draw(compass(90)), south: draw(compass(180)), west: draw(compass(270)),
    travel: draw(oval(46, 60, 34, 34, '#8FD0FF') + shape('M22 44q10-14 24-14l4 10-12 6-2 12-12 0zM56 56l18-6q4 18-8 32l-10-8zM30 70l12 2 2 12-6 6q-10-6-14-16z', GREEN)) + draw(`<path d="M8 40Q26 2 66 20" fill="none" stroke-dasharray="5 6"/>`) + plane(58, 2, 0.4),
    visit: at(P.house, 34, 4, 0.68) + draw(lines('M4 92h92', 4) + kid(24, 52, 0.75, true, GOLD, OPEN) + limb('M36 82 46 74') + gift(40, 62, 0.28)),
    plan: draw(kid(26, 34, 0.75, false, BLUE) + box(4, 66, 92, 28, 3, WOOD) + shape('M34 58l18-5 18 5 18-5v30l-18 5-18-5-18 5z', '#fff') + lines('M52 53v30M70 58v30', 2.5) + `<path d="M40 78q10-16 20-8t22-10" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="4 6"/>` + pin(82, 58)),
    arrive: draw(panel(SKY) + floor('#A7AFBD', 72) + lines('M12 84h12M36 84h12M60 84h12', 3.5, '#fff') + pin(80, 48) + rim) + at(P.bus, 26, 36, 0.46) + draw(lines('M6 50h12M6 60h14', 4, '#5E77A8')),
    stay: draw(panel('#23305C') + floor('#4F7A4A', 78) + lines('M14 16v.1M88 14v.1M12 44v.1', 5, '#fff') + box(24, 14, 52, 76, 2, '#FFF1D6') + [0, 1, 2].flatMap((r) => [0, 1].map((c) => box(32 + c * 22, 21 + r * 18, 14, 11, 1, r === 1 && c === 1 ? '#FFE27A' : '#5E77A8'))).join('') + box(42, 74, 16, 16, 0, WOOD) + rim) + draw(lines('M78 34h6l-6 8h6M88 22h7l-7 9h7', 3, '#FFE27A')),
    wait: draw(kid(42, 38, 0.95, true, RED, 'M-4 9h8') + lines('M10 82h80M20 82v12M80 82v12', 7) + lines('M10 82h80M20 82v12M80 82v12', 3, WOOD)) + at(P.clock, 66, 8, 0.32),
    find: draw(kid(30, 42, 0.95, false, GREEN, OPEN) + limb('M48 78 62 74') + oval(72, 58, 17, 17, '#DDF0FF') + lines('M60 71 48 84', 9) + lines('M60 71 48 84', 4, '#8A5030')) + at(P.key, 61, 47, 0.22) + draw(lines('M72 32v-8M90 40l5-6M56 38l-4-6', 4, '#E0A800')),
    help: draw(kid(24, 38, 0.8, true, RED, OPEN) + kid(76, 38, 0.8, false, BLUE) + box(28, 62, 44, 30, 3, WOOD) + lines('M28 72h44') + hand(27, 78) + hand(73, 78) + lines('M50 54v-8M40 56l-4-6M60 56l4-6', 4, '#E0A800')),

    'shop-pencil': at(P.pencil, 4, 2, 0.66) + draw(tag(34, 66, 62, '500원', 17)),
    'shop-cap': at(P.cap, 10, -4, 0.76) + draw(tag(22, 66, 74, '3,000원', 16)),
    'shop-shoes': at(P.shoe, 0, 0, 0.56) + at(P.shoe, 42, 8, 0.56) + draw(tag(14, 66, 82, '10,000원', 16)),
    'shop-size': at(P.shirt, 4, 2, 0.8) + draw(box(56, 58, 40, 36, 4, '#fff') + lines('M76 58V48', 3) + num('12', 76, 84, 24)),
    'shop-bag': at(blueBag, 0, 22, 0.76) + draw(oval(76, 22, 21, 17, '#fff') + shape('M62 32l-6 12 14-6z', '#fff') + `<path d="M76 32C62 22 68 12 76 19c8-7 14 3 0 13z" fill="${RED}"/>`),
    'shop-try': draw(box(60, 8, 34, 84, 14, '#DDF0FF') + kid(28, 48, 0.9, true, GOLD, OPEN) + `<g transform="translate(77 52)">${kid(0, 0, 0.55, true, GOLD, OPEN)}</g>`) + at(P.hat, 9, 5, 0.38) + at(P.hat, 66, 26, 0.22),
    'shop-red': at(P.umbrella.replaceAll(/#EA4335|#4C8BF5|#4285F4|#7E57C2|#34A853/g, RED), 2, 8, 0.5) + at(P.umbrella.replaceAll(/#EA4335|#4C8BF5|#4285F4|#7E57C2|#34A853/g, BLUE), 50, 8, 0.5) + draw(lines('M28 4a27 27 0 1 0 .1 0', 5, RED) + limb('M40 96 32 72') + hand(31, 68)),
    'shop-big': draw(shape('M14 92 20 58q4-12 18-12h24q14 0 18 12l6 34z', BLUE) + lines('M50 50v42M22 78l-2 14M78 78l2 14', 3) + shape('M20 60 4 86l14 8 10-16zM80 60l16 26-14 8-10-16z', BLUE) + oval(50, 30, 17, 18, SKIN) + shape('M33 30C29 12 39 9 52 9s19 6 15 22c-3-3-5-6-6-10-7 3-15 3-22-1-2 4-3 7-6 10z', '#5C3520') + lines('M44 31v.1M56 31v.1', 5) + lines('M45 41q5-4 10 0') + [62, 74, 86].map((y) => oval(56, y, 2, 2, GOLD)).join('')),
    'shop-gift': draw(gift(2, 34, 0.6) + oval(74, 26, 22, 20, '#fff') + oval(56, 47, 3.5, 3.5, '#fff')) + draw(kid(74, 22, 0.5, true, '#7E57C2') + `<path d="M88 40C78 33 82 26 88 31c6-5 10 2 0 9z" fill="${RED}" stroke-width="2"/>`),
    'shop-pay': draw(shape('M2 60h24l16 4q10 4 8 10-2 6-10 6l-14 6H2z', SKIN) + bill(34, 46, 34, 20) + shape('M98 84H84l-14 0q-12-2-12-8t10-6l10 0 8-6h12z', SKIN)),
  };
}
