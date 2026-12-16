// The pets share a pixel grid with the ball and fireflies. Local ground is row 35.
export const petWidth = 54;
export type PetScene = {
  time: number;
  night: number;
  action: null | "stretch" | "fetch" | "cat" | "corgi";
  age: number;
};

type Context = CanvasRenderingContext2D;
const { round, sin, cos, PI } = Math;
const unit = (t: number) => Math.min(1, Math.max(0, t));
function smooth(t: number) {
  const n = unit(t);
  return n * n * (3 - 2 * n);
}
const reach = (t: number) => smooth(t / 0.27) * (1 - smooth((t - 0.44) / 0.24));
const interest = (t: number) => smooth(t / 0.64) * (1 - smooth((t - 4.48) / 0.84));

const colors: Record<string, string> = {
  x: "#472a21",
  b: "#c45d28",
  o: "#f19a46",
  h: "#ffc571",
  p: "#f1937a",
  w: "#fff6df",
  c: "#ffdfad",
  a: "#dc772f",
  t: "#31847e",
  y: "#ffc855",
};

function box(ctx: Context, x: number, y: number, w: number, h: number, color: string, alpha = 1) {
  ctx.fillStyle = color;
  ctx.globalAlpha = unit(alpha);
  ctx.fillRect(round(x), round(y), w, h);
}

function sprite(ctx: Context, rows: string[], x: number, y: number) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const color = colors[row[i]];
      if (color) box(ctx, x + i, y + j, 1, 1, color);
    }
  });
}

const catBack = [
  ".........xxxxxxxxxx........",
  "......xxxhhhhbbbhhhxxx.....",
  "....xxoobbboobbbhooobbxx...",
  "...xoooobbboobbbhooobbbox..",
  "..xoooooobboobbbhooooobbox.",
  ".xooooooobboooobooooooooox.",
  ".xooohhooooooooooooooooooox",
  "xooooooooooooooooooooooooox",
  "xooooooooooooooooooooooooox",
  "xooooooooooooooooooooooooox",
  "xooooohhhhhhoooooooooooooox",
  "xooohhhhhhhhhhwwwwwwwwwwwx",
  ".xhhhhhbbbbbbwwwwwwwwwwwx.",
  "..xxxxxxxxxxxxxxxxxxxxxx..",
];

const catFace = [
  "..xx............xx..",
  "..xoxx........xxox..",
  "..xhpxxx....xxxphx..",
  "..xhppxxxxxxxxpphx..",
  "..xhphhhhhhhhhhphx..",
  "..xoohbbhbbhbbhoox..",
  "..xooobbhbbhbbooox..",
  "..xoooooobboooooox..",
  ".xoooooooooooooooox.",
  "xbboooooooooooooobbx",
  "xoooooooooooooooooox",
  "xbbooooowxxwooooobbx",
  "xooooowwxwwxwwooooox",
  ".xwwwwwwwwwwwwwwwwx.",
  "..xxwwwwwwwwwwwwxx..",
  "....xxwwwwwwwwxx....",
  "......xxxxxxxx......",
];

function eyes(
  ctx: Context,
  x: number,
  y: number,
  spacing: number,
  closed: boolean,
  smile: boolean,
  gaze: number,
) {
  for (const left of [x, x + spacing]) {
    if (smile) {
      sprite(ctx, [".xx.", "x..x", "pp.."], left - 1, y + 1);
    } else if (closed) {
      sprite(ctx, ["x...", "xxxx"], left - 1, y + 1);
    } else {
      const top = gaze ? y - 1 : y;
      box(ctx, left + gaze, top, 3, 4, colors.x);
      box(ctx, left + gaze + 1, top, 1, 1, gaze ? "#fff6ad" : colors.w);
    }
  }
}

function paw(ctx: Context, x: number, distance = 0, raise = 0) {
  for (let inset = 0; inset <= 1; inset++) {
    for (let j = 0; j <= Math.abs(distance); j++) {
      const t = distance ? j / Math.abs(distance) : 0;
      box(
        ctx,
        x + distance * t + inset,
        31 - raise * t + inset,
        7 - 2 * inset,
        4 - 2 * inset,
        inset ? colors.w : colors.x,
      );
    }
  }
  box(ctx, x + distance + 3, 33 - raise, 1, 1, colors.c);
}

