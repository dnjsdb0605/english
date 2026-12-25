// 그림을 그릴 때 함께 쓰는 도구예요. 테두리는 모두 같은 굵기예요.
export const INK = '#1B2433';
export const SKIN = '#FFD9B8';

export const draw = (inner: string) =>
  `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
export const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
export const oval = (x: number, y: number, rx: number, ry: number, fill: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
export const box = (x: number, y: number, w: number, h: number, r: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
export const lines = (d: string, width = 3, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
export const plain = (inner: string) => `<g stroke="none">${inner}</g>`;
export const turn = (angle: number, inner: string) => `<g transform="rotate(${angle} 50 50)">${inner}</g>`;
export const eyes = (a: number, b: number, y: number) => lines(`M${a} ${y}v.1M${b} ${y}v.1`, 7);
