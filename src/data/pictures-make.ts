// 그림 조각을 합쳐서 만드는 그림이에요: 나이, 시각, 요일, 물건 위치
import { box, draw, INK, lines, oval, plain, shape } from './pictures-draw.ts';

const RED = '#EA4335';
const BLUE = '#4C8BF5';
const WOOD = '#C98A55';
const GOLD = '#FFC21A';

const number = (n: string, x: number, y: number, size: number, fill: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-size="${size}" font-weight="700" fill="${fill}" stroke="none">${n}</text>`;

/** 나이만큼 숫자가 적힌 생일 케이크 */
export const cake = (n: string) =>
  draw(
    lines('M28 30v-12M50 30v-12M72 30v-12', 7) + lines('M28 30v-12M50 30v-12M72 30v-12', 3, '#8FD0FF') + [28, 50, 72].map((x) => shape(`M${x} 4q7 8 0 12-7-4 0-12z`, GOLD)).join('') +
      box(12, 30, 76, 56, 8, '#FFF3D6') + shape('M12 48V38q0-8 8-8h60q8 0 8 8v10q-6 8-12 0-7 9-13 0-6 8-13 0-7 9-13 0-6 8-13 0-6 8-12 0z', '#F28BB8') + lines('M4 88h92', 5) + number(n, 50, 81, 30, INK),
  );
/** 오른쪽 위에 나이를 붙여요 */
export const aged = (one: string, n: string) => one + draw(oval(80, 20, 18, 18, '#fff')) + number(n, 80, 28, 23, INK);

/** 시계. 4.5는 네 시 반 */
export const clockAt = (hour: number) => {
  const hand = (turns: number, long: number) => {
    const a = turns * 2 * Math.PI;
    return `M50 50L${(50 + long * Math.sin(a)).toFixed(1)} ${(50 - long * Math.cos(a)).toFixed(1)}`;
  };
  return draw(
    oval(50, 50, 44, 44, BLUE) + oval(50, 50, 36, 36, '#fff') + [12, 3, 6, 9].map((n) => number(String(n), 50 + 28 * Math.sin((n * Math.PI) / 6), 54.5 - 28 * Math.cos((n * Math.PI) / 6), 13, INK)).join('') +
      [1, 2, 4, 5, 7, 8, 10, 11].map((n) => lines(`M${(50 + 31 * Math.sin((n * Math.PI) / 6)).toFixed(1)} ${(50 - 31 * Math.cos((n * Math.PI) / 6)).toFixed(1)}v.1`, 4)).join('') +
      lines(hand(hour / 12, 17), 6.5, RED) + lines(hand(hour % 1, 25), 4) + oval(50, 50, 3, 3, INK),
  );
};

/** 요일이 적힌 달력 */
export const calendar = (day: string) =>
  draw(
    box(12, 16, 76, 76, 7, '#fff') + shape('M12 38V23q0-7 7-7h62q7 0 7 7v15z', day === '일' ? RED : BLUE) + lines('M30 8v16M70 8v16', 7) + lines('M30 8v16M70 8v16', 2.5, '#fff') +
      `<text x="50" y="80" text-anchor="middle" font-family="'Gothic A1', sans-serif" font-size="38" font-weight="900" fill="${day === '일' ? '#C5281C' : INK}" stroke="none">${day}</text>`,
  );

const at = (one: string, x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})">${one}</g>`;
const table = lines('M18 60v36M82 60v36', 9) + lines('M18 60v36M82 60v36', 4, WOOD) + box(6, 52, 88, 11, 4, WOOD);
const chair = lines('M22 14v82M74 64v32', 9) + lines('M22 14v82M74 64v32', 4, WOOD) + lines('M22 24h.1M22 38h.1', 9, WOOD) + box(17, 56, 64, 11, 4, WOOD);
const bed = lines('M10 36v60M90 60v36', 9) + lines('M10 36v60M90 60v36', 4, WOOD) + box(10, 54, 80, 15, 5, BLUE) + box(14, 46, 20, 10, 4, '#fff');
/** 물건을 놓는 자리. 앞에 가리는 것(front)이 있으면 물건 위에 그려요 */
const PLACES: Record<string, (one: string) => string> = {
  'on-table': (o) => draw(table) + at(o, 28, 8, 0.44),
  'under-table': (o) => draw(table) + at(o, 34, 65, 0.32),
  'on-chair': (o) => draw(chair) + at(o, 31, 15, 0.42),
  'under-chair': (o) => draw(chair) + at(o, 33, 68, 0.29),
  'on-bed': (o) => draw(bed) + at(o, 42, 13, 0.42),
  'under-bed': (o) => draw(bed) + at(o, 36, 71, 0.27),
  'in-box': (o) => draw(shape('M16 50 28 38h44l12 12z', '#A8743F')) + at(o, 26, 6, 0.5) + draw(box(16, 50, 68, 44, 2, '#D9A56E') + shape('M16 50 4 62l8 4 12-12zM84 50l12 12-8 4-12-12z', '#E6BC8B')),
  'on-box': (o) => draw(box(18, 52, 64, 44, 2, '#D9A56E') + shape('M44 52h12v14H44z', '#F2DDB8')) + at(o, 28, 8, 0.44),
  'in-basket': (o) =>
    `<g fill="none" stroke="${INK}" stroke-width="8"><path d="M18 54C20 0 80 0 82 54"/></g><g fill="none" stroke="#D9A56E" stroke-width="3.5"><path d="M18 54C20 0 80 0 82 54"/></g>` + at(o, 27, 14, 0.46) + draw(shape('M12 54h76l-8 40H20z', '#D9A56E') + lines('M16 68h68M19 81h62M34 54l3 40M50 54v40M66 54l-3 40', 2.5, '#8A5030') + box(7, 49, 86, 10, 4, WOOD)),
  'by-door': (o) => draw(plain(box(4, 88, 92, 8, 3, '#E3E7EE')) + box(8, 8, 42, 84, 2, '#A8643A') + box(15, 16, 28, 28, 1, '#C98A55') + box(15, 52, 28, 30, 1, '#C98A55') + oval(45, 50, 2.5, 2.5, GOLD) + lines('M4 92h92', 4)) + at(o, 54, 48, 0.43),
};
export const PLACE_NAMES = Object.keys(PLACES);
export const placed = (one: string, where: string) => PLACES[where]?.(one);

/** 몇 월 며칠인지 적힌 달력. 5/3은 5월 3일 */
export const dated = (when: string) => {
  const [month, day] = when.split('/');
  return draw(box(12, 16, 76, 76, 7, '#fff') + shape('M12 40V23q0-7 7-7h62q7 0 7 7v17z', RED) + lines('M30 8v16M70 8v16', 7) + lines('M30 8v16M70 8v16', 2.5, '#fff')) + number(`${month}월`, 50, 36, 17, '#fff') + number(`${day}일`, 50, 78, 32, INK);
};
