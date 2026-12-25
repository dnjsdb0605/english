// 음식 그림이에요. 가로세로 100 칸 안에 그려요. 테두리는 모두 같은 굵기예요.
const INK = '#1B2433';

const draw = (inner: string) =>
  `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
const oval = (x: number, y: number, rx: number, ry: number, fill: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
const lines = (d: string, width = 3, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const plain = (inner: string) => `<g stroke="none">${inner}</g>`;

export const FOODS: Record<string, string> = {
  apple: draw(
    shape('M50 32c-9-8-36-8-36 20 0 22 16 40 27 40 4 0 5-2 9-2s5 2 9 2c11 0 27-18 27-40 0-28-27-28-36-20z', '#E53935') +
      lines('M50 32q-2-12 6-22', 5) + shape('M57 20q8-14 24-10-6 15-24 10z', '#4CAF50') + lines('M25 52q0-10 8-12', 5, '#FF9C94'),
  ),
  banana: draw(
    shape('M70 8l11 3-2 12c12 28-6 62-44 66-12 1-20-3-24-9 26 2 54-18 58-54z', '#FFD93B') + shape('M70 8l11 3-1 9-10-3zM11 80l-3 3 5 5 6-1z', '#7B4A2B') + lines('M73 26c2 28-16 50-42 56', 2, '#C99A10'),
  ),
  grape: draw(
    lines('M50 24V8', 5) + shape('M52 16q14-12 28-4-10 14-28 4z', '#4CAF50') +
      [[26, 34], [50, 32], [74, 34], [38, 50], [62, 50], [50, 66], [28, 50], [72, 50], [38, 68], [62, 68], [50, 83]].map(([x, y]) => oval(x, y, 11, 11, '#8E5BC0')).join('') +
      [[23, 31], [47, 29], [71, 31], [35, 47], [59, 47], [47, 80]].map(([x, y]) => lines(`M${x} ${y}v.1`, 5, '#D9C2F0')).join(''),
  ),
  watermelon: draw(
    shape('M4 36h92c0 27-20 48-46 48S4 63 4 36z', '#2E9E4F') + plain(shape('M11 37.5h78C88 60 72 76 50 76S12 60 11 37.5z', '#E9F6D8') + shape('M17 37.5h66C82 56 68 69 50 69S18 56 17 37.5z', '#F0505A')) +
      lines('M32 46v5M50 46v5M68 46v5M41 57v5M59 57v5', 5),
  ),
  tomato: draw(
    oval(50, 57, 40, 34, '#F04A3A') + shape('M50 32c-8-8-18-9-26-5 6 3 9 7 11 13 5-4 8-3 9 5 2-3 4-4 6-4s4 1 6 4c1-8 4-9 9-5 2-6 5-10 11-13-8-4-18-3-26 5z', '#3FA24C') +
      lines('M50 32q0-10 5-16', 5) + lines('M20 60q0-9 5-14', 5, '#FFA79B'),
  ),
  potato: draw(
    shape('M20 36C34 16 64 16 80 32c14 14 14 38-2 48-16 9-30 2-42 4-18 2-30-8-28-24 1-9 6-15 12-24z', '#C99A62') + lines('M36 40q4-4 8-1M62 36q4-1 6 3M30 62q3 4 8 2M56 60q4-4 8 0M74 56q4 2 4 6', 3, '#7E5930'),
  ),
  carrot: draw(
    shape('M62 38c-4-14 0-26 6-32 5 6 6 14 5 22 6-7 14-10 22-9-2 9-9 16-20 21z', '#4CAF50') + shape('M56 34c8-6 20 6 14 16C58 70 34 88 10 94c6-26 26-48 46-60z', '#F58A1F') + lines('M46 44l9 9M34 56l7 7M52 68l-7-7M24 72l6 6'),
  ),
  bread: draw(
    shape('M14 46C4 40 8 20 26 20h48c18 0 22 20 12 26v36a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z', '#C98240') + plain(shape('M22 42c-8-4-6-14 5-14h46c11 0 13 10 5 14v35a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z', '#FBE3B5')) + lines('M38 46v.1M58 40v.1M66 58v.1M44 66v.1', 5, '#E3BC7C'),
  ),
  egg: draw(
    shape('M8 60c-6-16 8-22 14-32 8-14 24-16 36-8 10 6 20 4 28 16 8 11 4 22 4 30 0 16-16 20-28 18-10-2-14 6-26 4C20 86 12 74 8 60z', '#fff') + oval(48, 52, 18, 17, '#FFC22E') + lines('M38 49q2-7 8-8', 4, '#FFF0BF'),
  ),
  cheese: draw(
    shape('M6 50 70 16c14 4 22 16 24 34z', '#FFE27A') + shape('M6 50h88v34H6z', '#FFC93C') + oval(28, 68, 8, 7, '#E5A31A') + oval(70, 72, 7, 6, '#E5A31A') + oval(52, 60, 5, 4, '#E5A31A') + oval(68, 36, 7, 4, '#F2BE3C'),
  ),
  pizza: draw(
    shape('M12 26 50 94l38-68c-24-10-52-10-76 0z', '#FFD45C') + shape('M8 26C4 16 12 12 18 12c20-7 44-7 64 0 6 0 14 4 10 14-26-10-58-10-84 0z', '#D08A45') +
      oval(38, 38, 8, 8, '#DD3E33') + oval(63, 42, 8, 8, '#DD3E33') + oval(50, 64, 7, 7, '#DD3E33') + lines('M50 30v.1M48 50l5 2M58 58v.1', 5, '#3F8F45'),
  ),
  hamburger: draw(
    shape('M10 68h80v8c0 8-6 12-12 12H22c-6 0-12-4-12-12z', '#E3A04F') + shape('M8 58h84v5a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z', '#7B4A2B') + shape('M12 52h76l-14 7-10 8-12-8z', '#FFC93C') +
      shape('M6 48c6-4 10 4 16 0s10 4 16 0 8 4 14 0 10 4 16 0 8 4 14 0 8-2 12 0c2 6-4 8-8 5-6 4-10 0-16 2-6-3-10 2-18 0-8 2-12-3-18 0-6-2-10 1-14-2-6 3-14 2-12-5z', '#5DB853') +
      shape('M10 46c0-20 18-32 40-32s40 12 40 32z', '#E3A04F') + lines('M34 28l3 2M50 22v3M66 28l-3 2M44 36l2 1M60 37l2-1', 4, '#FFF0CF'),
  ),
  sandwich: draw(
    shape('M8 72 50 16l42 56z', '#FBE3B5') + shape('M8 72h84v8H8z', '#5DB853') + shape('M10 78h80v6H10z', '#F0505A') + shape('M8 84h84v9H8z', '#E8B870') + lines('M8 72 50 16l42 56', 6, '#C98240') + lines('M50 38v.1M40 56v.1M60 58v.1', 4, '#E3BC7C') + lines('M8 72h84'),
  ),
  cookie: draw(
    oval(50, 51, 40, 39, '#D9A05B') + lines('M34 34v.1M58 28v.1M72 48v.1M48 52v.1M28 58v.1M60 70v.1M40 76v.1', 11, '#5A3420') + lines('M46 38v.1M64 58v.1M50 82v.1', 4, '#B57C3A'),
  ),
  candy: draw(
    shape('M30 50 6 30c4 8 4 12 0 20 4 8 4 12 0 20zM70 50l24-20c-4 8-4 12 0 20-4 8-4 12 0 20z', '#F79AC0') + oval(50, 50, 25, 24, '#F0508A') + lines('M40 31q-8 18 0 38M54 27q-9 22 0 46M66 33q-7 17 0 34', 5, '#fff') + `<ellipse cx="50" cy="50" rx="25" ry="24" fill="none"/>`,
  ),
  soup: draw(
    lines('M34 30q-6-6 0-12t0-12M50 30q-6-6 0-12t0-12M66 30q-6-6 0-12t0-12', 4, '#8894A8') + shape('M8 48h84c0 22-14 38-30 40H38C22 86 8 70 8 48z', '#5B9BF0') + oval(50, 48, 42, 10, '#F7A94A') + lines('M36 47v.1M62 50v.1', 6, '#3F8F45') + lines('M48 46l5 2', 6, '#E53935'),
  ),
  salad: draw(
    shape('M12 50c-6-12 6-20 14-16 0-14 18-18 24-8 8-10 24-4 24 8 10-4 20 4 14 16z', '#5DB853') + shape('M34 50c-2-14 14-22 22-10 4 4 4 8 2 10z', '#9BD66B') + oval(28, 44, 9, 9, '#F04A3A') + oval(70, 44, 9, 9, '#F04A3A') +
      shape('M6 50h88c0 20-14 36-30 38H36C20 86 6 70 6 50z', '#fff') + lines('M16 62q34 8 68 0', 3, '#8894A8'),
  ),
  milk: draw(
    shape('M26 36 36 14h28l10 22v56H26z', '#fff') + shape('M34 6h32v9H34z', '#E53935') + shape('M26 36h48L64 15H36z', '#E9EDF4') + plain(shape('M27 48c10-4 18 0 17 8s-10 12-17 8zM73 40v18c-8 2-14-4-12-10s6-8 12-8zM48 74c8-6 18-2 16 6-1 6-6 6-8 10.5H46c-6-4-4-12 2-16.5z', INK)),
  ),
  juice: draw(
    lines('M56 40 64 8h16', 8) + lines('M56 40 64 8h16', 3, '#F0505A') + shape('M22 28h56l-7 64H29z', '#fff') + plain(shape('M25 44h50l-5.5 46.5h-39z', '#FFA62B')) + '<path d="M22 28h56l-7 64H29z" fill="none"/>' + oval(24, 30, 16, 16, '#FFA62B') + oval(24, 30, 11, 11, '#FFD48A') + lines('M24 19v22M13 30h22', 2, '#FFA62B'),
  ),
  water: draw(
    shape('M40 6h20v10H40z', '#2F6FE4') + shape('M41 16h18v8c10 4 13 10 13 18v44a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V42c0-8 3-14 13-18z', '#EAF4FF') + plain(shape('M29.5 46h41v39a7 7 0 0 1-7 7h-27a7 7 0 0 1-7-7z', '#8CC4FF')) +
      '<path d="M41 16h18v8c10 4 13 10 13 18v44a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V42c0-8 3-14 13-18z" fill="none"/>' + lines('M38 54v24', 5, '#fff') + shape('M54 56c6 8 7 11 7 14a7 7 0 0 1-14 0c0-3 1-6 7-14z', '#2F6FE4'),
  ),
};