function drawCat(ctx: Context, { time, night, action, age }: PetScene, watching: boolean) {
  const fetch = action === "fetch";
  // Wake just before the incoming ball or lights reach the cat.
  const t = age - (fetch ? 0.99 : action === "corgi" ? 0.53 : 0);
  const stretch = action === "stretch";
  const awake = fetch || stretch ? smooth(t / 0.37) * (1 - smooth((t - 2.04) / 0.53)) : 0;
  const lift = watching ? interest(t) : awake;
  const breath = round(0.5 + 0.49 * sin(time * 1.96));
  const swish = round(0.7 * sin(time * 1.7) + awake * 1.3 * sin(t * 5));
  sprite(
    ctx,
    [
      "...xxxxx.",
      "..xwwwwx.",
      ".xwwwwwx.",
      "xoooxxx..",
      "xooox....",
      "xbbbx....",
      ".xboox...",
      ".xoooox..",
      "..xoooxxx",
      "...xooooo",
      "....xxxxx",
    ],
    2,
    24,
  );
  sprite(ctx, ["..xxxxxx", ".xwwwwwx", "xwwwwwwx", "xwwwxxx."], 4 + swish, 21 - swish);
  box(ctx, 5, 24, 4, 2, colors.w);
  const back = 21 - round(breath * (1 - lift) + 2 * lift);
  box(ctx, 16, back + 10, 20, 34 - back - 10, colors.o);
  sprite(ctx, catBack, 10, back);
  box(ctx, 16, 34, 23, 1, colors.x);
  if (lift > 0.4) {
    box(ctx, 29, 26, 14, 9, colors.x);
    box(ctx, 30, 26, 12, 8, colors.w);
    box(ctx, 30, 26, 3, 6, colors.c);
  }
  paw(ctx, 25);
  const tap = fetch ? reach(t - 0.5) : stretch ? sin(PI * unit((t - 0.33) / 1.28)) : 0;
  paw(ctx, 39, round(7 * tap), round((fetch ? 1 : 3) * tap));

  const x = round(27 + lift * (watching ? 2 : 1));
  const y = round(
    17 - 5 * lift + (watching ? -lift * sin(t * 0.71) : stretch ? lift * sin(t * 6) * 0.65 : 0),
  );
  sprite(ctx, catFace, x, y);
  const blink = watching ? t > 2.68 && t < 2.83 : t > 0.48 && t < 0.59;
  eyes(ctx, x + 5, y + 8, 8, lift < 0.42 || blink, stretch && lift > 0.6 && t > 0.78, watching ? 1 : 0);
  if (lift < 0.42) {
    box(ctx, x - 1, y + 12, 3, 1, colors.x);
    box(ctx, x + 18, y + 12, 3, 1, colors.x);
  }
  if (lift < 0.33)
    for (const offset of [0, 0.5]) {
      const u = (time * 0.33 + offset) % 1;
      const alpha = (0.28 + 0.6 * sin(PI * u)) * (1 - lift * 3);
      for (const [dx, dy] of [
        [0, 0],
        [1, 0],
        [2, 0],
        [2, 1],
        [1, 2],
        [0, 3],
        [0, 4],
        [1, 4],
        [2, 4],
      ]) {
        box(ctx, 44 + 6 * u + dx, 15 - 12 * u + dy, 1, 1, night > 0.5 ? "#dbc6a4" : "#806953", alpha);
      }
    }
}

// Tall, pink-lined ears, a white blaze and a low, long saddle.
const corgiFace = [
  ".xxx..................xxx.",
  ".xhhx................xhhx.",
  "xhoohx..............xhoohx",
  "xhopohx............xhopohx",
  "xhoppoox..........xoopphox",
  "xhoppphoxxxxxxxxxxohppphox",
  "xhoppphoohhhwwhhhoohppphox",
  "xhopphoooooowwoooooohpphox",
  ".xophhoooooowwoooooohhpox.",
  ".xohhoooooowwwwoooooohhox.",
  "..xooohhhoowwwwoohhhooox..",
  "..xooooooooowwooooooooox..",
  "..xoooooooowwwwoooooooox..",
  ".xooooooooowwwwooooooooox.",
  ".xoooooooowwwwwwoooooooox.",
  "xhoooooowwwwwwwwwwoooooohx",
  "xcoooowwwwwxxxxwwwwwoooocx",
  ".xcwwwwwwwwxxxxwwwwwwwwcx.",
  "..xwwwwwwwwwxxwwwwwwwwwx..",
  "...xcwwwwwxxwwxxwwwwwcx...",
  "....xxcwwwwwppwwwwwcxx....",
  "......xxccwwwwwwccxx......",
  "........xxxxxxxxxx........",
];

