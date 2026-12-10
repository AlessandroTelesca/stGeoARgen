#!/usr/bin/env node
/**
 * Generates the animated Georgi mascot SVGs (public/georgi/*.svg).
 *
 * Georgi's outlines are taken from public/Logo.svg. Each animation is a list of
 * poses (head, jaw, arm, wing, tail, eye, whole-body squash/jump). For every pose
 * the original paths are deformed ("skinned" around joints), so all keyframes
 * share the same path structure and the browser can morph between them with
 * SMIL <animate attributeName="d">. That works in <img>, CSS backgrounds and inline.
 *
 * Usage: node scripts/georgi-animations.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'georgi');

// ---------------------------------------------------------------------------
// Source outlines (from public/Logo.svg, viewBox 0 0 53 59)
// ---------------------------------------------------------------------------
const BODY_D = 'M29.0914 58.367C38.9581 58.3844 45.8619 58.4155 46.695 58.4882C47.2438 58.5357 47.5202 58.4794 48.073 58.367C48.5562 58.2681 48.6846 58.1799 48.763 58.083C49.0071 57.7844 48.8875 57.3501 48.715 56.7607C48.5758 56.2867 48.3876 55.6527 47.8368 54.9916C47.6614 54.7803 47.2429 54.2869 46.5411 53.9234C45.8198 53.5492 45.1768 53.494 44.4525 53.4678C43.4234 53.4309 42.0503 53.3844 40.3959 53.3815C40.3479 53.3796 40.1273 53.366 39.9882 53.1973C39.8264 53.0015 39.8392 52.6748 40.0479 52.4267C41.4671 50.6295 42.262 49.0193 42.7246 47.8842C43.2303 46.6434 43.3029 46.0782 43.6704 44.8549C43.8694 44.1918 44.0566 43.6703 44.2585 43.0984C45.0053 40.9832 45.3915 39.9305 46.0795 38.7701C46.9234 37.3471 48.2436 35.6895 49.3138 35.2009C49.3658 35.1776 49.6588 35.0477 50.0048 34.8015C50.4792 34.4642 51.128 34.0037 51.0633 33.5694C50.9722 32.95 49.5147 32.95 49.4667 32.4149C49.4158 31.8478 50.9878 31.1547 51.128 31.0907C51.819 30.7767 52.0248 30.799 52.2473 30.5052C52.4688 30.2125 52.6138 29.7297 52.4227 29.2664C52.2375 28.8176 51.8346 28.6305 51.7376 28.5888C51.1594 28.3513 49.6716 27.8317 47.9956 28.3338C46.3735 28.8195 45.416 30.008 45.1553 30.3569C44.4261 31.3302 43.0098 33.9068 42.5942 34.6406C42.5345 34.7463 42.3953 34.9857 42.1846 35.0002C41.9876 35.0138 41.8209 34.8248 41.7386 34.7172C41.1809 34.0454 40.3184 33.107 39.1168 32.159C37.4997 30.8823 35.9678 30.134 34.9691 29.659C32.7599 28.6082 32.0503 28.6072 30.4792 27.5099C29.5001 26.8265 28.469 26.0878 28.5533 25.2144C28.6288 24.4282 29.5716 23.9261 30.2332 23.5742C31.3035 23.0042 32.263 22.8889 34.1909 22.757C35.1523 22.6921 36.4598 22.6649 38.0142 22.821C38.2142 22.8336 38.5209 22.8666 38.8787 22.9703C40.0274 23.3038 40.3214 23.9319 41.2113 24.0812C41.4818 24.1268 41.8866 24.1413 42.4139 23.96C42.7922 22.5176 43.1696 21.0761 43.5479 19.6337C43.4254 19.56 43.1304 19.4049 42.7236 19.402C42.3061 19.4001 42.0032 19.56 41.8807 19.6337C41.1986 19.6754 40.487 19.7045 39.747 19.7171C39.5834 19.72 39.159 19.7268 38.8346 19.7229C38.1475 19.7151 37.14 19.6502 35.8404 19.3836C35.1886 19.2576 34.8436 18.8446 34.9024 18.5907C34.9475 18.3919 35.2484 18.2446 35.5944 18.2039C38.7424 17.442 41.8896 16.6791 45.0376 15.9171C45.8227 14.9662 46.2373 14.0647 46.4598 13.4636C46.7234 12.7521 47.0106 11.5927 46.8518 10.1804C46.8185 9.88762 46.694 9.14217 46.0922 8.69916C45.6237 8.35407 45.0759 8.34728 44.4662 8.39866C42.4717 8.56636 41.8131 9.18482 39.7627 9.61716C39.6304 9.64527 38.763 9.87695 36.9979 9.93802C36.104 9.96904 35.2964 9.92639 34.5947 9.85175C34.4594 9.83624 34.2624 9.7965 34.0595 9.68114C33.8263 9.54834 33.6939 9.37579 33.6489 9.31763C33.2598 8.8184 32.5521 8.13887 32.3081 7.93239C31.5191 7.26546 30.4959 7.24413 30.2567 7.2451C29.5324 7.24898 28.6052 7.49908 28.0995 8.03902C28.0025 8.14274 27.7369 8.45197 27.2978 8.84748C27.1478 8.98222 27.0204 9.08885 26.9381 9.15574C26.7823 9.27885 26.5255 9.44074 26.2177 9.42426C25.8237 9.40293 25.6228 9.10339 25.0514 8.71952C24.8093 8.55667 24.5016 8.3783 24.1193 8.21932C21.5622 7.27322 20.0862 5.98879 19.1992 4.94866C19.1992 4.94866 16.9773 2.34298 14.9701 0.909273C14.7368 0.742541 14.2742 0.43331 13.7969 0.55739C13.4686 0.642695 13.2559 0.880192 13.2059 0.940293C12.9648 1.23304 12.9344 1.57232 12.9236 1.78171C12.8501 3.3046 13.2137 4.42422 13.2137 4.42422C13.6038 5.62916 14.0939 7.10261 15.2445 8.78253C15.8678 9.69374 16.5069 10.4033 16.7999 10.7271C17.2841 11.2622 17.7261 11.6936 18.0741 12.0144C18.2701 12.1986 18.6827 12.6164 18.568 12.8481C18.4788 13.0284 18.1084 13.0168 17.9212 13.009C17.0714 12.9741 14.3075 12.8268 12.7864 13.1757C12.3473 13.2766 12.1033 13.4336 11.9857 13.6556C11.8014 14.0016 11.9661 14.4262 11.9857 14.4747C12.0876 14.7287 12.262 14.8809 12.3277 14.9381C12.7207 15.2754 15.7198 17.756 16.2452 18.2814C16.3148 18.3512 16.4441 18.4898 16.5 18.7021C16.5588 18.929 16.5059 19.1364 16.4559 19.2712C15.9149 20.6787 15.4582 22.5137 15.5248 24.6386C15.5503 25.4441 15.6003 26.684 16.1531 28.1913C16.3599 28.7546 16.9332 30.1621 18.1936 31.5638C19.0689 32.537 19.9941 33.141 21.8445 34.3498C22.3022 34.6483 23.0334 35.1243 24.0439 35.6827C25.3768 36.4194 26.7774 37.129 26.7774 37.129C26.7774 37.129 28.4769 37.9898 29.01 38.9087C29.061 38.997 29.209 39.2519 29.112 39.4477C29.0512 39.5699 28.9189 39.6203 28.8689 39.6377C28.471 39.7831 24.1428 41.3021 23.8998 41.3884C21.6779 42.1765 20.3293 44.0396 19.504 45.1787C18.8591 46.0705 18.1476 47.3336 17.9447 47.6922C17.5017 48.4784 17.1626 49.1531 16.9273 49.6407C16.8813 49.7541 16.7343 50.1554 16.9293 50.4918C17.0606 50.7177 17.29 50.8175 17.487 50.8834C18.7699 51.3099 20.2558 50.9193 20.2558 50.9193C21.2123 50.6673 21.8759 50.2853 22.3875 49.9868C23.3842 49.4032 23.4166 49.1764 24.6623 48.3534C25.6542 47.6981 26.1501 47.3714 26.8087 47.2211C27.8653 46.9807 28.7836 47.1988 29.2423 47.3084C29.751 47.4295 30.2263 47.542 30.7468 47.9026C30.9869 48.0693 31.7386 48.6064 32.0503 49.6368C32.3904 50.7603 31.9719 51.6987 31.8592 51.9342C31.5377 52.5798 31.2182 53.0509 31.0134 53.334C30.3155 54.2947 29.798 55.0101 29.1649 55.7797C28.9297 56.0657 28.7062 56.2935 28.2995 56.783C27.8192 57.3608 27.6202 57.6361 27.6908 57.9201C27.7457 58.1411 27.9417 58.2827 28.0858 58.3631C28.42 58.3651 28.7552 58.367 29.0894 58.3689L29.0914 58.367Z';
const WING_D = 'M0.681157 38.9863C-0.487125 33.7197 4.14092 26.6607 4.14092 26.6607C4.14092 26.6607 7.83002 21.0354 11.6583 20.2512C11.9023 20.2008 12.5767 20.0631 12.9442 20.4179C13.3392 20.7999 13.1 21.4842 12.8589 22.8608C12.7227 23.6372 12.4443 25.1727 12.5424 26.5638C12.5669 26.9195 12.6629 27.9897 13.1275 29.2237C13.7871 30.9773 14.8123 32.0456 16.0658 33.3261C18.1162 35.4209 20.1313 36.5949 20.1313 36.5949C20.5086 36.8546 21.0781 37.2337 20.9987 37.5313C20.8928 37.9306 19.6559 38.0189 18.7052 37.8783C17.7212 37.7329 16.9401 37.3296 16.1364 36.906C14.8721 36.2391 14.6868 35.8998 14.0948 35.9444C13.8096 35.9657 13.7175 36.0549 12.4208 36.8915C11.1104 37.7358 10.8291 37.888 10.4332 37.8647C10.2205 37.8531 9.98233 37.7911 9.19236 37.2327C7.56147 36.0791 7.57127 35.6294 6.99693 35.5373C5.87178 35.356 4.62215 36.8798 4.06545 37.5603C3.80278 37.8802 3.18924 38.6848 2.20032 39.5233C1.92589 39.7569 1.57991 40.0284 1.26138 39.9353C0.866396 39.82 0.735063 39.2267 0.681157 38.9853V38.9863Z';
const TAIL_D = 'M22.6345 58.4416L25.4209 53.2497C24.4104 53.4959 23.1157 53.7188 21.6044 53.7586C20.1401 53.7974 18.8728 53.6549 17.8712 53.4736C15.8316 52.985 14.383 52.2183 13.5185 51.6793C13.149 51.4495 12.2669 50.8737 11.3584 49.9199C11.3584 49.9199 10.8213 49.345 10.246 48.3388C10.1352 48.1449 10.0009 47.8919 9.94312 47.5371C9.89313 47.226 9.92254 46.9623 9.95586 46.7868C10.5821 46.6666 11.2075 46.5464 11.8337 46.4262C11.9974 46.3884 12.3257 46.2876 12.5678 45.9987C12.5678 45.9987 12.8334 45.6837 12.8599 45.1651C12.9452 43.4842 9.06887 41.1451 7.73985 40.3434C7.61734 40.2697 7.34879 40.1127 7.03222 40.1621C6.74701 40.2067 6.54021 40.388 6.45886 40.5014C5.8757 41.3031 5.25137 42.2715 4.66331 43.4086C4.02428 44.6426 3.5705 45.7971 3.2451 46.7985C3.23334 46.8295 3.07358 47.2744 3.36075 47.6535C3.57442 47.9365 3.9498 48.0664 4.31145 47.9811L6.43337 47.6195C6.49904 47.7116 6.59509 47.8561 6.68134 48.047C6.84208 48.3989 6.87932 48.6975 6.89206 48.7876C6.99889 49.5573 7.47228 50.708 7.62126 51.0705C7.81728 51.5474 8.14365 52.2124 8.70133 52.9608C9.27567 53.7654 10.197 54.8617 11.5701 55.8815C13.0824 57.0031 14.5427 57.5866 15.5375 57.8968C16.4285 58.1954 17.6399 58.5056 19.1012 58.6132C20.5155 58.7169 21.7249 58.5977 22.6335 58.4416H22.6345Z';

// Eye of the original logo: a circle of radius ~1.92 around this point.
const EYE = { cx: 31.37, cy: 11.75, r: 1.92 };

// Joints (pivots) in source coordinates.
const PIVOT = {
  neck: [22.5, 23.5],
  jaw: [35.2, 19.1],
  shoulder: [42.6, 37.2],
  wing: [18.0, 35.5],
  tail: [24.0, 56.5],
  feet: [33.0, 58.6],
};

// ---------------------------------------------------------------------------
// Path parsing: absolute M/L/H/V/C/Z only (Figma export) -> M + C... + Z
// ---------------------------------------------------------------------------
function parsePath(d) {
  const tokens = d.match(/[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  let i = 0;
  let cur = [0, 0];
  let start = null;
  const segs = [];
  const num = () => parseFloat(tokens[i++]);
  let cmd = null;
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd !== cmd.toUpperCase()) throw new Error(`relative command ${cmd} not supported`);
    if (cmd === 'M') { cur = [num(), num()]; start = cur; cmd = 'L'; continue; }
    if (cmd === 'Z') { break; }
    let p;
    if (cmd === 'C') {
      const c1 = [num(), num()], c2 = [num(), num()]; p = [num(), num()];
      segs.push([c1, c2, p]);
    } else {
      if (cmd === 'L') p = [num(), num()];
      else if (cmd === 'H') p = [num(), cur[1]];
      else if (cmd === 'V') p = [cur[0], num()];
      const a = cur;
      segs.push([lerp2(a, p, 1 / 3), lerp2(a, p, 2 / 3), p]);
    }
    cur = p;
  }
  return { start, segs };
}

const lerp = (a, b, t) => a + (b - a) * t;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const rad = (deg) => (deg * Math.PI) / 180;
function rotate(p, c, deg) {
  const a = rad(deg), s = Math.sin(a), co = Math.cos(a);
  const x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * co - y * s, c[1] + x * s + y * co];
}

/** All points of a parsed path as a flat list (start, then c1,c2,p per segment). */
const pointsOf = (path) => [path.start, ...path.segs.flat()];
function pathFromPoints(pts) {
  const f = (p) => `${+p[0].toFixed(2)} ${+p[1].toFixed(2)}`;
  let d = `M${f(pts[0])}`;
  for (let k = 1; k < pts.length; k += 3) d += `C${f(pts[k])} ${f(pts[k + 1])} ${f(pts[k + 2])}`;
  return d + 'Z';
}

