// 디지털 생활, 허락 구하기, 누구 것인지 묻기 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape } from './pictures-draw.ts';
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
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';

const text = (t: string, x: number, y: number, size: number, fill = INK) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Gothic A1', sans-serif" font-size="${size}" font-weight="800" fill="${fill}" stroke="none">${t}</text>`;
const tag = (t: string, x: number, y: number, w = 26) => draw(box(x - w / 2, y - 10, w, 16, 4, '#fff')) + text(t, x, y + 2, 10.5);
/** 모니터. 안에 그릴 그림(inner)은 12~88, 14~62 칸에 넣어요 */
const screen = (inner: string, fill = '#fff') => box(6, 8, 88, 60, 7, NIGHT) + box(12, 14, 76, 48, 2, fill) + inner + shape('M42 68h16l4 16H38z', STEEL) + lines('M28 86h44', 5);
/** 인터넷 창. 위에 단추 세 개와 주소 칸이 있어요 */
const page = (inner: string) => box(5, 8, 90, 84, 7, '#fff') + shape('M5 28V15q0-7 7-7h76q7 0 7 7v13z', BLUE) + plain(oval(14, 18, 3, 3, '#fff') + oval(23, 18, 3, 3, '#fff') + oval(32, 18, 3, 3, '#fff') + box(41, 13, 46, 10, 5, '#fff')) + inner;
const photo = (x: number, y: number, w: number, h: number) => box(x, y, w, h, 3, SKY) + plain(oval(x + w * 0.75, y + h * 0.28, h * 0.12, h * 0.12, GOLD) + shape(`M${x + 2} ${y + h - 2}l${w * 0.32}-${h * 0.52} ${w * 0.22} ${h * 0.3} ${w * 0.14}-${h * 0.16} ${w * 0.28} ${h * 0.38}z`, GREEN));
const no = draw(`<circle cx="78" cy="78" r="17" fill="#fff" stroke="${INK}" stroke-width="10"/><circle cx="78" cy="78" r="17" fill="none" stroke="${RED}" stroke-width="5"/>` + lines('M67 67l22 22', 5, RED));
/** 물어보는 말풍선 */
const asks = (x = 40, y = 16) => draw(shape(`M${x - 12} ${y - 10}h24q5 0 5 5v10q0 5-5 5h-14l-7 7v-7h-3q-5 0-5-5v-10q0-5 5-5z`, '#fff')) + text('?', x, y + 6, 17, '#2F6FE4');

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function digital(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  /** 물건과 임자. 임자 앞에 이름표가 있어요 */
  const owns = (thing: string, girl: boolean, name: string, shirt: string) => at(thing, 0, 22, 0.56) + draw(kid(76, 36, 0.78, girl, shirt) + limb('M62 72 52 62')) + tag(name, 77, 86);
  const phone = (x: number, y: number, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${box(-11, -20, 22, 40, 5, NIGHT)}${box(-8, -15, 16, 28, 1, SKY)}</g>`;

  return {
    internet: draw(oval(50, 50, 30, 30, SKY) + lines('M20 50h60M50 20v60M26 34q24 10 48 0M26 66q24-10 48 0') + `<ellipse cx="50" cy="50" rx="14" ry="30" fill="none"/>` + lines('M28 28 16 16M72 28l12-12M28 72 16 84M72 72l12 12') + box(3, 5, 20, 15, 3, GREEN) + box(77, 5, 20, 15, 3, RED) + box(3, 80, 20, 15, 3, GOLD) + box(77, 80, 20, 15, 3, PURPLE)),
    website: draw(page(photo(13, 36, 34, 28) + lines('M56 40h30M56 50h30M56 60h20', 4, '#9FB1CC') + box(13, 72, 20, 12, 3, RED) + box(40, 72, 20, 12, 3, GOLD) + box(67, 72, 20, 12, 3, GREEN))),
    program: draw(screen(lines('M20 24h22M20 54h16', 4, '#FFD84A') + lines('M28 34h30M28 44h18', 4, '#8CD49E') + lines('M50 24h14M54 44h22', 4, '#8FD0FF') + lines('M72 28l8 6-8 6', 4, '#fff'), '#2A3040')),
    news: draw(screen(shape('M12 14h76v48H12z', SKY) + kid(38, 34, 0.55, true, RED, OPEN) + photo(58, 20, 24, 18) + shape('M12 50h76v12H12z', RED))) + text('뉴스', 50, 60, 10, '#fff'),
    newspaper: draw(shape('M14 14h66v72q0 6-6 6H20q-6 0-6-6z', '#fff') + shape('M80 30h8v54q0 8-8 8h-6q6 0 6-8z', STEEL) + photo(21, 36, 28, 24) + lines('M56 40h17M56 48h17M56 56h17M21 70h52M21 78h52', 3, '#9FB1CC') + lines('M20 31h54', 2)) + text('신문', 47, 28, 14),
    telephone: draw(shape('M16 58q2-14 16-16h36q14 2 16 16l4 30q0 4-4 4H16q-4 0-4-4z', RED) + shape('M8 36Q6 14 50 14t42 22q0 8-8 8h-8q-6 0-6-8-20-8-40 0 0 8-6 8h-8q-8 0-8-8z', RED) + oval(50, 66, 17, 17, '#fff') + oval(50, 66, 6, 6, RED) + lines('M50 54v.1M60 58v.1M62 68v.1M40 58v.1M38 68v.1M44 76v.1M56 76v.1', 5)),
    mail: draw(box(8, 24, 84, 56, 5, '#FFF1D6') + shape('M8 28q0-4 5-4h74q5 0 5 4L50 58z', '#FFE0B0') + lines('M8 76l28-28M92 76 64 48') + oval(50, 54, 9, 9, RED) + shape('M50 50q4-5 6 0-1 5-6 8-5-3-6-8 2-5 6 0z', '#fff')),
    file: draw(shape('M6 26q0-6 6-6h22l8 10h44q6 0 6 6v44q0 6-6 6H12q-6 0-6-6z', GOLD) + box(22, 12, 50, 40, 3, '#fff') + lines('M30 22h34M30 30h26', 3, '#9FB1CC') + shape('M6 44h86v36q0 6-6 6H12q-6 0-6-6z', '#FFD96B')),
    image: draw(box(6, 12, 88, 76, 6, '#fff') + photo(14, 20, 72, 60)),
    laser: draw(`<g transform="rotate(-18 26 72)">${box(6, 62, 40, 20, 5, NIGHT)}${box(46, 66, 8, 12, 2, STEEL)}${lines('M18 72h10', 5, GOLD)}</g>` + lines('M54 60 84 32', 9, '#FFB3AB') + lines('M54 60 84 32', 3.5, RED) + lines('M84 18v6M98 32h-5M95 19l-5 5M95 44l-5-5M73 20l5 6', 3.5, RED) + oval(85, 31, 4, 4, RED)),

    call: draw(kid(40, 42, 1.05, true, GREEN, OPEN) + limb('M66 90 66 66') + phone(66, 50, 0.85) + hand(66, 62) + lines('M80 38q6 8 0 18M88 32q10 14 0 30', 4, '#E0A800')),
    send: draw(shape('M6 48 94 10 72 88 46 62z', '#fff') + shape('M94 10 46 62l-4 26 12-18z', SKY) + lines('M94 10 46 62') + lines('M4 66h20M8 78h20M14 90h16', 4, '#9FB1CC')),
    type: draw(box(4, 40, 92, 46, 7, STEEL) + [0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) => box(11 + c * 13.5, 47 + r * 12, 10, 8.5, 2, r === 1 && c === 3 ? GOLD : '#fff')).join('')).join('') + limb('M36 4 42 34M76 4 68 34') + hand(43, 42) + hand(67, 42)),
    print: draw(shape('M26 8h48v30H26z', '#fff') + box(8, 34, 84, 36, 7, STEEL) + oval(80, 45, 3.5, 3.5, GREEN) + shape('M24 56h52l6 38H18z', '#fff') + photo(34, 64, 32, 22)),
    design: draw(box(10, 26, 58, 66, 3, '#fff') + plain(shape('M26 44l8-6q5 6 10 0l8 6 6 10-7 4v22H27V58l-7-4z', PINK)) + shape('M26 44l8-6q5 6 10 0l8 6 6 10-7 4v22H27V58l-7-4z', 'none') + `<g transform="rotate(38 74 38)">${box(68, 6, 13, 48, 1, GOLD)}${box(68, 2, 13, 9, 2, RED)}${shape('M68 54h13l-6.5 14z', '#FFE9C7')}</g>`),
    fix: draw(kid(28, 36, 0.8, false, BLUE) + limb('M44 72 56 62')) + at(P.bike, 42, 44, 0.56) + draw(`<g transform="rotate(35 62 40)">${lines('M62 58V32', 9) + lines('M62 58V32', 4, STEEL)}${shape('M54 32q-4-14 4-18v10h8V14q8 4 4 18z', STEEL)}</g>` + hand(56, 60)),
    check: draw(box(14, 12, 60, 80, 5, WOOD) + box(21, 22, 46, 64, 2, '#fff') + box(32, 6, 24, 13, 4, STEEL) + lines('M28 36l5 5 8-10M28 54l5 5 8-10M28 72l5 5 8-10', 4.5, GREEN) + lines('M48 37h12M48 55h12M48 73h12', 3.5, '#9FB1CC') + oval(78, 66, 13, 13, SKY) + lines('M87 76l9 12', 7)),
    control: at(P.robot, 46, 2, 0.56) + draw(box(8, 58, 52, 34, 9, NIGHT) + lines('M24 68v14M17 75h14', 5, '#fff') + oval(44, 70, 4, 4, RED) + oval(51, 79, 4, 4, GOLD) + lines('M14 58V40', 4) + oval(14, 38, 4, 4, RED) + lines('M24 44q8-4 10-12M30 52q14-6 16-22', 3.5, '#E0A800') + hand(8, 78) + hand(60, 78)),

    'may-pen': draw(kid(20, 44, 0.76, true, GREEN, OPEN) + kid(80, 44, 0.76, false, BLUE) + limb('M66 82 56 76M34 82 42 78')) + at(P.pen, 34, 40, 0.34) + asks(38, 14),
    'may-sit': draw(lines('M4 94h92', 4) + lines('M52 34v58M90 62v30', 8) + lines('M52 34v58M90 62v30', 3.5, WOOD) + box(48, 58, 46, 9, 4, WOOD) + kid(22, 44, 0.76, false, RED, OPEN) + limb('M36 80 54 74') + hand(56, 73)) + asks(44, 14),
    'may-in': draw(box(48, 6, 46, 88, 2, SKY) + shape('M94 6v88L70 86V14z', WOOD) + oval(75, 52, 2.5, 2.5, GOLD) + lines('M4 95h92', 4) + kid(26, 46, 0.82, true, PURPLE, OPEN) + limb('M42 84 56 70') + hand(57, 67)) + asks(34, 13),
    'may-window': at(P.window, 40, 14, 0.6) + draw(kid(20, 50, 0.78, false, GOLD, OPEN) + limb('M34 88 50 66') + hand(51, 63)) + asks(24, 14),
    'may-water': at(P.water, 54, 28, 0.5) + draw(lines('M46 82h50', 7) + lines('M46 82h50', 3, WOOD) + kid(24, 48, 0.8, true, RED, OPEN) + limb('M40 86 56 66') + hand(58, 63)) + asks(36, 14),
    'may-home': at(P.house, 50, 22, 0.5) + draw(kid(20, 44, 0.72, false, BLUE, OPEN) + box(2, 62, 9, 24, 4, RED) + lines('M4 94h92', 4) + lines('M36 84h18', 9) + lines('M36 84h18', 4, GREEN) + shape('M52 76l12 8-12 8z', GREEN)),
    'may-phone': draw(kid(20, 44, 0.76, false, GOLD, OPEN) + kid(80, 44, 0.76, true, PURPLE) + limb('M66 82 56 74') + phone(50, 58, 0.8) + hand(58, 70)) + draw(shape('M44 6h34q5 0 5 5v8q0 5-5 5h-6l4 7-12-7H44q-5 0-5-5v-8q0-5 5-5z', '#fff') + lines('M52 15l6 5 10-10', 4.5, GREEN)),
    'no-swim': at(P.swim, 2, 4, 0.84) + no,
    'no-run': at(P.run, 2, 0, 0.84) + no,
    'no-photo': at(P.camera, 2, 2, 0.8) + no,

    'own-bag': owns(P.bag, true, '나', GREEN),
    'own-cap': owns(P.cap, false, '준', BLUE),
    'own-shoes': owns(P.shoe, true, '미나', PINK),
    'own-dolls': at(P.doll, -2, 18, 0.42) + at(P.doll, 24, 38, 0.42) + draw(kid(78, 40, 0.68, true, GOLD)) + tag('동생', 78, 84),
    'own-pencil': draw(`<g transform="rotate(14 24 50)">${box(10, 22, 12, 52, 1, RED)}${shape('M10 22h12l-6-14z', '#FFE9C7')}${box(10, 74, 12, 8, 2, PINK)}</g><g transform="rotate(14 44 50)">${box(34, 22, 12, 52, 1, BLUE)}${shape('M34 22h12l-6-14z', '#FFE9C7')}${box(34, 74, 12, 8, 2, PINK)}</g>` + kid(78, 40, 0.72, false, GREEN) + shape('M10 92h22l-11-10z', RED)) + tag('나', 78, 86),
    'own-umbrella': at(P.umbrella, 0, 6, 0.62) + draw(kid(76, 34, 0.76, false, GOLD, 'M-5 9h10') + oval(78, 80, 16, 16, '#fff') + lines('M71 73l14 14M85 73 71 87', 6, '#C5281C')),
    'own-bike': owns(P.bike, false, '준', RED),
    'own-watch': at(P.watch, 0, 20, 0.54) + at(P.mother, 48, 4, 0.52) + tag('어머니', 74, 74, 40),
    'own-house': at(P.house, 20, -2, 0.62) + draw(kid(18, 66, 0.5, true, PINK, OPEN) + kid(82, 66, 0.5, false, BLUE, OPEN) + kid(50, 70, 0.46, true, GREEN, OPEN)) + tag('우리', 50, 92, 32),
    'own-robot': owns(P.robot, true, '미나', PURPLE),
  };
}
