// 장소와 길, 취미와 여가 그림이에요 (5~6학년). 가로세로 100 칸 안에 그려요.
// 그림에 영어 간판을 달지 않아요. 답이 보이면 안 돼요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { hand, kid, limb } from './pictures-talk.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#C98A55';
const GLASS = '#BFE3FF';
const GRASS = '#A9DE8C';
const ROAD = '#8D96A8';
const PURPLE = '#7E57C2';
const OPEN = 'M-6 7q6 0 12 0-1 9-6 9t-6-9z';

const ground = lines('M4 92h92', 4);
const panel = (fill: string) => box(3, 3, 94, 94, 12, fill);
const note = (x: number, y: number, c = PURPLE) => lines(`M${x + 4} ${y}v-14l9-3v14`, 3) + oval(x, y, 4.5, 3.5, c) + oval(x + 9, y - 3, 4.5, 3.5, c);
const arrow = (d: string, head: string, color = RED) => lines(d, 11, '#fff') + lines(d, 6.5, color) + `<path d="${head}" fill="${color}" stroke="#fff" stroke-width="2"/>`;

const BANK = shape('M6 40 50 12l44 28z', '#E8EDF5') + box(12, 40, 76, 8, 0, '#fff') + box(14, 48, 72, 36, 0, '#D5DCE8') + [18, 34, 58, 74].map((x) => box(x, 48, 8, 36, 1, '#fff')).join('') + box(8, 84, 84, 9, 1, '#fff') + oval(50, 30, 8, 8, GOLD) + lines('M50 26v8', 3);
const HOSPITAL = box(26, 14, 48, 78, 2, '#fff') + box(6, 44, 88, 48, 2, '#fff') + box(38, 20, 24, 24, 5, BLUE) + lines('M50 25v14M43 32h14', 6, '#fff') + [13, 76].map((x) => box(x, 52, 11, 10, 1, GLASS) + box(x, 70, 11, 10, 1, GLASS)).join('') + box(34, 52, 9, 10, 1, GLASS) + box(57, 52, 9, 10, 1, GLASS) + box(38, 70, 24, 22, 0, GLASS) + lines('M50 70v22');
const RESTAURANT = box(10, 34, 80, 58, 2, '#FFE9CC') + shape('M6 34 14 18h72l8 16z', RED) + oval(50, 24, 17, 15, '#fff') + lines('M44 16v5q0 4 2.5 4v8M49 16v5q0 4-2.5 4', 2.5) + lines('M56 33V16q-4 4-3 10h3', 2.5) + box(18, 46, 28, 24, 1, GLASS) + box(58, 50, 22, 42, 1, WOOD) + oval(75, 72, 2, 2, GOLD) + lines('M22 70h20', 4) + box(22, 76, 20, 4, 1, WOOD) + lines('M32 80v12', 4);
const CHURCH = box(36, 44, 54, 48, 1, '#fff') + shape('M32 46 63 26l31 20z', '#7A8CB0') + box(14, 38, 26, 54, 1, '#fff') + shape('M10 40 27 16l17 24z', '#7A8CB0') + lines('M27 16V3M22 8h10', 4) + shape('M21 92V78q6-8 12 0v14z', WOOD) + oval(27, 52, 5, 5, GOLD) + [50, 66, 80].map((x) => shape(`M${x - 4} 76V62q4-6 8 0v14z`, GLASS)).join('');
const OFFICE = box(20, 6, 60, 86, 2, '#5E77A8') + [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => box(26 + c * 17, 13 + r * 15, 13, 10, 1, (r + c) % 3 ? GLASS : '#FFE27A'))).join('') + box(38, 74, 24, 18, 0, GLASS) + lines('M50 74v18') + box(66, 72, 26, 19, 3, '#A8643A') + lines('M74 72v-5h10v5', 3) + lines('M66 80h26', 2.5) + oval(79, 80, 2, 2, GOLD);
const LIBRARY = box(8, 30, 84, 62, 2, '#F6E3B8') + shape('M4 32 14 16h72l10 16z', '#8A5030') + shape('M50 14q-10-7-20-3v17q10-4 20 3 10-7 20-3V11q-10-4-20 3z', '#fff') + lines('M50 14v17', 2.5) + box(40, 60, 20, 32, 1, WOOD) + [14, 66].map((x) => box(x, 44, 20, 32, 1, '#7A4A2B') + [RED, BLUE, GOLD, GREEN].map((c, i) => box(x + 2 + i * 4, 47, 4, 11, 0, c) + box(x + 2 + i * 4, 62, 4, 11, 0, [GOLD, GREEN, RED, '#fff'][i])).join('')).join('');
const PARK = panel('#CFE8FF') + shape('M3 62q46-10 94 0v23q0 12-12 12H15Q3 97 3 85z', GRASS) + lines('M24 74V54', 6) + shape('M24 58a15 16 0 1 1 1 0z', GREEN) + lines('M44 84V34M58 84V34M44 46h14M44 58h14M44 70h14', 3.5, INK) + lines('M58 36q10 4 16 24 6 20 18 22', 9) + lines('M58 36q10 4 16 24 6 20 18 22', 4.5, RED) + lines('M10 82h24M10 76h24M13 82v8M31 82v8', 4, '#8A5030');

