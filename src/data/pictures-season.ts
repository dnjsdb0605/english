// 계절과 행사, 환경과 자연, 견주기 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { cake } from './pictures-make.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const LEAF = '#8CD07A';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const PURPLE = '#7E57C2';
const PINK = '#F28BB8';
const STEEL = '#C6CEDB';
const SKY = '#CFE8FF';
const HAIR = '#5C3520';
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';

const panel = (fill: string) => box(3, 3, 94, 94, 12, fill);
const ground = (fill: string, y = 66) => shape(`M3 ${y}h94V85q0 12-12 12H15Q3 97 3 85z`, fill);
const text = (t: string | number, x: number, y: number, size: number, fill = INK) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Gothic A1', sans-serif" font-size="${size}" font-weight="800" fill="${fill}" stroke="none">${t}</text>`;
const heart = (x: number, y: number, k = 1, fill = RED) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 9C-16-2-9-12 0-5c9-7 16 3 0 14z" fill="${fill}" stroke-width="2"/>`;
const flame = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${shape('M0-34q20 16 20 34 0 18-20 18T-20 0q0-10 8-18 2 8 6 8 4-10 6-24z', '#FF8A3D')}${shape('M1-8q10 10 9 17-1 9-10 9T-9 9q0-6 5-10 2 4 3 4 2-4 2-11z', '#FFE27A')}</g>`;
const grassAt = (x: number, y: number, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-12 0q-2-14-8-20 10 4 13 14 0-16 7-26 7 10 7 26 3-10 13-14-6 6-8 20z" fill="${GREEN}"/>`;

/** 달력 한 장. 칸(cells)에 숫자를 적고 하나(on)에 동그라미를 쳐요 */
const sheet = (head: string, inner: string) =>
  draw(box(10, 14, 80, 80, 7, '#fff') + shape('M10 38V21q0-7 7-7h66q7 0 7 7v17z', BLUE) + lines('M30 7v15M70 7v15', 7) + lines('M30 7v15M70 7v15', 2.5, '#fff')) + text(head, 50, 34, 15, '#fff') + inner;
/** 어제, 오늘, 내일: 세 칸 가운데 하나를 칠하고, 오늘에는 늘 해를 그려요 */
const days = (on: number) =>
  draw([0, 1, 2].map((i) => box(3 + i * 32, 34, 30, 40, 5, i === on ? GOLD : '#fff')).join('') + oval(50, 14, 7, 7, '#FFE27A') + lines('M50 2v-.1M39 14h-.1M61 14h.1M42 6l-.1-.1M58 6l.1-.1', 3.5, '#E0A800') +
    (on === 0 ? lines('M44 84H18', 9) + lines('M44 84H18', 4, RED) + shape('M22 75 8 84l14 9z', RED) : on === 2 ? lines('M56 84h26', 9) + lines('M56 84h26', 4, RED) + shape('M78 75l14 9-14 9z', RED) : shape('M50 78l9 14H41z', RED))) +
  [4, 5, 6].map((n, i) => text(n, 18 + i * 32, 62, 22)).join('');

const FRINGE = shape('M-17 2C-20-18-8-23 0-23s20 5 17 25c-8-3-14-8-17-15-3 7-9 12-17 15z', HAIR);
const girlFace = (x: number, y: number, k: number, back: string, front: string, shirt: string) =>
  `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${back}${shape('M-30 58q0-30 20-32h20q20 2 20 32z', shirt)}${box(-6, 14, 12, 16, 4, SKIN)}${oval(0, 0, 17, 19, SKIN)}${front}${lines('M-6 2v.1M6 2v.1', 5)}${lines('M-5 10q5 4 10 0', 3 / k)}</g>`;
/** 키를 견줄 때 쓰는 온몸 */
const whole = (x: number, top: number, girl: boolean, shirt: string) => lines(`M${x - 6} ${top + 40}V90M${x + 6} ${top + 40}V90`, 11) + lines(`M${x - 6} ${top + 40}V90M${x + 6} ${top + 40}V90`, 6, '#2F4B8F') + kid(x, top + 14, 0.68, girl, shirt);

