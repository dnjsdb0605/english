// 운동과 놀이, 집, 기분과 상태, 탈것 그림이에요. 가로세로 100 칸 안에 그려요.
import { box, draw, eyes, INK, lines, oval, plain, shape, SKIN, turn } from './pictures-draw.ts';

const HAIR = '#5C3520';
const BLUE = '#4C8BF5';
const RED = '#EA4335';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#A8643A';
const STEEL = '#C6CEDB';
const PURPLE = '#7E57C2';

const limb = (d: string, color: string) => lines(d, 13) + lines(d, 7.5, color);
const trunk = (d: string, color: string) => lines(d, 23) + lines(d, 17, color);
const head = (x: number, y: number, look = 1) =>
  oval(x, y, 11, 11.5, SKIN) + shape(`M${x - 11} ${y}C${x - 14} ${y - 12} ${x - 6} ${y - 14} ${x} ${y - 14}s14 2 11 14q-7-1-10-6-5 5-12 6z`, HAIR) + eyes(x - 3 + look * 2, x + 4 + look * 2, y + 3).replace('"7"', '"4"');
/** 움직이는 사람: 다리, 몸, 팔, 얼굴 */
const body = (at: [number, number], torso: string, arms: string, legs: string, shirt = RED, look = 1) =>
  limb(legs, '#2F4B8F') + trunk(torso, shirt) + limb(arms, SKIN) + head(at[0], at[1], look);
const ground = (y = 93) => lines(`M8 ${y}h84`, 4);
const speed = (d: string) => lines(d, 4, '#8894A8');
const spark = (x: number, y: number, r = 7) => shape(`M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z`, GOLD);
const drop = (x: number, y: number, k = 1) => shape(`M${x} ${y}q${7 * k} ${9 * k} 0 ${13 * k}q${-7 * k} ${-4 * k} 0 ${-13 * k}z`, '#6BB8F7');
const heart = (x: number, y: number, k: number) => shape(`M${x} ${y + 8 * k}C${x - 18 * k} ${y - 4 * k} ${x - 8 * k} ${y - 15 * k} ${x} ${y - 5 * k}c${8 * k} ${-10 * k} ${18 * k} ${1 * k} 0 ${13 * k}z`, RED);

/** 크게 그린 얼굴 */
const face = (inner: string, extra = '', skin = SKIN) =>
  draw(oval(50, 56, 34, 35, skin) + shape('M16 56C10 26 28 12 50 12s40 14 34 44c-6-4-9-11-11-18-14 7-32 7-46 0-2 7-5 14-11 18z', HAIR) + inner + extra);
const blush = plain(oval(28, 67, 5, 3.5, '#FF9C94') + oval(72, 67, 5, 3.5, '#FF9C94'));
const dotEyes = lines('M38 57v.1M62 57v.1', 8);

/** 옆에서 본 자동차 */
const auto = (color: string, extra = '') =>
  shape('M6 66q0-14 12-16l10-2 10-16q3-4 8-4h20q5 0 8 4l10 16q10 2 10 10v10q0 4-4 4H10q-4 0-4-6z', color) + shape('M34 48l7-12q1-2 4-2h5v14zM56 34h9q3 0 5 3l7 11H56z', '#CDE8FF') + wheel(26, 73) + wheel(73, 73) + oval(90, 58, 2.5, 3.5, GOLD) + lines('M53 56h7') + extra;
