// 낱말 그림이에요. 가로세로 100 칸 안에 그린 SVG 조각이고, 이모지는 쓰지 않아요.
// 색깔이 아닌 그림은 보라색으로 칠해요. purple은 배우는 낱말이 아니라서 색깔 낱말과 헷갈리지 않아요.
import { ANIMALS } from './pictures-animal.ts';
import { days } from './pictures-day.ts';
import { digital } from './pictures-digital.ts';
import { seasons } from './pictures-season.ts';
import { jobs } from './pictures-job.ts';
import { healthy } from './pictures-health.ts';
import { shopping } from './pictures-shop.ts';
import { town } from './pictures-town.ts';
import { FOODS } from './pictures-food.ts';
import { LIFE } from './pictures-life.ts';
import { aged, cake, calendar, dated, clockAt, placed } from './pictures-make.ts';
import { MORE } from './pictures-more.ts';
import { scenes } from './pictures-scene.ts';
import { SPEAK } from './pictures-talk.ts';
import { PEOPLE } from './pictures-people.ts';
import { THINGS } from './pictures-things.ts';

const INK = '#1B2433';
const MAIN = '#7E57C2';
const PALE = '#D9DEE8';

const splat = (color: string) =>
  `<path d="M50 10c9 0 11 10 19 12s17-2 20 7-8 13-7 21 11 12 7 21-14 5-20 9-8 11-18 11-10-9-18-11-17 2-20-7 7-12 6-21-10-13-6-21 13-4 20-8 7-13 17-13z" fill="${color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;

const box = (x: number, y: number, s: number, on: boolean) =>
  `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s / 8}" fill="${on ? MAIN : PALE}" stroke="${on ? INK : '#8894A8'}" stroke-width="3"/>`;

const pencil = (y: number, w: number, on: boolean) =>
  `<path d="M8 ${y - 9}h${w - 16}l14 9-14 9H8z" fill="${on ? MAIN : PALE}" stroke="${on ? INK : '#8894A8'}" stroke-width="3" stroke-linejoin="round"/>`;

/** 가리키는 화살표 (끝이 x, y) */
const point = (x: number, y: number) => `<path d="M${x} ${y}l-9-12h5v-13h8v13h5z" fill="${INK}"/>`;

const bulb = (on: boolean) =>
  `<rect x="6" y="6" width="88" height="88" rx="12" fill="${on ? '#FFF6CF' : '#2A3040'}" stroke="${INK}" stroke-width="3"/>` +
  (on ? '<path d="M50 14v8M21 25l6 6M79 25l-6 6M13 50h8M79 50h8" stroke="#E0A800" stroke-width="5" stroke-linecap="round"/>' : '') +
  `<path d="M50 30a19 19 0 0 0-10 35v6h20v-6a19 19 0 0 0-10-35z" fill="${on ? '#FFD53D' : '#4A5266'}" stroke="${on ? INK : '#77819A'}" stroke-width="3"/>` +
  `<path d="M42 78h16M45 84h10" stroke="${on ? INK : '#77819A'}" stroke-width="4" stroke-linecap="round"/>`;

