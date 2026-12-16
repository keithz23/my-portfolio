// Coordinates are whole pixels in a 144 × 96 scene.
export const width = 144;
export const height = 96;

export type Scene = {
  time: number;
  night: number;
  ferry: number;
  direction: number;
  wake: number;
  flight: { star: boolean; progress: number } | null;
};

const { round, sin, cos } = Math;
const unit = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const n = unit(v);
  return n * n * (3 - 2 * n);
};

// Each material has a daylight, sunset and moonlight color.
const palette = {
  ink: [0x223845, 0x292b4e, 0x131f36],
  slate: [0x426677, 0x55536d, 0x263d5a],
  teal: [0x72a6a6, 0x938097, 0x487490],
  far: [0xc9d8cc, 0xdca298, 0x243651],
  lit: [0xfff1c9, 0xffe4a3, 0xffe7a8],
  gold: [0xf4b64e, 0xffac59, 0xffb64c],
  roof: [0xbc5330, 0xaf4540, 0x833e38],
  cloud: [0xf4dfc6, 0xed9681, 0x37445a],
  leaf: [0x327260, 0x465565, 0x1b5150],
  water: [0x6aaba9, 0x726f93, 0x265574],
  cream: [0xfffcf0, 0xfff3d8, 0xfcf9db],
  mist: [0xa9cbc1, 0xc699a0, 0x33546d],
  peach: [0xf9d699, 0xef9671, 0x42648b],
  amber: [0xe99a59, 0xe76854, 0xa86968],
  red: [0xa94430, 0xd74f43, 0xff8965],
  glass: [0x517e82, 0x9c737b, 0x345a78],
};

function colors(night: number) {
  const from = night < 0.5 ? 0 : 1;
  const blend = smooth(night * 2 - from);
  function channel(a: number, b: number, shift: number) {
    const start = (a >> shift) & 255;
    const end = (b >> shift) & 255;
    return round(start + (end - start) * blend);
  }
  const result = {} as Record<keyof typeof palette, string>;
  for (const name of Object.keys(palette) as (keyof typeof palette)[]) {
    const a = palette[name][from];
    const b = palette[name][from + 1];
    result[name] = `rgb(${channel(a, b, 16)},${channel(a, b, 8)},${channel(a, b, 0)})`;
  }
  return result;
}

const daylight = colors(0);
const moonlight = colors(1);