function wheel(x: number, y: number, r = 11) {
  return oval(x, y, r, r, '#3B4658') + oval(x, y, r * 0.42, r * 0.42, '#E3E7EE');
}
const window4 = (x: number, y: number, w = 14, h = 14) => box(x, y, w, h, 1, '#9CCBFF') + lines(`M${x + w / 2} ${y}v${h}`, 2);
const racket = (color: string) => turn(35, lines('M50 62v30', 9) + lines('M50 62v30', 4, WOOD) + oval(50, 34, 21, 27, '#fff') + lines('M38 14v40M46 8v52M54 8v52M62 14v40M30 26h40M29 35h42M31 44h38', 1.3, '#8894A8') + `<ellipse cx="50" cy="34" rx="21" ry="27" fill="none" stroke-width="8"/><ellipse cx="50" cy="34" rx="21" ry="27" fill="none" stroke="${color}" stroke-width="3.5"/>`);
const teddy = (fur: string, extra: string) =>
  draw(oval(30, 20, 10, 10, fur) + oval(70, 20, 10, 10, fur) + oval(22, 64, 9, 13, fur) + oval(78, 64, 9, 13, fur) + oval(34, 88, 12, 8, fur) + oval(66, 88, 12, 8, fur) + oval(50, 70, 25, 23, fur) + oval(50, 34, 27, 24, fur) + oval(50, 42, 11, 8, '#FFF1DC') + lines('M50 38v.1', 7) + lines('M45 45q5 4 10 0') + extra);
const thumb = (color: string) =>
  box(8, 46, 20, 42, 5, color) + shape('M28 50l14-18q3-6 2-16 0-8 8-8 10 1 10 15 0 9-4 17h24q9 0 9 9 0 5-4 8 5 3 4 9-1 5-5 7 3 3 1 8-1 4-5 5 1 8-9 8H48q-10 0-20-6z', SKIN) + lines('M70 57h15M70 72h15M68 84h12', 2.5);

