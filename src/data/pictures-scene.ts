// 찬트와 그림 이야기의 장면이에요. 낱말 그림을 배경 위에 모아서 만들어요. 가로세로 100 칸 안에 그려요.
import { box, draw, INK, lines, oval, plain, shape, SKIN } from './pictures-draw.ts';
import { clockAt } from './pictures-make.ts';

const SKY = '#CFE8FF';
const GRASS = '#A9DE8C';
const NIGHT = '#23305C';
const ROOM = '#FFF1D6';
const WOOD = '#DDB07A';
const RED = '#EA4335';
const HAT = '#FFD84A';

type Pose = 'stand' | 'run' | 'cheer' | 'sad' | 'reach' | 'dance';
/** 팔다리: [뒤에 그릴 다리, 앞에 그릴 팔] */
const POSES: Record<Pose, [string, string]> = {
  stand: ['M43 84v12M57 84v12', 'M36 64 27 77M64 64l9 13'],
  run: ['M42 82 26 88l-7-6M58 82l12 6-3 9', 'M37 64 24 72l-7-8M63 64l12 5 7-9'],
  cheer: ['M43 84 37 96M57 84l6 12', 'M37 63 20 48M63 63l17-15'],
  sad: ['M43 84v12M57 84v12', 'M37 66 32 82M63 66l5 16'],
  reach: ['M43 84v12M57 84v12', 'M37 65 29 78M63 64l20-6'],
  dance: ['M43 82 34 95M57 82l14 3-2 11', 'M37 64 21 72M63 63 80 47'],
};

