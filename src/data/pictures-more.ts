// 옷, 물건, 날씨와 자연, 소리 단원 그림이에요. 가로세로 100 칸 안에 그려요.
import { box, draw, eyes, INK, lines, oval, plain, shape, SKIN, turn } from './pictures-draw.ts';

const HAIR = '#5C3520';
const BLUE = '#4C8BF5';
const RED = '#EA4335';
const GREEN = '#34A853';
const GOLD = '#FFC21A';
const WOOD = '#A8643A';
const SKY = '#BFE0FF';

const limb = (d: string, color: string) => lines(d, 14) + lines(d, 8.5, color);
const digit = (d: string) => lines(d, 18) + lines(d, 12, '#7E57C2');
const scene = (inner: string, sky = SKY) => box(5, 9, 90, 82, 10, sky) + inner + `<rect x="5" y="9" width="90" height="82" rx="10" fill="none"/>`;
const puff = (x: number, y: number, k: number, fill = '#fff') =>
  `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${3 / k}">${shape('M-26 14c-14 0-14-20 0-20 1-17 26-20 31-6 14-4 23 6 17 14 10 2 8 12 0 12z', fill)}</g>`;
const flake = (x: number, y: number, r: number, color = '#5AA9E6', w = 3.5) =>
  `<g transform="translate(${x} ${y})">${[0, 60, 120].map((a) => `<path transform="rotate(${a})" d="M0 ${-r}V${r}M${-r * 0.3} ${-r * 0.75}L0 ${-r * 0.5}l${r * 0.3} ${-r * 0.25}M${-r * 0.3} ${r * 0.75}L0 ${r * 0.5}l${r * 0.3} ${r * 0.25}" fill="none" stroke="${color}" stroke-width="${w}"/>`).join('')}</g>`;