/** 이름표 */
const tag = (t: string, x: number, y: number, w = 28) => draw(box(x - w / 2, y - 10, w, 16, 4, '#fff')) + text(t, x, y + 2, 10.5);
const EARTH = draw(oval(50, 50, 43, 43, '#6BB8F7') + shape('M20 24q16-14 28-12 4 8-4 12 6 6-2 12-10 0-12 10-10-2-14-10z', GREEN) + shape('M56 40q14-8 30 0 6 12-2 26-8 14-16 16-6-8-4-18-10-8-8-24z', GREEN) + shape('M24 62q10-2 16 8-2 12-8 14-10-8-8-22z', GREEN));

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function seasons(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number, flip = false) => `<g transform="translate(${flip ? x + 100 * k : x} ${y}) scale(${flip ? -k : k} ${k})">${inner}</g>`;
  return {
    season: draw(box(4, 4, 44, 44, 6, '#FAD7E4') + box(52, 4, 44, 44, 6, SKY) + box(4, 52, 44, 44, 6, '#FFE0B0') + box(52, 52, 44, 44, 6, '#E4ECF7')) + at(P.flower, 8, 7, 0.36) + at(P.sun, 56, 8, 0.36) + at(P.tree.replaceAll('#34A853', '#E9853B').replaceAll('#5CC46F', '#F4A860'), 8, 55, 0.37) + at(P.snow, 56, 55, 0.37),
    year: draw(box(4, 6, 92, 88, 7, '#fff') + shape('M4 26V13q0-7 7-7h78q7 0 7 7v13z', RED)) + text('1년', 50, 22, 14, '#fff') + [...Array(12).keys()].map((i) => draw(box(9 + (i % 4) * 21, 31 + Math.floor(i / 4) * 21, 18, 17, 3, i % 2 ? SKY : '#FFF1D6')) + text(i + 1, 18 + (i % 4) * 21, 44 + Math.floor(i / 4) * 21, 11)).join(''),
    month: sheet('5월', [...Array(28).keys()].map((i) => text(i + 1, 18 + (i % 7) * 10.7, 51 + Math.floor(i / 7) * 12, 7.5, i % 7 ? INK : '#C5281C')).join('')),
    week: draw(box(2, 30, 96, 42, 6, '#fff') + lines([1, 2, 3, 4, 5, 6].map((i) => `M${2 + i * 13.7} 30v42`).join(''), 2) + shape('M2 48V36q0-6 6-6h84q6 0 6 6v12z', GOLD)) + [...'일월화수목금토'].map((d, i) => text(d, 9 + i * 13.7, 44, 10, i ? INK : '#C5281C') + text(i + 4, 9 + i * 13.7, 65, 10)).join('') + draw(lines('M4 22v-6h92v6', 4, RED) + lines('M50 16v-7', 4, RED)),
    date: sheet('5월', [...Array(12).keys()].map((i) => text(i + 1, 21 + (i % 4) * 19.5, 54 + Math.floor(i / 4) * 16, 13)).join('') + `<ellipse cx="60" cy="65" rx="10" ry="9.5" fill="none" stroke="${RED}" stroke-width="4"/>`),
    yesterday: days(0),
    today: days(1),
    tomorrow: days(2),

    festival: draw(panel('#23305C') + lines('M3 18q24 16 47 4t47 0', 2.5, '#fff')) + draw([[14, 24, RED], [32, 27, GOLD], [50, 23, GREEN], [68, 19, PINK], [86, 22, BLUE]].map(([x, y, c]) => shape(`M${Number(x) - 6} ${y}h12l-6 12z`, String(c))).join('') + lines('M24 60v-14M12 50l24 20M36 50 12 70M10 60h28', 3.5, GOLD) + lines('M72 54v-10M62 47l20 16M82 47 62 63', 3.5, PINK) + ground(LEAF, 80) + kid(38, 72, 0.4, true, RED, OPEN) + kid(60, 72, 0.4, false, GOLD, OPEN)),
    party: draw(lines('M4 14q24 14 46 2t46 0', 2.5) + [[14, 20, RED], [34, 22, GOLD], [66, 14, GREEN], [86, 16, BLUE]].map(([x, y, c]) => shape(`M${Number(x) - 6} ${y}h12l-6 12z`, String(c))).join('') + kid(20, 54, 0.62, true, BLUE, OPEN) + kid(80, 54, 0.62, false, GREEN, OPEN) + shape('M20 24 30 42H10z', PURPLE) + shape('M80 24 90 42H70z', RED)) + at(cake('9'), 32, 32, 0.36) + draw(box(8, 68, 84, 10, 3, WOOD) + lines('M18 78v16M82 78v16', 6)),
    wedding: draw(lines('M10 94V34Q10 6 50 6t40 28v60', 6, GREEN) + [[10, 60], [12, 32], [28, 12], [50, 6], [72, 12], [88, 32], [90, 60]].map(([x, y]) => oval(x, y, 5.5, 5.5, PINK)).join('') + kid(35, 50, 0.62, false, INK) + kid(65, 50, 0.62, true, '#fff') + shape('M54 38q11-12 22 0l8 34h-8l-4-28H58z', '#fff') + shape('M35 66l6 3-6 3 6-3 6-3v6z', RED) + heart(50, 28, 1)),
    marathon: draw(plain(shape('M3 70h94v24H3z', STEEL)) + lines('M3 70h94M3 94h94') + lines('M8 82h14M40 82h14M74 82h14', 3, '#fff')) + at(P.run, 0, 22, 0.66) + draw(box(60, 6, 36, 26, 3, RED) + lines('M78 32v38', 5)) + text('42', 78, 20, 13, '#fff') + text('km', 78, 29, 9, '#fff'),
    chocolate: draw(`<g transform="rotate(12 50 50)">${box(22, 8, 56, 76, 5, '#7B4A2B')}${[0, 1, 2, 3, 4, 5].map((i) => box(28 + (i % 2) * 23, 13 + Math.floor(i / 2) * 18, 20, 14, 3, '#96613C')).join('')}${shape('M18 58l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6v34H18z', RED)}${lines('M26 74h48', 6, GOLD)}</g>`),

    invite: draw(kid(26, 40, 0.85, true, PINK, OPEN) + limb('M42 78 58 68') + box(56, 46, 40, 30, 3, '#FFF1D6') + shape('M56 47l20 16 20-16', '#FFE0B0') + heart(76, 63, 0.7) + hand(58, 70)) + at(cake('8'), 58, 4, 0.36),
    welcome: draw(box(4, 6, 40, 88, 2, '#A8643A') + shape('M10 12l24 8v70l-24 4z', WOOD) + oval(29, 54, 2.5, 2.5, GOLD) + kid(66, 42, 0.95, false, GREEN, OPEN) + limb('M48 84 38 62M84 84 92 60') + hand(38, 58) + hand(92, 56) + lines('M4 95h92', 4)),
    marry: draw(kid(26, 40, 0.8, false, '#5E77A8') + kid(74, 40, 0.8, true, '#fff') + limb('M40 78 52 72M62 80 54 74') + heart(50, 20, 1.3)) + draw(`<circle cx="50" cy="62" r="9" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="50" cy="62" r="9" fill="none" stroke="${GOLD}" stroke-width="3"/>` + shape('M50 40l7 6-7 8-7-8z', SKY)),
    begin: draw(lines('M4 92h92', 4) + lines('M18 92V8', 6) + shape('M20 10h34l-8 11 8 11H20z', GREEN)) + at(P.run, 34, 30, 0.6),
    finish: draw(lines('M4 92h92', 4) + lines('M10 92V8M90 92V8', 6) + box(10, 8, 80, 18, 2, '#fff') + plain([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => box(10 + i * 8, i % 2 ? 17 : 8, 8, 9, 0, INK)).join('')) + kid(50, 52, 0.68, true, BLUE, OPEN) + limb('M38 74 24 46M62 74 76 46') + lines('M12 82h76', 5, RED)),
    give: draw(kid(22, 38, 0.78, true, GREEN) + kid(80, 38, 0.78, false, BLUE, OPEN) + limb('M34 80 46 72M68 82 62 76')) + at(P.present, 34, 42, 0.36) + draw(lines('M42 30h16', 7) + lines('M42 30h16', 3, RED) + shape('M56 23l11 7-11 7z', RED)),
    hang: draw(lines('M4 10h92', 7) + lines('M4 10h92', 3, WOOD) + lines('M50 12v12', 3)) + at(P.shirt, 20, 32, 0.6) + draw(`<path d="M50 24 24 40h52z" fill="none"/>`),

    earth: EARTH,
    land: draw(panel(SKY) + ground('#B9804F', 52) + shape('M3 52h94v9q-10 8-20 0t-20 0-20 0-20 0-14 2z', GREEN) + lines('M22 78h.1M44 86h.1M64 76h.1M82 86h.1M32 90h.1', 6, '#8A5030') + shape('M50 44V24l18 6-18 6', RED) + lines('M50 54V24', 4)),
    air: draw(lines('M8 34h50q14 0 14-12T60 12q-10 0-10 9', 9) + lines('M8 34h50q14 0 14-12T60 12q-10 0-10 9', 4, '#8FD0FF') + lines('M4 52h74q14 0 14-12T80 30', 9) + lines('M4 52h74q14 0 14-12T80 30', 4, '#8FD0FF') + lines('M14 70h48q12 0 12 11T62 90q-9 0-9-8', 9) + lines('M14 70h48q12 0 12 11T62 90q-9 0-9-8', 4, '#8FD0FF')),
    fire: draw(flame(50, 56, 1.5) + lines('M16 92 84 76M16 76l68 16', 12) + lines('M16 92 84 76M16 76l68 16', 7, WOOD)),
    grass: draw(plain(box(4, 84, 92, 10, 4, '#B9804F')) + grassAt(20, 88, 1.3) + grassAt(52, 88, 1.8) + grassAt(82, 88, 1.3)),
    forest: at(P.tree, 0, 8, 0.52) + at(P.tree, 48, 8, 0.52) + at(P.tree, 22, 2, 0.56) + at(P.tree, -4, 44, 0.52) + at(P.tree, 52, 44, 0.52) + at(P.tree, 22, 42, 0.56),
    field: draw(panel(SKY) + oval(78, 22, 8, 8, GOLD) + shape('M3 50q46-14 94 0v35q0 12-12 12H15Q3 97 3 85z', LEAF) + lines('M50 46 22 96M50 46v50M50 46l28 50M50 46 4 78M50 46l46 32', 3, '#5E9F4C')),
    stone: draw(shape('M10 80q-6-18 10-30 14-16 34-12 24-2 32 18 10 14 2 26-8 8-40 8T10 80z', '#AEB7C6') + lines('M30 52q8-6 18-6M66 60l8 8M40 74h10', 3.5, '#7C879B')),

    energy: draw(box(14, 24, 66, 56, 8, '#fff') + box(80, 42, 10, 20, 3, STEEL) + plain(box(20, 30, 54, 44, 4, LEAF)) + shape('M52 28 30 56h14l-6 22 26-30H48z', GOLD)),
    plastic: draw(shape('M20 30V16h16v14q8 6 8 14v46q0 4-4 4H16q-4 0-4-4V44q0-8 8-14z', '#D6EEFF') + box(18, 6, 20, 11, 3, BLUE) + box(12, 54, 32, 18, 0, GREEN) + shape('M56 48h34l-4 46H60z', '#FFD9BD') + box(52, 40, 42, 9, 3, RED) + lines('M76 40 82 14l10-4', 5) + lines('M76 40 82 14l10-4', 2, '#fff')),
    gas: draw(box(6, 60, 88, 34, 6, STEEL) + oval(24, 80, 6, 6, '#fff') + oval(76, 80, 6, 6, '#fff') + box(26, 52, 48, 9, 3, INK) + [32, 44, 56, 68].map((x) => shape(`M${x} 24q9 14 7 21-2 7-7 7t-7-7q-2-7 7-21z`, '#6BB8F7')).join('')),
    heat: draw(box(8, 56, 84, 36, 6, RED) + lines('M24 64v20M37 64v20M50 64v20M63 64v20M76 64v20', 5, '#FFD9BD') + lines('M26 46q-8-9 0-18t0-18M50 46q-8-9 0-18t0-18M74 46q-8-9 0-18t0-18', 5, '#FF8A3D')),
    wood: draw([[26, 74], [74, 74], [50, 36]].map(([x, y]) => oval(x, y, 21, 20, WOOD) + oval(x, y, 14, 13, '#F2DDB8') + oval(x, y, 6, 6, '#F2DDB8')).join('')),

    save: draw(lines('M8 24h42q14 0 14 14v4', 17) + lines('M8 24h42q14 0 14 14v4', 11, STEEL) + lines('M36 14V8M24 8h24', 7) + lines('M36 14V8M24 8h24', 3, BLUE) + shape('M64 58q8 11 0 15-8-4 0-15z', '#6BB8F7') + oval(28, 74, 19, 19, GREEN) + lines('M19 74l7 7 12-14', 6, '#fff')),
    pick: draw(plain(box(4, 88, 92, 7, 3, LEAF)) + kid(28, 34, 0.8, false, BLUE) + limb('M44 70 64 78') + hand(66, 78) + box(70, 72, 12, 18, 3, '#D6EEFF') + box(73, 66, 6, 6, 1, BLUE) + lines('M76 58V40', 7) + lines('M76 58V40', 3, RED) + shape('M69 44h14l-7-12z', RED)),
    drop: draw(limb('M4 18 40 22') + hand(44, 24) + lines('M52 12v14M58 16v10', 3, '#8A97AD') + lines('M42 40v8M62 40v8', 3.5, '#8A97AD') + lines('M8 94h84', 4)) + at(P.cup, 32, 50, 0.4),
    grow: draw(plain(box(3, 84, 94, 10, 4, '#B9804F')) + lines('M14 84V72M42 84V56M78 84V26', 6) + lines('M14 84V72M42 84V56M78 84V26', 3, GREEN) + shape('M14 72q-9 0-9-8 9 0 9 8 0-8 9-8 0 8-9 8z', LEAF) + shape('M42 58q-13 0-13-11 13 0 13 11 0-11 13-11 0 11-13 11zM42 72q-11 0-11-8 11 0 11 8z', LEAF) + shape('M78 60q-15 0-15-11 15 0 15 11 0-11 15-11 0 11-15 11z', LEAF) + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="78" cy="10" rx="6" ry="8" fill="${PINK}" transform="rotate(${a} 78 20)"/>`).join('') + oval(78, 20, 6, 6, GOLD)),
    burn: draw(shape('M20 94h60L70 78H30z', STEEL) + box(28, 50, 44, 30, 2, '#fff') + lines('M36 60h28M36 68h20', 3, '#9FB1CC') + flame(36, 38, 0.8) + flame(64, 38, 0.8) + flame(50, 34, 1)),
    keep: draw(shape('M50 4q20 10 40 10 2 56-40 82Q8 70 10 14q20 0 40-10z', BLUE) + shape('M50 14q14 7 30 8 0 42-30 62-30-20-30-62 16-1 30-8z', '#fff')) + `<g transform="translate(28 26) scale(.44)">${EARTH}</g>`,
    cover: draw(box(18, 56, 64, 34, 7, STEEL) + lines('M18 66H8M82 66h10', 7) + `<g transform="translate(0 -6)">${shape('M14 50q0-24 36-24t36 24z', RED)}${oval(50, 22, 6, 5, INK)}</g>` + lines('M6 24v14M94 24v14', 7) + lines('M6 24v14M94 24v14', 3, GOLD) + shape('M-1 36h14L6 46zM87 36h14l-7 10z', GOLD)),

    'look-long': draw(girlFace(50, 32, 1.15, shape('M-22 60C-32-10-20-26 0-26s32 16 22 86z', HAIR), FRINGE, PURPLE)),
    'look-short': draw(girlFace(50, 38, 1.2, shape('M-21 12C-26-16-14-26 0-26s26 10 21 38z', '#2B303B'), FRINGE.replace(HAIR, '#2B303B'), GREEN)),
    'look-eyes': draw(kid(50, 44, 1.3, false, RED, 'M-5 11q5 4 10 0', 'M0 0') + oval(38, 45, 8.5, 9.5, '#fff') + oval(62, 45, 8.5, 9.5, '#fff') + oval(39, 46, 4.5, 5.5, INK) + oval(61, 46, 4.5, 5.5, INK) + lines('M40 43v.1M62 43v.1', 3, '#fff')),
    'look-hat': draw(kid(50, 50, 1.2, false, GOLD) + shape('M24 36q0-32 26-32t26 32z', GREEN) + box(16, 32, 68, 9, 4, GREEN) + lines('M26 30h48', 5, '#1E7E3A')),
    'cmp-tall': draw(lines('M4 94h92', 4) + whole(38, 4, true, PINK) + whole(78, 34, false, BLUE) + lines('M8 90V10', 6, RED) + lines('M3 13 8 5l5 8', 5, RED)) + tag('미나', 38, 78) + tag('준', 78, 84),
    'cmp-old': draw(kid(28, 30, 0.9, false, RED) + kid(76, 46, 0.68, true, GREEN)) + tag('준 12살', 28, 82, 46) + tag('미나 9살', 76, 82, 46),
    'cmp-big': at(P.bear, 0, 14, 0.68) + at(P.dog, 64, 62, 0.34),
    'cmp-small': at(P.cat, 38, 26, 0.62) + at(P.bee, 2, 62, 0.28),
    'cmp-fast': draw(lines('M2 48h96M2 96h96', 4) + lines('M4 20h16M2 30h16M6 10h12', 4, '#9FB1CC')) + at(P.car, 36, -4, 0.56) + at(P.bike, 4, 56, 0.4),
    'cmp-long': at(P.bus, 6, -12, 0.84) + at(P.car, 6, 62, 0.36),
  };
}