// ---------------------------------------------------------------------------
// Skinning weights (computed on the rest pose)
// ---------------------------------------------------------------------------
// Head: everything "above" the line from the back of the neck to the throat.
function headWeight(p) {
  const a = [15.5, 20.5], b = [30.5, 26.2];
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  const dist = ((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / len; // >0 = above the line
  // ...but never the raised claw, which is far right and lower than the jaw.
  return smooth(-1.2, 1.6, dist) * (1 - smooth(26.5, 28, p[1]));
}
// Lower jaw: right of the mouth corner, below the upper lip, above the throat.
const jawWeight = (p) => smooth(33.2, 35.6, p[0]) * smooth(18.45, 19.3, p[1]) * (1 - smooth(25, 26.5, p[1]));
// Arm: along the arm direction from the shoulder, only below the head.
function armWeight(p) {
  const dir = [0.75, -0.66];
  const proj = (p[0] - PIVOT.shoulder[0]) * dir[0] + (p[1] - PIVOT.shoulder[1]) * dir[1];
  return smooth(0.6, 4.2, proj) * smooth(25.5, 27.5, p[1]) * smooth(40.6, 42.2, p[0]);
}
const distW = (c, r0, r1) => (p) => smooth(r0, r1, Math.hypot(p[0] - c[0], p[1] - c[1]));

// ---------------------------------------------------------------------------
// Pose -> deformed geometry
// ---------------------------------------------------------------------------
const REST = {
  head: 0, jaw: 0, arm: 0, armLift: 0, wing: 0, tail: 0,
  tx: 0, ty: 0, sx: 1, sy: 1, lean: 0,
  eyeOpen: 1, happy: 0, lidY: -9, lidSlope: 0, lookX: 0, lookY: 0,
  tear: -1, // -1 hidden, 0..1 progress
  // whole-body stage motion (v2 animations)
  gx: 0, gy: 0, grot: 0, gflip: 1, gsize: 1,
  // animation-specific extras (flame, cloud, ...), read by their layers
  flame: 0, flick: 0, puddle: 0,
  // shape changes (v3): curl into a ball, melt into a blob, grow horn/spikes, tail -> heart
  ball: 0, melt: 0, horn: 0, heart: 0, heartPulse: 1, blush: 0,
  headSize: 1, arrow: 0,
  // props (see the emotion animations): coin in the claw, crown, sweat drop, dizzy stars
  coin: 0, toss: 0, coinFlip: 1, crown: 0, sweat: -1, dizzy: 0,
};

function globalT(pose, p) {
  const f = PIVOT.feet;
  if (pose.melt) p = meltT(pose.melt, p);
  let q = [f[0] + (p[0] - f[0]) * pose.sx, f[1] + (p[1] - f[1]) * pose.sy];
  q = rotate(q, f, pose.lean);
  return [q[0] + pose.tx, q[1] + pose.ty];
}
function headT(pose, p, w = 1) {
  if (pose.headSize !== undefined && pose.headSize !== 1) {
    const c = [30, 15], k = pose.headSize;
    const q = rotate([c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k], PIVOT.neck, pose.head);
    return lerp2(p, q, w);
  }
  return lerp2(p, rotate(p, PIVOT.neck, pose.head), w);
}

// Arm: rotate around the shoulder, then stretch outward along the arm ("lift").
function armT(pose, p) {
  const q = rotate(p, PIVOT.shoulder, pose.arm);
  const dir = rotate([0.75, -0.66], [0, 0], pose.arm);
  return [q[0] + dir[0] * pose.armLift, q[1] + dir[1] * pose.armLift];
}

// --- v3 shape changes -------------------------------------------------------
/** Melting into a blob: everything sinks toward the ground and spreads out at the bottom. */
function meltT(m, p) {
  const G = 59, cx = 30;
  const y = G - (G - p[1]) * (1 - 0.62 * m);
  const f = clamp01(p[1] / G) ** 3;
  return [cx + (p[0] - cx) * (1 + m * (0.15 + 0.75 * f)), y];
}
/** Bigger horn and back spike (power-up). */
function hornT(h, p) {
  const horn = smooth(12.5, 8, p[1]) * smooth(27, 22, p[0]);
  const spike = smooth(18.5, 16.5, p[0]) * smooth(10.5, 12.5, p[1]) * smooth(17.5, 15.5, p[1]);
  const scaleFrom = (c, k, w) => (q) => lerp2(q, [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k], w);
  let q = scaleFrom([21, 10], 1 + 0.75 * h, horn)(p);
  q = scaleFrom([17.5, 14.5], 1 + 1.1 * h, spike)(q);
  return q;
}
/** Arc-length position (0..1) of every point of a path, for morphing into other outlines. */
function arcParams(pts) {
  const n = (pts.length - 1) / 3, len = [0];
  for (let k = 0; k < n; k++) len.push(len[k] + Math.hypot(pts[3 * k + 3][0] - pts[3 * k][0], pts[3 * k + 3][1] - pts[3 * k][1]));
  const total = len[n], out = [0];
  for (let k = 0; k < n; k++) {
    const a = len[k] / total, b = len[k + 1] / total;
    out.push(lerp(a, b, 1 / 3), lerp(a, b, 2 / 3), b);
  }
  return out;
}
const BALL = { c: [28, 44], r: 11.5 };
/** Point on a big arrow pointing right; the outline starts at the bottom like the body path. */
const ARROW_POLY = [[26, 42], [33, 42], [33, 51], [52, 36], [33, 21], [33, 30], [6, 30], [6, 42], [26, 42]];
const ARROW_LEN = ARROW_POLY.slice(1).reduce((a, q, k) => a + Math.hypot(q[0] - ARROW_POLY[k][0], q[1] - ARROW_POLY[k][1]), 0);
const arrowAt = (s) => {
  let d = s * ARROW_LEN;
  for (let k = 1; k < ARROW_POLY.length; k++) {
    const a = ARROW_POLY[k - 1], b = ARROW_POLY[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d <= l || k === ARROW_POLY.length - 1) return lerp2(a, b, Math.min(1, d / l));
    d -= l;
  }
};
/** Point on the ball outline; the outline starts at the bottom like the body path. */
const ballAt = (s) => {
  const a = rad(90 - 360 * s);
  return [BALL.c[0] + Math.cos(a) * BALL.r, BALL.c[1] + Math.sin(a) * BALL.r];
};
/** Point on a heart around the tail, starting at its bottom tip like the tail path. */
const heartAt = (pulse) => (s) => {
  const t = Math.PI + 2 * Math.PI * s;
  const k = 0.42 * pulse;
  return [12 + 16 * Math.sin(t) ** 3 * k, 46 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k];
};

function deformBody(pose, pts) {
  return pts.map((p0, i) => {
    let p = p0;
    if (pose.horn) p = hornT(pose.horn, p);
    p = lerp2(p, rotate(p, PIVOT.jaw, pose.jaw), jawWeight(p0));
    p = headT(pose, p, headWeight(p0));
    p = lerp2(p, armT(pose, p), armWeight(p0));
    if (pose.ball) p = lerp2(p, ballAt(BODY_S[i]), pose.ball);
    if (pose.arrow) p = lerp2(p, arrowAt(BODY_S[i]), pose.arrow);
    return globalT(pose, p);
  });
}
const wingW = distW(PIVOT.wing, 1.5, 9);
const tailW = distW(PIVOT.tail, 2, 14);
const deformWing = (pose, pts) => pts.map((p0) => {
  let p = lerp2(p0, rotate(p0, PIVOT.wing, pose.wing), wingW(p0));
  if (pose.ball) p = lerp2(p, BALL.c, pose.ball);
  if (pose.arrow) p = lerp2(p, [24, 36], pose.arrow);
  return globalT(pose, p);
});
const deformTail = (pose, pts) => pts.map((p0, i) => {
  let p = lerp2(p0, rotate(p0, PIVOT.tail, pose.tail), tailW(p0));
  if (pose.heart) p = lerp2(p, heartAt(pose.heartPulse)(TAIL_S[i]), pose.heart);
  if (pose.ball) p = lerp2(p, BALL.c, pose.ball);
  if (pose.arrow) p = lerp2(p, [24, 36], pose.arrow);
  return globalT(pose, p);
});

/** Closed Catmull-Rom spline through pts -> cubic bezier point list (M + C...). */
function catmullRom(pts) {
  const n = pts.length, out = [pts[0]];
  for (let k = 0; k < n; k++) {
    const p0 = pts[(k - 1 + n) % n], p1 = pts[k], p2 = pts[(k + 1) % n], p3 = pts[(k + 2) % n];
    out.push(
      [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
      p2,
    );
  }
  return out;
}

/**
 * The eye as a closed outline with a fixed number of points, so every
 * expression morphs into every other: open/blink, happy "^" squint,
 * slanted eyelid (sad / determined).
 */
function eyePoints(pose) {
  const { cx, cy, r } = EYE;
  const K = 8, top = [], bot = [];
  for (let i = 0; i <= K; i++) {
    const th = Math.PI - (i * Math.PI) / K;
    const x = r * Math.cos(th), h = r * Math.sin(th);
    let t = -h * pose.eyeOpen, b = h * pose.eyeOpen;
    const lid = pose.lidY + pose.lidSlope * x;
    t = Math.max(t, Math.min(lid, b - 0.25));
    // happy squint: a thick upside-down "U"
    const u = 1 - (x / r) ** 2;
    const mid = 0.55 - 1.5 * u;
    const th2 = 0.18 + 0.32 * u;
    t = lerp(t, mid - th2, pose.happy);
    b = lerp(b, mid + th2, pose.happy);
    top.push([cx + x + pose.lookX, cy + t + pose.lookY]);
    bot.push([cx + x + pose.lookX, cy + b + pose.lookY]);
  }
  const ring = [...top, ...bot.slice(1, -1).reverse()];
  return catmullRom(ring).map((p) => {
    let q = headT(pose, p);
    if (pose.ball) q = lerp2(q, [32.5 + (p[0] - cx) * 0.9, 39.5 + (p[1] - cy) * 0.9], pose.ball);
    if (pose.arrow) q = lerp2(q, [39 + (p[0] - cx) * 0.9, 34 + (p[1] - cy) * 0.9], pose.arrow);
    return globalT(pose, q);
  });
}

/** A tear drop that wells up under the eye, runs down the cheek and falls. */
function tearPoints(pose) {
  const t = pose.tear;
  const vis = t < 0 ? 0 : t < 0.15 ? t / 0.15 : 1;
  // path in head space: under the eye -> cheek -> falls
  let pos;
  if (t < 0.55) pos = lerp2([30.6, 14.2], [30.1, 17.4], smooth(0, 0.55, Math.max(t, 0)));
  else pos = lerp2([30.1, 17.4], [29.4, 26.5], ((t - 0.55) / 0.45) ** 1.6);
  const s = 0.95 * vis;
  // teardrop pointing up, 4 cubic segments
  const shape = [
    [0, -1.6], [0.25, -1.1], [0.85, -0.35], [0.85, 0.25],
    [0.85, 0.8], [0.45, 1.1], [0, 1.1],
    [-0.45, 1.1], [-0.85, 0.8], [-0.85, 0.25],
    [-0.85, -0.35], [-0.25, -1.1], [0, -1.6],
  ];
  return shape.map(([x, y]) => globalT(pose, headT(pose, [pos[0] + x * s, pos[1] + y * s])));
}

// ---------------------------------------------------------------------------
// SVG assembly
// ---------------------------------------------------------------------------
const BODY = pointsOf(parsePath(BODY_D));
const WING = pointsOf(parsePath(WING_D));
const TAIL = pointsOf(parsePath(TAIL_D));
const BODY_S = arcParams(BODY), TAIL_S = arcParams(TAIL);

const EASE = '0.42 0 0.58 1';

/** Colour schemes Georgi can change into (v3). body: 4 gradient stops, wing: 3, tail: flat. */
const PALETTES = {
  green: { body: ['#1d1b1b', '#182f17', '#16641a', '#2fa034'], wing: ['#0e100d', '#1b3a1a', '#0e6211'], tail: '#0C690F' },
  gold: { body: ['#4a2f00', '#a16207', '#f59e0b', '#fde68a'], wing: ['#3d2700', '#92580a', '#e08a0b'], tail: '#d97706' },
  grey: { body: ['#23272d', '#363f49', '#53606d', '#7d8c99'], wing: ['#1d2126', '#323b45', '#4c5966'], tail: '#46525e' },
  fire: { body: ['#2a0505', '#7f1d1d', '#dc2626', '#fb923c'], wing: ['#1f0404', '#7a1a1a', '#e8590c'], tail: '#b91c1c' },
  think: { body: ['#14213d', '#1e3a8a', '#2563eb', '#60a5fa'], wing: ['#0f172a', '#1e3a8a', '#2563eb'], tail: '#1d4ed8' },
  bright: { body: ['#0a3d0c', '#0f6e12', '#12a617', '#4ade80'], wing: ['#073f09', '#0c690f', '#12a617'], tail: '#12a617' },
  night: { body: ['#0f1530', '#1e2a5a', '#2c3e7a', '#4b5fa0'], wing: ['#0b1024', '#1b2650', '#2c3e7a'], tail: '#26356b' },
  pale: { body: ['#5f7a6a', '#8aa595', '#b6ccbf', '#e3eee7'], wing: ['#5f7a6a', '#8aa595', '#b6ccbf'], tail: '#8aa595' },
  blush: { body: ['#3a1220', '#6b1d34', '#a3344f', '#e0607a'], wing: ['#2e0e19', '#5e1a2e', '#9b2f48'], tail: '#be3455' },
  // flat white silhouette for the small green avatar circle (like Logo.svg with the invert filter)
  white: { body: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'], wing: ['#d9efda', '#d9efda', '#d9efda'], tail: '#ffffff' },
  love: { body: ['#1d1b1b', '#182f17', '#16641a', '#2fa034'], wing: ['#0e100d', '#1b3a1a', '#0e6211'], tail: '#ec4899' },
};
const fmt = (n) => +n.toFixed(3);

/** Resolve keyframes (partial poses, each with t in 0..1) to full poses. */
function resolve(keys) {
  return keys.map((k) => ({ ...REST, ...k }));
}

function morph(id, frames, dur, extraAttrs = '') {
  const times = frames.map((f) => fmt(f.t)).join(';');
  const splines = frames.slice(1).map((f) => f.ease ?? EASE).join(';');
  return (values) =>
    `<animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times}" keySplines="${splines}" values="${values.join(';')}"${extraAttrs}/>`;
}

/**
 * Values for a SMIL animation that runs on the same timeline as the poses
 * (same dur, keyTimes and easing), e.g. a flame, a puddle or the ground shadow.
 */
function synced(poses, dur) {
  const times = poses.map((p) => fmt(p.t)).join(';');
  const splines = poses.slice(1).map((p) => p.ease ?? EASE).join(';');
  const common = `dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times}" keySplines="${splines}"`;
  return {
    attr: (name, fn) => `<animate attributeName="${name}" ${common} values="${poses.map(fn).join(';')}"/>`,
    transform: (type, fn) => `<animateTransform attributeName="transform" type="${type}" ${common} values="${poses.map(fn).join(';')}"/>`,
    d: (fn) => `<animate attributeName="d" ${common} values="${poses.map((p) => pathFromPoints(fn(p))).join(';')}"/>`,
  };
}

/**
 * options used by the v2 animations only:
 *   viewBox/width/height  bigger stage so Georgi can fly around
 *   stage                 enables whole-body flight: pose.gx/gy (move), grot (spin
 *                         around rotCenter), gflip (turn around), gsize (scale)
 *   shadow                ground shadow that shrinks when Georgi leaves the ground
 *   behind / front        markup (built with synced()) behind / in front of Georgi, in stage coordinates
 *   layers                markup in Georgi's own coordinates, drawn over him (flame, ...)
 */
function build({ name, title, dur, keys, extras = '', defsExtra = '', viewBox = '-7 -8 67 71', width = 134, height = 142,
  stage = false, rotCenter = [26, 34], shadow = false, behind = () => '', front = () => '', layers = () => '', eyeFill = '#fff' }) {
  const poses = resolve(keys);
  const anim = morph(name, poses, dur);
  const d = (fn, base) => poses.map((p) => pathFromPoints(fn(p, base)));
  const body = d(deformBody, BODY), wing = d(deformWing, WING), tail = d(deformTail, TAIL);
  const eye = poses.map((p) => pathFromPoints(eyePoints(p)));
  const hasTear = poses.some((p) => p.tear >= 0);
  const tear = hasTear ? poses.map((p) => pathFromPoints(tearPoints(p))) : null;
  const tearOpacity = hasTear
    ? poses.map((p) => (p.tear < 0 ? 0 : p.tear > 0.85 ? fmt(1 - (p.tear - 0.85) / 0.15) : 1)).join(';')
    : '';
  const times = poses.map((p) => fmt(p.t)).join(';');
  const splines = poses.slice(1).map((p) => p.ease ?? EASE).join(';');
  const sync = synced(poses, dur);
  const pal = poses.some((p) => p.pal);
  const palOf = (p) => PALETTES[p.pal ?? 'green'];
  const stopAnim = (part, k) => (pal ? sync.attr('stop-color', (p) => palOf(p)[part][k]) : '');
  const st = (off, part, k) => `<stop offset="${off}" stop-color="${palOf(poses[0])[part][k]}"${pal ? `>${stopAnim(part, k)}</stop>` : '/>'}`;

  let character = `<path fill="url(#g-wing)" d="${wing[0]}">${anim(wing)}</path>
<path fill="${palOf(poses[0]).tail}" d="${tail[0]}">${anim(tail)}${pal ? sync.attr('fill', (p) => palOf(p).tail) : ''}</path>
<path fill="url(#g-body)" d="${body[0]}">${anim(body)}</path>
<path fill="${eyeFill}" d="${eye[0]}">${anim(eye)}</path>
${hasTear ? `<path fill="#8fd3ff" stroke="#fff" stroke-width="0.25" d="${tear[0]}" opacity="0">${anim(tear)}<animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times}" keySplines="${splines}" values="${tearOpacity}"/></path>` : ''}`;

  let ground = '';
  if (stage) {
    const [cx, cy] = rotCenter;
    character = `<g>${sync.transform('translate', (p) => `${fmt(p.gx)} ${fmt(p.gy)}`)}
<g>${sync.transform('rotate', (p) => `${fmt(p.grot)} ${cx} ${cy}`)}
<g transform="translate(${cx} ${cy})"><g>${sync.transform('scale', (p) => `${fmt(p.gflip * p.gsize)} ${fmt(p.gsize)}`)}<g transform="translate(${-cx} ${-cy})">
${character}
${layers(sync, poses)}
</g></g></g>
</g>
</g>`;
    if (shadow) {
      const h = (p) => Math.min(40, Math.max(0, -(p.gy + p.ty)));
      ground = `<ellipse cx="33" cy="59.4" rx="15" ry="1.9" fill="#0b2a10" opacity="0.18">${sync.attr('cx', (p) => fmt(33 + p.gx))}${sync.attr('rx', (p) => fmt(15 * p.gsize * (1 - h(p) / 60)))}${sync.attr('opacity', (p) => fmt(0.18 * (1 - h(p) / 50)))}</ellipse>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}" role="img" aria-labelledby="title">
<title id="title">${title}</title>
<!-- Generated by scripts/georgi-animations.mjs, do not edit by hand. -->
<defs>
  <linearGradient id="g-body" gradientUnits="userSpaceOnUse" x1="17" y1="3" x2="46" y2="59">
    ${st('0', 'body', 0)}
    ${st('0.3', 'body', 1)}
    ${st('0.62', 'body', 2)}
    ${st('1', 'body', 3)}
  </linearGradient>
  <linearGradient id="g-wing" gradientUnits="userSpaceOnUse" x1="11" y1="20" x2="4" y2="40">
    ${st('0', 'wing', 0)}
    ${st('0.45', 'wing', 1)}
    ${st('1', 'wing', 2)}
  </linearGradient>${defsExtra}
</defs>
${stage ? `${ground}${behind(sync, poses)}\n` : ''}${character}${stage ? '' : layers(sync, poses)}
${stage ? `${front(sync, poses)}\n` : ''}${extras}
</svg>
`;
}

// ---------------------------------------------------------------------------
// Decorations
// ---------------------------------------------------------------------------
/** 4-pointed sparkle that pops in and out. */
function sparkle(x, y, size, color, dur, begin, keyTimes, values) {
  const s = size;
  const d = `M0 ${-s}C${s * 0.15} ${-s * 0.15} ${s * 0.15} ${-s * 0.15} ${s} 0C${s * 0.15} ${s * 0.15} ${s * 0.15} ${s * 0.15} 0 ${s}C${-s * 0.15} ${s * 0.15} ${-s * 0.15} ${s * 0.15} ${-s} 0C${-s * 0.15} ${-s * 0.15} ${-s * 0.15} ${-s * 0.15} 0 ${-s}Z`;
  return `<g transform="translate(${x} ${y})"><path fill="${color}" d="${d}" transform="scale(0)"><animateTransform attributeName="transform" type="scale" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" keyTimes="${keyTimes}" values="${values}"/></path></g>`;
}

/** Confetti piece flying out from (x0,y0) to (x1,y1) while spinning and fading. */
function confetti(x0, y0, x1, y1, color, dur, begin, w = 1.2, h = 0.6, spin = 360) {
  return `<g opacity="0"><animate attributeName="opacity" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" keyTimes="0;0.08;0.7;1" values="0;1;1;0"/>
  <animateTransform attributeName="transform" type="translate" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.35;1" keySplines="0.2 0.7 0.4 1;0.5 0 0.8 0.6" values="${x0} ${y0};${lerp(x0, x1, 0.7)} ${y1 - 7};${x1} ${y1}"/>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="0.15" fill="${color}"><animateTransform attributeName="transform" type="rotate" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" values="0;${spin}"/></rect></g>`;
}

/** Short motion strokes that flash, e.g. next to a waving or pumping claw. */
function strokes(cx, cy, angles, r0, r1, color, dur, keyTimes, opacities, width = 0.7) {
  const lines = angles.map((a) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a));
    return `<line x1="${fmt(cx + c * r0)}" y1="${fmt(cy + s * r0)}" x2="${fmt(cx + c * r1)}" y2="${fmt(cy + s * r1)}"/>`;
  }).join('');
  return `<g stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="0">${lines}<animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" keyTimes="${keyTimes}" values="${opacities}"/></g>`;
}

/** Where the claw tip ends up in a given pose (for placing decorations). */
function clawTip(pose) {
  const p = { ...REST, ...pose };
  const tip = [52.3, 29.6];
  return globalT(p, lerp2(tip, armT(p, tip), armWeight(tip)));
}

// ---------------------------------------------------------------------------
// The four animations
// ---------------------------------------------------------------------------
const GREEN_L = '#12a617', GREEN = '#0C690F', GOLD = '#fbbf24', MINT = '#86efac';

const animations = [];

// CHEER: jumps for joy, claw up, mouth wide open, happy squinting eyes, confetti.
{
  const dur = 1.4;
  const keys = [
    { t: 0, ty: 0, sx: 1.05, sy: 0.92, arm: -6, armLift: 1.5, head: 5, jaw: 6, wing: -4, tail: -2 },
    { t: 0.2, ty: -5.5, sx: 0.96, sy: 1.06, arm: -28, armLift: 5.5, head: -12, jaw: 24, wing: 16, tail: 10, happy: 1 },
    { t: 0.38, ty: -6.5, sx: 0.98, sy: 1.03, arm: -22, armLift: 5, head: -10, jaw: 26, wing: -14, tail: 6, happy: 1 },
    { t: 0.56, ty: -3, sx: 0.98, sy: 1.04, arm: -30, armLift: 5.5, head: -8, jaw: 20, wing: 14, tail: 10, happy: 1 },
    { t: 0.74, ty: 0, sx: 1.07, sy: 0.9, arm: -10, armLift: 2.5, head: 6, jaw: 10, wing: -6, tail: -4, happy: 0.6 },
    { t: 0.87, ty: 0, sx: 1.02, sy: 0.97, arm: -8, armLift: 2, head: 3, jaw: 8, wing: -2, tail: 0, happy: 0.2 },
    { t: 1, ty: 0, sx: 1.05, sy: 0.92, arm: -6, armLift: 1.5, head: 5, jaw: 6, wing: -4, tail: -2 },
  ];
  const colors = [GREEN_L, GOLD, MINT, GREEN, GOLD, GREEN_L, MINT, GOLD];
  const bursts = [
    [26, 6, 14, -4], [30, 4, 22, -6], [34, 5, 38, -7], [38, 6, 48, -3],
    [28, 7, 6, 4], [40, 8, 56, 6], [33, 5, 30, -8], [36, 6, 54, -6],
  ];
  const extras = bursts.map(([x0, y0, x1, y1], i) =>
    confetti(x0, y0, x1, y1 + 14, colors[i], dur * 1.5, -(i * 0.17).toFixed(2), i % 2 ? 1.3 : 1.0, i % 2 ? 0.55 : 0.75, i % 2 ? 540 : -420),
  ).join('\n') + '\n' + [
    sparkle(8, 10, 2.2, GOLD, dur, 0, '0;0.2;0.38;0.55;1', '0;0;1.1;0;0'),
    sparkle(54, 18, 1.8, GREEN_L, dur, 0, '0;0.28;0.45;0.62;1', '0;0;1;0;0'),
    sparkle(52, 44, 1.4, GOLD, dur, 0, '0;0.35;0.5;0.68;1', '0;0;1;0;0'),
  ].join('\n');
  animations.push({ name: 'cheer', title: 'Georgi jubelt', dur, keys, extras });
}

// GREETING: friendly wave with the raised claw, head tilt, smile, a blink.
{
  const dur = 2.4;
  const base = { head: -5, jaw: 9, wing: 0, tail: 0 };
  const keys = [
    { t: 0, ...base, arm: -8, armLift: 2.5, ty: 0 },
    { t: 0.12, ...base, arm: -26, armLift: 4.5, ty: -0.6, wing: 6, tail: 3 },
    { t: 0.24, ...base, arm: -12, armLift: 3, ty: 0, wing: -2, head: -7 },
    { t: 0.36, ...base, arm: -27, armLift: 4.5, ty: -0.6, wing: 6, tail: 4 },
    { t: 0.48, ...base, arm: -12, armLift: 3, ty: 0, head: -7 },
    { t: 0.6, ...base, arm: -26, armLift: 4.5, ty: -0.6, wing: 6, tail: 3, eyeOpen: 1 },
    { t: 0.66, ...base, arm: -22, armLift: 4, ty: -0.3, wing: 4, eyeOpen: 0.08 },
    { t: 0.72, ...base, arm: -16, armLift: 3.5, ty: 0, wing: 0, eyeOpen: 1 },
    { t: 0.86, ...base, arm: -10, armLift: 2.5, head: -3, jaw: 7 },
    { t: 1, ...base, arm: -8, armLift: 2.5, ty: 0 },
  ];
  const tip = clawTip({ arm: -27, armLift: 4.5 });
  const wave = (deg, kt, ops) => strokes(tip[0], tip[1], [deg - 22, deg, deg + 22], 2.4, 4.4, GREEN_L, dur, kt, ops);
  const extras = [
    wave(-30, '0;0.1;0.14;0.22;0.34;0.38;0.46;0.58;0.62;0.7;1', '0;0;1;0;0;1;0;0;1;0;0'),
    sparkle(55, 13, 1.6, GREEN_L, dur, 0, '0;0.1;0.2;0.3;1', '0;0;1;0;0'),
  ].join('\n');
  animations.push({ name: 'greeting', title: 'Georgi winkt zur Begrüßung', dur, keys, extras });
}

// SAD: head and wing droop, mouth closed, heavy eyelids, a tear runs down; slow sigh.
{
  const dur = 4;
  const sad = { head: 13, jaw: -5, arm: 5, armLift: -1.5, wing: -12, tail: -6, lidY: -0.2, lidSlope: -0.45, lookY: 0.25, lookX: -0.15 };
  const keys = [
    { t: 0, ...sad, sy: 0.985, tear: -1 },
    { t: 0.12, ...sad, sy: 0.985, tear: 0 },
    { t: 0.3, ...sad, head: 14, sy: 1.0, tear: 0.4 },
    { t: 0.42, ...sad, head: 14, sy: 1.0, tear: 0.55 },
    { t: 0.6, ...sad, head: 15, sy: 0.97, sx: 1.01, wing: -15, tear: 1, ease: '0.6 0 1 1' },
    { t: 0.61, ...sad, head: 15, sy: 0.97, sx: 1.01, wing: -15, tear: -1 },
    { t: 0.78, ...sad, head: 16, sy: 0.965, sx: 1.015, eyeOpen: 0.75, wing: -16 },
    { t: 0.83, ...sad, head: 16, sy: 0.965, sx: 1.015, eyeOpen: 0.06, wing: -16 },
    { t: 0.88, ...sad, head: 14, sy: 0.975, eyeOpen: 1 },
    { t: 1, ...sad, sy: 0.985, tear: -1 },
  ];
  animations.push({ name: 'sad', title: 'Georgi ist traurig', dur, keys });
}

// MOTIVATIONAL: determined look, fist pumps, leaning in, power strokes and sparkles.
{
  const dur = 2.2;
  const m = { lidY: -0.75, lidSlope: 0.42, lookX: 0.25, lean: 3 };
  const keys = [
    { t: 0, ...m, arm: 6, armLift: -1, head: 2, jaw: 3, sy: 0.97, sx: 1.02 },
    { t: 0.14, ...m, arm: -30, armLift: 6, head: -6, jaw: 18, sy: 1.04, sx: 0.98, ty: -1.5, wing: 14, tail: 8 },
    { t: 0.26, ...m, arm: 2, armLift: 0, head: 3, jaw: 8, sy: 0.96, sx: 1.03, ty: 0, wing: -4 },
    { t: 0.4, ...m, arm: -31, armLift: 6.2, head: -7, jaw: 20, sy: 1.04, sx: 0.98, ty: -1.5, wing: 14, tail: 8 },
    { t: 0.52, ...m, arm: -16, armLift: 3, head: -2, jaw: 14, ty: 0, wing: 4 },
    { t: 0.66, ...m, arm: -26, armLift: 5, head: -5, jaw: 12, lean: 1, wing: 8, tail: 4 },
    { t: 0.85, ...m, arm: -26, armLift: 5, head: -5, jaw: 12, lean: 1, wing: 6, tail: 4 },
    { t: 1, ...m, arm: 6, armLift: -1, head: 2, jaw: 3, sy: 0.97, sx: 1.02 },
  ];
  const tip = clawTip({ ...m, arm: -31, armLift: 6.2, ty: -1.5, sy: 1.04, sx: 0.98 });
  const extras = [
    strokes(tip[0], tip[1] - 0.5, [-150, -115, -80, -45, -10], 2.6, 4.6, GOLD, dur, '0;0.12;0.16;0.24;0.38;0.42;0.5;1', '0;0;1;0;0;1;0;0', 0.75),
    sparkle(6, 6, 2, GOLD, dur, 0, '0;0.14;0.26;0.4;1', '0;0;1.1;0;0'),
    sparkle(12, -3, 1.4, GREEN_L, dur, 0, '0;0.38;0.5;0.62;1', '0;0;1;0;0'),
    sparkle(57, 46, 1.5, GREEN_L, dur, 0, '0;0.6;0.72;0.86;1', '0;0;1;0;0'),
  ].join('\n');
  animations.push({ name: 'motivational', title: 'Georgi motiviert dich', dur, keys, extras });
}


// ===========================================================================
// Version 2: bigger, story-like animations on a larger stage
// ===========================================================================
const V2 = { viewBox: '-30 -30 120 96', width: 240, height: 192, stage: true, shadow: true };

/** Plain (linear) animation over the loop from [t, value] pairs; t from 0 to 1. */
const tl = (dur, attr, pts) =>
  `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" keyTimes="${pts.map((q) => fmt(q[0])).join(';')}" values="${pts.map((q) => q[1]).join(';')}"/>`;
const tlT = (dur, type, pts, additive = false) =>
  `<animateTransform attributeName="transform" type="${type}" dur="${dur}s" repeatCount="indefinite" keyTimes="${pts.map((q) => fmt(q[0])).join(';')}" values="${pts.map((q) => q[1]).join(';')}"${additive ? ' additive="sum"' : ''}/>`;

const SHAPES = {
  confetti: (s) => `<rect x="${-0.7 * s}" y="${-0.35 * s}" width="${1.4 * s}" height="${0.7 * s}" rx="0.15"/>`,
  dot: (s) => `<circle r="${0.5 * s}"/>`,
  star: (s) => {
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? s * 0.45 : s, a = -Math.PI / 2 + (k * Math.PI) / 5;
      pts.push(`${fmt(Math.cos(a) * r)} ${fmt(Math.sin(a) * r)}`);
    }
    return `<path stroke-linejoin="round" stroke-width="${0.3 * s}" d="M${pts.join('L')}Z"/>`;
  },
  z: (s) => PROPS.z(s),
  heart: (s) => `<path d="M0 ${0.9 * s}C${-0.4 * s} ${0.55 * s} ${-1.1 * s} ${0.1 * s} ${-1.1 * s} ${-0.35 * s}C${-1.1 * s} ${-0.85 * s} ${-0.45 * s} ${-1.05 * s} 0 ${-0.45 * s}C${0.45 * s} ${-1.05 * s} ${1.1 * s} ${-0.85 * s} ${1.1 * s} ${-0.35 * s}C${1.1 * s} ${0.1 * s} ${0.4 * s} ${0.55 * s} 0 ${0.9 * s}Z"/>`,
};

/** One particle that appears at t0, flies from `from` to `to` in an arc and fades out by t0+len. */
function particle(dur, t0, len, from, to, color, shape, size, spin = 0, lift = 6) {
  const t1 = Math.min(0.999, t0 + len);
  const mid = [lerp(from[0], to[0], 0.6), lerp(from[1], to[1], 0.6) - lift];
  const P = (q) => `${fmt(q[0])} ${fmt(q[1])}`;
  return `<g opacity="0" fill="${color}" stroke="${color}">${tl(dur, 'opacity', [[0, 0], [t0, 0], [t0 + 0.004, 1], [lerp(t0, t1, 0.7), 1], [t1, 0], [1, 0]])}
${tlT(dur, 'translate', [[0, P(from)], [t0, P(from)], [lerp(t0, t1, 0.35), P(mid)], [t1, P(to)], [1, P(to)]])}
<g>${tlT(dur, 'rotate', [[0, 0], [t0, 0], [t1, spin], [1, spin]])}${SHAPES[shape](size)}</g></g>`;
}

/** A ring of particles exploding from (cx, cy) at t0. */
function burst(dur, t0, len, cx, cy, { n = 12, radius = 22, colors, shapes = ['confetti'], size = 1.6, fall = 10, startAngle = -170, endAngle = -10, lift = 6 }) {
  let out = '';
  for (let k = 0; k < n; k++) {
    const a = rad(lerp(startAngle, endAngle, n === 1 ? 0.5 : k / (n - 1)));
    const r = radius * (0.75 + 0.25 * ((k * 7) % 4) / 3);
    const to = [cx + Math.cos(a) * r, cy + Math.sin(a) * r + fall];
    out += particle(dur, t0 + (k % 3) * 0.006, len, [cx, cy], to, colors[k % colors.length], shapes[k % shapes.length],
      size * (0.8 + 0.4 * ((k * 5) % 3) / 2), (k % 2 ? 1 : -1) * (300 + k * 40), lift) + '\n';
  }
  return out;
}

/** Something that pops in (overshoot) at t0 and pops out at t1, at (x, y). */
function pop(dur, t0, t1, x, y, content) {
  return `<g transform="translate(${x} ${y})"><g transform="scale(0)">${tlT(dur, 'scale', [[0, 0], [t0, 0], [t0 + 0.03, 1.3], [t0 + 0.06, 1], [t1 - 0.03, 1], [t1, 0], [1, 0]])}${content}</g></g>`;
}

/** Expanding ring (shockwave / aura pulse) between t0 and t1. */
function ring(dur, t0, t1, cx, cy, r0, r1, color, width) {
  return `<circle cx="${cx}" cy="${cy}" r="${r0}" fill="none" stroke="${color}" stroke-width="${width}" opacity="0">${tl(dur, 'r', [[0, r0], [t0, r0], [t1, r1], [1, r1]])}${tl(dur, 'opacity', [[0, 0], [t0, 0], [t0 + 0.01, 0.9], [t1, 0], [1, 0]])}${tl(dur, 'stroke-width', [[0, width], [t0, width], [t1, width * 0.2], [1, width * 0.2]])}</circle>`;
}

/** Flame from Georgi's mouth, in his own coordinates (follows head and jaw). */
function flamePoints(pose, sl, sw) {
  const O = [44.0, 17.7], a0 = rad(-8);
  const L = 36 * pose.flame * sl, W = 9 * pose.flame * sw;
  const N = 9, top = [], bot = [];
  for (let k = 0; k <= N; k++) {
    const u = k / N;
    const c = Math.sin(u * 5 + pose.flick * 2.1) * 1.4 * u * pose.flame;
    const w = W * (0.25 + u * 1.5) * (1 - u) ** 0.8 * (1 + 0.18 * Math.sin(u * 9 + pose.flick * 3.3));
    top.push([u * L, c - w]);
    bot.push([u * L, c + w]);
  }
  const ring = [...top, ...bot.slice(1, -1).reverse()];
  const c = Math.cos(a0), s = Math.sin(a0);
  return catmullRom(ring.map(([x, y]) => [O[0] + x * c - y * s, O[1] + x * s + y * c]))
    .map((p) => globalT(pose, lerp2(p, headT(pose, p), 1)));
}

const v2 = [];

// CHEER v2: takes off, backflip loop in the air, hovers, lands with a confetti blast.
{
  const dur = 3.4;
  const up = { arm: -28, armLift: 5.5, head: -12, jaw: 24, happy: 1 };
  const keys = [
    { t: 0 },
    { t: 0.07, sx: 1.1, sy: 0.86, head: 6, arm: 2, wing: -8, tail: -4 },
    { t: 0.14, gy: -16, sx: 0.92, sy: 1.1, ...up, wing: 28, tail: 12, ease: '0.2 0.6 0.4 1' },
    { t: 0.21, gy: -26, gx: -4, grot: -30, ...up, wing: -26, tail: 6 },
    { t: 0.28, gy: -30, gx: 0, grot: -160, ...up, jaw: 16, wing: 28, tail: 14 },
    { t: 0.35, gy: -28, gx: 4, grot: -290, ...up, wing: -26, tail: 6 },
    { t: 0.42, gy: -24, gx: 6, grot: -360, ...up, wing: 28, tail: 12 },
    { t: 0.49, gy: -26, gx: 2, grot: -360, ...up, arm: -34, wing: -26, tail: 6 },
    { t: 0.56, gy: -22, gx: -4, grot: -360, ...up, wing: 28, tail: 12 },
    { t: 0.63, gy: -12, gx: -2, grot: -360, ...up, wing: -22, tail: 4, ease: '0.5 0 0.9 0.6' },
    { t: 0.7, grot: -360, sx: 1.12, sy: 0.84, arm: -8, armLift: 2, head: 6, jaw: 10, happy: 0.6, wing: -10, tail: -4 },
    { t: 0.77, gy: -5, grot: -360, sx: 0.97, sy: 1.06, ...up, arm: -30, armLift: 6, jaw: 28, wing: 18, tail: 10 },
    { t: 0.84, grot: -360, sx: 1.04, sy: 0.95, ...up, arm: -12, armLift: 3, wing: -6 },
    { t: 0.91, grot: -360, ...up, arm: -30, armLift: 6, wing: 10, tail: 6 },
    { t: 1, grot: -360 },
  ];
  const C = [GREEN_L, GOLD, MINT, GREEN, '#ffffff'];
  const behind = () =>
    // swoosh following the backflip
    `<circle cx="28" cy="2" r="30" fill="none" stroke="${MINT}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="40 160" transform="rotate(150 28 2)" opacity="0">` +
    tl(dur, 'stroke-dashoffset', [[0, 0], [0.2, 0], [0.43, 190], [1, 190]]) +
    tl(dur, 'opacity', [[0, 0], [0.2, 0], [0.24, 0.8], [0.4, 0.6], [0.45, 0], [1, 0]]) + '</circle>';
  const front = () => [
    burst(dur, 0.7, 0.28, 30, 4, { n: 16, radius: 38, colors: C, shapes: ['confetti', 'confetti', 'star'], fall: 22, lift: 12 }),
    burst(dur, 0.14, 0.18, 33, 59, { n: 6, radius: 10, colors: ['#cfe3cb'], shapes: ['dot'], size: 2, fall: -2, startAngle: -175, endAngle: -5, lift: 1 }),
    pop(dur, 0.3, 0.42, -12, -16, `<g fill="${GOLD}">${SHAPES.star(3)}</g>`),
    pop(dur, 0.36, 0.5, 70, -8, `<g fill="${GREEN_L}">${SHAPES.star(2.4)}</g>`),
    pop(dur, 0.45, 0.6, 62, -22, `<g fill="${GOLD}">${SHAPES.star(1.8)}</g>`),
  ].join('\n');
  v2.push({ name: 'cheer-v2', title: 'Georgi jubelt und fliegt einen Looping', dur, keys, ...V2, rotCenter: [26, 32], behind, front });
}

// GREETING v2: spots you ("!"), hops closer, big whole-body wave, polite bow, hearts.
{
  const dur = 4.6;
  const near = { gsize: 1.14 };
  const keys = [
    { t: 0 },
    { t: 0.05, gy: -6, head: -8, eyeOpen: 1.3, jaw: 6, wing: 16, tail: 8, sy: 1.05 },
    { t: 0.11, head: -4, eyeOpen: 1.15, jaw: 6, sx: 1.06, sy: 0.93 },
    { t: 0.18, gy: -7, gsize: 1.05, sx: 0.95, sy: 1.06, head: -4, jaw: 8, wing: 14, tail: 6 },
    { t: 0.24, gsize: 1.09, sx: 1.06, sy: 0.93, head: -2, jaw: 8 },
    { t: 0.31, gy: -7, gsize: 1.12, sx: 0.95, sy: 1.06, head: -4, jaw: 8, wing: 14, tail: 6 },
    { t: 0.37, ...near, sx: 1.06, sy: 0.93, head: -2, jaw: 8 },
    { t: 0.43, ...near, arm: -28, armLift: 5, lean: -5, head: -9, jaw: 13, wing: 8, tail: 5 },
    { t: 0.49, ...near, arm: -10, armLift: 2.5, lean: 4, head: -2, jaw: 11, wing: -4, tail: -3 },
    { t: 0.55, ...near, arm: -28, armLift: 5, lean: -5, head: -9, jaw: 13, wing: 8, tail: 5 },
    { t: 0.61, ...near, arm: -10, armLift: 2.5, lean: 4, head: -2, jaw: 11, wing: -4, tail: -3 },
    { t: 0.67, ...near, arm: -28, armLift: 5, lean: -4, head: -9, jaw: 13, wing: 8, tail: 5 },
    { t: 0.76, ...near, lean: 8, head: 12, arm: 4, armLift: -1, jaw: -3, eyeOpen: 0.08, wing: -10, tail: -3 },
    { t: 0.81, ...near, lean: 8, head: 12, arm: 4, armLift: -1, jaw: -3, eyeOpen: 0.08, wing: -10, tail: -3 },
    { t: 0.87, ...near, gy: -3, head: -6, jaw: 14, happy: 1, wing: 12, tail: 6 },
    { t: 0.94, gsize: 1.05, head: -3, jaw: 8, happy: 0.4 },
    { t: 1 },
  ];
  const layers = (sync, poses) => {
    const tip = clawTip({ arm: -28, armLift: 5, lean: -5 });
    return `<g stroke="${GREEN_L}" stroke-width="0.9" stroke-linecap="round" opacity="0">` +
      [-60, -30, 0].map((a) => {
        const c = Math.cos(rad(a)), s = Math.sin(rad(a));
        return `<line x1="${fmt(tip[0] + c * 2.6)}" y1="${fmt(tip[1] + s * 2.6)}" x2="${fmt(tip[0] + c * 5)}" y2="${fmt(tip[1] + s * 5)}"/>`;
      }).join('') +
      tl(dur, 'opacity', [[0, 0], [0.42, 0], [0.43, 1], [0.47, 0], [0.54, 0], [0.55, 1], [0.59, 0], [0.66, 0], [0.67, 1], [0.71, 0], [1, 0]]) + '</g>';
  };
  const bang = `<g fill="${GOLD}"><path d="M-1.1 -7.5h2.2l-0.5 6h-1.2z"/><circle cy="1.3" r="1.2"/></g>`;
  const front = () => [
    pop(dur, 0.04, 0.16, 44, -6, bang),
    ...[[30, -4, 22, -26], [38, -6, 46, -30], [24, 0, 8, -22], [44, -2, 60, -20], [34, -8, 34, -34]].map(([x0, y0, x1, y1], k) =>
      particle(dur, 0.86 + k * 0.015, 0.12, [x0, y0], [x1, y1], k % 2 ? GREEN_L : MINT, 'heart', 2 + (k % 3) * 0.5, (k % 2 ? 1 : -1) * 20, 2)),
  ].join('\n');
  v2.push({ name: 'greeting-v2', title: 'Georgi entdeckt dich, winkt und verbeugt sich', dur, keys, ...V2, layers, front });
}

// SAD v2: a heavy sigh, Georgi slumps and sobs, tears pool into a puddle, then he sighs again.
{
  const dur = 6.5;
  const sad = { head: 15, jaw: -5, arm: 5, armLift: -1.5, wing: -18, tail: -7, lidY: -0.2, lidSlope: -0.45, lookY: 0.25, lookX: -0.15 };
  const slump = { ...sad, sy: 0.9, sx: 1.04 };
  const sob = { ...sad, sy: 0.93, sx: 1.025, head: 13 };
  const keys = [
    { t: 0, lidY: -0.9, lidSlope: -0.3 },
    { t: 0.12, head: -6, sy: 1.04, sx: 0.98, wing: 4, lidY: -0.7, lidSlope: -0.35, eyeOpen: 0.85 },
    { t: 0.2, head: 3, sy: 0.95, wing: -10, lidY: -0.5, lidSlope: -0.4, eyeOpen: 0.9 },
    { t: 0.3, ...slump, tear: 0 },
    { t: 0.34, ...sob, tear: 0.2 },
    { t: 0.38, ...slump, tear: 0.4 },
    { t: 0.42, ...sob, tear: 0.55 },
    { t: 0.46, ...slump, tear: 0.75, puddle: 0.4 },
    { t: 0.5, ...sob, tear: 1, puddle: 0.5 },
    { t: 0.505, ...sob, tear: -1, puddle: 0.5 },
    { t: 0.54, ...slump, tear: 0, puddle: 0.6 },
    { t: 0.58, ...sob, tear: 0.3, puddle: 0.7 },
    { t: 0.62, ...slump, tear: 0.55, puddle: 0.8 },
    { t: 0.7, ...slump, head: 17, tear: 1, puddle: 1 },
    { t: 0.705, ...slump, head: 17, tear: -1, puddle: 1 },
    { t: 0.78, ...slump, head: 16, eyeOpen: 0.7, puddle: 1 },
    { t: 0.86, ...sad, sy: 1.02, head: 6, eyeOpen: 0.06, puddle: 0.9 },
    { t: 0.92, head: 4, lidY: -0.6, lidSlope: -0.35, wing: -6, puddle: 0.5 },
    { t: 1, lidY: -0.9, lidSlope: -0.3 },
  ];
  const behind = (sync) =>
    `<ellipse cx="33" cy="59.6" rx="4" ry="1.4" fill="#8fd3ff" opacity="0">${sync.attr('rx', (p) => fmt(4 + p.puddle * 18))}${sync.attr('opacity', (p) => fmt(p.puddle * 0.7))}</ellipse>`;
  v2.push({ name: 'sad-v2', title: 'Georgi ist traurig und weint', dur, keys, ...V2, behind });
}

// MOTIVATIONAL v2: powers up (shaking, aura), roars a fire breath, jumps into a fist pump.
{
  const dur = 4.2;
  const m = { lidY: -0.75, lidSlope: 0.42, lookX: 0.25 };
  const charge = { ...m, sy: 0.9, sx: 1.05, arm: 6, armLift: -1, head: 4, jaw: -3, wing: -10, tail: -4 };
  const keys = [
    { t: 0, ...m },
    { t: 0.08, ...charge },
    { t: 0.11, ...charge, gx: 0.8 },
    { t: 0.14, ...charge, gx: -0.8 },
    { t: 0.17, ...charge, gx: 0.8 },
    { t: 0.2, ...charge, gx: -0.8 },
    { t: 0.23, ...charge, gx: 0.8 },
    { t: 0.26, ...charge, gx: -0.8 },
    { t: 0.3, ...m, head: -8, jaw: 8, sy: 1.04, lean: -3, wing: 10, tail: 6 },
    { t: 0.36, ...m, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1, flick: 0, wing: 18, tail: 10, ease: '0.2 0.8 0.4 1' },
    { t: 0.41, ...m, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1, flick: 1, wing: 14, tail: 10 },
    { t: 0.46, ...m, head: -4, jaw: 30, lean: 2, gx: -1.5, flame: 1, flick: 2, wing: 18, tail: 10 },
    { t: 0.51, ...m, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1, flick: 3, wing: 14, tail: 10 },
    { t: 0.56, ...m, head: -2, jaw: 26, lean: 1, gx: -1, flame: 0.9, flick: 4, wing: 16, tail: 8 },
    { t: 0.6, ...m, head: 2, jaw: 8, sy: 0.94, sx: 1.03, flame: 0, flick: 5 },
    { t: 0.68, ...m, gy: -13, arm: -31, armLift: 6.2, head: -8, jaw: 18, sy: 1.06, sx: 0.96, wing: 26, tail: 12, ease: '0.2 0.6 0.4 1' },
    { t: 0.76, ...m, sx: 1.1, sy: 0.88, arm: -20, armLift: 4, head: 3, jaw: 10, wing: -8, ease: '0.6 0 0.9 0.5' },
    { t: 0.83, ...m, arm: -27, armLift: 5.5, lean: 3, head: -5, jaw: 14, wing: 8, tail: 4 },
    { t: 0.93, ...m, arm: -27, armLift: 5.5, lean: 3, head: -5, jaw: 12, wing: 6, tail: 4 },
    { t: 1, ...m },
  ];
  const layers = (sync) => [['#f59e0b', 1, 1], ['#fbbf24', 0.78, 0.62], ['#fff4c2', 0.5, 0.32]]
    .map(([c, sl, sw]) => `<path fill="${c}" opacity="0" d="${pathFromPoints(flamePoints({ ...REST, flame: 0 }, sl, sw))}">${sync.d((p) => flamePoints(p, sl, sw))}${sync.attr('opacity', (p) => (p.flame > 0 ? 1 : 0))}</path>`)
    .join('\n');
  const sparks = Array.from({ length: 8 }, (_, k) =>
    particle(dur, 0.08 + (k % 4) * 0.04, 0.16, [8 + k * 6, 58], [6 + k * 6.5, 28 - (k % 3) * 6], k % 2 ? GOLD : '#fde68a', 'dot', 1.1, 0, 0)).join('\n');
  const behind = () => [
    ring(dur, 0.08, 0.2, 28, 34, 18, 40, GOLD, 1.4),
    ring(dur, 0.16, 0.28, 28, 34, 18, 40, GOLD, 1.4),
    `<circle cx="28" cy="34" r="30" fill="#fde68a" opacity="0">${tl(dur, 'opacity', [[0, 0], [0.08, 0], [0.26, 0.35], [0.36, 0], [1, 0]])}</circle>`,
  ].join('\n');
  const front = () => [
    sparks,
    ring(dur, 0.36, 0.5, 80, 11, 3, 24, '#fbbf24', 1.6),
    burst(dur, 0.68, 0.24, 52, 8, { n: 9, radius: 26, colors: [GOLD, GREEN_L, '#fde68a'], shapes: ['star'], size: 2, fall: 6, startAngle: -160, endAngle: 20, lift: 4 }),
    pop(dur, 0.8, 0.97, -14, -6, `<g fill="${GOLD}">${SHAPES.star(3)}</g>`),
    pop(dur, 0.84, 0.97, 72, 30, `<g fill="${GREEN_L}">${SHAPES.star(2.4)}</g>`),
  ].join('\n');
  v2.push({ name: 'motivational-v2', title: 'Georgi lädt sich auf und speit Feuer', dur, keys, ...V2, behind, front, layers });
}
animations.push(...v2);

// ===========================================================================
// Version 3: Georgi turns around, changes shape and changes colour
// ===========================================================================
const V3 = { ...V2 };

/** Sparkly firework: dots flying out in all directions from (x, y) at t0. */
const firework = (dur, t0, x, y, colors, radius = 16) =>
  burst(dur, t0, 0.14, x, y, { n: 14, radius, colors, shapes: ['dot', 'star'], size: 1.5, fall: 4, startAngle: -180, endAngle: 155, lift: 0 }) +
  ring(dur, t0, t0 + 0.08, x, y, 1, radius * 0.6, colors[0], 0.8);

/** Pink cheeks, in Georgi's own coordinates (follow the head). */
function blushLayer(sync) {
  const pts = (p) => {
    const ring = Array.from({ length: 8 }, (_, k) => {
      const a = (k / 8) * Math.PI * 2;
      return [34.6 + Math.cos(a) * 1.7, 14.4 + Math.sin(a) * 0.85];
    });
    return catmullRom(ring).map((q) => globalT(p, headT(p, q)));
  };
  return `<path fill="#f9a8d4" opacity="0" d="${pathFromPoints(pts({ ...REST }))}">${sync.d(pts)}${sync.attr('opacity', (p) => fmt(0.9 * p.blush))}</path>`;
}

const v3 = [];

// CHEER v3: curls into a golden ball, bounces around the stage, bursts open into fireworks, pirouette.
{
  const dur = 5;
  const up = { arm: -28, armLift: 5.5, head: -12, jaw: 24, happy: 1 };
  const ballPose = { ball: 1, pal: 'gold', happy: 1 };
  const keys = [
    { t: 0 },
    { t: 0.06, sx: 1.1, sy: 0.86, head: 6, arm: 2, wing: -8, tail: -4 },
    { t: 0.12, gy: -18, sx: 0.94, sy: 1.08, ...up, wing: 24, tail: 10, ball: 0.55, grot: -60, ease: '0.2 0.6 0.4 1' },
    { t: 0.19, gy: -22, gx: -6, ...ballPose, grot: -240 },
    { t: 0.26, gy: 4, gx: -16, ...ballPose, grot: -420, sx: 1.12, sy: 0.82, ease: '0.5 0 0.9 0.6' },
    { t: 0.33, gy: -14, gx: -2, ...ballPose, grot: -600, ease: '0.1 0.5 0.4 1' },
    { t: 0.4, gy: 4, gx: 14, ...ballPose, grot: -780, sx: 1.12, sy: 0.82, ease: '0.5 0 0.9 0.6' },
    { t: 0.48, gy: -26, gx: 4, ...ballPose, grot: -1000, ease: '0.1 0.5 0.4 1' },
    { t: 0.55, gy: -26, gx: 0, ...up, pal: 'gold', grot: -1080, wing: 28, tail: 14, jaw: 28 },
    { t: 0.61, gy: -18, ...up, pal: 'gold', grot: -1080, wing: -24, tail: 6 },
    { t: 0.68, ...up, pal: 'gold', grot: -1080, sx: 1.1, sy: 0.86, arm: -8, armLift: 2, head: 5, jaw: 10, wing: -8, ease: '0.5 0 0.9 0.6' },
    { t: 0.73, ...up, pal: 'gold', grot: -1080, gy: -6, gflip: 1 },
    { t: 0.77, ...up, pal: 'gold', grot: -1080, gy: -8, gflip: -1, wing: 20 },
    { t: 0.81, ...up, grot: -1080, gy: -6, gflip: 1, pal: 'gold', wing: -10 },
    { t: 0.86, grot: -1080, sx: 1.06, sy: 0.92, ...up, arm: -10, armLift: 2.5, jaw: 12, happy: 0.6 },
    { t: 0.93, grot: -1080, ...up, arm: -30, armLift: 6, wing: 10, tail: 6 },
    { t: 1, grot: -1080 },
  ];
  const C1 = [GOLD, '#fde68a', '#ffffff'], C2 = [GREEN_L, MINT, GOLD], C3 = ['#fde68a', GOLD, MINT];
  const front = () => [
    firework(dur, 0.55, 28, -16, C1, 22),
    firework(dur, 0.6, -14, -6, C2, 14),
    firework(dur, 0.64, 70, -12, C3, 16),
    firework(dur, 0.7, 56, 24, C1, 12),
    burst(dur, 0.26, 0.1, 17, 58, { n: 5, radius: 9, colors: ['#e7dfc6'], shapes: ['dot'], size: 1.8, fall: -2, startAngle: -170, endAngle: -10, lift: 1 }),
    burst(dur, 0.4, 0.1, 47, 58, { n: 5, radius: 9, colors: ['#e7dfc6'], shapes: ['dot'], size: 1.8, fall: -2, startAngle: -170, endAngle: -10, lift: 1 }),
    burst(dur, 0.86, 0.13, 30, 8, { n: 12, radius: 30, colors: [GOLD, GREEN_L, MINT, '#ffffff'], shapes: ['confetti', 'star'], fall: 18, lift: 10 }),
  ].join('\n');
  v3.push({ name: 'cheer-v3', title: 'Georgi rollt sich als goldene Kugel zusammen und explodiert vor Freude', dur, keys, ...V3, rotCenter: BALL.c, front });
}

// GREETING v3: turns around looking for you, spots you, stretchy cartoon wave, blushes, tail becomes a beating heart.
{
  const dur = 5.6;
  const wave = (hi, extra = {}) => (hi
    ? { arm: -36, armLift: 9.5, lean: -5, head: -9, jaw: 13, wing: 8, tail: 5, ...extra }
    : { arm: -2, armLift: 6.5, lean: 4, head: -3, jaw: 11, wing: -4, tail: -3, ...extra });
  const love = { pal: 'love', heart: 1, blush: 1, happy: 0.35 };
  const keys = [
    { t: 0 },
    { t: 0.06, head: -4, lookX: -0.5, eyeOpen: 1.05 },
    { t: 0.14, gflip: -1, head: 4, lookX: 0.4, sy: 0.97 },
    { t: 0.2, gflip: -1, head: -6, lookX: 0.4, lookY: -0.3 },
    { t: 0.26, gflip: -1, head: 6, lookX: 0.4, lookY: 0.2 },
    { t: 0.31, gflip: 1, gy: -7, head: -8, eyeOpen: 1.3, jaw: 8, wing: 16, tail: 8, sy: 1.05 },
    { t: 0.36, head: -4, eyeOpen: 1.15, jaw: 8, sx: 1.06, sy: 0.93 },
    { t: 0.42, ...wave(true, { ...love, heartPulse: 1 }) },
    { t: 0.48, ...wave(false, { ...love, heartPulse: 1.25 }) },
    { t: 0.54, ...wave(true, { ...love, heartPulse: 1 }) },
    { t: 0.6, ...wave(false, { ...love, heartPulse: 1.25 }) },
    { t: 0.66, ...wave(true, { ...love, heartPulse: 1 }) },
    { t: 0.72, ...wave(false, { ...love, heartPulse: 1.25 }) },
    { t: 0.78, ...love, happy: 1, head: -6, jaw: 14, heartPulse: 1, gy: -3, wing: 10 },
    { t: 0.84, ...love, happy: 1, head: -4, jaw: 12, heartPulse: 1.3 },
    { t: 0.9, pal: 'love', heart: 0.3, blush: 0.4, happy: 0.4, head: -3, jaw: 8 },
    { t: 1 },
  ];
  const layers = (sync) => blushLayer(sync);
  const q = `<g fill="none" stroke="${GOLD}" stroke-width="1.5" stroke-linecap="round"><path d="M-2.4 -4.2C-2.4 -7.6 3 -7.6 3 -4.4C3 -2.2 0.3 -1.9 0.3 0.6"/></g><circle cy="3" r="0.95" fill="${GOLD}"/>`;
  const bang = `<g fill="${GOLD}"><path d="M-1.1 -7.5h2.2l-0.5 6h-1.2z"/><circle cy="1.3" r="1.2"/></g>`;
  const front = () => [
    pop(dur, 0.15, 0.28, 12, -8, q),
    pop(dur, 0.3, 0.42, 46, -8, bang),
    ...[[12, 40, 4, 10], [12, 40, 18, 6], [12, 40, -2, 22], [12, 40, 24, 18], [30, 0, 36, -26], [30, 0, 20, -24]].map(([x0, y0, x1, y1], k) =>
      particle(dur, 0.46 + k * 0.06, 0.16, [x0, y0], [x1, y1], k % 2 ? '#ec4899' : '#f9a8d4', 'heart', 1.8 + (k % 3) * 0.4, (k % 2 ? 1 : -1) * 20, 2)),
  ].join('\n');
  v3.push({ name: 'greeting-v3', title: 'Georgi sucht dich, findet dich und winkt verliebt', dur, keys, ...V3, layers, front });
}

// SAD v3: turns his back, colour drains to grey, melts into a blob, a tear drops, slowly pulls himself together.
{
  const dur = 7.5;
  const sad = { head: 14, jaw: -5, arm: 5, armLift: -1.5, wing: -16, tail: -6, lidY: -0.2, lidSlope: -0.45, lookY: 0.25 };
  const keys = [
    { t: 0 },
    { t: 0.07, head: 6, sy: 1.03, lidY: -0.6, lidSlope: -0.35 },
    { t: 0.13, head: 10, sy: 0.96, lidY: -0.4, lidSlope: -0.4, wing: -8 },
    { t: 0.22, gflip: -1, ...sad, pal: 'grey' },
    { t: 0.3, gflip: -1, ...sad, pal: 'grey', melt: 0.15, sy: 0.97 },
    { t: 0.42, gflip: -1, ...sad, pal: 'grey', melt: 0.85, eyeOpen: 0.6, tear: 0 },
    { t: 0.5, gflip: -1, ...sad, pal: 'grey', melt: 0.8, eyeOpen: 0.6, tear: 0.5, sy: 1.02 },
    { t: 0.58, gflip: -1, ...sad, pal: 'grey', melt: 0.85, eyeOpen: 0.55, tear: 1, ease: '0.6 0 1 1' },
    { t: 0.585, gflip: -1, ...sad, pal: 'grey', melt: 0.85, eyeOpen: 0.55 },
    { t: 0.68, gflip: -1, ...sad, pal: 'grey', melt: 0.8, eyeOpen: 0.06, sy: 1.02 },
    { t: 0.73, gflip: -1, ...sad, pal: 'grey', melt: 0.85, eyeOpen: 0.6 },
    { t: 0.83, gflip: -1, ...sad, head: 8, wing: -8, melt: 0, sy: 1.03 },
    { t: 0.91, gflip: 1, head: 4, lidY: -0.5, lidSlope: -0.35, jaw: 2 },
    { t: 0.96, head: 2, lidY: -0.8, lidSlope: -0.3, jaw: 3 },
    { t: 1 },
  ];
  // ripple where the tear lands (Georgi faces left there, so the tear falls left of centre)
  const front = () => [ring(dur, 0.585, 0.7, 23, 59, 0.5, 7, '#8fd3ff', 0.8), ring(dur, 0.61, 0.72, 23, 59, 0.5, 5, '#8fd3ff', 0.6)].join('\n');
  v3.push({ name: 'sad-v3', title: 'Georgi dreht sich weg, verliert seine Farbe und zerfließt', dur, keys, ...V3, front });
}

// MOTIVATIONAL v3: hero spin, turns fiery and grows a bigger horn, huge fire breath, fist pump, cools down.
{
  const dur = 5.4;
  const m = { lidY: -0.75, lidSlope: 0.42, lookX: 0.25 };
  const hero = { ...m, pal: 'fire', horn: 1, gsize: 1.14 };
  const keys = [
    { t: 0, ...m },
    { t: 0.06, ...m, sy: 0.9, sx: 1.05, arm: 6, armLift: -1, head: 4, jaw: -3, wing: -10, tail: -4 },
    { t: 0.11, ...m, gy: -6, gflip: -1, wing: 22, tail: 10, arm: -10, armLift: 2, horn: 0.25, gsize: 1.03 },
    { t: 0.16, ...m, gy: -8, gflip: 1, wing: -22, tail: 4, horn: 0.5, gsize: 1.06, pal: 'fire' },
    { t: 0.21, ...m, gy: -9, gflip: -1, wing: 22, tail: 10, horn: 0.75, gsize: 1.1, pal: 'fire' },
    { t: 0.26, ...hero, gy: -8, gflip: 1, wing: -22, tail: 4 },
    { t: 0.32, ...hero, sx: 1.1, sy: 0.86, arm: 4, armLift: 0, head: 4, wing: -10, ease: '0.5 0 0.9 0.6' },
    { t: 0.38, ...hero, head: -8, jaw: 8, sy: 1.04, lean: -3, wing: 10, tail: 6 },
    { t: 0.43, ...hero, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1.0, flick: 0, wing: 18, tail: 10, ease: '0.2 0.8 0.4 1' },
    { t: 0.48, ...hero, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1.0, flick: 1, wing: 14, tail: 10 },
    { t: 0.53, ...hero, head: -5, jaw: 30, lean: 2, gx: -1.5, flame: 1.03, flick: 2, wing: 18, tail: 10 },
    { t: 0.58, ...hero, head: -3, jaw: 30, lean: 2, gx: -1.5, flame: 1.0, flick: 3, wing: 14, tail: 10 },
    { t: 0.62, ...hero, head: 2, jaw: 8, sy: 0.94, sx: 1.03, flame: 0, flick: 4 },
    { t: 0.7, ...hero, gy: -14, arm: -31, armLift: 6.2, head: -8, jaw: 18, sy: 1.06, sx: 0.96, wing: 26, tail: 12, ease: '0.2 0.6 0.4 1' },
    { t: 0.77, ...hero, sx: 1.1, sy: 0.88, arm: -20, armLift: 4, head: 3, jaw: 10, wing: -8, ease: '0.6 0 0.9 0.5' },
    { t: 0.84, ...hero, arm: -27, armLift: 5.5, lean: 3, head: -5, jaw: 14, wing: 8, tail: 4 },
    { t: 0.9, ...m, arm: -24, armLift: 5, lean: 2, head: -3, jaw: 10, gsize: 1.05, horn: 0.3, pal: 'green' },
    { t: 1, ...m },
  ];
  const layers = (sync) => [['#f97316', 1, 1], ['#fbbf24', 0.78, 0.62], ['#fff4c2', 0.5, 0.32]]
    .map(([c, sl, sw]) => `<path fill="${c}" opacity="0" d="${pathFromPoints(flamePoints({ ...REST, flame: 0 }, sl, sw))}">${sync.d((p) => flamePoints(p, sl, sw))}${sync.attr('opacity', (p) => (p.flame > 0 ? 1 : 0))}</path>`)
    .join('\n');
  const bolt = `<path fill="#fde68a" stroke="${GOLD}" stroke-width="0.4" stroke-linejoin="round" d="M1 -6L-3 1H0L-1.5 6L3 -1H0Z"/>`;
  const steam = Array.from({ length: 5 }, (_, k) =>
    particle(dur, 0.88 + k * 0.015, 0.11, [14 + k * 7, 18 - (k % 2) * 6], [12 + k * 7.5, -10 - (k % 3) * 4], '#e5e7eb', 'dot', 3.2, 0, 0)).join('\n');
  const behind = () => [
    ring(dur, 0.08, 0.2, 28, 30, 16, 42, '#fb923c', 1.6),
    ring(dur, 0.16, 0.28, 28, 30, 16, 42, GOLD, 1.6),
    `<circle cx="28" cy="32" r="34" fill="#fed7aa" opacity="0">${tl(dur, 'opacity', [[0, 0], [0.08, 0], [0.26, 0.3], [0.34, 0.1], [0.84, 0.08], [0.92, 0], [1, 0]])}</circle>`,
  ].join('\n');
  const front = () => [
    pop(dur, 0.27, 0.4, -12, 4, bolt),
    pop(dur, 0.29, 0.42, 66, 30, bolt),
    pop(dur, 0.31, 0.44, -6, 40, bolt),
    ring(dur, 0.43, 0.58, 76, 10, 2, 12, '#fbbf24', 1.8),
    burst(dur, 0.7, 0.2, 54, 6, { n: 10, radius: 28, colors: [GOLD, '#f97316', '#fde68a'], shapes: ['star'], size: 2.1, fall: 6, startAngle: -170, endAngle: 20, lift: 4 }),
    steam,
  ].join('\n');
  v3.push({ name: 'motivational-v3', title: 'Georgi verwandelt sich in einen Feuerdrachen', dur, keys, ...V3, behind, front, layers });
}
animations.push(...v3);

// ===========================================================================
// More emotions: thinking, pointing, surprised, proud, idle, oops (v1, v2, v3 each)
// ===========================================================================
const P2 = (q) => `${fmt(q[0])} ${fmt(q[1])}`;
/** A point on Georgi's head, following head turns, squash and jumps (Georgi's own coordinates). */
const headPt = (pose, pt) => globalT(pose, headT(pose, pt));
/** Prop that follows a point on Georgi; opacity and scale optional (all on the pose timeline). */
function attach(sync, pos, content, { opacity, scale, rotate } = {}) {
  return `<g>${sync.transform('translate', (p) => P2(pos(p)))}` +
    (opacity ? `<g opacity="0">${sync.attr('opacity', (p) => fmt(opacity(p)))}` : '<g>') +
    (scale ? `<g>${sync.transform('scale', (p) => { const k = scale(p); return Array.isArray(k) ? `${fmt(k[0])} ${fmt(k[1])}` : fmt(k); })}` : '<g>') +
    (rotate ? `<g>${sync.transform('rotate', (p) => fmt(rotate(p)))}` : '<g>') +
    `${content}</g></g></g></g>`;
}

const PROPS = {
  coin: `<circle r="2.7" fill="${GOLD}" stroke="#b45309" stroke-width="0.45"/><circle r="1.8" fill="none" stroke="#fde68a" stroke-width="0.35"/><path fill="#fff7d6" d="M0 -1.1L0.33 -0.33L1.1 0L0.33 0.33L0 1.1L-0.33 0.33L-1.1 0L-0.33 -0.33Z"/>`,
  crown: `<path fill="${GOLD}" stroke="#b45309" stroke-width="0.4" stroke-linejoin="round" d="M-4 1.6L-4.6 -3L-2 -0.8L0 -4.2L2 -0.8L4.6 -3L4 1.6Z"/><circle cy="-4.2" r="0.7" fill="#fde68a"/><circle cx="-4.6" cy="-3" r="0.55" fill="#fde68a"/><circle cx="4.6" cy="-3" r="0.55" fill="#fde68a"/>`,
  drop: `<path fill="#8fd3ff" stroke="#fff" stroke-width="0.25" d="M0 -1.8C0.4 -1 1 -0.3 1 0.4C1 1 0.55 1.4 0 1.4C-0.55 1.4 -1 1 -1 0.4C-1 -0.3 -0.4 -1 0 -1.8Z"/>`,
  bulb: `<g stroke="${GOLD}" stroke-width="0.7" stroke-linecap="round"><line x1="0" y1="-6.6" x2="0" y2="-8.4"/><line x1="4.6" y1="-4.6" x2="5.9" y2="-5.9"/><line x1="-4.6" y1="-4.6" x2="-5.9" y2="-5.9"/><line x1="6.4" y1="0" x2="8.2" y2="0"/><line x1="-6.4" y1="0" x2="-8.2" y2="0"/></g><path fill="#fde68a" stroke="${GOLD}" stroke-width="0.5" d="M0 -4.6C2.8 -4.6 4.2 -2.5 4.2 -0.6C4.2 1.3 2.6 2.2 2.2 3.6H-2.2C-2.6 2.2 -4.2 1.3 -4.2 -0.6C-4.2 -2.5 -2.8 -4.6 0 -4.6Z"/><rect x="-2" y="3.9" width="4" height="1.1" rx="0.4" fill="#9aa39d"/><rect x="-1.6" y="5.2" width="3.2" height="0.9" rx="0.4" fill="#9aa39d"/>`,
  question: `<g fill="none" stroke="${GOLD}" stroke-width="1.5" stroke-linecap="round"><path d="M-2.4 -4.2C-2.4 -7.6 3 -7.6 3 -4.4C3 -2.2 0.3 -1.9 0.3 0.6"/></g><circle cy="3" r="0.95" fill="${GOLD}"/>`,
  bang: `<g fill="${GOLD}"><path d="M-1.1 -7.5h2.2l-0.5 6h-1.2z"/><circle cy="1.3" r="1.2"/></g>`,
  z: (k) => `<path fill="none" stroke="#9db4ff" stroke-width="${0.55 * k}" stroke-linejoin="round" stroke-linecap="round" d="M${-1.4 * k} ${-1.4 * k}H${1.4 * k}L${-1.4 * k} ${1.4 * k}H${1.4 * k}"/>`,
  chevron: (c) => `<path fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" d="M-1.2 -2L1 0L-1.2 2"/>`,
  dizzy: `<g fill="${GOLD}">${[0, 120, 240].map((a) => `<g transform="rotate(${a}) translate(5.5 0) scale(0.85)">${''}<path d="M0 -2L0.6 -0.6L2 0L0.6 0.6L0 2L-0.6 0.6L-2 0L-0.6 -0.6Z"/></g>`).join('')}</g>`,
};
/** Thought bubble with three dots that light up in turn (stage coordinates). */
function thoughtBubble(dur, t0, t1, x, y) {
  const trail = [[-9, 11, 1.2], [-6, 7, 1.8]].map(([dx, dy, r], k) => pop(dur, t0 + k * 0.02, t1, x + dx, y + dy, `<circle r="${r}" fill="#fff" stroke="#cdd5c9" stroke-width="0.4"/>`)).join('');
  const dots = [-3, 0, 3].map((dx, k) => {
    const a = t0 + 0.08 + k * 0.035;
    return `<circle cx="${dx}" cy="0" r="0.9" fill="#5f6a62" opacity="0.25">${tl(dur, 'opacity', [[0, 0.25], [a, 0.25], [a + 0.02, 1], [Math.min(t1 - 0.01, a + 0.12), 0.25], [1, 0.25]])}</circle>`;
  }).join('');
  return trail + pop(dur, t0 + 0.04, t1, x, y, `<ellipse rx="8" ry="5.6" fill="#fff" stroke="#cdd5c9" stroke-width="0.5"/>${dots}`);
}
/** Chevrons ">>>" that light up one after another, pointing in angle deg. */
function chevrons(dur, x, y, deg, color, phases) {
  return `<g transform="translate(${x} ${y}) rotate(${deg})">` + [0, 2.8, 5.6].map((dx, k) => {
    const pts = [[0, 0.15]];
    for (const [a, b] of phases) {
      const s = a + (k * (b - a)) / 4;
      pts.push([s, 0.15], [s + 0.02, 1], [Math.min(b, s + 0.12), 0.15]);
    }
    pts.push([1, 0.15]);
    const clean = pts.filter((q, i) => i === 0 || q[0] > pts[i - 1][0]);
    return `<g transform="translate(${dx} 0)" opacity="0.15">${tl(dur, 'opacity', clean)}${PROPS.chevron(color)}</g>`;
  }).join('') + '</g>';
}

const more = [];
const CHIN = { arm: -30, armLift: 2, head: 6, lookY: -0.45, lookX: 0.15 };
const POINT = { arm: 12, armLift: 7, lookX: 0.4 };
const SHRUG = { arm: -14, armLift: 1.5, wing: 18, head: 8, lean: -3, happy: 0.45, jaw: 3 };
const PROUD = { lean: -5, head: -11, happy: 1, sx: 1.04, jaw: 5 };
const sweatPos = (p) => headPt(p, lerp2([22, 9], [19.5, 15.5], clamp01(p.sweat)));
const sweatOp = (p) => (p.sweat < 0 ? 0 : p.sweat > 0.85 ? (1 - p.sweat) / 0.15 : 1);

// ---- THINKING -------------------------------------------------------------
more.push({
  name: 'thinking', title: 'Georgi denkt nach', dur: 3.6,
  keys: [
    { t: 0, ...CHIN },
    { t: 0.12, ...CHIN, arm: -26, armLift: 1.5 },
    { t: 0.2, ...CHIN },
    { t: 0.28, ...CHIN, arm: -26, armLift: 1.5 },
    { t: 0.36, ...CHIN },
    { t: 0.5, ...CHIN, head: 10, lookX: -0.3, lookY: -0.3 },
    { t: 0.62, ...CHIN, head: 10, lookX: -0.3, lookY: -0.3, eyeOpen: 1 },
    { t: 0.66, ...CHIN, head: 10, eyeOpen: 0.08 },
    { t: 0.7, ...CHIN, head: 9, eyeOpen: 1 },
    { t: 0.85, ...CHIN, head: 4, lookX: 0.35 },
    { t: 1, ...CHIN },
  ],
  extras: [0, 1, 2].map((k) => pop(3.6, 0.08 + k * 0.1, 0.9, 40 + k * 4.5, 3 - k * 3.5, `<circle r="${0.9 + k * 0.35}" fill="${GREEN_L}"/>`)).join('\n'),
});
more.push({
  name: 'thinking-v2', title: 'Georgi läuft grübelnd hin und her und hat eine Idee', dur: 5.8, ...V2,
  keys: [
    { t: 0, ...CHIN },
    { t: 0.07, ...CHIN, gx: 4, gy: -1.8, tail: 4 },
    { t: 0.14, ...CHIN, gx: 8, tail: -4 },
    { t: 0.2, ...CHIN, gx: 8, gflip: -1 },
    { t: 0.27, ...CHIN, gx: 3, gy: -1.8, gflip: -1, tail: 4 },
    { t: 0.34, ...CHIN, gx: -3, gflip: -1, tail: -4 },
    { t: 0.4, ...CHIN, gx: -3, gflip: 1 },
    { t: 0.46, ...CHIN, gx: 0, gy: -1.5 },
    { t: 0.52, ...CHIN, head: 10, lookY: -0.55, lookX: 0.3 },
    { t: 0.7, ...CHIN, head: 10, lookY: -0.55, lookX: 0.3, arm: -26, armLift: 1.5 },
    { t: 0.75, gy: -11, arm: -30, armLift: 6, head: -8, jaw: 18, eyeOpen: 1.3, wing: 22, tail: 10, sy: 1.06, ease: '0.2 0.6 0.4 1' },
    { t: 0.82, sx: 1.08, sy: 0.9, arm: -24, armLift: 5, head: 2, jaw: 12, happy: 0.8, ease: '0.6 0 0.9 0.5' },
    { t: 0.9, arm: -28, armLift: 5.5, head: -5, jaw: 14, happy: 1, wing: 8 },
    { t: 1, ...CHIN },
  ],
  front: () => [
    thoughtBubble(5.8, 0.5, 0.74, 54, -12),
    pop(5.8, 0.72, 0.96, 54, -13, PROPS.bulb),
    ring(5.8, 0.73, 0.85, 54, -13, 3, 14, '#fde68a', 1.2),
  ].join('\n'),
});
more.push({
  name: 'thinking-v3', title: 'Georgi zerbricht sich den Kopf und hat einen Geistesblitz', dur: 6.6, ...V3,
  keys: [
    { t: 0, ...CHIN },
    { t: 0.1, ...CHIN, headSize: 1.15, pal: 'think' },
    { t: 0.2, ...CHIN, headSize: 1.35, pal: 'think', head: 8, lookY: -0.55 },
    { t: 0.28, ...CHIN, headSize: 1.35, pal: 'think', gflip: -1, head: 4 },
    { t: 0.38, ...CHIN, headSize: 1.38, pal: 'think', gflip: -1, head: 10, lookX: -0.3 },
    { t: 0.46, ...CHIN, headSize: 1.42, pal: 'think', gflip: 1, sy: 0.97 },
    { t: 0.5, ...CHIN, headSize: 1.46, pal: 'think', gx: 0.6, sy: 0.95 },
    { t: 0.53, ...CHIN, headSize: 1.48, pal: 'think', gx: -0.6, sy: 0.95 },
    { t: 0.56, ...CHIN, headSize: 1.5, pal: 'think', gx: 0.6, sy: 0.94 },
    { t: 0.59, ...CHIN, headSize: 1.5, pal: 'think', gx: -0.6, sy: 0.94 },
    { t: 0.63, headSize: 0.9, pal: 'gold', gy: -13, arm: -30, armLift: 6, head: -8, jaw: 20, eyeOpen: 1.35, wing: 24, tail: 12, sy: 1.08, sx: 0.94, ease: '0.2 0.7 0.4 1' },
    { t: 0.7, headSize: 1.06, pal: 'gold', sx: 1.1, sy: 0.88, arm: -20, armLift: 4, head: 3, jaw: 12, happy: 0.8, ease: '0.6 0 0.9 0.5' },
    { t: 0.78, pal: 'gold', arm: -28, armLift: 5.5, head: -6, jaw: 16, happy: 1, wing: 10, tail: 6 },
    { t: 0.9, arm: -24, armLift: 4, head: -3, jaw: 8, happy: 0.4 },
    { t: 1, ...CHIN },
  ],
  front: () => [
    pop(6.6, 0.14, 0.3, 4, -14, PROPS.question),
    pop(6.6, 0.24, 0.42, 58, -10, `<g transform="scale(0.8)">${PROPS.question}</g>`),
    pop(6.6, 0.36, 0.6, 10, -22, `<g transform="scale(1.2)">${PROPS.question}</g>`),
    pop(6.6, 0.62, 0.92, 32, -21, `<g transform="scale(1.3)">${PROPS.bulb}</g>`),
    ring(6.6, 0.62, 0.74, 32, -21, 4, 26, '#fde68a', 1.6),
    burst(6.6, 0.63, 0.18, 32, -21, { n: 10, radius: 20, colors: [GOLD, '#fde68a', '#ffffff'], shapes: ['star', 'dot'], size: 1.6, fall: 4, startAngle: -180, endAngle: 150, lift: 0 }),
  ].join('\n'),
});

// ---- POINTING -------------------------------------------------------------
{
  const POINT1 = { arm: -12, armLift: 6, lookX: 0.4, head: -3 };
  const tip1 = clawTip(POINT1);
  more.push({
    name: 'pointing', title: 'Georgi zeigt dir den Weg', dur: 2.4,
    keys: [
      { t: 0, ...POINT1 },
      { t: 0.18, ...POINT1, armLift: 8.5, lean: 2, head: -2 },
      { t: 0.34, ...POINT1 },
      { t: 0.5, ...POINT1, armLift: 8.5, lean: 2, head: -2 },
      { t: 0.66, ...POINT1, head: 3, lookX: -0.4 },
      { t: 0.74, ...POINT1, head: 3, lookX: -0.4, eyeOpen: 0.08 },
      { t: 0.8, ...POINT1, head: 3, lookX: -0.4 },
      { t: 1, ...POINT1 },
    ],
    extras: chevrons(2.4, fmt(tip1[0] + 1.2), fmt(tip1[1] - 1.6), -52, GREEN_L, [[0.05, 0.4], [0.37, 0.7]]),
  });
  more.push({
    name: 'pointing-v2', title: 'Georgi zeigt die Richtung und hüpft voraus', dur: 4.8, ...V2,
    keys: [
      { t: 0, ...POINT },
      { t: 0.1, ...POINT, armLift: 8.5, lean: 3 },
      { t: 0.18, ...POINT },
      { t: 0.25, ...POINT, gx: 6, gy: -6, wing: 16, tail: 8, sy: 1.05 },
      { t: 0.31, ...POINT, gx: 11, sx: 1.06, sy: 0.92 },
      { t: 0.38, ...POINT, gx: 17, gy: -6, wing: 16, tail: 8, sy: 1.05 },
      { t: 0.44, ...POINT, gx: 22, sx: 1.06, sy: 0.92 },
      { t: 0.52, gx: 22, arm: -6, armLift: 4, head: 6, lookX: -0.55, jaw: 10, happy: 0.3 },
      { t: 0.57, gx: 22, arm: -26, armLift: 5, head: 6, lookX: -0.55, jaw: 12 },
      { t: 0.62, gx: 22, arm: -6, armLift: 4, head: 6, lookX: -0.55, jaw: 10 },
      { t: 0.67, gx: 22, arm: -26, armLift: 5, head: 6, lookX: -0.55, jaw: 12 },
      { t: 0.74, gx: 22, ...POINT, armLift: 8.5, lean: 3 },
      { t: 0.82, gx: 12, gy: -4, ...POINT, sy: 1.03 },
      { t: 0.9, gx: 4, gy: -4, ...POINT, sy: 1.03 },
      { t: 1, ...POINT },
    ],
    behind: () => chevrons(4.8, 46, 59.6, 0, MINT, [[0.18, 0.5]]).replace('<g transform="translate(46 59.6) rotate(0)">', '<g transform="translate(46 57) rotate(0) scale(1.4)">'),
    layers: () => chevrons(4.8, fmt(clawTip(POINT)[0] + 2.4), fmt(clawTip(POINT)[1] - 1.2), -12, GREEN_L, [[0.03, 0.2], [0.72, 0.85]]),
  });
  more.push({
    name: 'pointing-v3', title: 'Georgi verwandelt sich in einen Wegweiser-Pfeil', dur: 6.2, ...V3,
    keys: [
      { t: 0, ...POINT },
      { t: 0.08, ...POINT, armLift: 11, lean: 4 },
      { t: 0.16, ...POINT, armLift: 9, arrow: 1, pal: 'bright' },
      { t: 0.22, arrow: 1, pal: 'bright', gx: 8 },
      { t: 0.28, arrow: 1, pal: 'bright', gx: 0 },
      { t: 0.34, arrow: 1, pal: 'bright', gx: 8 },
      { t: 0.4, arrow: 1, pal: 'bright', gx: 0 },
      { t: 0.46, arrow: 1, pal: 'bright', gflip: -1 },
      { t: 0.52, arrow: 1, pal: 'bright', gflip: -1, gx: -8 },
      { t: 0.58, arrow: 1, pal: 'bright', gflip: -1, gx: 0 },
      { t: 0.66, arrow: 1, pal: 'bright', gflip: 1, gy: -4 },
      { t: 0.72, arrow: 1, pal: 'bright', gx: 10 },
      { t: 0.78, arrow: 1, pal: 'bright', gx: 0 },
      { t: 0.86, ...POINT, armLift: 9, pal: 'bright', jaw: 10, happy: 0.6 },
      { t: 0.93, ...POINT, jaw: 8, happy: 0.4, head: -3 },
      { t: 1, ...POINT },
    ],
    front: () => {
      const lines = (t0, t1, x, dir) => `<g stroke="${MINT}" stroke-width="1.1" stroke-linecap="round" opacity="0">${tl(6.2, 'opacity', [[0, 0], [t0, 0], [t0 + 0.01, 1], [t1, 0], [1, 0]])}` +
        [[0, 30], [-3, 36], [0, 42]].map(([dx, y]) => `<line x1="${x + dx * dir}" y1="${y}" x2="${x + (dx - 8) * dir}" y2="${y}"/>`).join('') + '</g>';
      return [lines(0.2, 0.26, 0, 1), lines(0.32, 0.38, 0, 1), lines(0.5, 0.56, 58, -1), lines(0.7, 0.76, 0, 1)].join('\n');
    },
  });
}

// ---- SURPRISED ------------------------------------------------------------
{
  const shock = { eyeOpen: 1.38, jaw: 17, wing: 18, head: -8, arm: -18, armLift: 3, tail: 8 };
  more.push({
    name: 'surprised', title: 'Georgi ist überrascht', dur: 2.8,
    keys: [
      { t: 0 },
      { t: 0.08, ...shock, sy: 1.06, ty: -1.8, ease: '0.2 0.8 0.4 1' },
      { t: 0.14, ...shock, sy: 1.02, ty: -0.6 },
      { t: 0.18, ...shock, sy: 1.03, ty: -0.9, tx: 0.3 },
      { t: 0.22, ...shock, sy: 1.02, ty: -0.6, tx: -0.3 },
      { t: 0.26, ...shock, sy: 1.03, ty: -0.9, tx: 0.3 },
      { t: 0.4, ...shock, sy: 1.02 },
      { t: 0.55, jaw: 12, head: -5, happy: 0.7, arm: -12, armLift: 2.5, wing: 6 },
      { t: 0.8, jaw: 8, head: -3, happy: 0.3 },
      { t: 1 },
    ],
    extras: [pop(2.8, 0.07, 0.42, 44, 2, PROPS.bang), sparkle(53, 12, 1.6, GOLD, 2.8, 0, '0;0.08;0.16;0.26;1', '0;0;1.2;0;0'), sparkle(16, 4, 1.3, GREEN_L, 2.8, 0, '0;0.1;0.18;0.28;1', '0;0;1;0;0')].join('\n'),
  });
  more.push({
    name: 'surprised-v2', title: 'Georgi erschrickt, plumpst hin und freut sich dann', dur: 4.4, ...V2,
    keys: [
      { t: 0 },
      { t: 0.06, ...shock, gx: -5, gy: -12, lean: -10, sy: 1.08, ease: '0.2 0.8 0.4 1' },
      { t: 0.14, ...shock, gx: -8, lean: -16, sy: 0.9, sx: 1.05, ease: '0.6 0 0.9 0.5' },
      { t: 0.24, ...shock, gx: -8, lean: -14, sy: 0.92, eyeOpen: 1.3 },
      { t: 0.27, ...shock, gx: -8, lean: -14, sy: 0.92, eyeOpen: 0.06 },
      { t: 0.3, ...shock, gx: -8, lean: -14, sy: 0.92, eyeOpen: 1.3 },
      { t: 0.33, ...shock, gx: -8, lean: -14, sy: 0.92, eyeOpen: 0.06 },
      { t: 0.36, ...shock, gx: -8, lean: -14, sy: 0.92, eyeOpen: 1.3 },
      { t: 0.46, gx: -4, jaw: 14, head: -6, happy: 1, arm: -26, armLift: 5, wing: 10 },
      { t: 0.54, gx: 0, gy: -9, jaw: 22, head: -10, happy: 1, arm: -30, armLift: 6, wing: 24, tail: 12, sy: 1.06 },
      { t: 0.62, sx: 1.08, sy: 0.9, jaw: 14, happy: 1, arm: -14, armLift: 3 },
      { t: 0.7, gy: -9, jaw: 22, head: -10, happy: 1, arm: -30, armLift: 6, wing: -16, tail: 12, sy: 1.06 },
      { t: 0.78, sx: 1.08, sy: 0.9, jaw: 14, happy: 1, arm: -14, armLift: 3 },
      { t: 0.9, jaw: 8, head: -3, happy: 0.3 },
      { t: 1 },
    ],
    front: () => [
      pop(4.4, 0.05, 0.36, 40, -16, `<g transform="scale(1.4)">${PROPS.bang}</g>`),
      ...[[-8, -4, -60], [-12, 8, -100], [-2, -14, -30]].map(([x, y, a]) => `<g stroke="${GOLD}" stroke-width="0.9" stroke-linecap="round" opacity="0">${tl(4.4, 'opacity', [[0, 0], [0.05, 0], [0.06, 1], [0.16, 0], [1, 0]])}<line x1="${x}" y1="${y}" x2="${fmt(x + Math.cos(rad(a)) * 5)}" y2="${fmt(y + Math.sin(rad(a)) * 5)}"/></g>`),
      burst(4.4, 0.54, 0.16, 30, 2, { n: 8, radius: 20, colors: [GREEN_L, MINT, GOLD], shapes: ['star', 'dot'], size: 1.6, fall: 6 }),
      burst(4.4, 0.7, 0.16, 30, 2, { n: 8, radius: 20, colors: [MINT, GOLD, GREEN_L], shapes: ['dot', 'star'], size: 1.6, fall: 6 }),
    ].join('\n'),
  });
  more.push({
    name: 'surprised-v3', title: 'Georgi fährt vor Schreck aus der Haut', dur: 5.2, ...V3,
    keys: [
      { t: 0 },
      { t: 0.05, ...shock, eyeOpen: 1.5, pal: 'pale', sy: 1.32, sx: 0.84, ease: '0.2 0.8 0.4 1' },
      { t: 0.12, ...shock, eyeOpen: 1.5, pal: 'pale', sy: 1.3, sx: 0.86 },
      { t: 0.18, ...shock, eyeOpen: 1.5, pal: 'pale', sy: 1.2, sx: 0.9, gy: -22, gflip: -1 },
      { t: 0.24, ...shock, eyeOpen: 1.5, pal: 'pale', sy: 1.15, gy: -26, gflip: 1 },
      { t: 0.3, ...shock, eyeOpen: 1.5, pal: 'pale', sy: 1.15, gy: -24, gflip: -1 },
      { t: 0.36, ...shock, eyeOpen: 1.4, pal: 'pale', sy: 1.1, gy: -14, gflip: 1, ease: '0.5 0 0.9 0.6' },
      { t: 0.42, ...shock, eyeOpen: 1.3, sy: 0.82, sx: 1.14, gy: 0, ease: '0.6 0 0.9 0.5' },
      { t: 0.5, eyeOpen: 1.2, jaw: 14, head: -4, sy: 1.02, arm: -10, armLift: 2 },
      { t: 0.56, eyeOpen: 0.06, jaw: 10, head: -4 },
      { t: 0.6, eyeOpen: 1.2, jaw: 10, head: -4 },
      { t: 0.68, pal: 'gold', gy: -10, jaw: 24, head: -10, happy: 1, arm: -30, armLift: 6, wing: 24, tail: 12, sy: 1.06 },
      { t: 0.76, pal: 'gold', sx: 1.08, sy: 0.9, jaw: 14, happy: 1, arm: -14, armLift: 3 },
      { t: 0.86, jaw: 14, happy: 1, arm: -26, armLift: 5, head: -6, wing: 10 },
      { t: 1 },
    ],
    front: () => [
      pop(5.2, 0.04, 0.4, 46, -24, `<g transform="scale(1.6)">${PROPS.bang}</g>`),
      ...Array.from({ length: 8 }, (_, k) => {
        const a = rad(-180 + k * 25.7), r0 = 30, r1 = 38;
        return `<line x1="${fmt(28 + Math.cos(a) * r0)}" y1="${fmt(10 + Math.sin(a) * r0)}" x2="${fmt(28 + Math.cos(a) * r1)}" y2="${fmt(10 + Math.sin(a) * r1)}" stroke="#9aa39d" stroke-width="0.9" stroke-linecap="round" opacity="0">${tl(5.2, 'opacity', [[0, 0], [0.05, 0], [0.06, 1], [0.12, 0], [0.13, 1], [0.2, 0], [1, 0]])}</line>`;
      }),
      firework(5.2, 0.68, 30, -14, [GOLD, '#fde68a', '#ffffff'], 20),
      firework(5.2, 0.72, -10, 0, [GREEN_L, MINT, GOLD], 12),
      firework(5.2, 0.75, 68, 4, [MINT, GOLD, '#ffffff'], 12),
    ].join('\n'),
  });
}

// ---- PROUD ----------------------------------------------------------------
{
  const coinAt = (p) => { const c = clawTip(p); return [c[0] + 0.6, c[1] - 3.2 - p.toss]; };
  const coinLayer = (sync) => attach(sync, coinAt, PROPS.coin, { opacity: (p) => p.coin, scale: (p) => [p.coinFlip * Math.max(p.coin, 0.001), Math.max(p.coin, 0.001)] });
  const glint = (dur, t0, t1, pos) => sparkle(pos[0], pos[1], 1.4, '#fff7d6', dur, 0, `0;${t0};${fmt((t0 + t1) / 2)};${t1};1`, '0;0;1.2;0;0');
  const up = { arm: -24, armLift: 4.6, coin: 1 };
  more.push({
    name: 'proud', title: 'Georgi ist stolz', dur: 3,
    keys: [
      { t: 0, ...PROUD, ...up },
      { t: 0.25, ...PROUD, ...up, ty: -1.2, sy: 1.03, armLift: 5.2 },
      { t: 0.5, ...PROUD, ...up },
      { t: 0.75, ...PROUD, ...up, ty: -1.2, sy: 1.03, armLift: 5.2 },
      { t: 1, ...PROUD, ...up },
    ],
    layers: (sync) => coinLayer(sync),
    extras: (() => { const c = coinAt({ ...REST, ...PROUD, ...up }); return glint(3, 0.1, 0.3, [c[0] + 1.6, c[1] - 1.6]) + glint(3, 0.6, 0.8, [c[0] - 1.4, c[1] - 1.2]); })(),
  });
  more.push({
    name: 'proud-v2', title: 'Georgi wirft eine Goldmünze hoch und fängt sie', dur: 4.8, ...V2,
    keys: [
      { t: 0, ...PROUD },
      { t: 0.1, arm: -8, armLift: 2, head: -2, lookY: 0.4, lookX: 0.3, jaw: 4 },
      { t: 0.18, arm: -24, armLift: 4.6, coin: 1, head: -6, jaw: 10, eyeOpen: 1.2 },
      { t: 0.28, arm: -26, armLift: 5, coin: 1, head: -8, jaw: 12, happy: 0.6, coinFlip: 1 },
      { t: 0.34, arm: -30, armLift: 6, coin: 1, toss: 2, coinFlip: -1, head: -12, lookY: -0.6, sy: 0.96 },
      { t: 0.42, arm: -22, armLift: 4, coin: 1, toss: 22, coinFlip: 1, head: -18, lookY: -0.6, jaw: 8, ease: '0.2 0.6 0.4 1' },
      { t: 0.48, arm: -22, armLift: 4, coin: 1, toss: 28, coinFlip: -1, head: -20, lookY: -0.6, jaw: 10 },
      { t: 0.54, arm: -22, armLift: 4, coin: 1, toss: 22, coinFlip: 1, head: -18, lookY: -0.6, ease: '0.4 0 0.8 0.4' },
      { t: 0.6, arm: -26, armLift: 5, coin: 1, toss: 0, coinFlip: -1, head: -10, lookY: -0.3, sy: 0.94, ease: '0.6 0 1 1' },
      { t: 0.64, arm: -24, armLift: 4.6, coin: 1, coinFlip: 1, sy: 1 },
      { t: 0.74, ...PROUD, arm: -26, armLift: 5, coin: 1, ty: -1.2 },
      { t: 0.86, ...PROUD, arm: -26, armLift: 5, coin: 1 },
      { t: 0.94, ...PROUD, arm: -8, armLift: 2, coin: 0 },
      { t: 1, ...PROUD },
    ],
    layers: (sync) => coinLayer(sync),
    behind: () => `<g transform="translate(55 12)" opacity="0">${tl(4.8, 'opacity', [[0, 0], [0.68, 0], [0.72, 0.9], [0.9, 0.9], [0.94, 0], [1, 0]])}<g>${tlT(4.8, 'rotate', [[0, 0], [1, 120]])}` +
      Array.from({ length: 10 }, (_, k) => `<path fill="#fde68a" opacity="0.7" d="M0 0L${fmt(Math.cos(rad(k * 36 - 6)) * 14)} ${fmt(Math.sin(rad(k * 36 - 6)) * 14)}L${fmt(Math.cos(rad(k * 36 + 6)) * 14)} ${fmt(Math.sin(rad(k * 36 + 6)) * 14)}Z"/>`).join('') + '</g></g>',
    front: () => [sparkle(64, 2, 1.6, GOLD, 4.8, 0, '0;0.66;0.72;0.78;1', '0;0;1.2;0;0'), sparkle(46, 2, 1.3, '#fff7d6', 4.8, 0, '0;0.72;0.78;0.84;1', '0;0;1.1;0;0'), sparkle(60, 22, 1.2, GOLD, 4.8, 0, '0;0.78;0.84;0.9;1', '0;0;1;0;0')].join('\n'),
  });
  const vip = { ...PROUD, pal: 'gold', gsize: 1.22, crown: 1 };
  more.push({
    name: 'proud-v3', title: 'Georgi wird zum goldenen König', dur: 6, ...V3,
    keys: [
      { t: 0, ...PROUD },
      { t: 0.08, ...PROUD, sy: 0.92, sx: 1.08, lean: -2 },
      { t: 0.16, ...vip, gsize: 1.1, gy: -6, crown: 0, ease: '0.2 0.7 0.4 1' },
      { t: 0.24, ...vip, crown: 1 },
      { t: 0.32, ...vip, gflip: -1 },
      { t: 0.42, ...vip, gflip: -1, arm: -26, armLift: 5, coin: 1 },
      { t: 0.5, ...vip, gflip: 1, arm: -26, armLift: 5, coin: 1 },
      { t: 0.6, ...vip, arm: -28, armLift: 5.6, coin: 1, ty: -1.4, sy: 1.04 },
      { t: 0.7, ...vip, arm: -26, armLift: 5, coin: 1 },
      { t: 0.8, ...vip, arm: -28, armLift: 5.6, coin: 1, ty: -1.4, sy: 1.04 },
      { t: 0.88, ...PROUD, gsize: 1.06, crown: 0.6, arm: -10, armLift: 2, coin: 0, pal: 'green' },
      { t: 1, ...PROUD },
    ],
    layers: (sync) => coinLayer(sync) + attach(sync, (p) => headPt(p, [27.5, 5.6]), PROPS.crown,
      { opacity: (p) => clamp01(p.crown * 3), scale: (p) => Math.max(0.001, p.crown), rotate: (p) => -8 + p.head }),
    behind: () => `<path fill="#fde68a" opacity="0" d="M12 -30L44 -30L64 60L-8 60Z">${tl(6, 'opacity', [[0, 0], [0.14, 0], [0.22, 0.45], [0.84, 0.45], [0.92, 0], [1, 0]])}</path>`,
    front: () => Array.from({ length: 10 }, (_, k) =>
      particle(6, 0.2 + (k % 5) * 0.11, 0.2, [-14 + k * 10, -32], [-12 + k * 10 + (k % 2 ? 4 : -4), 56], GOLD, 'dot', 2.8, 0, -4)).join('\n') +
      [sparkle(-10, 10, 2, '#fff7d6', 6, 0, '0;0.3;0.36;0.42;1', '0;0;1.2;0;0'), sparkle(70, 20, 2, '#fff7d6', 6, 0, '0;0.55;0.61;0.67;1', '0;0;1.2;0;0')].join(''),
  });
}

// ---- IDLE -----------------------------------------------------------------
more.push({
  name: 'idle', title: 'Georgi wartet entspannt', dur: 6,
  keys: [
    { t: 0 },
    { t: 0.15, sy: 1.012, ty: -0.2, wing: 2 },
    { t: 0.3, sy: 1, eyeOpen: 1 },
    { t: 0.33, eyeOpen: 0.08 },
    { t: 0.36, eyeOpen: 1 },
    { t: 0.45, sy: 1.012, ty: -0.2, tail: 6, wing: 2 },
    { t: 0.55, tail: -4 },
    { t: 0.62, tail: 3, lookX: -0.45, head: 2 },
    { t: 0.75, sy: 1.012, ty: -0.2, lookX: 0.4, head: -2, wing: 2 },
    { t: 0.85, lookX: 0, head: 0 },
    { t: 0.88, eyeOpen: 0.08 },
    { t: 0.91, eyeOpen: 1 },
    { t: 1 },
  ],
});
more.push({
  name: 'idle-v2', title: 'Georgi vertreibt sich die Zeit', dur: 9, ...V2,
  keys: [
    { t: 0 },
    { t: 0.06, sy: 1.012, lookX: -0.45, head: 2 },
    { t: 0.12, gflip: -1, head: 2 },
    { t: 0.18, gflip: -1, head: -4, lookY: -0.3 },
    { t: 0.24, gflip: 1 },
    { t: 0.3, sy: 1.08, sx: 0.96, arm: -30, armLift: 6, head: -10, jaw: 26, eyeOpen: 0.08, wing: 18, tail: 8 },
    { t: 0.36, sy: 1.08, sx: 0.96, arm: -30, armLift: 6.5, head: -12, jaw: 28, eyeOpen: 0.08, wing: 20, tail: 8 },
    { t: 0.42, sy: 0.97, head: 2, jaw: 2, eyeOpen: 0.6 },
    { t: 0.46, eyeOpen: 1, head: 6, lookX: -0.6, lookY: 0.5, tail: 10 },
    { t: 0.5, gflip: -1, gx: -2, tail: 12, head: 8, lookY: 0.5 },
    { t: 0.54, gflip: 1, gx: 2, tail: 12, head: 8, lookY: 0.5 },
    { t: 0.58, gflip: -1, gx: -2, tail: 12, head: 8, lookY: 0.5 },
    { t: 0.62, gflip: 1, gx: 0, tail: 6, head: 4 },
    { t: 0.66, gx: 0.6, head: 4, eyeOpen: 1.1, happy: 0.3 },
    { t: 0.7, gx: -0.6, head: 2 },
    { t: 0.74, gx: 0 },
    { t: 0.82, sy: 1.012, ty: -0.2, jaw: 6, happy: 0.6 },
    { t: 0.88, eyeOpen: 1 },
    { t: 0.91, eyeOpen: 0.08 },
    { t: 0.94, eyeOpen: 1 },
    { t: 1 },
  ],
});
more.push({
  name: 'idle-v3', title: 'Georgi schläft ein und wacht erschrocken auf', dur: 10, ...V3, rotCenter: BALL.c,
  keys: [
    { t: 0 },
    { t: 0.06, sy: 1.08, sx: 0.96, arm: -26, armLift: 5, head: -10, jaw: 26, eyeOpen: 0.08, wing: 16 },
    { t: 0.12, head: 6, eyeOpen: 0.45, lidY: -0.2, lidSlope: 0 },
    { t: 0.17, head: 12, eyeOpen: 0.25, lidY: 0, sy: 0.97 },
    { t: 0.24, ball: 1, pal: 'night', eyeOpen: 0.06, grot: -15 },
    { t: 0.36, ball: 1, pal: 'night', eyeOpen: 0.06, grot: -15, gsize: 1.05 },
    { t: 0.48, ball: 1, pal: 'night', eyeOpen: 0.06, grot: -15, gsize: 1 },
    { t: 0.6, ball: 1, pal: 'night', eyeOpen: 0.06, grot: -15, gsize: 1.05 },
    { t: 0.7, ball: 1, pal: 'night', eyeOpen: 0.06, grot: -15, gsize: 1 },
    { t: 0.74, gy: -10, eyeOpen: 1.4, jaw: 16, wing: 22, tail: 10, arm: -18, armLift: 3, head: -8, sy: 1.06, ease: '0.1 0.9 0.3 1' },
    { t: 0.8, sx: 1.08, sy: 0.9, eyeOpen: 1.3, jaw: 10 },
    { t: 0.84, gflip: -1, eyeOpen: 1.2, lookX: 0.4 },
    { t: 0.88, gflip: 1, eyeOpen: 1.2, lookX: 0.4 },
    { t: 0.94, happy: 0.5, jaw: 5, head: 4 },
    { t: 1 },
  ],
  front: () => [0, 1, 2, 3, 4].map((k) =>
    particle(10, 0.26 + k * 0.085, 0.2, [36, 30], [48 + (k % 2) * 8, 2 - k * 2], '#9db4ff', 'z', 1 + (k % 3) * 0.3, (k % 2 ? 1 : -1) * 15, 0)).join('\n') + '\n' + pop(10, 0.73, 0.82, 44, 0, PROPS.bang),
});

// ---- OOPS -----------------------------------------------------------------
more.push({
  name: 'oops', title: 'Hoppla, Georgi ist etwas schiefgegangen', dur: 3,
  keys: [
    { t: 0, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 4, lean: 0 },
    { t: 0.15, ...SHRUG, sweat: 0 },
    { t: 0.3, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 4, lean: 0, sweat: 0.4 },
    { t: 0.45, ...SHRUG, sweat: 0.7 },
    { t: 0.6, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 4, lean: 0, sweat: 1 },
    { t: 0.61, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 4, lean: 0 },
    { t: 0.75, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 2, lean: 0, eyeOpen: 1 },
    { t: 0.8, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 2, lean: 0, eyeOpen: 0.08 },
    { t: 0.85, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 2, lean: 0, eyeOpen: 1 },
    { t: 1, ...SHRUG, wing: 6, arm: -6, armLift: 1, head: 4, lean: 0 },
  ],
  layers: (sync) => attach(sync, sweatPos, PROPS.drop, { opacity: sweatOp }),
});
more.push({
  name: 'oops-v2', title: 'Georgi rutscht aus und plumpst auf den Po', dur: 4.8, ...V2,
  keys: [
    { t: 0 },
    { t: 0.06, sx: 1.08, sy: 0.9, head: 4 },
    { t: 0.13, gy: -9, gx: 4, sy: 1.06, arm: -20, armLift: 3, head: -6, jaw: 10, happy: 0.4, wing: 14 },
    { t: 0.19, gy: -2, gx: 7, lean: -10, eyeOpen: 1.3, jaw: 14, arm: -24, armLift: 4, wing: 22, tail: 10 },
    { t: 0.25, gx: 6, lean: -20, sy: 0.86, sx: 1.08, eyeOpen: 1.3, jaw: 12, wing: 24, ease: '0.6 0 1 1' },
    { t: 0.3, gx: 6, lean: -18, sy: 0.9, sx: 1.05, eyeOpen: 0.5, happy: 0.6, dizzy: 1, head: 6 },
    { t: 0.5, gx: 6, lean: -18, sy: 0.9, sx: 1.05, eyeOpen: 0.5, happy: 0.6, dizzy: 1, head: 8 },
    { t: 0.58, gx: 4, lean: -6, dizzy: 0, head: 4 },
    { t: 0.64, gx: 2, gy: -3, sy: 1.03 },
    { t: 0.7, ...SHRUG, sweat: 0 },
    { t: 0.8, ...SHRUG, wing: 6, arm: -6, armLift: 1, lean: 0, sweat: 0.6 },
    { t: 0.88, ...SHRUG, sweat: 1 },
    { t: 0.885, ...SHRUG },
    { t: 1 },
  ],
  layers: (sync) => attach(sync, sweatPos, PROPS.drop, { opacity: sweatOp }) +
    attach(sync, (p) => headPt(p, [27, 2]), `<g>${tlT(4.8, 'rotate', [[0, 0], [1, 1440]])}${PROPS.dizzy}</g>`, { opacity: (p) => p.dizzy }),
  front: () => burst(4.8, 0.25, 0.12, 20, 58, { n: 6, radius: 11, colors: ['#e7dfc6'], shapes: ['dot'], size: 2, fall: -2, startAngle: -175, endAngle: -5, lift: 1 }),
});
more.push({
  name: 'oops-v3', title: 'Georgi stolpert, fällt hin und läuft rot an', dur: 6, ...V3, rotCenter: [28, 34],
  keys: [
    { t: 0 },
    { t: 0.06, gx: 3, gy: -3, tail: 6, lookX: 0.3 },
    { t: 0.12, gx: 4, eyeOpen: 1.35, jaw: 14, arm: -24, armLift: 5, wing: 22, tail: 10, grot: 20 },
    { t: 0.2, gx: -6, gy: 2, grot: 78, sy: 0.85, sx: 1.08, eyeOpen: 0.06, jaw: 4, arm: -10, armLift: 3, wing: 26, ease: '0.6 0 1 1' },
    { t: 0.36, gx: -6, gy: 2, grot: 78, sy: 0.88, sx: 1.06, eyeOpen: 0.06, jaw: 4, arm: -10, armLift: 3, wing: 18, dizzy: 1 },
    { t: 0.44, gx: 0, gy: -4, grot: 30, eyeOpen: 0.6, pal: 'blush', blush: 1, dizzy: 0 },
    { t: 0.5, gx: 4, grot: 0, pal: 'blush', blush: 1, sy: 0.94 },
    { t: 0.54, gx: 4, gflip: -1, pal: 'blush', blush: 1 },
    { t: 0.58, gx: 4, gflip: 1, pal: 'blush', blush: 1 },
    { t: 0.62, gx: 4, gflip: -1, pal: 'blush', blush: 1 },
    { t: 0.66, gx: 2, gflip: 1, pal: 'blush', blush: 1 },
    { t: 0.74, ...SHRUG, pal: 'blush', blush: 1, sweat: 0 },
    { t: 0.84, ...SHRUG, wing: 6, arm: -6, armLift: 1, lean: 0, pal: 'blush', blush: 0.7, sweat: 0.6 },
    { t: 0.92, ...SHRUG, blush: 0.3, sweat: 1 },
    { t: 0.925, ...SHRUG, blush: 0.3 },
    { t: 1 },
  ],
  layers: (sync) => blushLayer(sync) + attach(sync, sweatPos, PROPS.drop, { opacity: sweatOp }) +
    attach(sync, (p) => headPt(p, [27, 2]), `<g>${tlT(6, 'rotate', [[0, 0], [1, 1800]])}${PROPS.dizzy}</g>`, { opacity: (p) => p.dizzy }),
  front: () => [
    burst(6, 0.2, 0.12, 40, 58, { n: 7, radius: 12, colors: ['#e7dfc6'], shapes: ['dot'], size: 2.2, fall: -2, startAngle: -175, endAngle: -5, lift: 1 }),
    ...[0, 1, 2].map((k) => particle(6, 0.46 + k * 0.05, 0.16, [24 + k * 6, 4], [20 + k * 8, -16], '#f3d1d9', 'dot', 3, 0, 0)),
  ].join('\n'),
});

// Small white Georgi for the green avatar circle of the speech bubble (src/components/Georgi.tsx):
// he hops and waves with a "!" to draw attention to his message, then rests for a moment.
{
  const dur = 2.8;
  const UP = { arm: -28, armLift: 5, lean: -4, head: -6, jaw: 12 };
  const DOWN = { arm: -10, armLift: 2.5, lean: 3, head: -1, jaw: 9 };
  const tip = clawTip(UP);
  const bang = '<g fill="#fff"><path d="M-1.5 -9.5h3l-0.7 7.6h-1.6z"/><circle cy="1.4" r="1.6"/></g>';
  const keys = [
    { t: 0 },
    { t: 0.06, sy: 0.9, sx: 1.06, eyeOpen: 1.2 },
    { t: 0.14, ...UP, ty: -6, sy: 1.06, eyeOpen: 1.35, wing: 20, tail: 10 },
    { t: 0.22, ...DOWN, sx: 1.05, sy: 0.94 },
    { t: 0.29, ...UP },
    { t: 0.36, ...DOWN },
    { t: 0.43, ...UP },
    { t: 0.5, ...DOWN, sy: 0.92, sx: 1.05 },
    { t: 0.58, ...UP, ty: -5, sy: 1.05, eyeOpen: 1.3, wing: 18, tail: 8 },
    { t: 0.66, sx: 1.04, sy: 0.95, jaw: 7, happy: 0.6 },
    { t: 0.76, jaw: 4, happy: 0.5 },
    { t: 0.94 },
    { t: 0.97, eyeOpen: 0.08 },
    { t: 1 },
  ].map((k) => ({ pal: 'white', ...k }));
  const flashes = [[0, 0]];
  for (const a of [0.14, 0.29, 0.43, 0.58]) flashes.push([a - 0.02, 0], [a, 1], [a + 0.05, 0]);
  flashes.push([1, 0]);
  animations.push({
    name: 'attention-badge', title: 'Georgi macht auf etwas aufmerksam', dur, keys,
    viewBox: '-12 -14 80 80', width: 48, height: 48, eyeFill: '#0C690F',
    layers: () => strokes(fmt(tip[0]), fmt(tip[1]), [-75, -40, -5], 2.8, 6.5, '#fff', dur,
      flashes.map((q) => q[0]).join(';'), flashes.map((q) => q[1]).join(';'), 1.5),
    extras: pop(dur, 0.1, 0.72, 50, 3, `<g transform="scale(0.85)">${bang}</g>`),
  });
}

animations.push(...more);

export { build, BODY, deformBody, REST };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
mkdirSync(OUT_DIR, { recursive: true });
for (const a of animations) {
  const file = join(OUT_DIR, `georgi-${a.name}.svg`);
  writeFileSync(file, build(a));
  console.log(`wrote ${file}`);
}
}