const saddle = [
  "xxxxxxxxxxxxxxxxxxxxxxx.......",
  "xhhhhhhhhhhhhhhhhhhhhhoxxx....",
  "xcooooooooooooooooooooooohxx..",
  "xcooooooooooooooooooooooooohx.",
  "xcooooooooooooooooooooooooooox",
  "xwcoooooooooooooooooooooooooox",
  "xwwcoooooooooooooooooooooooaax",
  "xwwwccaaaaaaaaaaaaaaaaaaaaaax.",
  "xwwwwwwccccccccccccccoooooax..",
  "xwwwwwwwwwwwwwwwwwwwccccccx...",
  ".xxxxxxxxxxxxxxxxxxxxxxxxx....",
];

function drawCorgi(ctx: Context, { time, night, action, age }: PetScene, watching: boolean) {
  const t = age - (action === "cat" ? 0.53 : 0);
  const fetch = action === "fetch";
  const excited = fetch || action === "stretch";
  const lift = watching
    ? interest(t)
    : excited
      ? smooth(t / 0.35) * (1 - smooth((t - (fetch ? 3.37 : 1.95)) / 0.52))
      : 0;
  const nap = smooth((night - 0.4) / 0.6) * (1 - lift);
  const breath = round(0.5 + 0.49 * sin(time * 2.14 + 1));
  const wag = round((1 - nap) * (0.75 * sin(2.6 * time) + lift * (watching ? 0.4 : 1.7) * sin(t * 12)));
  sprite(
    ctx,
    ["...xxxx.", "..xwwwx.", ".xowwwx.", "xooohhx.", "xoooax..", "xaaax...", "xxxx...."],
    44,
    21 + wag + round(nap * 3),
  );
  sprite(ctx, saddle, 18, 20 - breath);
  // The paws stay planted as the back rises with each breath.
  sprite(
    ctx,
    [
      "xwwwwwwwwwwwwwwccoooooooooooax",
      "xwwwwwwwwwwwwwccccaaaaaoooooax",
      "xwwwwwwwwwwwwccccxxxxxaoooooax",
      "xwwwccccwwwwwwccx.....xccccccx",
      ".xxxxxxxxxxxxxxx.......xxxxxx.",
    ],
    11,
    28,
  );
  paw(ctx, 34);
  paw(ctx, 20);
  const tap = fetch ? Math.max(reach(t - 0.08), reach(t - 2.96)) : 0;
  paw(ctx, 7, -round(tap * 5), round(tap));
  sprite(ctx, ["xttttttttttttx", "xttttttttttttx", "..xxxyyyxxxxx.", ".....xyx......"], 10, 25);
  const x = round(4 - 2 * lift + nap);
  const y = round(
    4 +
      6 * nap -
      2 * lift +
      breath * (1 - nap) +
      (watching ? -lift * sin(t * 0.7) : lift * 0.55 * sin(t * 6)),
  );
  sprite(ctx, corgiFace, x, y);
  const blink = time % 4.1 > 3.94;
  eyes(ctx, x + 6, y + 12, 10, nap > 0.52 || blink, fetch && t > 3.19 && t < 3.69, watching ? -1 : 0);
  if (nap < 0.42 && !watching) sprite(ctx, ["xppx", "xppx", ".xx."], x + 11, y + 20);
  else box(ctx, x + 12, y + 20, 2, 1, colors.w);
}

function paintBall(ctx: Context, age: number, base: number, opacity: number) {
  const { width, height } = ctx.canvas;
  const sx = width - petWidth + 2,
    ex = petWidth - 3;
  const out = unit((age - 0.39) / 1.28),
    back = unit((age - 2.03) / 1.23);
  const travel = (u: number) => 1.35 * u - 0.35 * u * u;
  const f = travel(out) - travel(back);
  const x = sx + (ex - sx) * f;
  const ground = base + (height - 8 - base) * Math.min(1, 6 * f, 6 * (1 - f));
  const phase = back > 0 ? back : out;
  const arc = (t: number) => 4 * unit(t) * (1 - unit(t));
  const bounce = 3.5 * arc(phase / 0.36) + 1.2 * arc((phase - 0.36) / 0.24);
  const y = ground - bounce;
  const angle = (x - sx) / 3.5;
  const sine = sin(angle),
    cosine = cos(angle);
  const ink = "#485327";
  box(ctx, x - 3, ground + 4, 7, 1, ink, (0.22 - bounce * 0.03) * opacity);
  for (let j = -3; j <= 3; j++)
    for (let i = -3; i <= 3; i++) {
      const r = i * i + j * j;
      if (r > 13) continue;
      const u = i * cosine + j * sine,
        v = j * cosine - i * sine;
      const seam = Math.abs(Math.abs(u) - 1.62 - v * v * 0.17) < 0.52;
      const c = r >= 9 ? ink : seam ? "#fffce0" : j > 1 ? "#98ad45" : i + j < -1 ? "#e0eb83" : "#c4d95a";
      box(ctx, x + i, y + j, 1, 1, c, opacity);
    }
}