export const LIFE: Record<string, string> = {
  // 운동과 놀이
  soccer: draw(shape('M10 78V22h80v56', '#EAF7EC') + lines('M10 34h80M10 46h80M10 58h80M10 70h80M22 22v56M34 22v56M46 22v56M58 22v56M70 22v56M82 22v56', 1.5, '#9FB0C6') + lines('M10 82V22h80v60', 9) + lines('M10 82V22h80v60', 4, '#fff') + lines('M3 92h94', 4, GREEN) + oval(50, 74, 18, 18, '#fff') + shape('M50 66l8 6-3 9H45l-3-9z', INK) + lines('M50 66v-9M58 72l9-4M55 81l6 8M45 81l-6 8M42 72l-9-4', 2.5)),
  baseball: draw(turn(40, shape('M44 4q6-4 12 0l3 46q0 10-4 20v18h-10V70q-4-10-4-20z', '#E2B07A') + lines('M45 78h10M45 88h10', 5)) + oval(68, 66, 24, 24, '#fff') + lines('M53 48q12 18 0 36M83 48q-12 18 0 36', 2.5, RED) + lines('M55 54l6-2M58 62l6-1M58 71l6 1M55 79l6 2M81 54l-6-2M78 62l-6-1M78 71l-6 1M81 79l-6 2', 2.5, RED)),
  basketball: draw(oval(50, 50, 41, 41, '#F28A2E') + lines('M50 9v82M9 50h82M21 21q26 29 0 58M79 21q-26 29 0 58', 3.5)),
  tennis: draw(racket(BLUE) + oval(76, 74, 15, 15, '#D8EC4A') + lines('M65 65q12 6 9 23M86 63q-9 5-1 20', 2.5, '#fff')),
  badminton: draw(racket(RED) + turn(-25, shape('M64 66l-8 22q14 7 28 0l-8-22z', '#fff') + lines('M67 68l-4 21M73 68l4 21M70 68v23M60 78h20', 2) + shape('M62 66q0-10 8-10t8 10z', GOLD))),
  swim: draw(plain(box(4, 56, 92, 38, 10, '#7CC4F5')) + limb('M46 56 78 60', RED) + limb('M44 52 26 34 12 50', SKIN) + oval(54, 44, 12, 12, SKIN) + shape('M42 42q2-14 14-13 11 1 10 14-12-4-24-1z', BLUE) + lines('M50 47v.1M58 47v.1', 4.5) + lines('M4 60q8-9 16 0t15 0 15 0 15 0 15 0 16 0', 5, '#2F86D6') + lines('M12 76q7-7 14 0t14 0 14 0 14 0 14 0M22 88q7-7 14 0t14 0 14 0 14 0', 3.5, '#fff')),
  jump: draw(body([50, 20], 'M50 38v14', 'M40 36 22 20M60 36l18-16', 'M46 60 28 58 30 74M54 60l18-2-2 16', GOLD, 0) + ground() + speed('M34 88v-6M50 88v-14M66 88v-6')),
  dance: draw(body([46, 20], 'M48 38 52 54', 'M40 36 22 44 14 26M58 36l18-6 6-18', 'M48 62 38 90M56 62l22 4-4 20', '#E86AA6') + lines('M86 54V38l9-3v15', 3.5) + oval(82, 55, 4.5, 3.5, INK) + oval(91, 51, 4.5, 3.5, INK) + lines('M12 66V52', 3.5) + oval(8, 67, 4.5, 3.5, INK) + lines('M12 52q7 1 7 7', 3.5)),
  skate: draw(plain(shape('M2 84h96v12H2z', '#CDEBFF')) + body([60, 20], 'M56 36 46 52', 'M50 38 30 32 18 40M62 40l18 4', 'M44 60 56 78M42 58 18 66', BLUE) + lines('M48 86h20M10 74l14-5', 4.5, '#6B778C') + lines('M2 88h96', 3, '#8FBFE8')),
  ski: draw(plain(shape('M2 62 98 90v8H2z', '#DCEBFA')) + lines('M2 62l96 28', 3, '#9DB9D8') + body([52, 18], 'M48 34 44 50', 'M54 38 70 44', 'M44 58 58 66 50 78', GREEN) + lines('M18 66l64 19 7-2', 6, RED) + lines('M70 36 62 74', 3.5, '#6B778C') + lines('M14 26v.1M80 14v.1M26 44v.1M88 50v.1M28 12v.1', 6, '#8FBFE8')),
  catch: draw(body([40, 22], 'M40 40v16', 'M48 42 66 30M34 42 24 56', 'M36 64 28 90M46 64l10 26', RED) + shape('M60 34q-4-18 10-20t18 8q2 16-12 20-12 0-16-8z', '#B0743F') + oval(76, 25, 8, 8, '#fff') + ground() + speed('M94 6l-7 7M98 16l-7 5')),
  climb: draw(shape('M56 98 50 74l10-18-8-20 12-18 34-14v94z', '#A79B8E') + lines('M66 40l12 6M64 74l14-6M84 24l8 6', 3, '#7D7266') + body([32, 28], 'M34 44 36 58', 'M40 42 58 28M40 48l18 4', 'M36 66 54 74M34 64 24 80 36 92', PURPLE)),
  piano: draw(box(6, 22, 88, 56, 5, '#3B2A20') + box(12, 46, 76, 32, 1, '#fff') + lines('M23 46v32M34 46v32M45 46v32M56 46v32M67 46v32M78 46v32', 2.5) + [19.5, 30.5, 52.5, 63.5, 74.5].map((x) => box(x, 46, 7, 19, 1, INK)).join('') + box(34, 28, 32, 11, 1, '#fff') + lines('M39 34h22', 2)),

  // 집과 방
  house: draw(box(66, 14, 12, 22, 1, '#C96A4A') + box(16, 44, 68, 48, 1, '#FFE9C9') + shape('M50 10 94 48H6z', RED) + box(42, 62, 18, 30, 2, WOOD) + oval(55, 78, 1.5, 1.5, GOLD) + window4(22, 56) + window4(66, 56) + ground()),
  apartment: draw(box(22, 8, 56, 84, 2, '#F0C9A0') + [16, 34, 52].flatMap((y) => [28, 43, 58].map((x) => window4(x, y, 13, 11))).join('') + box(42, 72, 16, 20, 1, WOOD) + ground()),
  room: draw(shape('M6 12h88v76H6z', '#FFF1D6') + shape('M6 88l16-20h56l16 20z', '#D9A56E') + lines('M22 68V24M78 68V24M6 12l16 12h56l16-12') + window4(40, 32, 22, 18) + box(26, 56, 30, 14, 3, BLUE) + box(24, 50, 6, 22, 2, WOOD) + box(29, 53, 10, 7, 2, '#fff') + lines('M68 72V48', 4) + shape('M61 48l3-11h8l3 11z', GOLD) + shape('M6 12h88v76H6z', 'none')),
  kitchen: draw(box(6, 8, 88, 82, 2, '#EAF4FF') + box(8, 54, 84, 36, 1, '#fff') + box(8, 50, 84, 7, 1, '#B98A5E') + box(14, 62, 36, 24, 2, STEEL) + box(20, 70, 24, 12, 1, '#55627A') + lines('M20 66v.1M27 66v.1M34 66v.1', 4) + lines('M71 57v33M66 72v5M76 72v5') + box(18, 32, 24, 18, 3, RED) + lines('M12 38h6M42 38h6M18 32h24M30 28v3', 4) + lines('M24 24q-4-5 0-9M34 24q-4-5 0-9', 3, '#8894A8') + lines('M62 50V38q0-7 7-7t7 7v2', 7) + lines('M62 50V38q0-7 7-7t7 7v2', 3, STEEL)),
  garden: draw(plain(box(5, 60, 90, 34, 8, '#A9DE8C')) + [12, 30, 48, 66, 84].map((x) => shape(`M${x - 6} 66V34l6-8 6 8v32z`, '#fff')).join('') + lines('M4 44h92M4 56h92', 3) + [[22, 72, RED], [50, 76, GOLD], [78, 72, '#E86AA6']].map(([x, y, c]) => lines(`M${x} ${y}v18`, 3.5, '#1F7A3A') + [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a} ${x} ${y})">${oval(x as number, (y as number) - 7, 4.5, 5.5, c as string)}</g>`).join('') + oval(x as number, y as number, 4, 4, '#FFF3B8')).join('')),
  floor: draw(shape('M4 90 24 44h52l20 46z', '#D9A56E') + lines('M34 44 26 90M50 44v46M66 44l8 46M17 60h66M11 75h78', 2.5) + shape('M24 44V8h52v36z', '#EEF1F6') + lines('M50 12v24M41 28l9 10 9-10', 6, RED)),
  table: draw(lines('M20 46v44M80 46v44', 10) + lines('M20 46v44M80 46v44', 4.5, WOOD) + lines('M32 46v28M68 46v28', 8) + lines('M32 46v28M68 46v28', 3, '#8A5030') + box(5, 34, 90, 13, 4, '#C98A55')),
  curtain: draw(box(24, 18, 52, 58, 1, '#BFE0FF') + lines('M50 18v58M24 46h52') + shape('M12 14h32q2 40-20 74H10z', '#E86AA6') + shape('M88 14H56q-2 40 20 74h14z', '#E86AA6') + lines('M22 16q2 40-4 70M33 16q2 30-8 60M78 16q-2 40 4 70M67 16q-2 30 8 60', 2.5) + lines('M5 13h90', 8) + lines('M5 13h90', 3, GOLD)),
  television: draw(lines('M38 8l12 14 12-14', 4) + box(6, 22, 88, 58, 6, '#3B4658') + box(12, 28, 76, 46, 2, '#8FD0FF') + plain(shape('M12 62q38-16 76 0v12H12z', '#5DB95A')) + oval(70, 40, 6, 6, GOLD) + lines('M30 90h40M40 80l-4 10M60 80l4 10', 5)),
  radio: draw(lines('M72 30 90 6', 4) + lines('M24 30q0-12 14-12h20q14 0 14 12', 4) + box(6, 30, 88, 56, 8, RED) + oval(31, 58, 18, 18, '#55627A') + oval(31, 58, 8, 8, STEEL) + box(56, 40, 30, 12, 2, '#FFF3B8') + lines('M72 40v12', 2.5, RED) + oval(63, 68, 6, 6, '#fff') + oval(80, 68, 6, 6, '#fff')),
  spoon: draw(turn(35, lines('M50 44v46', 10) + lines('M50 44v46', 4.5, STEEL) + oval(50, 26, 15, 21, STEEL) + lines('M43 20q2-7 7-7', 3, '#fff'))),
  knife: draw(turn(35, shape('M42 56V12q0-7 7-7 10 14 10 51z', STEEL) + lines('M48 14v34', 2.5, '#fff') + box(42, 56, 16, 38, 5, WOOD) + lines('M50 66v.1M50 82v.1', 4))),
  bottle: draw(shape('M42 14h16v14q12 6 12 20v36q0 9-9 9H39q-9 0-9-9V48q0-14 12-20z', '#8FD6A8') + box(40, 5, 20, 11, 3, WOOD) + lines('M38 50v28', 4, '#fff')),
  basket: draw(`<g fill="none" stroke-width="9"><path d="M20 48C20 4 80 4 80 48"/></g><g fill="none" stroke="#D9A56E" stroke-width="4"><path d="M20 48C20 4 80 4 80 48"/></g>` + shape('M10 50h80l-9 40H19z', '#D9A56E') + lines('M14 63h72M17 76h66M28 52l4 36M42 52l2 36M58 52l-2 36M72 52l-4 36', 2.5, '#8A5030') + box(6, 44, 88, 11, 4, '#C98A55')),
  glass: draw(shape('M24 12h52l-8 78H32z', '#E6F4FF') + plain(shape('M28.5 46h43l-4.5 42h-34z', '#A9D8FA')) + lines('M34 22l4 40', 4, '#fff') + shape('M24 12h52l-8 78H32z', 'none')),

  // 기분과 상태
  happy: face(lines('M32 58q6-7 12 0M56 58q6-7 12 0', 4.5) + shape('M34 68q16 5 32 0 0 18-16 18T34 68z', '#7A1F2E') + plain(oval(50, 82, 8, 4, '#FF8FA0')) + blush, spark(10, 18, 9) + spark(90, 20, 10) + spark(92, 80, 7)),
  smile: face(dotEyes + lines('M34 70q16 14 32 0', 5) + blush, lines('M96 92 78 80M88 78l-11 1 3 11', 5, RED)),
  afraid: face(oval(37, 56, 8, 9, '#fff') + oval(63, 56, 8, 9, '#fff') + lines('M37 57v.1M63 57v.1', 5) + lines('M30 43l10-4M70 43l-10-4', 3.5) + lines('M36 77l5-4 5 4 5-4 5 4 5-4 4 4', 4), drop(86, 30) + drop(12, 30), '#D5E4F5'),
  sick: face(lines('M32 58h12M56 58h12', 4.5) + lines('M42 78q7-6 14 0', 4) + plain(oval(28, 69, 6, 4, '#FF6F61') + oval(72, 69, 6, 4, '#FF6F61')) + box(28, 28, 44, 15, 4, '#8FD0FF') + lines('M36 33l4 5M48 33l4 5M60 33l4 5', 3, '#fff'), lines('M56 76 88 62', 9) + lines('M56 76 88 62', 4, '#fff') + lines('M56 76l12-5', 4, RED), '#E3EBC4'),
  tired: face(lines('M30 55h14M56 55h14', 5) + lines('M31 62q6 4 12 0M57 62q6 4 12 0', 2.5, '#8894A8') + oval(50, 77, 7, 6, '#7A1F2E'), box(64, 4, 28, 16, 3, '#fff') + box(92, 9, 4, 6, 1, INK) + plain(box(67, 7, 6, 10, 1, RED)), '#F3D9C2'),
  busy: draw(oval(50, 40, 19, 20, SKIN) + shape('M31 40C28 20 36 14 50 14s22 6 19 26c-4-3-6-7-7-11-8 4-16 4-24 0-1 4-3 8-7 11z', HAIR) + lines('M43 41v.1M57 41v.1', 5) + lines('M44 52q6-4 12 0') + drop(74, 18, 0.9) + drop(24, 20, 0.9) + [60, 66, 72, 78].map((y, i) => box(4 + (i % 2) * 3, y - 28, 24, 7, 1, '#fff') + box(72 - (i % 2) * 3, y - 28, 24, 7, 1, '#fff')).join('') + box(4, 58, 92, 9, 2, '#C98A55') + box(34, 44 + 14, 32, 5, 1, STEEL) + lines('M14 68v24M86 68v24', 6) + oval(50, 82, 12, 12, '#fff') + lines('M50 75v7l5 3')),
  cry: face(lines('M31 56q6 5 12 0M57 56q6 5 12 0', 4.5) + shape('M37 82q0-13 13-13t13 13z', '#7A1F2E') + plain(shape('M31 60h10l2 30-8-3q-5-5-4-27zM59 60h10q1 22-4 27l-8 3z', '#6BB8F7'))),
  love: face(heart(35, 56, 0.85) + heart(65, 56, 0.85) + lines('M37 73q13 11 26 0', 4.5) + blush, heart(88, 20, 0.9) + heart(12, 24, 0.7)),
  quiet: face(dotEyes + oval(50, 74, 7, 6, '#B5533C') + limb('M50 98V72', SKIN)),
  good: draw(thumb(BLUE) + spark(82, 20, 9)),
  bad: draw(`<g transform="translate(0 100) scale(1 -1)">${thumb('#6B778C')}</g>`),
  fast: draw(turn(60, shape('M36 66q-10 6-10 20l12-6zM64 66q10 6 10 20l-12-6z', RED) + shape('M50 4q18 18 15 66H35Q32 22 50 4z', '#fff') + shape('M50 4q9 9 13 24H37Q41 13 50 4z', RED) + oval(50, 42, 7, 7, '#8FD0FF') + shape('M42 72h16l-3 9 -5 14-5-14z', GOLD)) + speed('M4 38h20M2 54h14M8 88h22M22 24h14')),
  slow: draw(shape('M8 84q-2-10 8-12h58q4-14 2-24 12-4 14 8 2 20-14 28z', '#F2D08A') + oval(42, 54, 29, 28, '#C98A55') + lines('M42 54q0-7 7-6 8 3 5 12-5 9-16 7-13-5-10-19 5-14 20-13 16 4 16 20', 3.5) + lines('M78 48 74 32M86 48l4-16', 3.5) + oval(74, 30, 3, 3, INK) + oval(90, 30, 3, 3, INK) + lines('M80 58v.1', 4) + ground(88)),
  new: teddy('#D9985A', lines('M40 30v.1M60 30v.1', 7) + shape('M50 60l-14-7v14zM50 60l14-7v14z', RED) + spark(10, 14, 9) + spark(90, 12, 9) + spark(92, 44, 7)),
  old: teddy('#A8957F', lines('M36 26l8 8M44 26l-8 8', 3) + lines('M60 30v.1', 7) + box(54, 66, 15, 14, 1, BLUE) + lines('M51 70h5M51 76h5M58 63v5M65 63v5M66 70h5M66 76h5', 2) + lines('M26 60l8 6M24 68l8-2', 2.5) + shape('M62 12q4-8 10-4 8-2 6 6-6 6-16-2z', '#fff')),
  strong: draw(limb('M40 72 32 92M60 72l8 20', '#2F4B8F') + trunk('M50 52v14', RED) + limb('M40 50 24 40 28 18M60 50l16-10-4-22', SKIN) + head(50, 34, 0) + lines('M8 16h84', 6) + lines('M8 16h84', 2, STEEL) + box(5, 3, 9, 26, 3, '#3B4658') + box(86, 3, 9, 26, 3, '#3B4658') + box(14, 7, 6, 18, 2, '#6B778C') + box(80, 7, 6, 18, 2, '#6B778C')),
  heavy: draw(`<g fill="none" stroke-width="9"><path d="M36 34a14 14 0 1 1 28 0"/></g>` + shape('M30 34h40l16 46H14z', '#55627A') + lines('M36 44 28 72', 4, '#8894A8') + `<text x="52" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" stroke="none">kg</text>` + lines('M4 82q46 14 92 0', 7) + lines('M4 82q46 14 92 0', 2.5, '#D9A56E') + lines('M8 96l6-6M92 96l-6-6M50 98v-5', 3.5, RED)),
  clean: draw(oval(48, 54, 37, 37, '#fff') + oval(48, 54, 24, 24, '#EAF4FF') + lines('M34 48q4-10 14-11', 4, '#fff') + spark(84, 18, 13) + spark(14, 16, 9) + spark(88, 80, 9)),
  wet: draw(lines('M2 14h96', 4) + shape('M34 16 12 28l8 18 10-4v30h40V42l10 4 8-18-22-12q-16 10-32 0z', '#6FA8E8') + lines('M38 48q4 8 0 16M50 40q4 8 0 16M62 48q4 8 0 16', 3, '#CDE8FF') + box(28, 8, 6, 14, 2, GOLD) + box(66, 8, 6, 14, 2, GOLD) + drop(34, 76, 0.8) + drop(50, 76, 0.8) + drop(66, 76, 0.8) + shape('M20 94q30-7 60 0-30 6-60 0z', '#6BB8F7')),

  // 탈것과 움직이기
  car: draw(auto(RED) + ground(86)),
  taxi: draw(auto(GOLD, box(46, 17, 20, 11, 2, '#fff') + lines('M50 23h12', 3) + plain([0, 1, 2, 3, 4, 5].map((i) => box(38 + i * 5, 62 + (i % 2) * 4, 5, 4, 0, INK)).join(''))) + ground(86)),
  bike: draw(oval(23, 66, 19, 19, 'none') + oval(77, 66, 19, 19, 'none') + lines('M23 66 38 38h30L50 66zM38 38l12 28M77 66 64 28h12', 7) + lines('M23 66 38 38h30L50 66zM38 38l12 28M77 66 64 28h12', 3, RED) + lines('M30 34h15', 7) + oval(50, 66, 5, 5, STEEL)),
  train: draw(box(6, 36, 56, 38, 3, BLUE) + shape('M62 14h28v60H62z', RED) + box(68, 22, 16, 18, 2, '#CDE8FF') + box(12, 42, 14, 14, 1, '#CDE8FF') + box(32, 42, 14, 14, 1, '#CDE8FF') + box(58, 8, 36, 8, 2, '#3B4658') + wheel(18, 78, 9) + wheel(42, 78, 9) + wheel(76, 78, 11) + lines('M2 91h96M10 91v5M26 91v5M42 91v5M58 91v5M74 91v5M90 91v5', 3.5)),
  boat: draw(lines('M22 30 52 74M78 30 48 74', 7) + lines('M22 30 52 74M78 30 48 74', 3, '#E2B07A') + shape('M4 52q46 14 92 0-6 30-26 30H30Q10 82 4 52z', WOOD) + lines('M9 64q41 10 82 0', 2.5, '#E2B07A') + lines('M2 86q8-8 16 0t16 0 16 0 16 0 16 0 16 0', 5, '#2F86D6')),
  airplane: draw(turn(-12, shape('M12 24h12l12 20H16z', RED) + shape('M10 50q0-10 14-10h46q20 0 24 12-4 10-24 10H28Q12 62 10 50z', '#fff') + shape('M44 52h18L42 84H32z', BLUE) + shape('M46 40h12L48 20h-8z', BLUE) + shape('M78 41q10 1 15 9H80z', '#8FD0FF') + lines('M34 48v.1M44 48v.1M54 48v.1M64 48v.1', 5, '#2F86D6'))),
  truck: draw(box(4, 24, 58, 48, 2, GREEN) + shape('M62 40h18l14 16v16H62z', '#fff') + shape('M68 46h10l8 10H68z', '#CDE8FF') + wheel(22, 75) + wheel(76, 75) + ground(88) + lines('M14 36h38M14 48h38', 3, '#A9DE8C')),
  subway: draw(shape('M4 94V46Q4 6 50 6t46 40v48z', '#55627A') + shape('M22 82V34q0-14 28-14t28 14v48z', '#fff') + shape('M22 60h56v22H22z', GREEN) + box(28, 32, 19, 20, 2, '#8FD0FF') + box(53, 32, 19, 20, 2, '#8FD0FF') + lines('M32 71v.1M68 71v.1', 8, GOLD) + lines('M34 84 24 94M66 84l10 10', 4, STEEL) + lines('M42 26h16', 4, RED)),
  go: draw(box(8, 6, 38, 82, 9, '#3B4658') + oval(27, 22, 10, 10, '#6B5050') + oval(27, 47, 10, 10, '#6B6550') + oval(27, 72, 11, 11, '#43D06A') + shape('M54 62V50h20V38l22 18-22 18V62z', GREEN)),
  stop: draw(shape('M31 5h38l26 26v38L69 95H31L5 69V31z', RED) + `<path d="M33 9h34l24 24v34L67 91H33L9 67V33z" fill="none" stroke="#fff" stroke-width="3"/>` + shape('M34 58V38q0-5 4-5t4 5V26q0-5 4-5t4 5v-3q0-5 4-5t4 5v5q0-5 4-5t4 5v28l5-6q5-3 6 2L66 74q-3 6-10 6h-8q-14 0-14-22z', '#fff')),
  walk: draw(body([50, 18], 'M50 36v16', 'M44 36 32 52M56 36l14 14', 'M48 60 34 74 28 90M52 60l12 14 6 16', GREEN) + ground(96) + speed('M8 40h12M6 54h12')),
  drive: draw(shape('M4 96V38Q4 8 50 8t46 30v58z', '#CDE8FF') + shape('M24 96q0-26 26-26t26 26z', GREEN) + `<g transform="translate(0 -6)">${oval(50, 42, 19, 20, SKIN) + shape('M31 42C28 22 36 16 50 16s22 6 19 26c-4-3-6-7-7-11-8 4-16 4-24 0-1 4-3 8-7 11z', HAIR) + lines('M43 44v.1M57 44v.1', 5) + lines('M44 53q6 4 12 0')}</g>` + `<g fill="none" stroke-width="9"><circle cx="50" cy="76" r="19"/></g><g fill="none" stroke="#6B778C" stroke-width="3.5"><circle cx="50" cy="76" r="19"/></g>` + oval(32, 71, 6, 6, SKIN) + oval(68, 71, 6, 6, SKIN) + shape('M4 96V38Q4 8 50 8t46 30v58', 'none')),
  fly: draw(plain(box(4, 4, 92, 92, 14, '#CDE8FF')) + shape('M56 48 14 34q4 20 0 36l38-10z', RED) + limb('M44 58 18 78M50 60 28 84', '#2F4B8F') + trunk('M58 48 48 56', BLUE) + limb('M64 44 88 24', SKIN) + head(66, 38) + plain(oval(20, 20, 10, 5, '#fff') + oval(78, 78, 12, 5, '#fff'))),
  turn: draw(shape('M50 3 97 50 50 97 3 50z', GOLD) + lines('M38 74V52q0-12 12-12h12', 9) + shape('M58 26l20 14-20 14z', INK)),
  push: draw(box(56, 42, 38, 50, 2, '#D9A56E') + lines('M56 58h38M75 42v16', 3) + body([28, 30], 'M28 46 22 60', 'M34 46 54 52M32 52l22 10', 'M20 68 30 78 24 92M18 66 6 90', PURPLE) + ground(96)),
  cross: draw(shape('M4 96 24 58h52l20 38z', '#6B778C') + [30, 46, 62].map((x) => shape(`M${x} 61h8l${(x - 46) / 3 + 3} 32h-13z`, '#fff')).join('') + body([48, 16], 'M48 32v14', 'M42 32 32 46M56 32l14-14', 'M46 54 34 76M52 54l12 22', GOLD)),
  road: draw(plain(box(4, 4, 92, 92, 12, '#A9DE8C') + shape('M4 16Q4 4 16 4h68q12 0 12 12v20H4z', '#CDE8FF')) + shape('M44 36h12l30 60H14z', '#6B778C') + lines('M50 42v5M50 54v9M50 72v14', 4.5, '#fff') + lines('M4 36h92')),
  bridge: draw(plain(box(4, 66, 92, 28, 8, '#7CC4F5')) + lines('M12 78q7-6 14 0t14 0 14 0 14 0 14 0', 3, '#fff') + lines('M26 14v64M74 14v64', 9) + lines('M26 14v64M74 14v64', 4, RED) + lines('M4 46Q18 38 26 16q24 52 48 0 8 22 22 30M36 32v20M50 42v10M64 32v20M14 42v10M86 42v10', 3) + box(2, 50, 96, 9, 1, '#8894A8')),
};
