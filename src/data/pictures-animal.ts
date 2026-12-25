// 동물 그림이에요. 가로세로 100 칸 안에 그려요. 테두리는 모두 같은 굵기예요.
const INK = '#1B2433';

const draw = (inner: string) =>
  `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
const eyes = (a: number, b: number, y: number) => `<path d="M${a} ${y}v.1M${b} ${y}v.1" stroke-width="8"/>`;
const smile = (y: number) => `<path d="M50 ${y}q-4 7-10 4M50 ${y}q4 7 10 4" fill="none"/>`;
const oval = (x: number, y: number, rx: number, ry: number, fill: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}"/>`;
const lines = (d: string, width = 3) => `<path d="${d}" fill="none" stroke-width="${width}"/>`;

export const ANIMALS: Record<string, string> = {
  dog: draw(
    oval(50, 52, 29, 33, '#E8BC86') +
      shape('M27 26C12 22 6 40 10 58c2 9 12 8 15-1 2-9 0-20 2-31zM73 26c15-4 21 14 17 32-2 9-12 8-15-1-2-9 0-20-2-31z', '#8A5A33') +
      oval(50, 66, 17, 14, '#FFF6E8') + shape('M45 72v7a5 5 0 0 0 10 0v-7z', '#F2788F') + oval(50, 59, 6, 4.5, INK) + smile(65) + eyes(38, 62, 46),
  ),
  cat: draw(
    shape('M18 50 17 14 42 28zM82 50 83 14 58 28z', '#F0A24A') + oval(50, 56, 35, 30, '#F6B860') +
      lines('M43 29v9M50 27v11M57 29v9', 4) + shape('M46 60h8l-4 5z', '#F2788F') + smile(65) + eyes(36, 64, 52) +
      lines('M6 56l16 3M6 68l16-3M94 56l-16 3M94 68l-16-3', 2),
  ),
  rabbit: draw(
    oval(36, 26, 9, 22, '#fff') + oval(64, 26, 9, 22, '#fff') +
      '<path d="M36 14v24M64 14v24" stroke="#F7A9BC" stroke-width="7"/>' +
      oval(50, 64, 29, 27, '#fff') + shape('M45.5 74h9v9h-9z', '#fff') + lines('M50 74v9', 2) + shape('M46 65h8l-4 5z', '#F2788F') + smile(70) + eyes(38, 62, 58),
  ),
  bear: draw(
    oval(24, 26, 12, 12, '#7B4A2B') + oval(76, 26, 12, 12, '#7B4A2B') + oval(50, 54, 36, 34, '#8F5A36') +
      oval(50, 67, 17, 13, '#E9C9A3') + oval(50, 60, 6, 4.5, INK) + smile(66) + eyes(35, 65, 47),
  ),
  lion: draw(
    shape('M50 6l10 7 12-3 6 11 12 4v13l8 10-6 11 1 13-11 5-6 11-13-1-11 8-11-7-13 2-7-11-12-5 1-13-6-11 7-10v-13l12-4 6-11 12 3z', '#B5622A') +
      oval(50, 52, 28, 27, '#F7C766') + shape('M44 57h12l-6 6z', INK) + smile(63) + eyes(39, 61, 47),
  ),
  tiger: draw(
    oval(24, 24, 11, 11, '#F28C28') + oval(76, 24, 11, 11, '#F28C28') + oval(50, 54, 37, 34, '#F79A3A') +
      shape('M43 21h14l-7 16zM14 46l15 4-15 6zM15 62l14 1-10 8zM86 46l-15 4 15 6zM85 62l-14 1 10 8z', INK) +
      oval(50, 69, 17, 13, '#fff') + shape('M45 60h10l-5 6z', '#F2788F') + smile(66) + eyes(37, 63, 49),
  ),
  monkey: draw(
    oval(14, 50, 11, 13, '#F0C9A0') + oval(86, 50, 11, 13, '#F0C9A0') + oval(50, 50, 35, 38, '#7B4A2B') +
      shape('M50 36c-7-9-25-5-24 9 0 8 5 10 4 17-1 13 10 20 20 20s21-7 20-20c-1-7 4-9 4-17 1-14-17-18-24-9z', '#F5D5B0') +
      lines('M47 60v.1M53 60v.1', 4) + lines('M39 69q11 9 22 0') + eyes(39, 61, 47),
  ),
  pig: draw(
    shape('M18 40 16 14 40 25zM82 40 84 14 60 25z', '#F28DAA') + oval(50, 55, 37, 33, '#F9B4C8') +
      oval(50, 63, 15, 11, '#F28DAA') + lines('M44 63v.1M56 63v.1', 7) + lines('M42 79q8 5 16 0') + eyes(34, 66, 47),
  ),
  cow: draw(
    lines('M28 22Q18 18 20 6M72 22q10-4 8-16', 9) + '<path d="M28 22Q18 18 20 6M72 22q10-4 8-16" fill="none" stroke="#F4E3CB" stroke-width="4"/>' +
      oval(14, 36, 12, 7, '#fff') + oval(86, 36, 12, 7, '#fff') +
      shape('M26 30c4-12 44-12 48 0 3 12-2 22-4 40H30c-2-18-7-28-4-40z', '#fff') +
      shape('M26 30c3-9 16-11 22-10 2 14-4 28-19 28-3-7-4-12-3-18z', INK) + oval(50, 74, 26, 16, '#F9B4C8') +
      lines('M40 72v.1M60 72v.1', 7) + lines('M42 82q8 4 16 0') + '<path d="M37 40v.1" stroke="#fff" stroke-width="11"/>' + eyes(37, 63, 40),
  ),
  horse: draw(
    shape('M56 12C36 12 20 30 16 52c-3 16-2 28-2 40h22V60z', '#4A2B18') +
      shape('M30 92c0-16-4-28 2-46 4-14 14-24 26-26l4-13 9 14c8 6 12 18 20 33 4 8 0 17-9 16-9-1-15-7-22-7-1 12 6 18 8 29z', '#A9683A') +
      lines('M62 7l-2 14M58 20q-10 6-14 18') + lines('M84 57v.1M66 38v.1', 7) + lines('M76 66q6-1 9-4'),
  ),
  fox: draw(
    shape('M12 44 14 8 40 26zM88 44 86 8 60 26z', '#E8702A') + shape('M50 90C38 84 12 66 12 44c0-12 18-22 38-22s38 10 38 22c0 22-26 40-38 46z', '#F08439') +
      shape('M50 90C38 84 14 68 12 47c14 2 28 8 38 26 10-18 24-24 38-26-2 21-26 37-38 43z', '#fff') + oval(50, 86, 6, 5, INK) + eyes(35, 65, 47),
  ),
  mouse: draw(
    oval(24, 30, 20, 20, '#AEB5C2') + oval(76, 30, 20, 20, '#AEB5C2') + '<g stroke="none">' + oval(24, 30, 11, 11, '#F7B6C6') + oval(76, 30, 11, 11, '#F7B6C6') + '</g>' +
      shape('M50 30c17 0 27 12 27 27S62 90 50 90 23 72 23 57s10-27 27-27z', '#C6CCD7') + oval(50, 82, 6, 5, '#F2788F') + eyes(39, 61, 57) +
      lines('M14 68l20 4M14 82l20-4M86 68l-20 4M86 82l-20-4', 2),
  ),
  elephant: draw(
    shape('M34 20C12 8 2 26 5 46c2 18 16 28 28 18zM66 20c22-12 32 6 29 26-2 18-16 28-28 18z', '#8E9BB3') +
      shape('M50 14c17 0 25 12 25 27 0 13-7 19-13 23v16c0 6 5 7 9 4l4 6c-8 7-24 6-24-9V68c-15-1-26-12-26-27 0-15 8-27 25-27z', '#A9B5CA') +
      lines('M52 72h9M52 80h9', 2) + eyes(39, 61, 42),
  ),
  chicken: draw(
    lines('M44 80v14M58 80v14M38 94h11M52 94h11', 4) + shape('M54 20c-3-9 4-13 7-7 2-8 10-7 9 1 7-3 11 4 6 10z', '#E53935') +
      shape('M8 36c10 2 18 14 26 14 12 0 14-10 16-20 2-9 9-13 16-13 10 0 16 8 16 18 0 7-3 12-3 20 0 16-13 27-29 27C24 82 8 64 8 36z', '#fff') +
      shape('M80 30l14 6-13 6z', '#FBB03B') + shape('M80 43c5 2 5 11 0 11s-6-8-3-11z', '#E53935') + shape('M30 56c4 14 20 16 28 4-8 1-20-2-28-4z', '#E9EDF4') + lines('M69 31v.1', 7),
  ),
  duck: draw(
    shape('M8 52c10 0 20 6 32 4 7-1 10-6 8-14C44 26 52 12 66 12s20 12 17 23c-2 7-3 10-1 19 4 20-10 30-32 30C24 84 10 72 8 52z', '#FFD84A') +
      shape('M82 24c6 4 12 5 16 4-1 9-9 13-17 10z', '#F58A1F') + shape('M28 62c6 14 26 14 36 0-10 1-26 1-36 0z', '#F5BE1E') + lines('M69 27v.1', 7) +
      '<path d="M4 90q8-7 16 0t16 0 16 0 16 0 16 0 12 0" fill="none" stroke="#2F6FE4" stroke-width="5"/>',
  ),
  bird: draw(
    lines('M46 78v12M58 78v12') + shape('M34 58 4 74l6-20z', '#2B62C9') +
      shape('M20 58c4-14 18-18 26-26 5-10 12-14 20-14 12 0 18 9 18 20 0 24-12 42-34 42-18 0-30-8-30-22z', '#5B9BF0') +
      shape('M83 30l14 5-13 7z', '#FBB03B') + shape('M82 46c-1 17-10 30-26 33 2-16 10-28 26-33z', '#fff') + shape('M26 56c4 14 22 16 30-2-9-6-22-4-30 2z', '#2B62C9') + lines('M71 33v.1', 7),
  ),
  fish: draw(
    shape('M68 50 95 28c-4 14-4 30 0 44z', '#F28C28') + shape('M38 30c4-12 16-14 24-12-2 6-2 12 0 18zM42 72c2 8 10 12 18 10-2-5-1-10 0-14z', '#F28C28') +
      shape('M5 52C14 34 28 26 44 26s26 12 34 25C70 66 58 76 44 76S14 68 5 52z', '#F7A94A') + lines('M36 32q9 19 0 39') + lines('M52 40q6 5 0 11M62 45q6 5 0 11', 2) + lines('M22 46v.1', 8),
  ),
  bee: draw(
    '<g transform="rotate(-20 42 24)">' + oval(42, 24, 13, 20, '#E3F0FF') + '</g><g transform="rotate(20 64 24)">' + oval(64, 24, 13, 20, '#E3F0FF') + '</g>' +
      shape('M86 52l11 7-12 5z', INK) + oval(54, 58, 35, 24, '#FFD02E') + shape('M46 35h11v46H46zM68 38l10 5v31l-10 5z', INK) + lines('M24 40Q16 34 14 26M32 36q-4-7-4-13') + lines('M33 53v.1', 8) + lines('M26 66q5 5 11 2'),
  ),
  bat: draw(
    shape('M50 46C42 30 24 24 4 26c6 8 6 14 5 24 8-4 14-2 18 6 6-4 12-1 15 6h16c3-7 9-10 15-6 4-8 10-10 18-6-1-10-1-16 5-24-20-2-38 4-46 20z', '#6B5B8C') +
      shape('M36 40 35 20l12 9h6l12-9-1 20z', '#8674AB') + oval(50, 50, 16, 22, '#8674AB') + shape('M44 55l3 6 3-6zM50 55l3 6 3-6z', '#fff') + lines('M42 55h16') + eyes(44, 56, 45),
  ),
  tail: draw(
    '<g stroke="#8894A8">' + shape('M20 40l-2-16 12 8h8l12-8-2 18c14 0 26 6 26 22v24H62V74H38v14H26V62C20 58 18 50 20 40z', '#D9DEE8') + '</g>' +
      '<path d="M72 62c14 2 18-10 12-20-4-8 0-14 6-14" fill="none" stroke-width="13"/><path d="M72 62c14 2 18-10 12-20-4-8 0-14 6-14" fill="none" stroke="#7E57C2" stroke-width="7"/>',
  ) + `<path d="M76 34 63 27l2 5H50v7h15l-2 5z" fill="${INK}" transform="translate(2 -14)"/>`,
};