export const PICTURES: Record<string, string> = {
  ...ANIMALS,
  ...FOODS,
  ...THINGS,
  ...PEOPLE,
  ...MORE,
  ...LIFE,
  ...SPEAK,
  red: splat('#E53935'),
  blue: splat('#2F6FE4'),
  yellow: splat('#FFDD33'),
  green: splat('#2E9E4F'),
  orange: splat('#FB8C00'),
  pink: splat('#F79AC0'),
  brown: splat('#7B4A2B'),
  black: splat('#151515'),
  white: splat('#FFFFFF'),
  gray: splat('#9AA0A6'),
  big: box(6, 32, 56, true) + box(72, 66, 22, false) + point(34, 27),
  small: box(6, 32, 56, false) + box(72, 66, 22, true) + point(83, 61),
  long: pencil(46, 86, true) + pencil(78, 40, false) + point(46, 34),
  short: pencil(30, 86, false) + pencil(78, 40, true) + point(24, 66),
  light: bulb(true),
  dark: bulb(false),
  circle: `<circle cx="50" cy="50" r="36" fill="none" stroke="${MAIN}" stroke-width="9"/>`,
  star: `<path d="M50 10l12.4 25.2 27.8 4-20.1 19.6 4.7 27.7L50 73.4 25.2 86.5l4.7-27.7L9.8 39.2l27.8-4z" fill="${MAIN}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
  line: `<path d="M12 74 88 26" stroke="${MAIN}" stroke-width="9" stroke-linecap="round"/>`,
  color:
    `<path d="M50 12C26 12 8 28 8 49s17 38 38 38c8 0 10-5 8-11-3-8 2-13 10-13h12c10 0 16-6 16-15C92 27 73 12 50 12z" fill="#F4E3CB" stroke="${INK}" stroke-width="3"/>` +
    '<circle cx="30" cy="36" r="7" fill="#E53935"/><circle cx="50" cy="27" r="7" fill="#FFDD33"/><circle cx="71" cy="36" r="7" fill="#2E9E4F"/><circle cx="25" cy="57" r="7" fill="#2F6FE4"/>',
};

Object.assign(PICTURES, days(PICTURES));
Object.assign(PICTURES, town(PICTURES));
Object.assign(PICTURES, shopping(PICTURES));
Object.assign(PICTURES, healthy(PICTURES));
Object.assign(PICTURES, jobs(PICTURES));
Object.assign(PICTURES, seasons(PICTURES));
Object.assign(PICTURES, digital(PICTURES));
const SCENES = scenes(PICTURES);

const BADGE: Record<string, string> = {
  love: '<path d="M80 94C52 74 64 54 80 68c16-14 28 6 0 26z" fill="#EA4335" stroke="#fff" stroke-width="4" paint-order="stroke"/>',
  yes: '<circle cx="80" cy="80" r="17" fill="#fff"/><circle cx="80" cy="80" r="11.5" fill="none" stroke="#1E7E3A" stroke-width="6.5"/>',
  no: '<circle cx="80" cy="80" r="17" fill="#fff"/><path d="M71 71l18 18M89 71 71 89" fill="none" stroke="#C5281C" stroke-width="7" stroke-linecap="round"/>',
};
/** 여러 개를 놓는 자리 [x, y, 크기] */
const PLACES: Record<number, [number, number, number][]> = {
  1: [[22, 22, 0.56]],
  2: [[2, 26, 0.47], [51, 26, 0.47]],
  3: [[27, 3, 0.45], [3, 52, 0.45], [52, 52, 0.45]],
  4: [[3, 3, 0.45], [52, 3, 0.45], [3, 52, 0.45], [52, 52, 0.45]],
  5: [[2, 2, 0.37], [61, 2, 0.37], [31.5, 31.5, 0.37], [2, 61, 0.37], [61, 61, 0.37]],
  6: [[1, 14, 0.31], [34.5, 14, 0.31], [68, 14, 0.31], [1, 55, 0.31], [34.5, 55, 0.31], [68, 55, 0.31]],
};

/** 그림 이름으로 SVG 조각을 만들어요. 'cup*3'은 컵 세 개, 'milk+no'는 우유에 엑스 표시(love 하트, yes 동그라미)예요.
 * 'cake#7'은 일곱 살 케이크, 'brother#5'는 다섯 살, 'time#4.5'는 네 시 반, 'day#월'은 월요일, 'date#5/3'은 5월 3일, 'cap@on-table'은 탁자 위 모자, 's1-3'은 이야기의 세 번째 장면이에요. */
export function pictureOf(name: string): string | undefined {
  const [thing, mark] = name.split(/[+*#@]/);
  if (name.includes('#')) {
    if (thing === 'time') return clockAt(Number(mark));
    if (thing === 'day') return calendar(mark);
    if (thing === 'date') return dated(mark);
    return thing === 'cake' ? cake(mark) : PICTURES[thing] && aged(PICTURES[thing], mark);
  }
  if (name.includes('@')) return PICTURES[thing] && placed(PICTURES[thing], mark);
  const one = PICTURES[thing] ?? SCENES[thing];
  if (!one || !mark) return one;
  if (name.includes('*')) return PLACES[Number(mark)]?.map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${one}</g>`).join('');
  return BADGE[mark] && one + BADGE[mark];
}
