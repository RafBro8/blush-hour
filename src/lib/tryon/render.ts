/**
 * Live try-on drawing: lip colour and blush painted over a camera frame or a
 * photo, from MediaPipe's 478 face landmarks. Everything runs in the browser.
 *
 * Lips use the "color" blend (the shade's hue and saturation on the lips' own
 * light and texture) plus a lighter "multiply" pass for depth, through a
 * feathered mask, so it reads as lipstick rather than a sticker. The inner
 * lip line is cut out, so an open mouth never paints the teeth.
 */

export type Point = { x: number; y: number };
export type Landmarks = Point[];

export type Look = {
  lip: string | null;
  blush: string | null;
  /** 0 to 1. */
  strength: number;
};

// MediaPipe face mesh indices, walked around each outline in order.
const LIPS_OUTER = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
const LIPS_INNER = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
// The face outline, so blush never spills onto hair or the background on a turned head.
const FACE_OVAL = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93,
  234, 127, 162, 21, 54, 103, 67, 109,
];
const FACE_LEFT = 234;
const FACE_RIGHT = 454;
// Blush per cheek: the apple, the cheekbone it sits on and the temple it sweeps towards.
const CHEEKS: { apple: number; bone: number; temple: number }[] = [
  { apple: 50, bone: 123, temple: 127 },
  { apple: 280, bone: 352, temple: 356 },
];

let mask: HTMLCanvasElement | null = null;

function layer(w: number, h: number) {
  if (!mask) mask = document.createElement("canvas");
  if (mask.width !== w || mask.height !== h) {
    mask.width = w;
    mask.height = h;
  }
  const ctx = mask.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);
  return { canvas: mask, ctx };
}

/** A closed, smooth outline through the points (quadratic curves between midpoints). */
function smoothPath(ctx: CanvasRenderingContext2D, pts: Point[]) {
  const mid = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const start = mid(pts[pts.length - 1], pts[0]);
  ctx.moveTo(start.x, start.y);
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % pts.length]);
    ctx.quadraticCurveTo(p.x, p.y, m.x, m.y);
  });
  ctx.closePath();
}

/** Relative lightness of a #rrggbb colour, 0 (black) to 1 (white). */
function lightness(hex: string) {
  const n = parseInt(hex.slice(1, 7), 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
}

const lerp = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Draws the frame (mirrored like a mirror when asked) and the look on top. */
export function renderFrame(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  w: number,
  h: number,
  lm: Landmarks | null,
  look: Look,
  mirror: boolean,
) {
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  if (mirror) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(source, 0, 0, w, h);
  ctx.restore();
  if (!lm || look.strength <= 0) return;

  const P = (i: number): Point => ({ x: (mirror ? 1 - lm[i].x : lm[i].x) * w, y: lm[i].y * h });
  const left = P(FACE_LEFT);
  const right = P(FACE_RIGHT);
  const faceW = Math.hypot(right.x - left.x, right.y - left.y);
  const s = look.strength;

  if (look.blush) {
    const { canvas, ctx: b } = layer(w, h);
    // Soft edges at any face size: the whole blush layer is blurred, not just faded.
    b.filter = `blur(${(faceW * 0.035).toFixed(1)}px)`;
    for (const cheek of CHEEKS) {
      const apple = P(cheek.apple);
      const temple = P(cheek.temple);
      const c = lerp(apple, P(cheek.bone), 0.3);
      const angle = Math.atan2(temple.y - apple.y, temple.x - apple.x);
      const rx = faceW * 0.19;
      const ry = faceW * 0.1;
      b.save();
      b.translate(c.x, c.y);
      b.rotate(angle);
      b.scale(1, ry / rx);
      const g = b.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, `${look.blush}ff`);
      g.addColorStop(0.4, `${look.blush}c0`);
      g.addColorStop(0.75, `${look.blush}48`);
      g.addColorStop(1, `${look.blush}00`);
      b.fillStyle = g;
      b.beginPath();
      b.arc(0, 0, rx, 0, Math.PI * 2);
      b.fill();
      b.restore();
    }
    // Keep it on the face, with a softened edge.
    b.globalCompositeOperation = "destination-in";
    b.filter = `blur(${(faceW * 0.012).toFixed(1)}px)`;
    b.fillStyle = "#000";
    b.beginPath();
    smoothPath(b, FACE_OVAL.map(P));
    b.fill();
    b.globalCompositeOperation = "source-over";
    b.filter = "none";
    ctx.save();
    ctx.globalCompositeOperation = "soft-light";
    ctx.globalAlpha = s;
    ctx.drawImage(canvas, 0, 0);
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.38 * s;
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  }

  if (look.lip) {
    const { canvas, ctx: l } = layer(w, h);
    // Feather the edge by a hair's width at this face size, so the outline never looks cut out.
    l.filter = `blur(${Math.max(0.6, faceW * 0.006).toFixed(2)}px)`;
    l.fillStyle = look.lip;
    l.beginPath();
    smoothPath(l, LIPS_OUTER.map(P));
    smoothPath(l, LIPS_INNER.map(P));
    l.fill("evenodd");
    l.filter = "none";
    ctx.save();
    ctx.globalCompositeOperation = "color";
    ctx.globalAlpha = 0.85 * s;
    ctx.drawImage(canvas, 0, 0);
    // "color" keeps the lips' own lightness, so deep shades (plum, berry) also
    // darken them, in proportion to how dark the shade is.
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = Math.min(1, (0.3 + 0.75 * (1 - lightness(look.lip))) * s);
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
  }
}

/**
 * Steadies the landmarks between camera frames: still faces stay still (no
 * shimmer), quick moves follow at once (no lag). Movement is measured against
 * the face size, so it works close up and far away.
 */
export function steady(prev: Landmarks | null, next: Landmarks): Landmarks {
  if (!prev || prev.length !== next.length) return next.map((p) => ({ x: p.x, y: p.y }));
  const faceW = Math.abs(next[FACE_RIGHT].x - next[FACE_LEFT].x) || 0.3;
  let move = 0;
  for (const i of [1, 13, 14, FACE_LEFT, FACE_RIGHT]) move += Math.hypot(next[i].x - prev[i].x, next[i].y - prev[i].y);
  const speed = move / 5 / faceW;
  const a = Math.min(1, Math.max(0.35, speed * 40));
  return next.map((p, i) => ({ x: prev[i].x + (p.x - prev[i].x) * a, y: prev[i].y + (p.y - prev[i].y) * a }));
}
