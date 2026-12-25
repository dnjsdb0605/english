// 물건과 사람 그림이에요. 가로세로 100 칸 안에 그려요. 테두리는 모두 같은 굵기예요.
import { ANIMALS } from './pictures-animal.ts';
import { box, draw, eyes, lines, oval, plain, shape, turn, INK, SKIN } from './pictures-draw.ts';

/** 테두리가 있는 팔다리 */
const limb = (d: string, color: string) => lines(d, 14) + lines(d, 8.5, color);
const digit = (d: string) => lines(d, 18) + lines(d, 12, '#7E57C2');

export const THINGS: Record<string, string> = {
  bag: draw(
    lines('M38 20q0-13 12-13t12 13', 5) + shape('M22 44q-12 4-12 20v14q0 6 6 6h8zM78 44q12 4 12 20v14q0 6-6 6h-8z', '#1F57C0') +
      shape('M22 42q0-26 28-26t28 26v44q0 7-7 7H29q-7 0-7-7z', '#4C8BF5') + box(31, 56, 38, 26, 6, '#FFD84D') + lines('M31 65h38M50 65v6') + lines('M36 36h28', 4),
  ),
  door: draw(
    box(18, 6, 64, 88, 3, '#E9D3B4') + box(26, 13, 48, 81, 2, '#A8643A') + box(34, 21, 32, 25, 2, '#8A4C28') + box(34, 56, 32, 28, 2, '#8A4C28') +
      oval(68, 51, 4, 4, '#FFC21A') + lines('M10 94h80', 4),
  ),
  fork: draw(turn(28, shape('M34 8v26q0 13 11 15l-2 38q0 8 7 8t7-8l-2-38q11-2 11-15V8q0-3-3-3t-3 3v24h-4V8q0-3-3-3h-0q-3 0-3 3v24h-4V8q0-3-3-3t-3 3v24h-2V8q0-3-2-3t-2 3z', '#C6CEDB'))),
  game: draw(
    shape('M28 30h44c14 0 22 16 22 34 0 12-6 18-13 18-8 0-11-9-17-14H36c-6 5-9 14-17 14C12 82 6 76 6 64c0-18 8-34 22-34z', '#7E57C2') +
      shape('M26 42h8v7h7v8h-7v7h-8v-7h-7v-8h7z', '#fff') + oval(68, 46, 5, 5, '#EA4335') + oval(79, 54, 5, 5, '#FFC21A') + oval(67, 61, 5, 5, '#34A853') + lines('M46 40h8', 4),
  ),
  girl: draw(
    shape('M20 42C6 44 4 62 10 74c8 0 14-6 15-16zM80 42c14 2 16 20 10 32-8 0-14-6-15-16z', '#7B4A2B') + oval(50, 50, 32, 34, SKIN) +
      shape('M18 50C14 22 32 10 50 10s36 12 32 40c-10-3-22-10-28-20-6 10-22 18-36 20z', '#7B4A2B') +
      oval(20, 45, 5, 5, '#EA4335') + oval(80, 45, 5, 5, '#EA4335') + eyes(38, 62, 56) + lines('M42 69q8 7 16 0') + plain(oval(30, 66, 5, 3, '#FF9C94') + oval(70, 66, 5, 3, '#FF9C94')),
  ),
  guitar: draw(
    turn(40, box(45, -8, 10, 14, 2, '#7B4A2B') + box(46, 4, 8, 46, 1, '#5C3520') +
      shape('M50 42c12 0 17 6 16 13-1 5 0 7 5 11 6 5 7 10 7 13 0 13-12 20-28 20s-28-7-28-20c0-3 1-8 7-13 5-4 6-6 5-11-1-7 4-13 16-13z', '#F0A040') +
      oval(50, 64, 8, 8, '#5C3520') + box(39, 82, 22, 5, 1, '#5C3520') + lines('M48 6v76M52 6v76', 1, '#fff')),
  ),
  hat: draw(
    oval(50, 70, 45, 15, '#FFD84D') + shape('M24 68c0-34 8-46 26-46s26 12 26 46c-8 7-44 7-52 0z', '#FFD84D') + shape('M24 56c8 7 44 7 52 0l.5 12c-9 7-44 7-53 0z', '#EA4335'),
  ),
  jam: draw(
    shape('M24 30h52q8 6 8 14v40q0 9-9 9H25q-9 0-9-9V44q0-8 8-14z', '#E23B4E') + box(20, 12, 60, 18, 4, '#fff') + lines('M32 13v16M44 13v16M56 13v16M68 13v16', 3, '#F28A95') + box(20, 12, 60, 18, 4, 'none') +
      box(28, 46, 44, 34, 5, '#fff') + shape('M50 74c-9-4-14-12-11-17 3-4 8-3 11-1 3-2 8-3 11 1 3 5-2 13-11 17z', '#E53935') + shape('M50 57c-4 0-7-2-8-5h16c-1 3-4 5-8 5z', '#4CAF50'),
  ),
  jacket: draw(
    shape('M30 16 12 28 4 78h16l6-32zM70 16l18 12 8 50H80l-6-32z', '#2E9E4F') + shape('M30 16h40l6 72H24z', '#3DBB6C') + shape('M36 8h28l6 10-20 12-20-12z', '#17713A') +
      lines('M50 30v58') + lines('M50 34v50', 3, '#FFD84D') + lines('M32 62h10M58 62h10', 4) + lines('M24 80h52') + lines('M5 71h16M79 71h16'),
  ),
  king: draw(
    oval(50, 58, 28, 30, SKIN) + shape('M22 56c0 26 12 40 28 40s28-14 28-40c-5 6-8 8-13 8-6 0-9-3-15-3s-9 3-15 3c-5 0-8-2-13-8z', '#fff') +
      shape('M20 40 14 8l19 15L50 4l17 19L86 8l-6 32z', '#FFC21A') + oval(50, 29, 4, 5, '#EA4335') + oval(31, 32, 3, 3, '#4285F4') + oval(69, 32, 3, 3, '#4285F4') +
      eyes(39, 61, 51) + lines('M43 73q7 6 14 0') + shape('M50 54l4 7h-8z', '#F5B98C'),
  ),
  key: draw(
    turn(-38, shape('M46 44h48v12h-6v9h-9v-9h-6v7h-8v-7H46z', '#FFC21A') + oval(28, 50, 23, 23, '#FFC21A') + oval(24, 50, 9, 9, '#fff')),
  ),
  kick: draw(
    shape('M8 6h28l2 22 20 26-11 12L20 40z', '#4C8BF5') + shape('M47 66l11-12 9 9-12 11z', SKIN) + shape('M54 73l12-12 6 3q9-5 11 2-4 13-22 21-6 1-7-4z', '#EA4335') +
      oval(83, 34, 14, 14, '#fff') + shape('M83 27l7 5-3 8h-8l-3-8z', INK) + lines('M83 27v-6M90 32l6-2M87 40l4 6M79 40l-4 6M76 32l-6-2', 2) + lines('M62 44l-6-6M70 52l-4 0M60 34l-8-6', 3, '#8894A8'),
  ),
  leg: draw(
    shape('M24 26 28 58 22 84h20l8-26 6-32z', SKIN) + shape('M20 6h52l-6 28q-22 6-44 0z', '#7E57C2') + shape('M23 70h22l-3 12H20z', '#fff') + shape('M19 80h24q4 5 14 5 9 1 9 9H17q-2-8 2-14z', '#EA4335') + lines('M31 57q6 3 11 0') + lines('M84 62H64M71 55l-8 7 8 7', 5),
  ),
  letter: draw(box(8, 22, 84, 58, 5, '#fff') + lines('M10 76l30-26M90 76 60 50') + shape('M10 24h80L54 56q-4 3-8 0z', '#FFE9A8') + shape('M50 50c-7-4-10-8-8-12 2-3 6-3 8 0 2-3 6-3 8 0 2 4-1 8-8 12z', '#EA4335')),
  map: draw(
    shape('M6 26l29-10 30 10 29-10v62L65 88 35 78 6 88z', '#CDEFD7') + plain(shape('M7.5 60q14-10 27 0t30-6 28 0v23L65 86.5 35 76.5 7.5 86z', '#9CCBFF')) + lines('M35 16v62M65 26v62', 2) + lines('M16 40q12-4 18 8t18 4', 4, '#fff') +
      shape('M70 58C60 46 57 40 57 33a13 13 0 0 1 26 0c0 7-3 13-13 25z', '#EA4335') + oval(70, 33, 5, 5, '#fff') + shape('M6 26l29-10 30 10 29-10v62L65 88 35 78 6 88z', 'none'),
  ),
  nose: draw(
    plain(oval(50, 50, 46, 46, SKIN)) + lines('M18 34q8-7 17-2M65 32q9-5 17 2', 4, '#C9A98C') + lines('M27 45v.1M73 45v.1', 8, '#C9A98C') + lines('M38 84q12 6 24 0', 4, '#C9A98C') +
      shape('M45 34c-1 14-5 18-12 25-6 7-1 15 7 13 3 4 17 4 20 0 8 2 13-6 7-13-7-7-11-11-12-25', '#F5A97C') + lines('M42 65v.1M58 65v.1', 6),
  ),
  nine: `<path d="M68 38a19 19 0 1 1-1-6c4 24 0 42-20 54" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 38a19 19 0 1 1-1-6c4 24 0 42-20 54" fill="none" stroke="#7E57C2" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,
  notebook: draw(
    box(20, 8, 66, 84, 6, '#4C8BF5') + box(38, 22, 38, 22, 4, '#fff') + lines('M45 30h24M45 37h15', 3, '#8894A8') + lines('M30 9v82', 2) +
      [18, 34, 50, 66, 82].map((y) => lines(`M12 ${y}h14`, 5) + lines(`M12 ${y}h14`, 1.5, '#fff')).join(''),
  ),
  robot: draw(
    lines('M50 18V8', 4) + oval(50, 7, 4, 4, '#EA4335') + box(26, 18, 48, 34, 8, '#9FB3CC') + box(33, 26, 34, 16, 6, '#1B2433') + lines('M42 34v.1M58 34v.1', 7, '#7CF0C0') + lines('M44 47h12') +
      lines('M28 62 12 70v10M72 62l16 8v10', 7) + lines('M28 62 12 70v10M72 62l16 8v10', 2, '#C6CEDB') + box(28, 55, 44, 28, 5, '#C6CEDB') + oval(41, 68, 5, 5, '#FFC21A') + lines('M52 65h12M52 72h12', 4, '#4285F4') + box(32, 83, 13, 11, 3, '#6B778C') + box(55, 83, 13, 11, 3, '#6B778C'),
  ),
  sun: draw(
    lines('M50 5v10M50 85v10M5 50h10M85 50h10M18 18l7 7M75 75l7 7M82 18l-7 7M25 75l-7 7', 7) + lines('M50 5v10M50 85v10M5 50h10M85 50h10M18 18l7 7M75 75l7 7M82 18l-7 7M25 75l-7 7', 3.5, '#FFC21A') +
      oval(50, 50, 26, 26, '#FFD84D') + eyes(41, 59, 47) + lines('M42 58q8 6 16 0'),
  ),
  sock: draw(
    shape('M34 8h30v40c0 6 3 8 10 13 12 8 13 18 6 25-8 8-18 5-28-1L30 71c-6-4-8-9-6-16 5-14 10-30 10-47z', '#fff') + shape('M34 8h30v14H33.5z', '#EA4335') +
      shape('M32 30h32v9H30zM27 47h37q1 5 5 9H24.5z', '#4C8BF5') + shape('M66 90c-2-10 4-19 14-24 10 8 11 15 4 21-5 5-11 5-18 3z', '#EA4335'),
  ),
  tape: draw(
    shape('M62 70h26l6 8-6 8H50z', '#FFE9A8') + oval(44, 48, 37, 38, '#FFD84D') + oval(44, 48, 21, 22, '#C99A62') + oval(44, 48, 15, 16, '#fff') + lines('M18 34q5-11 15-15', 4, '#fff'),
  ),
  violin: draw(
    turn(34, lines('M80 16v66', 4) + lines('M76 19v60', 1.5) + box(45, 0, 8, 12, 3, '#5C3520') + box(46, 10, 6, 36, 1, INK) +
      shape('M49 36c12 0 17 6 16 13-6 3-6 13 0 16 6 4 7 8 7 12 0 11-10 17-23 17s-23-6-23-17c0-4 1-8 7-12 6-3 6-13 0-16-1-7 4-13 16-13z', '#B5562A') +
      box(46, 34, 6, 22, 1, INK) + shape('M45 78h8l2 14H43z', INK) + lines('M37 60q-3 6 0 12M61 60q3 6 0 12', 2.5) + lines('M42 69h14', 3)),
  ),
  video: draw(
    box(6, 16, 88, 58, 7, '#2A3040') + box(13, 23, 74, 44, 3, '#9CCBFF') + shape('M41 31l24 14-24 14z', '#fff') + lines('M14 84h72', 6) + lines('M14 84h72', 2.5, '#C6CEDB') + lines('M14 84h26', 2.5, '#EA4335') + oval(40, 84, 5, 5, '#EA4335'),
  ),
  vegetable: draw(
    shape('M14 46C4 36 8 24 19 25c1-13 18-15 22-5 11-2 16 10 8 17l-6 9-4 14H27l-3-14z', '#3DA35A') + lines('M29 60V44M37 56l3-12') +
      shape('M52 60c-3-16 2-34 10-44 8 10 12 28 9 44z', '#8E5BC0') + shape('M54 20q8-9 16 0l-8 6zM62 16V7', '#3DA35A') + shape('M74 60c-2-12 2-22 8-28 8 7 10 18 6 28z', '#F58A2E') + lines('M81 32q-6-8-2-14M82 32q5-9 10-10', 4, '#3DA35A') +
      shape('M6 56h88l-8 34q-1 4-5 4H19q-4 0-5-4z', '#D9A066') + lines('M10 69h80M13 82h74M32 57l3 36M50 57v36M68 57l-3 36', 2),
  ),
  window: draw(
    box(12, 10, 76, 72, 3, '#fff') + box(19, 17, 62, 58, 1, '#9CCBFF') + plain(shape('M26 40a8 8 0 0 1 9-10 9 9 0 0 1 16 2 6 6 0 0 1-1 10H28z', '#fff')) + lines('M50 17v58M19 46h62', 6) + lines('M50 17v58M19 46h62', 2, '#fff') +
      box(6, 80, 88, 10, 3, '#E9D3B4'),
  ),
  yes: draw(oval(50, 50, 42, 42, '#34A853') + lines('M29 52l15 15 28-33', 15) + lines('M29 52l15 15 28-33', 9, '#fff')),
  zoo: draw(
    shape('M8 94V40h12v54zM80 94V40h12v54z', '#C99A62') + shape('M4 42Q50-14 96 42l-10 6Q50 6 14 48z', '#3DBB6C') + `<g transform="translate(26 16) scale(.48)">${ANIMALS.lion}</g>` +
      `<g transform="translate(22 56) scale(.3)">${ANIMALS.elephant}</g><g transform="translate(50 56) scale(.3)">${ANIMALS.monkey}</g>` + lines('M20 80h60M20 90h60M28 72v22M39 72v22M50 72v22M61 72v22M72 72v22', 3),
  ),
  cap: draw(
    shape('M20 62C16 34 32 20 52 20s34 16 34 40c-20-6-46-6-66 2z', '#4C8BF5') + shape('M20 62c-10 2-16 8-16 14 12 5 40 2 56-10 6-4 14-6 26-6-20-6-46-6-66 2z', '#1F57C0') +
      lines('M52 20c-8 10-11 22-11 35M52 20c10 10 14 22 14 36', 2) + oval(52, 19, 5, 4, '#1F57C0') + oval(54, 40, 8, 8, '#FFD84D'),
  ),
  fan: draw(
    shape('M44 72h12l3 14H41z', '#C6CEDB') + box(26, 85, 48, 9, 4, '#4C8BF5') + oval(50, 40, 35, 35, '#EAF4FF') +
      [0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 50 40)">${shape('M50 40c-14-6-15-20-6-28 14 1 17 18 6 28z', '#9CCBFF')}</g>`).join('') +
      oval(50, 40, 7, 7, '#4C8BF5') + oval(50, 40, 35, 35, 'none') + oval(50, 40, 25, 25, 'none').replace('/>', ' stroke-width="1.5"/>'),
  ),
  sad: draw(oval(50, 50, 42, 42, '#FFD84D') + lines('M26 36l13-5M74 36l-13-5', 4) + eyes(35, 65, 47) + lines('M35 73q15-13 30 0', 4) + shape('M69 54c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z', '#5AB0FF')),
  bed: draw(
    lines('M8 90V26M92 90V52', 7) + lines('M8 90V26M92 90V52', 2, '#C99A62') + box(8, 60, 84, 18, 3, '#C99A62') + box(10, 48, 80, 16, 6, '#fff') + box(13, 38, 26, 16, 7, '#CFE1FF') +
      shape('M38 62c0-14 6-20 18-20h26q9 0 9 9v13H38z', '#EA4335') + lines('M50 44q-5 6-5 20', 4, '#fff'),
  ),
  pen: draw(turn(42, shape('M42 74h16l-5 14-3 8-3-8z', '#C6CEDB') + lines('M50 88v8') + box(41, 30, 18, 46, 2, '#1F57C0') + box(40, 4, 20, 30, 5, '#4C8BF5') + lines('M59 10h6v20', 4) + lines('M41 66h18'))),
  ten: draw(digit('M20 26l10-8v64') + digit('M68 18c13 0 17 14 17 32s-4 32-17 32-17-14-17-32 4-32 17-32z')),
  tent: draw(shape('M50 16 94 84H6z', '#FF8A3D') + shape('M50 16 70 84H30z', '#FFD9BD') + shape('M50 16v68H34z', '#B0400A') + shape('M50 16 66 84H50z', '#7B4A2B') + lines('M50 16l-6-8M50 16l6-8M3 86h94', 4)),
  bell: draw(
    lines('M50 16V8', 8) + oval(50, 84, 9, 8, '#C99A12') + shape('M50 12c17 0 23 12 24 28 1 18 4 26 12 34v6H14v-6c8-8 11-16 12-34 1-16 7-28 24-28z', '#FFC21A') + lines('M18 70h64') + lines('M37 30q-3 8-3 18', 5, '#FFF0B8'),
  ),
  desk: draw(
    box(12, 44, 10, 46, 1, '#A8643A') + box(58, 44, 30, 46, 2, '#C99A62') + lines('M58 60h30M58 75h30') + lines('M70 52h6M70 67h6M70 82h6', 4) + box(5, 36, 90, 10, 3, '#D9A066') +
      box(16, 28, 28, 8, 1, '#EA4335') + box(20, 20, 22, 8, 1, '#4C8BF5') + shape('M62 22h14v14H62z', '#34A853') + lines('M66 22l-3-12M71 22l3-13', 4, '#FFC21A'),
  ),
  sit: draw(
    lines('M24 34v58M24 66h36v26', 9) + lines('M24 34v58M24 66h36v26', 4, '#C99A62') + limb('M42 58h26v26', '#1F57C0') + lines('M68 88h9', 12) + lines('M68 88h9', 7, '#fff') +
      lines('M42 40v17', 22) + lines('M42 40v17', 16.5, '#EA4335') + limb('M44 40l18 8', SKIN) + oval(45, 19, 14, 14, SKIN) + shape('M31 20c-2-12 6-17 14-17 8 0 13 4 14 11-10 1-16-1-20-4 0 5-3 8-8 10z', '#5C3520') + lines('M53 20v.1', 5),
  ),
  six: draw(digit('M64 14C44 26 32 44 32 64a19 19 0 1 0 6-14')),
  lip: draw(
    plain(oval(50, 50, 46, 46, SKIN)) + lines('M44 14v10M56 14v10', 4, '#C9A98C') + shape('M10 50c12-8 22-18 30-18 5 0 7 3 10 3s5-3 10-3c8 0 18 10 30 18-12 16-24 22-40 22S22 66 10 50z', '#E8536B') +
      lines('M10 50c14 0 28-3 34-3 3 0 4 2 6 2s3-2 6-2c6 0 20 3 34 3') + lines('M38 62q10 4 20 1', 4, '#FFB3BF'),
  ),
  box: draw(shape('M50 38 90 28v44L50 90z', '#C99A62') + shape('M50 38 10 28v44l40 18z', '#E0B27C') + shape('M50 38 10 28l12-16 34 10z', '#F0CC9C') + shape('M50 38l40-10-10-16-24 10z', '#E9C08C') + lines('M50 38v52')),
  hot: draw(
    lines('M72 6v7M96 30h-7M89 13l-5 5', 5, '#E0A800') + oval(72, 30, 13, 13, '#FFC21A') + shape('M28 16a11 11 0 0 1 22 0v44a19 19 0 1 1-22 0z', '#fff') +
      plain(oval(39, 76, 12, 12, '#EA4335') + shape('M34 20q5-5 10 0v52H34z', '#EA4335')) + lines('M50 26h7M50 37h7M50 48h7') + lines('M70 58q6 6 0 12t0 12M84 58q6 6 0 12t0 12', 5, '#EA4335'),
  ),
  rock: draw(shape('M8 82 16 50 38 26l28-4 20 24 8 36z', '#9AA6B8') + shape('M38 26l28-4-10 20-22 6z', '#C6CEDB') + lines('M34 48 28 82M56 42l14 18 16-14M70 60l-4 22') + lines('M3 84h94', 4) + shape('M80 84q0-12 8-14 2 8-2 14z', '#3DBB6C')),
  bus: draw(
    box(5, 20, 90, 56, 9, '#FFC21A') + [13, 33, 53].map((x) => box(x, 29, 15, 17, 2, '#CFE8FF')).join('') + box(74, 29, 14, 40, 2, '#CFE8FF') + lines('M81 29v40M5 54h69', 2.5) +
      lines('M10 63h52', 4, '#B0400A') + oval(26, 77, 11, 11, '#2A3040') + oval(26, 77, 4, 4, '#D9DEE8') + oval(68, 77, 11, 11, '#2A3040') + oval(68, 77, 4, 4, '#D9DEE8'),
  ),
  cup: draw(lines('M68 36h8q14 0 14 14t-14 14h-8', 11) + lines('M68 36h8q14 0 14 14t-14 14h-8', 5.5, '#4C8BF5') + shape('M12 22h60v46q0 16-16 16H28q-16 0-16-16z', '#4C8BF5') + oval(42, 22, 30, 8, '#fff') + lines('M23 40v22', 6, '#CFE1FF')),
  run: draw(
    limb('M46 56 34 74 14 74', '#1F57C0') + limb('M54 38 38 42l-6 14', SKIN) + limb('M46 56l20 6-6 24', '#1F57C0') + lines('M12 70l-4 10M61 90h10', 9, '#EA4335') +
      lines('M56 38l-8 17', 22) + lines('M56 38l-8 17', 16.5, '#34A853') + limb('M57 38l14 10 13-9', SKIN) + oval(64, 17, 13, 13, SKIN) + shape('M51 20c-3-12 4-17 12-17s13 4 13 10c-8 2-14 1-18-2 0 5-3 8-7 9z', '#5C3520') + lines('M71 18v.1', 5) +
      lines('M4 30h20M2 44h16M6 58h12', 4, '#8894A8'),
  ),
  drum: draw(
    shape('M12 44v34c0 8 17 14 38 14s38-6 38-14V44z', '#EA4335') + lines('M12 50l13 36 12-28 13 34 13-34 12 28 13-36', 3, '#fff') + shape('M12 44v34c0 8 17 14 38 14s38-6 38-14V44z', 'none') + oval(50, 44, 38, 13, '#FFF3D6') +
      lines('M50 42 22 10M58 44 84 12', 8) + lines('M50 42 22 10M58 44 84 12', 3.5, '#E0B27C') + oval(51, 43, 4, 4, '#E0B27C') + oval(58, 44, 4, 4, '#E0B27C'),
  ),
  book: draw(shape('M50 26C40 16 22 14 6 18v62c16-4 34-2 44 8 10-10 28-12 44-8V18c-16-4-34-2-44 8z', '#EA4335') + shape('M50 26C41 18 26 15 12 18v54c14-3 29 0 38 9 9-9 24-12 38-9V18c-14-3-29 0-38 8z', '#fff') + lines('M50 26v55') + lines('M20 30q12-1 22 5M20 42q12-1 22 5M20 54q12-1 22 5M80 30q-12-1-22 5M80 42q-12-1-22 5M80 54q-12-1-22 5', 3, '#8894A8')),
  pencil: draw(turn(45, shape('M40 22h20v52L50 94 40 74z', '#FFC21A') + shape('M40 74h20L50 94z', '#F6D9B0') + shape('M46.5 87h7L50 94z', INK) + lines('M47 24v48M53 24v48', 2) + box(40, 14, 20, 9, 0, '#C6CEDB') + box(40, 3, 20, 12, 4, '#F28B9B'))),
  chair: draw(lines('M28 56v38M70 62v32M42 54v28', 7) + lines('M28 56v38M70 62v32M42 54v28', 2, '#C99A62') + shape('M24 6h12v50H24z', '#C99A62') + shape('M34 10h34q4 0 4 4v18q0 4-4 4H34z', '#E0B27C') + lines('M68 36v20', 7) + lines('M68 36v20', 2, '#C99A62') + shape('M22 56 38 48h42l-6 14H22z', '#E0B27C') + shape('M22 62h52v7H22z', '#C99A62')),
  crayon: draw(turn(40, shape('M42 22 47 6h6l5 16z', '#EA4335') + box(36, 20, 28, 74, 3, '#EA4335') + shape('M36 32h28v48H36z', '#FF9C94') + lines('M36 38q7 5 14 0t14 0M36 74q7-5 14 0t14 0', 3)) + lines('M54 8q10-6 18 0t18 0', 7, '#EA4335')),
  scissors: draw(lines('M36 60 70 8M64 60 30 8', 13) + lines('M36 60 70 8M64 60 30 8', 7.5, '#C6CEDB') + lines('M34 64 42 52M66 64 58 52', 15) + lines('M34 64 42 52M66 64 58 52', 9, '#4C8BF5') + `<g fill="none" stroke-width="13">${oval(27, 77, 13, 13, 'none')}${oval(73, 77, 13, 13, 'none')}</g><g fill="none" stroke-width="7" stroke="#4C8BF5">${oval(27, 77, 13, 13, 'none')}${oval(73, 77, 13, 13, 'none')}</g>` + oval(50, 39, 3.5, 3.5, '#fff')),
  paper: draw(turn(8, box(24, 10, 58, 76, 2, '#E3E7EE')) + shape('M18 10h42l18 18v64H18z', '#fff') + shape('M60 10v18h18z', '#CFE1FF')),
  board: draw(box(5, 14, 90, 60, 3, '#C99A62') + box(11, 20, 78, 48, 1, '#2E7D55') + lines('M22 32l7 16 7-16M25 42h8M46 34h30M46 45h20', 4, '#fff') + box(14, 72, 72, 7, 2, '#A8643A') + lines('M26 71h10', 5, '#fff') + box(60, 66, 16, 7, 2, '#4C8BF5')),
  clock: draw(oval(50, 50, 43, 43, '#4C8BF5') + oval(50, 50, 34, 34, '#fff') + lines('M50 22v4M50 74v4M22 50h4M74 50h4', 4) + lines('M50 50V31', 5) + lines('M50 50l15 9', 5) + oval(50, 50, 4, 4, '#EA4335')),
  brush: draw(turn(42, shape('M43 40 46 4h8l3 36z', '#C99A62') + box(39, 38, 22, 17, 2, '#C6CEDB') + shape('M39 55h22c5 14-3 24-11 40-8-16-16-26-11-40z', '#F0CC9C') + shape('M41 73q9 6 18 0c-2 7-6 13-9 22-3-9-7-15-9-22z', '#34A853')) + lines('M46 90q14 6 26-2t20 0', 8, '#34A853')),
  school: draw(lines('M50 26V4', 4) + shape('M51 5h20l-5 6 5 6H51z', '#EA4335') + box(5, 46, 90, 44, 1, '#F6D9B0') + shape('M30 90V42l20-18 20 18v48z', '#E9A15B') + oval(50, 46, 8, 8, '#fff') + lines('M50 46v-4M50 46h3', 2.5) + box(42, 66, 16, 24, 1, '#8A4C28') + [11, 74].map((x) => box(x, 54, 15, 11, 1, '#9CCBFF') + box(x, 72, 15, 11, 1, '#9CCBFF')).join('') + lines('M3 91h94', 4)),
  ball: draw(oval(50, 50, 42, 42, '#fff') + shape('M50 33l16 12-6 19H40l-6-19z', INK) + lines('M50 33V9M66 45l23-8M60 64l14 20M40 64 26 84M34 45l-23-8') + plain(shape('M36 11q14-7 28 0l-14 9zM91 40q3 16-6 29l-7-16zM9 40q-3 16 6 29l7-16zM30 87l12-9h16l12 9q-20 9-40 0z', INK)) + oval(50, 50, 42, 42, 'none')),
  picture: draw(lines('M50 4 34 16M50 4l16 12') + box(6, 15, 88, 72, 3, '#C99A62') + box(15, 24, 70, 54, 1, '#BFE0FF') + oval(70, 37, 7, 7, '#FFC21A') + shape('M15 68 36 40l16 20 10-10 23 22v6H15z', '#34A853') + box(15, 24, 70, 54, 1, 'none')),
};