const rays = (x: number, y: number, a: number, b: number) =>
  [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path transform="rotate(${d} ${x} ${y})" d="M${x} ${y - a}V${y - b}" fill="none" stroke="#E0A800" stroke-width="4"/>`).join('');
/** 계절마다 모습이 달라지는 나무 한 그루 */
const season = (sky: string, ground: string, crown: string, extra: string) =>
  draw(box(5, 6, 90, 88, 10, sky) + plain(shape('M6.5 76q44-10 87 0v8q0 8.5-8.5 8.5h-70q-8.5 0-8.5-8.5z', ground)) + lines('M49 84V52M49 60 37 46M50 58l13-14', 8) + lines('M49 84V52M49 60 37 46M50 58l13-14', 3.5, WOOD) + crown + extra + '<rect x="5" y="6" width="90" height="88" rx="10" fill="none"/>');
const crown = (fill: string) => shape('M27 58c-15-1-17-19-5-24-2-14 15-22 25-14 9-9 27-2 25 12 13 4 11 24-4 25-8 7-17 5-20 1-6 5-16 5-21 0z', fill);
const dots = (pts: string, color: string, w = 6) => lines(pts.split(' ').map((p) => `M${p.replace(',', ' ')}v.1`).join(''), w, color);

export const MORE: Record<string, string> = {
  // 소리 단원
  wall: draw(
    box(6, 20, 88, 64, 2, '#D9785A') + lines('M6 36h88M6 52h88M6 68h88M28 20v16M56 20v16M80 20v16M18 36v16M44 36v16M70 36v16M28 52v16M56 52v16M80 52v16M18 68v16M44 68v16M70 68v16', 2.5, '#FFE9DC') + box(6, 20, 88, 64, 2, 'none') + lines('M2 85h96', 4),
  ),
  tall: draw(
    limb('M38 66v24M50 66v24', '#1F57C0') + limb('M33 38 26 58M55 38l7 20', SKIN) + box(31, 31, 26, 38, 8, GREEN) + oval(44, 17, 12, 13, SKIN) + shape('M32 16c-2-11 4-14 12-14s14 3 12 14c-4-1-7-3-9-6-4 4-9 5-15 6z', HAIR) + eyes(40, 48, 18) +
      lines('M76 92v-9M86 92v-9', 9) + lines('M76 92v-9M86 92v-9', 4, '#8894A8') + box(71, 68, 20, 17, 5, '#C6CEDB') + oval(81, 58, 9, 10, '#E3E7EE') + lines('M12 90V10M6 18l6-9 6 9', 5, RED),
  ),
  ring: draw(`<g fill="none" stroke-width="15">${oval(50, 64, 26, 27, 'none')}</g><g fill="none" stroke-width="9" stroke="${GOLD}">${oval(50, 64, 26, 27, 'none')}</g>` + shape('M34 16h32l10 12-26 22-26-22z', '#7CD3F2') + lines('M24 28h52M42 28l8 21 8-21-6-12M42 28l6-12', 2.5) + lines('M14 12l5 5M86 12l-5 5', 4, '#E0A800')),
  sing: draw(
    oval(42, 54, 30, 32, SKIN) + shape('M12 52C8 26 24 14 42 14s34 12 30 38c-6-4-9-10-11-17-14 6-28 6-39 0-2 7-5 13-10 17z', HAIR) + lines('M27 52q4-5 8 0M48 52q4-5 8 0', 4) + shape('M32 64q10-5 20 0 1 14-10 14T32 64z', '#7A1F2E') + plain(oval(42, 74, 5, 3, '#FF8FA0')) +
      lines('M82 40V16l12-4v22', 4) + oval(77, 41, 6, 5, INK) + oval(89, 35, 6, 5, INK) + lines('M80 78V62', 4) + oval(75, 79, 6, 5, INK) + lines('M80 62q8 2 8 9', 4),
  ),
  three: draw(digit('M32 22c8-9 32-9 32 9 0 13-12 17-20 17 10 0 24 4 24 19 0 19-28 21-38 9')),
  look: draw(
    oval(46, 52, 32, 34, SKIN) + shape('M14 50C8 22 28 10 48 10c20 0 34 14 30 38-5-4-8-9-10-15-14 5-28 5-42 0-3 7-7 13-12 17z', HAIR) + oval(33, 54, 10, 10, '#fff') + oval(59, 54, 10, 10, '#fff') + lines('M37 54v.1M63 54v.1', 9) + lines('M40 74q6 4 12 0') +
      lines('M76 46l16-6M78 56h18M76 66l16 6', 4.5, '#E0A800'),
  ),
  sand: draw(shape('M4 84q18-6 24-28 8-28 22-28t22 28q6 22 24 28z', '#F2D08A') + dots('40,48 56,44 48,60 34,66 62,62 72,76 26,78 50,76', '#C99A3E', 4) + lines('M64 34 82 8', 8) + lines('M64 34 82 8', 3.5, RED) + shape('M52 30l14-4 10 10-4 14q-16 4-20-20z', BLUE) + lines('M2 86h96', 4)),
  stand: draw(
    limb('M43 66v24M57 66v24', '#1F57C0') + limb('M37 40 32 62M63 40l5 22', SKIN) + box(35, 33, 30, 36, 9, GOLD) + oval(50, 18, 13, 14, SKIN) + shape('M37 17C34 6 41 2 50 2s16 4 13 15c-5-1-8-3-10-6-4 4-10 5-16 6z', HAIR) + eyes(45, 55, 19) + lines('M46 25q4 3 8 0') + lines('M36 93h10M54 93h10', 6) + lines('M12 90V52M5 60l7-9 7 9', 5, '#8894A8'),
  ),
  ship: draw(lines('M48 12v44', 5) + shape('M52 12 84 48H52z', '#fff') + shape('M44 20v28H18z', '#FFD84D') + shape('M8 56h84L78 80H22z', RED) + lines('M14 66h72', 3, '#fff') + lines('M2 84q8-8 16 0t16 0 16 0 16 0 16 0 16 0', 5, BLUE)),
  shop: draw(box(12, 38, 76, 52, 1, '#F6D9B0') + box(20, 52, 30, 24, 1, '#9CCBFF') + box(58, 52, 20, 38, 1, WOOD) + oval(73, 72, 1.5, 1.5, GOLD) + shape('M14 16h72l10 22H4z', '#fff') + shape('M14 16h14l-5 22H4zM43 16h14l3 22H41zM72 16h14l10 22H78z', RED) + shape('M4 38h19a9 9 0 0 1-19 0zM41 38h19a9 9 0 0 1-19 0zM78 38h18a9 9 0 0 1-18 0z', RED) + shape('M23 38h18a9 9 0 0 1-18 0zM60 38h18a9 9 0 0 1-18 0z', '#fff') + lines('M4 91h92', 4)),
  lunch: draw(box(6, 24, 88, 60, 10, '#7FC8A9') + box(13, 31, 38, 46, 5, '#fff') + box(56, 31, 31, 20, 5, '#FFF3D6') + box(56, 56, 31, 21, 5, '#FFF3D6') + oval(32, 54, 7, 7, RED) + dots('20,40 28,38 42,40 20,68 30,71 44,68', '#D9DEE8', 4) + shape('M62 46q0-9 9-9t10 9z', '#FFD84D') + oval(65, 67, 5, 5, GREEN) + oval(77, 67, 5, 5, RED) + lines('M22 12h60M22 18h60', 3.5, WOOD)),
  beach: draw(scene(plain(shape('M6.5 46h87v44h-87z', '#4FA8E8') + shape('M6.5 66q24-10 46 0t41-2v17q0 8.5-8.5 8.5h-70q-8.5 0-8.5-8.5z', '#F6D9A0')) + oval(78, 25, 7, 7, GOLD) + lines('M14 54q6-5 12 0t12 0M62 52q6-5 12 0t12 0', 3, '#fff') + lines('M40 40 50 82', 4) + shape('M16 48C14 28 40 20 58 36z', RED) + shape('M29 44q-2-14 6-15t12 11z', '#fff') + oval(74, 78, 8, 5, GOLD))),
  bath: draw(
    oval(62, 34, 13, 14, SKIN) + shape('M49 32c-2-12 5-16 13-16s15 4 13 16c-6-1-9-3-11-6-4 4-9 5-15 6z', HAIR) + eyes(58, 67, 35) + lines('M58 41q4 3 8 0') + shape('M8 50h84q2 34-22 34H30Q6 84 8 50z', '#fff') + lines('M4 50h92', 6) + lines('M26 86l-4 7M74 86l4 7', 5) +
      [[20, 44, 8], [34, 42, 9], [78, 45, 7], [46, 46, 6]].map(([x, y, r]) => oval(x, y, r, r, '#DDF0FF')).join('') + oval(28, 22, 5, 5, '#DDF0FF') + oval(16, 14, 3.5, 3.5, '#DDF0FF') + oval(40, 12, 4, 4, '#DDF0FF'),
  ),
  think: draw(
    shape('M14 97q2-18 20-18h12q18 0 20 18z', GREEN) + oval(40, 58, 23, 24, SKIN) + shape('M17 56C13 36 26 28 40 28s28 8 23 28c-5-3-7-7-8-12-11 4-21 4-30 0-2 5-4 9-8 12z', HAIR) + lines('M33 58v.1M50 57v.1', 6) + lines('M38 70h8') + lines('M58 92 52 76', 10) + lines('M58 92 52 76', 5.5, SKIN) +
      oval(66, 36, 3.5, 3.5, '#fff') + puff(74, 17, 0.72) + lines('M69 13q1-5 6-4 5 2 1 6-2 1-2 3M74 23v.1', 3.5),
  ),
  math: draw(box(8, 10, 84, 80, 8, '#fff') + lines('M50 10v80M8 50h84', 2.5, '#C6CEDB') + lines('M29 20v20M19 30h20', 7, RED) + lines('M61 30h20', 7, BLUE) + lines('M21 60l16 20M37 60 21 80', 7, GREEN) + lines('M61 70h20', 7, '#E0A800') + lines('M71 60v.1M71 80v.1', 8, '#E0A800') + box(8, 10, 84, 80, 8, 'none')),

  // 옷과 물건
  coat: draw(shape('M34 12h32l16 12 12 40-15 4-5-14v38H26V54l-5 14-15-4 12-40z', '#B07A4A') + shape('M34 12l16 18 16-18 6 8-18 26h-8L28 20z', '#8A5A34') + lines('M50 46v46') + lines('M57 54v.1M57 66v.1M57 78v.1', 7, GOLD) + lines('M30 66h10M62 66h10', 4)),
  shirt: draw(shape('M34 14 8 28l10 24 12-5v41h40V47l12 5 10-24-26-14q-16 12-32 0z', BLUE) + shape('M34 14q16 12 32 0l-8 16-8-8-8 8z', '#fff') + lines('M50 26v60') + lines('M50 40v.1M50 54v.1M50 68v.1', 6, '#fff')),
  skirt: draw(shape('M30 18h40l22 62q-42 14-84 0z', '#E86AA6') + box(29, 14, 42, 10, 2, '#B83D7C') + lines('M40 26 30 82M50 26v60M60 26l10 56', 2.5)),
  pants: draw(shape('M26 14h48l8 76H58l-8-46-8 46H18z', '#3F6FD0') + box(25, 9, 50, 10, 2, '#27509F') + lines('M50 20v24M31 24q-1 9-6 10M69 24q1 9 6 10', 2.5)),
  dress: draw(shape('M36 10l6 10q8 6 16 0l6-10 8 4-6 30 24 40q-40 14-80 0l24-40-6-30z', '#F28BB8') + shape('M34 40h32v8H34z', '#B83D7C') + dots('34,66 50,60 66,66 26,80 42,78 58,78 74,80', '#fff', 6)),
  shoe: draw(shape('M10 30q14 8 28-4l24 26 24 6q10 4 8 20H10q-5-24 0-48z', RED) + shape('M7 74h88v10H12q-5 0-5-10z', '#fff') + lines('M42 32l-9 9M50 40l-9 9M58 48l-9 9', 4.5, '#fff') + lines('M70 72q0-14 14-14', 3)),
  belt: draw(shape('M4 40h92v20H4z', '#8A5A34') + lines('M8 45h84M8 55h84', 1.5, '#D9A56E') + `<g fill="none" stroke-width="10"><rect x="32" y="31" width="34" height="38" rx="5"/></g><g fill="none" stroke-width="5" stroke="${GOLD}"><rect x="32" y="31" width="34" height="38" rx="5"/></g>` + lines('M64 50H46', 7) + lines('M64 50H46', 3, GOLD) + dots('76,50 86,50', INK, 4)),
  button: draw(oval(50, 50, 40, 40, GREEN) + oval(50, 50, 29, 29, '#55C274') + [[41, 41], [59, 41], [41, 59], [59, 59]].map(([x, y]) => oval(x, y, 4.5, 4.5, '#fff')).join('') + lines('M41 41 59 59M59 41 41 59', 3, '#fff')),
  watch: draw(box(36, 3, 28, 94, 5, '#8A5A34') + lines('M50 84v.1M50 91v.1', 5) + box(78, 45, 7, 10, 2, '#C6CEDB') + oval(50, 50, 29, 29, GOLD) + oval(50, 50, 22, 22, '#fff') + lines('M50 33v3M50 64v3M33 50h3M64 50h3') + lines('M50 38v12l8 6', 4)),
  ribbon: draw(shape('M46 54 26 92l12-4 6 10 10-40zM54 54l20 38-12-4-6 10-10-40z', '#C2408F') + shape('M46 42C30 20 10 16 8 26c-3 14-3 26 2 34 6 6 24-2 36-12z', '#F06AB0') + shape('M54 42c16-22 36-26 38-16 3 14 3 26-2 34-6 6-24-2-36-12z', '#F06AB0') + lines('M20 34q10 2 18 8M80 34q-10 2-18 8') + box(41, 36, 18, 20, 6, '#C2408F')),
  umbrella: draw(lines('M50 12v66q0 12 11 12t11-10', 8) + lines('M50 12v66q0 12 11 12t11-10', 3, '#C99A62') + shape('M6 52C6 26 26 12 50 12s44 14 44 40q-7-8-15 0-7-8-14 0-7-8-15 0-8-8-15 0-7-8-14 0-8-8-15 0z', RED) + shape('M35 52q0-28 15-40 15 12 15 40-7-8-15 0-8-8-15 0z', GOLD) + lines('M50 12V5', 5)),
  phone: draw(box(26, 4, 48, 92, 9, '#2A3040') + box(31, 13, 38, 70, 2, '#DDF0FF') + [[40, 26, RED], [60, 26, GREEN], [40, 46, GOLD], [60, 46, BLUE]].map(([x, y, c]) => box((x as number) - 7, (y as number) - 7, 14, 14, 4, c as string)).join('') + lines('M42 89h16', 3, '#fff') + lines('M46 8.5h8', 2.5, '#8894A8') + box(37, 63, 26, 12, 6, '#fff')),
  camera: draw(shape('M34 28l6-12h20l6 12z', '#55627A') + box(6, 26, 88, 56, 9, '#3B4658') + box(6, 40, 88, 22, 0, '#8894A8') + oval(50, 53, 23, 23, '#E3E7EE') + oval(50, 53, 15, 15, '#2F6FE4') + lines('M44 48q2-4 6-5', 4, '#fff') + box(72, 31, 14, 7, 2, '#FFF3B8') + box(14, 21, 13, 6, 2, RED)),
  doll: draw(
    limb('M40 72v20M60 72v20', SKIN) + limb('M34 58 18 68M66 58l16 10', SKIN) + shape('M38 50h24l14 30q-26 10-52 0z', '#F28BB8') + shape('M24 44c-8 6-6 18 0 22 6-2 8-10 6-20zM76 44c8 6 6 18 0 22-6-2-8-10-6-20z', '#E9953A') + oval(50, 30, 25, 24, SKIN) + shape('M25 32C22 12 36 3 50 3s28 9 25 29c-9-3-18-7-23-14-6 8-16 12-27 14z', '#E9953A') +
      oval(41, 34, 2.5, 2.5, INK) + oval(59, 34, 2.5, 2.5, INK) + plain(oval(34, 41, 4, 3, '#FF9C94') + oval(66, 41, 4, 3, '#FF9C94')) + lines('M45 42q5 4 10 0') + shape('M50 9l-11-6v13zM50 9l11-6v13z', RED),
  ),

  // 날씨와 자연
  cloud: draw(puff(52, 52, 1.35, '#EAF4FF') + lines('M30 58q4 6 12 5', 3, '#A9C9EA')),
  rain: draw(puff(52, 34, 1.15, '#B9C4D6') + lines('M24 62l-5 12M42 62l-5 12M60 62l-5 12M78 62l-5 12M34 80l-5 12M52 80l-5 12M70 80l-5 12', 6, BLUE)),
  snow: draw(puff(52, 32, 1.1, '#EAF4FF') + flake(24, 68, 10) + flake(50, 80, 11) + flake(76, 68, 10)),
  wind: draw(lines('M6 40h52q14 0 14-12T60 17q-9 0-10 9M6 56h74q14 0 14 12T81 80q-9 0-10-9M6 72h38q10 0 10 9t-9 9', 6, '#5AA9E6') + turn(-20, shape('M20 24q10-12 24-4-8 14-24 4z', GREEN)) + lines('M16 28l12-6')),
  cold: draw(shape('M20 16a11 11 0 0 1 22 0v44a19 19 0 1 1-22 0z', '#fff') + plain(oval(31, 76, 12, 12, BLUE) + shape('M26 62q5-3 10 0v12H26z', BLUE)) + lines('M42 26h7M42 37h7M42 48h7') + flake(75, 30, 17) + flake(73, 72, 13)),
  sky: draw(scene(puff(34, 40, 0.75) + puff(68, 68, 0.6) + lines('M60 28q5-6 8 0 4-6 9 0M22 72q4-5 7 0 3-5 7 0', 3), '#7DBDF5')),
  moon: draw(box(5, 5, 90, 90, 14, '#23305C') + shape('M60 16a35 35 0 1 0 22 56A31 31 0 0 1 60 16z', '#FFE27A') + dots('78,24 86,44 20,20 72,40', '#fff', 5)),
  flower: draw(lines('M50 56v38', 8) + lines('M50 56v38', 3, GREEN) + shape('M50 84q-4-18-26-16 2 18 26 16zM50 88q4-16 24-14-2 16-24 14z', GREEN) + [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a} 50 34)">${oval(50, 17, 11, 14, '#F28BB8')}</g>`).join('') + oval(50, 34, 10, 10, GOLD)),
  tree: draw(shape('M42 92l3-34h10l3 34z', WOOD) + shape('M26 66C8 66 4 44 18 38 14 18 36 6 50 14c14-8 36 4 32 24 14 6 10 28-8 28-8 8-18 6-24 0-6 6-16 8-24 0z', GREEN) + lines('M34 34q4-6 10-5M58 48q8 0 10-6', 3, '#1F7A3A') + lines('M22 93h56', 4)),
  river: draw(scene(plain(shape('M6.5 40h87v41q0 8.5-8.5 8.5h-70q-8.5 0-8.5-8.5z', '#8FD19E')) + shape('M22 40 38 20l12 14 10-10 18 16z', '#6FA98A') + shape('M52 40c-14 8 14 12-4 22-16 9-28 14-30 29h48c-4-14 20-18 18-32-2-12-22-10-22-19z', '#4FA8E8') + lines('M52 56h10M44 74h14M60 64h12', 3, '#fff'))),
  mountain: draw(shape('M2 88 36 22l20 38 12-18 30 46z', '#6B8E5A') + shape('M36 22 24 45l8-3 5 6 5-6 7 4z', '#fff') + shape('M68 42l-8 12 6-1 4 4 5-5z', '#fff') + lines('M2 89h96', 4) + oval(80, 18, 9, 9, GOLD)),
  sea: draw(scene(plain(shape('M6.5 42h87v39q0 8.5-8.5 8.5h-70q-8.5 0-8.5-8.5z', '#2F86D6')) + lines('M6 42h88') + lines('M14 54q7-7 14 0t14 0 14 0 14 0 14 0M10 68q7-7 14 0t14 0 14 0 14 0 14 0M18 81q7-7 14 0t14 0 14 0 14 0', 3.5, '#BFE0FF') + oval(26, 26, 8, 8, GOLD) + shape('M58 41l3-20 13 17z', '#fff') + shape('M50 40h28l-5 8H55z', RED))),
  ice: draw(shape('M50 10 90 28v42L50 92 10 70V28z', '#CDEBFF') + shape('M50 10 90 28 50 48 10 28z', '#EFF9FF') + lines('M50 48v44') + lines('M22 44v16M30 50v8M64 58l14-7M64 68l8-4', 4, '#fff') + dots('40,28 58,24', '#9CCBFF', 5)),
  spring: season('#E4F4FF', '#A9DE8C', crown('#FFC1DC'), dots('28,30 40,24 56,24 66,34 26,46 44,40 60,48 38,52', '#fff', 5) + dots('18,72 82,70 74,64', '#F06AB0', 5) + shape('M80 26q-8-10-10 0t10 4q8 6 10-4t-10 0z', GOLD)),
  summer: season('#8FD0FF', '#5DB95A', crown('#2E9E4F'), oval(79, 23, 6.5, 6.5, GOLD) + rays(79, 23, 10, 13.5).replaceAll('stroke-width="4"', 'stroke-width="3"') + dots('30,38 48,30 60,44', '#1F7A3A', 5)),
  fall: season('#FFF1D6', '#E0B56A', crown('#F08A24'), dots('30,34 48,28 62,38 40,48', '#FFC21A', 5) + lines('M17 60l5 3M25 77l6-2M72 62l5 4M82 76l6-2M64 82l6 1M33 86l5-3', 5, '#D9481C')),
  winter: season('#CFE1F5', '#fff', lines('M37 46l-9-4M37 46l1-12M63 44l10-4M63 44l-1-13M49 52V28', 6) + lines('M37 46l-9-4M37 46l1-12M63 44l10-4M63 44l-1-13M49 52V28', 2, WOOD), dots('16,20 28,18 46,16 70,18 84,28 18,44 84,50 24,62 76,62 56,20', '#fff', 6)),
};