export function drawSaigon(ctx: CanvasRenderingContext2D, scene: Scene) {
  const { time: t, ferry, direction, wake, flight } = scene;
  const n = smooth(scene.night);
  const {
    ink,
    slate,
    teal,
    far,
    lit,
    gold,
    roof,
    cloud,
    leaf,
    water,
    cream,
    mist,
    peach,
    amber,
    red,
    glass,
  } = n === 0 ? daylight : n === 1 ? moonlight : colors(n);

  function box(x: number, y: number, w: number, h: number, c: string, a = 1) {
    if (a <= 0 || w <= 0 || h <= 0) return;
    ctx.fillStyle = c;
    ctx.globalAlpha = unit(a);
    ctx.fillRect(round(x), round(y), round(w), round(h));
  }
  function disk(x: number, y: number, r: number, c: string, a = 1) {
    for (let j = -r; j <= r; j++) {
      const half = round(Math.sqrt(r * r + r * 0.35 - j * j));
      box(x - half, y + j, half * 2 + 1, 1, c, a);
    }
  }
  function sparkle(x: number, y: number, c: string, a: number, size = 1) {
    box(x, y, 1, 1, c, a);
    for (let k = 1; k <= size; k++) {
      const opacity = a * (1 - k / (size + 1));
      box(x + k, y, 1, 1, c, opacity);
      box(x - k, y, 1, 1, c, opacity);
      box(x, y + k, 1, 1, c, opacity);
      box(x, y - k, 1, 1, c, opacity);
    }
  }

  function paintSky() {
    // Low layers of haze: the outer edges step back into the page.
    const sunset = sin(Math.PI * n);
    for (let y = 22; y < 74; y += 3) {
      const span = round(25 + Math.sqrt(y - 22) * 5.4 + sin(y * 1.72) * 3);
      box(72 - span, y, span * 2, 3, y < 42 ? mist : peach, ((0.08 + 0.16 * sunset) * (y - 22)) / 51);
    }
    const sunY = 42 + 44 * smooth(n / 0.69),
      sunX = 65 - 10 * smooth(n / 0.72);
    const sunOpacity = 1 - smooth((n - 0.4) / 0.23);
    if (sunOpacity > 0) {
      disk(sunX, sunY, 28, gold, 0.075 * sunOpacity);
      for (let j = -23; j <= 23; j++) {
        const w = round(Math.sqrt(540 - j * j));
        const color = j < -10 ? peach : j < 0 ? gold : j < 12 ? amber : roof;
        box(sunX - w, sunY + j, 2 * w + 1, 1, color, sunOpacity);
      }
      box(sunX - 17, sunY - 9, 21, 1, cream, 0.36 * sunOpacity);
      box(sunX - 22, sunY + 6, 35, 1, cream, 0.32 * sunOpacity);
    }
    const moon = smooth((n - 0.37) / 0.63);
    if (moon > 0) {
      const mx = 78 - 15 * moon,
        my = 74 - 49 * moon;
      disk(mx, my, 17, lit, 0.044 * moon);
      disk(mx, my, 13, lit, 0.085 * moon);
      disk(mx, my, 9, cream, moon);
      disk(mx + 3, my - 3, 2, peach, 0.22 * moon);
      disk(mx + 5, my + 1, 1, peach, 0.26 * moon);
      box(mx - 4, my + 5, 4, 1, peach, 0.31 * moon);
    }
    const stars = smooth((n - 0.43) / 0.49);
    if (stars > 0) {
      for (const [i, [x, y]] of [
        [10, 33],
        [23, 15],
        [30, 26],
        [39, 7],
        [53, 15],
        [75, 10],
        [82, 27],
        [120, 20],
        [107, 12],
        [136, 32],
        [128, 13],
        [15, 24],
        [44, 20],
        [57, 40],
        [114, 33],
        [69, 6],
        [102, 24],
      ].entries()) {
        const a = (0.65 + 0.3 * sin(t * 1.65 + i * 3.6)) * stars;
        if (i % 4 === 1) sparkle(x, y, cream, a, 1);
        else box(x, y, 1, 1, i % 2 ? lit : cream, a);
      }
    }
    for (const [i, [x, y, w]] of [
      [6, 33, 25],
      [16, 26, 12],
      [53, 39, 29],
      [111, 29, 24],
      [114, 36, 14],
      [68, 20, 12],
      [9, 45, 18],
    ].entries()) {
      const u = ((x + t * (0.62 + (i % 3) * 0.28) + w) % (144 + w * 1.5)) - w;
      const opacity = Math.min(1, unit((u + w) / 12), unit((144 - u) / 12)) * (1 - 0.48 * n);
      box(u, y, w, 1, cloud, opacity);
      box(u + 3, y - 1, w - 6, 1, cloud, opacity);
      if (w > 15) {
        box(u + 6, y - 3, 8, 2, cloud, opacity);
        box(u + 8, y - 4, 4, 1, cloud, opacity);
        box(u + 15, y - 2, 4, 1, cloud, opacity);
        box(u + 3, y + 2, 9, 1, peach, opacity * 0.6);
      }
    }
    if (n < 0.53)
      for (const [i, [ox, oy]] of [
        [0, 0],
        [8, -6],
        [15, -1],
      ].entries()) {
        const x = ((35 + ox + t * 3.2) % 178) - 8,
          y = 16 + oy + round(sin(0.7 * t + i) * 1.6);
        const flap = sin(3.4 * t - i * 1.6) > 0.2 ? -1 : 0;
        const a = 1 - smooth(n / 0.53);
        box(x, y, 1, 1, ink, a);
        box(x - 2, y + flap, 2, 1, slate, a);
        box(x + 1, y + flap, 2, 1, slate, a);
      }
  }

  function paintBuildings() {
    function windowPane(x: number, y: number, h = 1) {
      const seed = (x * 13 + y * 23 + x * y * 3) % 97;
      const dusk = smooth((n - 0.34 - seed * 0.004) / 0.2);
      const glow = seed % 4 === 1 ? 0.95 : seed % 4 === 0 ? 0.1 : seed % 5 === 0 ? 0.55 : 0;
      const flicker = seed % 11 === 2 ? 0.79 * smooth((sin(0.81 * t + seed) - 0.26) * 1.6) : 0;
      box(x, y, 1, h, seed % 9 === 0 && n < 0.48 ? lit : teal, 0.8);
      box(x, y, 1, h, seed % 3 === 0 ? lit : gold, dusk * (glow + flicker));
    }
    for (let x = 5; x < 139; x += 6) {
      const h = 15 + ((x * 17) % 19);
      box(x, 75 - h, 6, h, far);
      box(x + 1, 73 - h, 3, 2, far);
      box(x, 75 - h, 1, h, mist, 0.56);
    }
    for (const [x, y, w] of [
      [8, 57, 8],
      [16, 48, 9],
      [25, 53, 8],
      [46, 50, 7],
      [55, 43, 10],
      [67, 50, 8],
      [73, 45, 9],
      [104, 50, 8],
      [109, 40, 8],
      [119, 52, 10],
      [130, 57, 6],
    ]) {
      box(x, y, w, 74 - y, slate);
      box(x + w - 2, y, 2, 74 - y, ink);
      box(x, y, w - 2, 1, teal);
      box(x + 2, y - 2, w - 5, 2, glass);
      for (let j = y + 3; j < 70; j += 3) for (let k = x + 1; k < x + w - 2; k += 2) windowPane(k, j);
    }
    // Landmark 81 and the neighbouring stepped towers.
    box(94, 4, 1, 19, ink);
    box(94, 4, 1, 1, red);
    sparkle(94, 4, red, n * (0.62 + 0.3 * cos(t * 2.6)), 1);
    for (const [x, y, w] of [
      [93, 12, 3],
      [92, 17, 5],
      [90, 22, 8],
      [87, 28, 13],
      [85, 34, 18],
      [83, 41, 22],
      [81, 48, 26],
    ]) {
      box(x, y, w, 73 - y, ink);
      box(x, y, 1, 73 - y, teal);
      box(x + 1, y, w - 2, 1, glass);
      for (let i = x + 2; i < x + w - 1; i += 2) {
        box(i, y + 1, 1, 71 - y, slate);
        for (let j = y + 3; j < 65; j += 4) windowPane(i, j, 2);
      }
    }
    // Bitexco tower and its cantilevered helipad.
    for (let y = 29; y < 72; y++) {
      const d = y < 36 ? 36 - y : y > 54 ? Math.floor((y - 54) / 5) : 0;
      box(32 + d, y, 12 - d, 1, y % 3 === 0 ? slate : ink);
      box(33 + d, y, 2, 1, teal);
      box(36 + d, y, 2, 1, glass);
      if (y % 3 === 0) windowPane(41, y);
    }
    box(40, 39, 12, 2, ink);
    box(40, 39, 12, 1, teal);
    box(43, 41, 6, 1, ink);
    box(43, 42, 3, 1, slate);
    for (const [i, x] of [13, 21, 31, 42, 51, 62, 71, 85, 100, 111, 123].entries()) {
      const y = 64 - (x % 6);
      box(x, y, 8, 76 - y, slate);
      box(x, y, 8, 76 - y, i % 2 ? peach : lit, 1 - 0.91 * n);
      box(x + 6, y, 2, 76 - y, amber, 0.76 - 0.36 * n);
      box(x - 1, y, 10, 2, roof);
      box(x + 1, y - 1, 6, 1, red);
      box(x + 2, y - 2, 3, 1, roof);
      for (let j = y + 3; j < 73; j += 4)
        for (const k of [x + 1, x + 4]) {
          box(k, j, 1, 2, slate);
          box(
            k,
            j,
            1,
            2,
            k % 2 ? lit : gold,
            smooth((n - 0.3 - ((k * j) % 6) * 0.07) / 0.24) * (0.76 + 0.2 * sin(t * 0.56 + k)),
          );
        }
    }
    for (const x of [4, 8, 16, 24, 27, 37, 40, 53, 59, 64, 77, 81, 94, 97, 106, 115, 126, 132, 136]) {
      const y = 65 + (x % 6);
      box(x, y + 2, 6, 76 - y, ink);
      box(x + 1, y, 4, 6, leaf);
      box(x, y + 2, 3, 3, leaf);
      box(x + 1, y, 2, 1, teal, 0.68);
      box(x + 5, y + 3, 1, 2, glass);
    }
    box(3, 76, 138, 2, ink);
    box(7, 76, 130, 1, glass);
    for (let i = 10; i <= 134; i += 13) {
      box(i, 74, 1, 3, ink);
      box(i, 73, 1, 1, lit);
      sparkle(i, 73, gold, n * 0.68, 1);
    }
  }

  function paintRiver() {
    for (const [x, y, w, h] of [
      [1, 78, 142, 2],
      [5, 80, 134, 2],
      [9, 82, 126, 1],
      [13, 83, 118, 2],
      [21, 85, 100, 2],
      [29, 88, 84, 1],
      [47, 90, 50, 1],
      [54, 92, 31, 1],
    ])
      box(x, y, w, h, water);
    for (let i = 0; i < 30; i++) {
      const y = 79 + (i % 10),
        x = 12 + ((i * 53) % 116);
      box(x + sin(t * 1.45 + i) * 2, y, 3 + (i % 6), 1, i % 4 === 0 ? cream : teal, 0.34);
    }
    for (const x of [21, 39, 63, 95, 112, 125]) {
      for (let k = 0; k < (x === 63 ? 9 : 5); k++) {
        const w = x === 63 ? Math.max(3, 16 - k * 1.5) : 2 + (k % 3);
        const shift = sin(t * 1.38 + k + x) * 1.8;
        const brightness = 0.18 * cos(t * 2.1 + x * 3 + k);
        box(
          x - w / 2 + shift + ((k * 5) % 7),
          78 + round(k * 1.71),
          w,
          1,
          k % 2 ? gold : lit,
          (0.9 - k * 0.065 + brightness) * (x === 63 ? 0.96 : n * 0.73),
        );
      }
    }
    const x = round(ferry),
      y = 83 + round(0.54 * sin(2.3 * t));
    for (let i = 0; i < 4; i++) {
      const span = round(3 + 5 * Math.abs(sin(0.92 * t + i)) + wake * 9);
      box(
        x - direction * (10 + i * 3) - (direction === 1 ? span : 0),
        y + 1 + (i % 3),
        span,
        1,
        cream,
        0.44 + wake * (1 - i / 4) * 0.2,
      );
    }
    box(x - 10, y, 21, 1, ink);
    box(x - 9, y + 1, 18, 1, ink);
    box(x - 7, y + 2, 14, 1, slate);
    box(x - 6, y - 3, 12, 3, cream);
    box(x - 7, y - 4, 14, 1, red);
    box(x - 4, y - 5, 6, 1, roof);
    for (let i = -5; i < 6; i += 3) box(x + i, y - 2, 2, 2, n > 0.62 ? gold : ink);
    box(x + direction * 7, y - 2, 1, 2, ink);
    box(x + direction * 7, y - 3, 1, 1, lit);
    sparkle(x + direction * 7, y - 3, cream, n, 2);
    box(x - 4, y + 4, 9, 1, lit, 0.14 + 0.44 * n);
  }

  function paintFlight() {
    if (!flight) return;
    const u = flight.progress;
    const fade = smooth(u / 0.075) * smooth((1 - u) / 0.15);
    if (flight.star) {
      const travel = smooth(u / 0.87);
      const x = 131 - 108 * travel,
        y = 3 + 40 * travel;
      for (let j = 1; j < 33; j++) {
        const alpha = (1 - j / 33) * fade;
        box(x + j, y - (j * 40) / 108, 1, 1, j > 10 ? peach : cream, alpha);
        if (j % 6 === 0)
          box(x + j, y - (j * 40) / 108 + 2 + sin(j + (t + u * 1.7) * 7), 1, 1, gold, alpha * 0.85);
      }
      sparkle(x, y, cream, fade, 3);
      for (const [i, [x0, y0]] of [
        [24, 40],
        [17, 33],
        [33, 43],
        [26, 29],
      ].entries()) {
        const a = unit((u - 0.68 - i * 0.025) * 5);
        sparkle(x0, y0, lit, sin(a * Math.PI), 1);
      }
    } else {
      function pos(q: number) {
        return [1 + 144 * q, 38 - 23 * sin(Math.PI * q) - 9 * q + 4 * sin(q * 4 * Math.PI)];
      }
      const [x, y] = pos(u);
      for (let i = 0; i < 38; i += 2) {
        if (i % 6 === 0) continue;
        const [tx, ty] = pos(u - (i + 6) / 144);
        box(tx, ty, 2, 1, slate, fade * (1 - i / 38) * 0.59);
      }
      const tilt = round((pos(u + 0.025)[1] - y) / 2);
      // Two folded wings with a narrow red seam.
      const sprite = [
        "             ##",
        "        #####W#",
        "   #####WWWW#R ",
        "###WWWWWWW##R# ",
        "  ###WW###CR#  ",
        "     ##CCC#R#  ",
        "      #CR##R   ",
        "      #R# #    ",
        "      ##       ",
      ];
      const wings: Record<string, string> = { "#": ink, W: cream, C: peach, R: red };
      sprite.forEach((row, i) =>
        [...row].forEach((k, j) => {
          if (k !== " ") box(x + j - 7, y + i - 4 + round((tilt * (j - 7)) / 6), 1, 1, wings[k], fade);
        }),
      );
    }
  }
  ctx.clearRect(0, 0, width, height);
  // Clip the setting sun to the riverbank before drawing the water.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, 76);
  ctx.clip();
  paintSky();
  ctx.restore();
  paintBuildings();
  paintRiver();
  paintFlight();
  ctx.globalAlpha = 1;
}
