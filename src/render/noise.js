// Random numbers that repeat, and the noise texture nearly every shader uses.
import * as THREE from 'three';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function mulberry(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- tileable noise texture: r soft fbm, g fine fbm, b cell edges, a cell id ---------- */
export const NOISE = (() => {
  const N = 256,
    rng = mulberry(5),
    data = new Uint8Array(N * N * 4);
  const lat = c => {
    const a = new Float32Array(c * c);
    for (let i = 0; i < a.length; i++) a[i] = rng();
    return a;
  };
  const fbm = (c0, oct) => {
    const out = new Float32Array(N * N);
    let amp = 1,
      tot = 0;
    for (let o = 0, c = c0; o < oct; o++, c *= 2, amp *= 0.5) {
      const L = lat(c);
      tot += amp;
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const fx = (x / N) * c,
            fy = (y / N) * c,
            ix = fx | 0,
            iy = fy | 0;
          let u = fx - ix,
            v = fy - iy;
          u = u * u * (3 - 2 * u);
          v = v * v * (3 - 2 * v);
          const jx = (ix + 1) % c,
            jy = (iy + 1) % c;
          out[y * N + x] += amp * lerp(lerp(L[iy * c + ix], L[iy * c + jx], u), lerp(L[jy * c + ix], L[jy * c + jx], u), v);
        }
    }
    for (let i = 0; i < out.length; i++) out[i] /= tot;
    return out;
  };
  const a = fbm(4, 5),
    b = fbm(16, 4),
    C = 14,
    px = lat(C),
    py = lat(C),
    id = lat(C);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const fx = (x / N) * C,
        fy = (y / N) * C,
        ix = fx | 0,
        iy = fy | 0;
      let d1 = 9,
        d2 = 9,
        best = 0;
      for (let j = -1; j < 2; j++)
        for (let i = -1; i < 2; i++) {
          const cx = (ix + i + C) % C,
            cy = (iy + j + C) % C,
            k = cy * C + cx,
            d = Math.hypot(ix + i + px[k] - fx, iy + j + py[k] - fy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            best = id[k];
          } else if (d < d2) d2 = d;
        }
      const q = (y * N + x) * 4;
      data[q] = clamp((a[y * N + x] - 0.5) * 1.9 + 0.5, 0, 1) * 255;
      data[q + 1] = clamp((b[y * N + x] - 0.5) * 1.8 + 0.5, 0, 1) * 255;
      data[q + 2] = clamp(d2 - d1, 0, 1) * 255;
      data[q + 3] = best * 255;
    }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
})();