function firefly(ctx: Context, x: number, y: number, light: number, size: number, phase: number) {
  if (light < 0.01) return;
  const r = 7 * size;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, "rgba(255,232,118,.54)");
  halo.addColorStop(0.38, "rgba(237,220,89,.20)");
  halo.addColorStop(1, "rgba(222,208,82,0)");
  ctx.globalAlpha = light;
  ctx.fillStyle = halo;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  const body = size > 0.88 ? 2 : 1;
  box(ctx, x, y, body, body, "#ffe66c", light);
  box(ctx, x, y, 1, 1, "#fffedf", light);
  if (size > 0.82) {
    const dy = sin(phase * 6) > 0.15 ? 1 : 0;
    box(ctx, x - 1, y - dy, 1, 1, "#f5ffcc", light * 0.52);
    box(ctx, x + body, y - dy, 1, 1, "#fff2bd", light * 0.47);
  }
}

function paintFireflies(ctx: Context, scene: PetScene, watching: boolean, alpha: number) {
  const { time: t, age: elapsed, action } = scene;
  const { width, height } = ctx.canvas;
  const divider = (height * 24) / 117;
  const left = 44,
    right = width - 44,
    span = right - left;
  const small = height > 65;
  const fade = watching ? smooth(elapsed / 0.7) * smooth((5.65 - elapsed) / 1.1) : 0;
  // Faint, independently pulsing lights at rest, well above the footer text.
  for (let i = 0; i < 3; i++) {
    const phase = t * (0.89 + i * 0.12) + i * 2.36;
    const x = left + span * (0.2 + 0.3 * i + 0.054 * sin(phase * 0.62));
    const y = divider + (small ? 4 : 7) + sin(phase * 0.9) * (small ? 2 : 3.5);
    const pulse = 0.39 + 0.27 * cos(phase * 1.65);
    firefly(ctx, x, y, pulse * alpha * (1 - 0.88 * fade), 0.7, phase);
  }
  if (!watching) return;
  for (let i = 0; i < 4; i++) {
    const age = elapsed - 0.31 * i;
    const u = unit(age / 4.24);
    const phase = u * 6.28 + i * 1.84;
    const gain = smooth(age / 0.6) * smooth((4.43 - age) / 0.88) * alpha;
    if (gain <= 0) continue;
    const wave = sin(u * Math.PI);
    const fraction = smooth(u) + 0.029 * sin(phase * 2) * wave;
    const x = action === "cat" ? left + span * fraction : right - span * fraction;
    const baseline = small ? 8 : 11;
    const y =
      divider +
      baseline -
      wave * (baseline + (small ? 4 : 3) + 3.2 * sin(phase * 1.7)) +
      sin(phase * 2.1) * (small ? 1.9 : 3.2) +
      i * 1.1;
    const pulse = 0.79 + 0.21 * sin(age * 3 + i * 2);
    firefly(ctx, x, y, gain * pulse, [1.06, 0.76, 0.94, 0.67][i], phase);
  }
}

export function drawPets(ctx: Context, scene: PetScene) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  const watching = scene.action === "cat" || scene.action === "corgi";
  const floor = height - round(height * 0.14);
  const shadow = scene.night > 0.5 ? "#080f10" : "#764329";
  box(ctx, 7, floor - 1, 43, 2, shadow, 0.12);
  box(ctx, width - petWidth + 3, floor - 1, 44, 2, shadow, 0.12);
  ctx.save();
  ctx.translate(0, floor - 35);
  drawCat(ctx, scene, watching);
  ctx.translate(width - petWidth, 0);
  drawCorgi(ctx, scene, watching);
  ctx.restore();

  const playing = scene.action === "fetch";
  const ballAlpha = watching ? 0 : playing ? 1 : 1 - smooth(scene.night / 0.39);
  const glow = watching ? 1 : smooth((scene.night - 0.21) / 0.72);
  if (ballAlpha > 0) paintBall(ctx, playing ? scene.age : 0, floor - 4, ballAlpha);
  if (glow > 0 && !playing) paintFireflies(ctx, scene, watching, glow);
}