/** 낱말 그림(P)으로 장면을 만들어요 */
export function scenes(P: Record<string, string>): Record<string, string> {
  const at = (inner: string, x: number, y: number, k: number, flip = false) =>
    `<g transform="translate(${flip ? x + 100 * k : x} ${y}) scale(${flip ? -k : k} ${k})">${inner}</g>`;
  const paint = (name: string, ...swap: [string, string][]) => swap.reduce((s, [a, b]) => s.replaceAll(a, b), P[name]);
  /** 네모 배경: 하늘(벽)과 땅(바닥) */
  const land = (top: string, ground = '', y = 66) =>
    draw(box(3, 3, 94, 94, 12, top) + (ground ? shape(`M3 ${y}h94V85q0 12-12 12H15Q3 97 3 85z`, ground) : ''));
  const limb = (d: string, color: string) => lines(d, 11) + lines(d, 6, color);
  /** 두 발로 선 친구. 머리는 낱말 그림을 써요 */
  const body = (head: string, skin: string, shirt: string, pose: Pose, x: number, y: number, k: number, flip = false) =>
    at(draw(limb(POSES[pose][0], skin) + oval(50, 72, 17, 18, shirt) + limb(POSES[pose][1], skin)) + at(head, 22, 0, 0.56), x, y, k, flip);

  const blackCat = P.cat.replaceAll('#F0A24A', '#2B303B').replaceAll('#F6B860', '#3F4654').replaceAll(INK, '#0E131C');
  const redBird = paint('bird', ['#5B9BF0', '#F0554A'], ['#2B62C9', '#B92D22']);
  const blueFish = paint('fish', ['#F7A94A', '#6AA8F7'], ['#F28C28', '#2F6FE4']);
  const brownDog = paint('dog', ['#E8BC86', '#A9713F'], ['#8A5A33', '#6B3F1F']);
  const duck = P.duck.replace(/<path d="M4 90q[^>]*\/>/, '');
  const landDuck = draw(lines('M42 80v14h-8M56 80v14h-8', 5) + lines('M42 80v14h-8M56 80v14h-8', 2, '#F58A1F')) + duck;
  const move = (d: string) => lines(d, 4, '#8A97AD');
  const note = (x: number, y: number, color: string) => plain(oval(x, y, 4.5, 3.5, color)) + lines(`M${x + 4} ${y}v-14l7 3`, 2.5, color);
  const waves = shape('M3 62q8-7 16 0t16 0 16 0 16 0 16 0 14 0v23q0 12-12 12H15Q3 97 3 85z', '#6BB8F7');
  const girl = P.girl;
  const boy = P.boy;
  const mina = (pose: Pose, x: number, y: number, k: number, flip = false) => body(girl, SKIN, RED, pose, x, y, k, flip);
  const jun = (pose: Pose, x: number, y: number, k: number, flip = false) => body(boy, SKIN, '#4C8BF5', pose, x, y, k, flip);
  const rabbit = (pose: Pose, x: number, y: number, k: number, flip = false) => body(P.rabbit, '#fff', '#4C8BF5', pose, x, y, k, flip);
  const pig = (pose: Pose, x: number, y: number, k: number) => body(P.pig, '#F9B4C8', '#34A853', pose, x, y, k);
  const bear = (pose: Pose, x: number, y: number, k: number) => body(P.bear, '#8F5A36', HAT, pose, x, y, k);
  const thought = (inner: string) => draw(oval(74, 25, 21, 17, '#fff') + oval(55, 43, 3.5, 3, '#fff') + oval(50, 49, 2, 2, '#fff')) + inner;
  const question = `<text x="74" y="33" text-anchor="middle" font-family="Andika, sans-serif" font-size="24" font-weight="700" fill="${INK}">?</text>`;
  const clock = (hour: number) => at(clockAt(hour), 5, 5, 0.36);
  const flags = lines('M4 14q46 16 92 0', 2) + [14, 32, 50, 68, 86].map((x, i) => shape(`M${x - 5} ${[17, 20, 21, 20, 17][i]}h10l-5 10z`, [RED, HAT, '#34A853', '#4C8BF5', '#F28BB8'][i])).join('');
  const medal = (x: number, y: number) => draw(lines(`M${x - 4} ${y - 8} ${x} ${y}l4-8`, 2.5, RED) + oval(x, y + 2, 4.5, 4.5, '#FFC21A'));
  const room = land(ROOM, WOOD, 72);
  const bed = draw(lines('M12 44v44M90 60v28', 8) + lines('M12 44v44M90 60v28', 3.5, '#A8643A') + box(12, 56, 78, 13, 4, '#4C8BF5') + box(16, 47, 22, 11, 4, '#fff'));
  const openBox = draw(shape('M34 56h50l8 10H26z', '#A8743F'));
  const boxFront = draw(box(28, 66, 62, 27, 2, '#D9A56E') + shape('M28 66 18 74l8 4 10-12zM90 66l7 8-8 4-9-12z', '#E6BC8B'));
  const smallGarden = land(SKY, GRASS, 60) + draw([14, 32, 50, 68, 86].map((x) => shape(`M${x - 6} 70V46l6-7 6 7v24z`, '#fff')).join('') + lines('M5 54h90M5 64h90', 3));
  /** 모자를 쓴 강아지. 처음에는 모자 아래로 발만 보여요 */
  const hatOnly = at(P.hat, 28, 42, 0.5) + draw(limb('M44 82v9M58 82v9', '#E8BC86'));

  return {
    // 찬트: 색깔과 동물
    'c1-1': land(SKY) + draw(plain(oval(24, 78, 14, 6, '#fff') + oval(76, 22, 14, 6, '#fff')) + move('M8 40h12M8 52h9')) + at(redBird, 20, 18, 0.68),
    'c1-2': land('#BFE3FF') + draw(shape('M3 24q8-7 16 0t16 0 16 0 16 0 16 0 14 0v61q0 12-12 12H15Q3 97 3 85z', '#A8D8FA') + lines('M18 90q-5-9 0-17M26 90q5-7 1-13', 4, '#34A853')) + at(blueFish, 16, 24, 0.66) + draw(oval(12, 46, 3, 3, '#fff') + oval(9, 36, 2, 2, '#fff')),
    'c1-3': land(SKY, GRASS, 76) + draw(plain(oval(50, 86, 20, 4, '#7FBF63')) + move('M38 80v-7M50 80v-9M62 80v-7')) + body(P.rabbit, '#fff', '#fff', 'cheer', 18, 4, 0.68),
    'c1-4': land(SKY, GRASS, 70) + draw(move('M6 48h14M6 58h10M6 68h14')) + body(brownDog, '#A9713F', '#A9713F', 'run', 18, 14, 0.76),
    'c1-5': land(SKY, GRASS, 62) + draw(move('M6 52h12M6 64h9')) + at(landDuck, 24, 20, 0.7),
    'c1-6': land(NIGHT) + draw(shape('M78 10a13 13 0 1 0 10 22 12 12 0 0 1-10-22z', '#FFE27A') + oval(50, 84, 40, 9, RED) + oval(58, 68, 28, 17, '#3F4654') + lines('M84 72q10 8 0 12', 8, '#3F4654')) + at(blackCat.replace(/<path d="M36 52v.1M64 52v.1"[^>]*>/, '<path d="M29 52q7 6 13 0M58 52q7 6 13 0" fill="none" stroke="#fff" stroke-width="4"/>'), 10, 36, 0.52) + `<text x="34" y="32" font-family="Andika, sans-serif" font-size="17" font-weight="700" fill="#fff">z z</text>`,
    'c1-7': land(ROOM, '#F3C98B', 74) + at(P.pig, 20, 6, 0.6) + draw(oval(50, 84, 32, 9, '#fff')) + at(P.apple, 26, 60, 0.26) + at(P.carrot, 48, 60, 0.26) + draw(limb('M14 76 28 80M86 76 74 80', '#F9B4C8')),
    'c1-8': land('#FFE1EF', '#F7B6D2', 74) + draw(note(48, 20, RED) + note(16, 32, '#2F6FE4') + note(80, 28, '#1E7E3A')) + body(P.rabbit, '#fff', '#fff', 'dance', 1, 34, 0.48) + body(brownDog, '#A9713F', '#A9713F', 'cheer', 27, 42, 0.48) + body(P.pig, '#F9B4C8', '#F9B4C8', 'dance', 51, 34, 0.48, true),
    // 찬트: 하루 시간
    'c2-1': land('#FFF0B8', GRASS, 74) + at(P.sun, 48, 5, 0.45) + clock(7) + mina('cheer', 26, 38, 0.56),
    'c2-2': land(SKY, GRASS, 74) + at(P.school, 58, 34, 0.38) + clock(8) + draw(move('M8 66h9M8 74h7')) + jun('run', 16, 38, 0.54),
    'c2-3': land(ROOM, WOOD, 74) + clock(9) + at(girl, 48, 8, 0.44) + at(P.book, 27, 46, 0.5),
    'c2-4': land(ROOM, WOOD, 74) + clock(12) + at(boy, 48, 8, 0.44) + at(P.lunch, 27, 46, 0.5),
    'c2-5': land(SKY, GRASS, 70) + clock(3) + mina('run', 42, 26, 0.56, true) + at(P.ball, 14, 66, 0.26),
    'c2-6': land('#FFE3C4', WOOD, 74) + clock(6) + at(girl, 42, 14, 0.3) + at(boy, 67, 14, 0.3) + at(P.soup, 30, 42, 0.52),
    'c2-7': land('#3B4263', '#2E3450', 74) + clock(10) + draw(lines('M72 4v14', 4) + shape('M54 38q0-20 18-20t18 20z', '#8A97AD') + oval(72, 40, 5, 4, '#5A6480')) + draw(lines('M52 36v18', 2.5, '#fff') + limb('M36 82 50 60', SKIN)) + body(boy, SKIN, '#4C8BF5', 'stand', 6, 42, 0.52),
    'c2-8': P['say-night'],
    // 그림 이야기: 잃어버린 모자
    's1-1': room + mina('sad', 2, 32, 0.6) + thought(question),
    's1-2': room + bed + at(P.ball, 46, 69, 0.24) + at(girl, 10, 62, 0.32),
    's1-3': room + at(girl, 2, 34, 0.36) + openBox + at(P.robot, 38, 28, 0.44) + boxFront,
    's1-4': room + at(P.chair, 38, 30, 0.62) + at(P.bag, 53, 31, 0.32) + mina('reach', 0, 38, 0.52),
    's1-5': room + mina('reach', 0, 34, 0.58) + jun('stand', 42, 34, 0.58, true) + draw(lines('M46 24v-9M37 27l-5-7M55 27l5-7', 3.5, '#E0A800')),
    's1-6': land(SKY, GRASS, 60) + at(P.hat, 34, 20, 0.44) + smallGarden.slice(land(SKY, GRASS, 60).length) + draw(lines('M30 30l-7-5M56 20v-8M82 30l7-5', 3.5, RED)) + at(girl, 8, 68, 0.27),
    's1-7': smallGarden + draw(move('M80 78h10M80 88h7')) + at(hatOnly, 8, 4, 0.95) + at(girl, 66, 6, 0.3),
    's1-8': land(SKY, GRASS, 70) + body(P.dog, '#E8BC86', '#E8BC86', 'cheer', 36, 28, 0.66) + at(P.hat, 48, 10, 0.4) + mina('cheer', -4, 34, 0.56) + at(`<path d="M80 94C52 74 64 54 80 68c16-14 28 6 0 26z" fill="${RED}" stroke="${INK}" stroke-width="4"/>`, 14, -4, 0.4),
    // 그림 이야기: 동물 친구들의 운동회
    's2-1': land(SKY, GRASS, 66) + draw(flags) + at(P.sun, 6, 22, 0.26) + bear('cheer', 28, 28, 0.46) + pig('cheer', 54, 30, 0.46) + rabbit('stand', 6, 46, 0.5) + at(landDuck, 66, 62, 0.3),
    's2-2': land(SKY, '#E8A87C', 60) + draw(lines('M5 78h90', 3, '#fff') + move('M6 44h16M6 54h11M6 64h15')) + rabbit('run', 20, 8, 0.8),
    's2-3': land(SKY, '#E8A87C', 60) + draw(lines('M5 78h90', 3, '#fff')) + at(landDuck.replace('M69 27v.1', 'M66 28q4-3 7 1'), 8, 26, 0.6) + draw(shape('M50 42q5 8 0 12-6-4 0-12z', '#6BB8F7')) + rabbit('run', 66, 30, 0.3),
    's2-4': land(SKY, '#E8A87C', 60) + draw(lines('M5 78h90', 3, '#fff')) + at(landDuck, 2, 38, 0.52) + rabbit('reach', 40, 18, 0.74, true),
    's2-5': land(SKY) + draw(shape('M3 58h38l-6 39H15Q3 97 3 85z', GRASS) + shape('M41 58h56v27q0 12-12 12H35z', '#6BB8F7') + lines('M54 72q5-5 10 0t10 0M60 84q5-5 10 0t10 0', 3, '#fff')) + rabbit('sad', -4, 14, 0.62) + draw(shape('M42 22q5 7 0 11-6-4 0-11z', '#6BB8F7')),
    's2-6': land(SKY) + at(P.rabbit, 24, 6, 0.42) + draw(oval(43, 50, 13, 12, '#4C8BF5') + limb('M50 48 60 42', '#fff')) + at(duck, 18, 28, 0.66) + draw(waves + lines('M14 78q5-5 10 0t10 0M58 84q5-5 10 0t10 0', 3, '#fff')),
    's2-7': land(SKY, '#E8A87C', 66) + draw(lines('M12 90V26M88 90V26', 5) + box(8, 14, 84, 16, 3, '#fff') + plain([...Array(10).keys()].map((i) => box(10 + i * 8, i % 2 ? 22 : 16, 8, 6, 0, INK)).join(''))) + rabbit('cheer', 10, 34, 0.56) + at(landDuck, 50, 50, 0.4),
    's2-8': land('#FFF0B8', GRASS, 72) + draw(flags) + bear('cheer', 6, 26, 0.44) + pig('cheer', 50, 26, 0.44) + rabbit('stand', 12, 42, 0.52) + at(landDuck, 50, 54, 0.38) + medal(38, 79) + medal(74, 78),
    // 과일 우유 만들기 (읽기: 만드는 순서)
    'fruit-wash': at(P.apple, 27, 40, 0.46) + draw(shape('M10 14h42a14 14 0 0 1 14 14v8H52v-6H10z', '#C9D3E2') + box(24, 5, 14, 9, 3, '#4C8BF5') + lines('M55 42v8M63 42v8M59 50v7M67 52v7M51 54v6', 4, '#6BB8F7') + shape('M8 76h84q-4 18-18 18H26Q12 94 8 76z', '#DDF0FF') + lines('M20 84q6-5 12 0t12 0 12 0 12 0 10 0', 3, '#6BB8F7')),
    'fruit-cut': draw(box(5, 58, 90, 32, 8, WOOD) + shape('M46 36C32 28 14 36 16 54c1 15 14 24 30 22z', '#FFF6DC') + shape('M66 36c14-8 32 0 30 18-1 15-14 24-30 22z', RED) + oval(39, 55, 2.5, 5, '#8A5A34') + shape('M51 14h9v56q-9-4-9-18z', '#E3EAF4') + box(49, 2, 13, 18, 4, '#5E6A80')),
    'table-clean': draw(lines('M18 62v32M82 62v32', 7) + box(5, 50, 90, 13, 4, WOOD) + shape('M34 50q-2-12 12-12h22q8 0 8 12z', '#6BB8F7') + shape('M80 8l4 10 10 4-10 4-4 10-4-10-10-4 10-4z', HAT) + shape('M20 16l3 8 8 3-8 3-3 8-3-8-8-3 8-3z', HAT)),
  };
}