/** 이미 있는 낱말 그림(P)을 작게 넣기도 해요 */
export function town(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  const small = (inner: string, x: number, y: number, k: number) => at(draw(inner), x, y, k);
  const crate = (x: number, y: number) => box(x, y, 34, 34, 3, WOOD) + lines(`M${x} ${y + 11}h34M${x} ${y + 23}h34`, 2.5);
  const dot = (x: number, y: number, r = 11) => oval(x, y, r, r, RED) + lines(`M${x - r * 0.5} ${y - r * 0.3}q${r * 0.2}-${r * 0.3} ${r * 0.5}-${r * 0.35}`, 3, '#fff');
  const steps = shape('M6 92V80h18V66h18V52h18V38h18V24h16v68z', '#C6CEDB');
  /** 위에서 내려다본 갈림길. 길은 아래에서 위로 가요 */
  const cross = panel(GRASS) + plain(box(41, 4.5, 18, 91, 0, ROAD) + box(4.5, 41, 91, 18, 0, ROAD)) + lines('M50 90v-6M50 14V8M10 50h6M84 50h6', 2.5, '#fff') + box(3, 3, 94, 94, 12, 'none');
  const me = oval(50, 88, 5.5, 5.5, BLUE);
  /** 뒤에서 본 아이. 팔로 왼쪽이나 오른쪽을 가리켜요 */
  const back = (side: number) => limb(`M${50 + side * 6} 72 ${50 + side * 24} 62`) + hand(50 + side * 26, 61) + shape('M36 96q0-32 14-32t14 32z', BLUE) + oval(50, 50, 13, 14, '#5C3520');
  const signpost = (left: boolean) => lines('M50 50v44', 8) + lines('M50 50v44', 3.5, '#C6CEDB') + lines('M34 94h32', 4) + shape(left ? 'M4 32 30 8h64v48H30z' : 'M96 32 70 8H6v48h64z', BLUE) + lines(left ? 'M82 32H28M42 19 28 32l14 13' : 'M18 32h54M58 19l14 13-14 13', 8, '#fff');

  const MARKET = draw(lines('M10 34v58M90 34v58', 5) + shape('M4 36 14 12h72l10 24z', '#fff') + shape('M14 12h15l-6 24H4zM43 12h14v24H42zM71 12h15l10 24H77z', GREEN) + box(8, 58, 84, 30, 2, WOOD) + lines('M36 58v30M64 58v30')) +
      [[10, 46], [22, 46], [16, 38]].map(([x, y]) => at(P.apple, x, y, 0.15)).join('') + [[38, 43], [47, 43]].map(([x, y]) => at(P.carrot, x, y, 0.18)).join('') + at(P.fish, 65, 41, 0.22) + draw(lines('M4 92h92', 4));

  return {
    bank: draw(BANK), hospital: draw(HOSPITAL), restaurant: draw(RESTAURANT), church: draw(CHURCH), office: draw(OFFICE), park: draw(PARK),
    market: MARKET,
    farm: draw(panel('#CFE8FF') + shape('M3 60q46-10 94 0v25q0 12-12 12H15Q3 97 3 85z', GRASS) + box(12, 36, 40, 34, 1, RED) + shape('M8 38 18 20h28l10 18z', '#A82E22') + box(24, 48, 16, 22, 0, '#fff') + lines('M24 48l16 22M40 48 24 70', 2.5) + lines('M10 84q20-6 40 0t38-2M12 91q20-5 38 0', 3.5, '#8A5030')) + at(P.cow, 58, 42, 0.36),
    street: draw(panel('#CFE8FF') + shape('M3 70h94v15q0 12-12 12H15Q3 97 3 85z', ROAD) + lines('M12 84h12M34 84h12M56 84h12M78 84h10', 3.5, '#fff') + box(8, 26, 24, 44, 1, '#FFE27A') + box(32, 36, 26, 34, 1, '#F28BB8') + box(58, 20, 22, 50, 1, '#8CD49E') + [12, 22].map((x) => box(x, 33, 6, 8, 0, '#fff')).join('') + [62, 71].map((x) => box(x, 28, 6, 8, 0, '#fff') + box(x, 42, 6, 8, 0, '#fff')).join('') + box(15, 52, 10, 18, 0, WOOD) + box(39, 50, 12, 20, 0, WOOD) + box(64, 56, 10, 14, 0, WOOD) + lines('M89 70V36q0-8-8-8', 4) + oval(80, 30, 5, 4, GOLD)),
    corner: draw(panel(GRASS) + plain(shape('M56 95.5V56h39.5V30H42q-12 0-12 12v53.5z', ROAD)) + lines('M43 90v-8M43 72v-8M46 45q-3 2-3 7M58 43h8M76 43h8', 3, '#fff') + box(64, 64, 26, 26, 2, '#FFE9CC') + shape('M61 66 77 52l16 14z', BLUE) + box(3, 3, 94, 94, 12, 'none') + oval(42, 42, 19, 19, 'none') + lines('M42 23a19 19 0 1 0 .1 0', 5, RED)),
    city: draw(panel('#CFE8FF') + box(10, 44, 20, 46, 1, '#5E77A8') + box(28, 22, 20, 68, 1, BLUE) + box(46, 50, 18, 40, 1, GOLD) + box(62, 14, 18, 76, 1, '#33466F') + box(78, 40, 13, 50, 1, RED) + lines('M71 14V7', 3) +
      plain([[14, 50], [21, 50], [14, 60], [21, 60], [33, 30], [40, 30], [33, 42], [40, 42], [33, 54], [40, 54], [50, 57], [57, 57], [50, 68], [57, 68], [66, 22], [73, 22], [66, 34], [73, 34], [66, 46], [73, 46], [66, 58], [73, 58], [82, 48], [82, 60]].map(([x, y]) => box(x, y, 4, 6, 0, '#fff')).join('')) + lines('M4 90h92', 4)),
    left: draw(signpost(true)), right: draw(signpost(false)),
    up: draw(steps + arrow('M12 62 52 22', 'M62 12 58 32 42 16z')), down: draw(steps + arrow('M60 14 20 54', 'M10 64l4-20 16 16z')),
    near: at(P.house, 32, 18, 0.66) + draw(ground + kid(21, 58, 0.72, true, RED) + lines('M10 90h18', 6, INK) + arrow('M14 26h10', 'M36 26 23 17v18z', GREEN)),
    front: draw(ground + box(28, 34, 48, 48, 3, WOOD) + lines('M28 50h48M28 66h48', 2.5) + dot(44, 78, 15)),
    behind: draw(ground + dot(70, 42, 17) + box(18, 44, 48, 48, 3, WOOD) + lines('M18 60h48M18 76h48', 2.5)),
    between: draw(ground + crate(3, 58) + crate(63, 58) + dot(50, 80, 11.5)),

    movie: draw(box(3, 6, 94, 60, 4, '#23305C') + box(10, 12, 80, 46, 1, '#fff')) + at(P.lion, 30, 14, 0.42) + draw([20, 50, 80].map((x) => shape(`M${x - 14} 97V84q0-8 8-8h12q8 0 8 8v13z`, RED) + oval(x, 72, 9, 10, '#5C3520')).join('')),
    hike: draw(panel('#CFE8FF') + shape('M3 82 40 34l16 18 14-16 27 34v15q0 12-12 12H15Q3 97 3 85z', '#8DBB7A') + shape('M33 43l7-9 8 9-5 4-4-3z', '#fff') + shape('M3 88 97 62v23q0 12-12 12H15Q3 97 3 88z', GRASS)) + at(P.walk, 10, 34, 0.5) + at(P.walk.replaceAll(GREEN, RED), 50, 24, 0.5) + draw(box(24, 48, 9, 13, 3, GOLD) + box(64, 38, 9, 13, 3, BLUE)),
    camp: draw(panel('#23305C') + shape('M3 70q46-8 94 0v15q0 12-12 12H15Q3 97 3 85z', '#4F7A4A') + lines('M18 18v.1M44 12v.1M62 24v.1', 5, '#fff') + shape('M84 12a11 11 0 1 0 7 18 10 10 0 0 1-7-18z', '#FFE27A')) + at(P.tent, 6, 26, 0.56) + draw(lines('M64 88l22-8M64 80l22 8', 6, '#8A5030') + shape('M75 54q14 14 9 22-9 8-18 0-4-8 3-12 0 4 3 5 0-9 3-15z', '#FF6B3D') + shape('M75 68q6 6 3 10-3 3-6 0-2-4 3-10z', GOLD)),
    song: draw(box(14, 14, 58, 78, 3, '#fff') + [30, 36, 42, 48, 60, 66, 72, 78].map((y) => lines(`M22 ${y}h42`, 1.8, '#9FB1CC')).join('') + note(30, 44) + note(48, 38, RED) + note(28, 76, BLUE) + note(48, 72, GREEN) + `<g transform="rotate(30 80 50)">${box(75, 46, 11, 40, 4, INK) + oval(80.5, 38, 11, 12, '#C6CEDB')}</g>` + lines('M80 34l10 8M78 42l8 6', 2)),
    ticket: draw(`<g transform="rotate(-14 50 50)">${shape('M8 28h84v14a8 8 0 0 0 0 16v14H8V58a8 8 0 0 0 0-16z', GOLD) + `<path d="M68 30v40" stroke-dasharray="4 6" fill="none"/>` + shape('M38 36l4.5 9 10 1.5-7 7 1.5 10-9-5-9 5 1.5-10-7-7 10-1.5z', RED) + lines('M78 40v20', 4)}</g>`),
    toy: at(P.car, 38, 48, 0.58) + draw(shape('M10 44q-6 0-6-6t7-6q3-18 17-18t17 18q7 0 7 6t-6 6z', WOOD) + oval(14, 17, 7, 7, WOOD) + oval(42, 17, 7, 7, WOOD) + oval(28, 32, 19, 17, WOOD) + oval(28, 38, 8, 6, '#FFE9CC') + shape('M12 86q0-34 16-36t16 36z', WOOD) + oval(28, 70, 9, 11, '#FFE9CC') + oval(15, 88, 8, 6, WOOD) + oval(41, 88, 8, 6, WOOD) + lines('M21 29v.1M35 29v.1', 5) + lines('M25 38q3 3 6 0')),
    story: draw(shape('M50 84Q30 70 6 76V42q24-6 44 8 20-14 44-8v34Q70 70 50 84z', '#fff') + lines('M50 50v34') + lines('M14 54q14-3 26 4M14 64q14-3 26 4M60 58q12-7 26-4M60 68q12-7 26-4', 3, '#9FB1CC') + shape('M34 38V20h6v5h6v-5h8v5h6v-5h6v18q-16 2-16 8-2-6-16-8z', '#F28BB8') + shape('M46 38v-6q4-4 8 0v7l-4 3z', WOOD) + lines('M20 26l3-3M18 14v.1M80 26l-3-3M82 14v.1M66 8v.1M34 8v.1', 5, GOLD)),
    comic: draw(box(12, 6, 76, 88, 3, '#fff') + box(18, 12, 38, 34, 1, '#FFE27A') + box(60, 12, 22, 34, 1, GLASS) + box(18, 50, 64, 38, 1, '#F7B0A6') + kid(34, 30, 0.42, false, BLUE, OPEN) + shape('M71 18l3 7 8-1-6 6 5 7-8-2-4 7-1-9-7-3 7-3z', RED) + shape('M50 53l5 7 9-5-1 9 13 1-10 6 7 8-12-2-5 9-6-8-11 5 2-9-12-3 11-5-6-8 12 2z', GOLD) + lines('M46 70h18', 5, RED)),
    team: draw([[20, 40, RED], [80, 40, RED]].map(([x, y, c]) => kid(x as number, y as number, 0.72, x === 20, c as string)).join('') + kid(50, 34, 0.82, false, RED, OPEN) + plain([20, 80].map((x) => box(x - 2.5, 61, 5, 9, 1, '#fff')).join('') + box(47, 58, 6, 11, 1, '#fff'))) + at(P.ball, 35, 66, 0.31),
    show: draw(box(4, 6, 92, 80, 2, '#FFE9A8') + kid(50, 44, 0.8, true, PURPLE, OPEN) + limb('M36 74 26 54M64 74l10-20') + shape('M4 6h22q2 44-14 80H4zM96 6H74q-2 44 14 80h8z', RED) + shape('M4 6h92v10q-8 8-15 0-8 8-15 0-8 8-16 0-8 8-16 0-7 8-15 0-7 8-15 0z', '#C5281C') + box(2, 82, 96, 12, 2, WOOD)),
    race: draw(panel('#F2A07B') + lines('M3 58h94M3 78h94', 3, '#fff') + box(3, 3, 94, 94, 12, 'none') + [0, 1, 2, 3].flatMap((r) => [0, 1].map((c) => plain(box(80 + c * 6, 12 + r * 20 + c * 10, 6, 10, 0, INK)))).join('') + lines('M80 12v80M92 12v80', 2.5)) + at(P.run, 30, 6, 0.5) + at(P.run.replaceAll(GREEN, GOLD), 6, 44, 0.5),
    weekend: draw(box(6, 14, 88, 78, 5, '#fff') + shape('M6 34V19q0-5 5-5h78q5 0 5 5v15z', RED) + lines('M26 8v12M74 8v12', 6) + [0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((c) => plain(box(12 + c * 11, 42 + r * 16, 8, 10, 1, '#D5DCE8')))).join('') + box(65, 37, 26, 51, 4, '#FFE27A') + [0, 1, 2].map((r) => plain(box(68, 42 + r * 16, 8, 10, 1, BLUE) + box(80, 42 + r * 16, 8, 10, 1, RED))).join('')),
    hobby: draw(kid(50, 56, 0.95, true, GREEN) + [[17, 20], [50, 15], [83, 20]].map(([x, y]) => oval(x, y, 15, 14, '#fff')).join('') + lines('M26 38l4 4M50 32v2M74 38l-4 4', 4)) + at(P.guitar, 8, 11, 0.18) + at(P.ball, 41, 6, 0.18) + at(P.brush, 74, 11, 0.18),
    paint: draw(lines('M22 94 32 60M78 94 68 60M50 60v34', 5, '#8A5030') + box(14, 10, 72, 56, 2, '#fff') + plain(shape('M16 48q18-14 34-4t34-4v24H16z', GREEN) + oval(30, 26, 8, 8, GOLD)) + shape('M52 34q8-10 20-6 4 8-6 12t-14-6z', BLUE)) + at(P.brush, 44, 30, 0.5) + draw(shape('M98 78 84 66l-8-14q0-8 8-8l14 6z', SKIN)),
    collect: draw(box(8, 40, 84, 50, 4, WOOD) + [0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => box(14 + c * 18.5, 46 + r * 20, 16, 17, 1, '#FFF1D6'))).join('') + [[22, 54, RED], [40.5, 54, BLUE], [59, 54, GOLD], [77.5, 54, PURPLE], [22, 74, GREEN], [40.5, 74, '#F28BB8']].map(([x, y, c]) => oval(x as number, y as number, 5.5, 5.5, c as string)).join('') + shape('M98 6 78 14l-14 2q-6 4 0 8l12 2 22-4z', SKIN) + oval(62, 28, 6, 6, '#8FD0FF') + lines('M59 36v12', 3, '#5E77A8')),
    build: draw(ground + [[10, 74], [30, 74], [50, 74], [20, 56], [40, 56], [30, 38]].map(([x, y], i) => box(x, y, 20, 18, 2, [RED, BLUE, GOLD, GREEN, PURPLE, '#FF8A3D'][i])).join('') + shape('M98 16 82 18l-22-2q-7 3 0 8l12 2-10 6q2 6 9 4l27-8z', SKIN) + box(40, 14, 20, 18, 2, '#F28BB8')),
    win: draw(shape('M28 12h44v20q0 22-22 24-22-2-22-24z', GOLD) + lines('M28 18H14q0 18 16 20M72 18h14q0 18-16 20', 5, '#E0A800') + lines('M50 56v16', 8) + lines('M50 56v16', 4, GOLD) + box(32, 72, 36, 10, 2, WOOD) + box(26, 82, 48, 11, 2, '#8A5030') + shape('M50 20l3.5 7 8 1-6 5.5 1.5 8-7-4-7 4 1.5-8-6-5.5 8-1z', '#fff') + lines('M12 52l4 4M88 52l-4 4M8 8l3 3M92 8l-3 3', 5, RED)),
    join: draw([24, 50, 76].map((x, i) => kid(x, 26 + (i === 1 ? -4 : 0), 0.52, i !== 1, [BLUE, GOLD, GREEN][i])).join('') + limb('M50 96 50 74') + hand(50, 72) + limb('M10 92 40 74M90 92 60 74') + hand(42, 72) + hand(58, 72) + lines('M50 60v-6M36 62l-4-4M64 62l4-4', 3.5, '#E0A800')),
    hit: draw(limb('M22 60 48 56') + kid(24, 34, 0.9, false, BLUE, OPEN) + `<g transform="rotate(38 54 54)">${shape('M50 60h7L60 8q-7-7-13 0z', WOOD)}</g>` + hand(50, 57) + oval(86, 34, 9, 9, '#fff') + lines('M81 29q4 5 1 11M91 29q-4 5-1 11', 2, RED) + lines('M72 20l3 5M70 34h5M72 48l3-5', 4, '#E0A800')),

    'way-straight': draw(cross) + at(P.school, 36, 2, 0.28) + draw(me + arrow('M50 80V42', 'M50 30l-9 14h18z')),
    'way-left': draw(cross) + small(BANK, 6, 8, 0.3) + draw(me + arrow('M50 80V50H34', 'M20 50l14-9v18z')),
    'way-right': draw(cross) + small(PARK, 64, 7, 0.3) + draw(me + arrow('M50 80V50H66', 'M80 50l-14-9v18z')),
    'way-cross': at(P.cross, 0, 34, 0.62) + small(HOSPITAL, 52, 4, 0.46) + draw(arrow('M50 74h22', 'M88 74 73 65v18z')),
    'on-left': at(P.zoo, 0, 4, 0.44) + draw(back(-1) + lines('M4 96h92', 4)), 'on-right': at(MARKET, 55, 4, 0.44) + draw(back(1) + lines('M4 96h92', 4)),
    'next-to': small(LIBRARY, 1, 38, 0.48) + at(P.school, 51, 38, 0.48) + draw(lines('M4 84h92', 4) + arrow('M25 10v14', 'M25 36l-8-13h16z')),
    'behind-it': small(HOSPITAL, 34, 6, 0.62) + small(CHURCH, 6, 40, 0.54) + draw(lines('M4 91h92', 4) + arrow('M92 8 88 14', 'M82 24l1-15 11 8z')),
    'in-middle': small(BANK, 1, 44, 0.32) + small(RESTAURANT, 34, 44, 0.32) + small(OFFICE, 67, 44, 0.32) + draw(lines('M2 74h96', 4) + arrow('M50 14v14', 'M50 40l-8-13h16z')),
    'now-soccer': draw(panel('#CFE8FF') + shape('M3 74h94v11q0 12-12 12H15Q3 97 3 85z', GRASS)) + at(P.run, 4, 22, 0.56) + `<g transform="translate(96 22) scale(-.56 .56)">${P.run.replaceAll(GREEN, GOLD)}</g>` + at(P.ball, 41, 68, 0.2),
    'now-sing': draw(kid(27, 48, 0.95, true, RED, OPEN) + kid(73, 48, 0.95, false, BLUE, OPEN) + box(34, 74, 32, 20, 2, '#fff') + lines('M50 74v20M39 81h7M39 87h7M54 81h7M54 87h7', 2, '#9FB1CC') + note(46, 22) + note(10, 20, RED) + note(80, 20, GREEN)),
    'now-paint': draw(kid(28, 42, 0.95, true, PURPLE) + box(56, 14, 38, 48, 2, '#fff') + lines('M60 62l-6 30M90 62l6 30', 5, '#8A5030') + plain(shape('M58 50q18-12 34 0v10H58z', GREEN) + oval(83, 24, 5, 5, GOLD)) + limb('M44 78 58 56') + lines('M56 60 68 38', 5, WOOD) + oval(69, 36, 3.5, 5, RED) + hand(59, 54)),
  };
}
