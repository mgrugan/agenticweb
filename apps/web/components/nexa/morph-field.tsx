"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * One pinned particle field behind the landing page that morphs into a different shape for each
 * section as you scroll. Sections opt in with `data-morph="<shape>"`, and can set where the shape
 * sits with `data-place="center|left|right"` and how big with `data-scale`.
 *
 * Shapes: tesseract (agents connected), scatter (disconnected services), helix (a network strand: the tested foundation),
 * funnel (compute narrowing), galaxy (an orbiting ecosystem), wave (a horizon), blackhole (pull).
 */

export type MorphShape = "tesseract" | "ring" | "scatter" | "helix" | "funnel" | "galaxy" | "wave" | "blackhole";

type Shape = { pts: Float32Array; spin: number; tilt: number; wave?: boolean; yaw?: number; p4?: Float32Array };

const rand = mulberry(7);
function mulberry(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = () => {
  const u = 1 - rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
};

function build(name: MorphShape, n: number): Shape {
  const p = new Float32Array(n * 3);
  const set = (i: number, x: number, y: number, z: number) => {
    p[i * 3] = x;
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = z;
  };
  // Tesseract: the 16 corners of a 4D hypercube (every combination of ±1) and the 32 edges that join
  // corners differing in one coordinate. Points are stored in 4D and rotated through the fourth
  // dimension each frame, so the inner and outer cubes turn through each other.
  const p4 = name === "tesseract" ? new Float32Array(n * 4) : undefined;
  const corners: number[][] = [];
  const tedges: [number, number][] = [];
  if (p4) {
    for (let c = 0; c < 16; c++) corners.push([c & 1 ? 1 : -1, c & 2 ? 1 : -1, c & 4 ? 1 : -1, c & 8 ? 1 : -1]);
    for (let a = 0; a < 16; a++) for (let d = 0; d < 4; d++) if (!(a & (1 << d))) tedges.push([a, a | (1 << d)]);
  }
  const set4 = (i: number, x: number, y: number, z: number, w: number) => {
    p4![i * 4] = x;
    p4![i * 4 + 1] = y;
    p4![i * 4 + 2] = z;
    p4![i * 4 + 3] = w;
  };
  // Network strand nodes: [x, y, z, isBackbone]
  const sNodes: [number, number, number, number][] = [];
  const sEdges: [number, number][] = [];
  if (name === "helix") {
    const SP = 15;
    const sr = mulberry(31);
    for (let k = 0; k < SP; k++) {
      const y = -3.4 + (6.8 * k) / (SP - 1);
      const a = y * 1.1;
      sNodes.push([Math.cos(a) * 0.55, y, Math.sin(a) * 0.55, 1]);
    }
    for (let k = 1; k < SP; k++) sEdges.push([k - 1, k]);
    for (let k = 0; k < SP; k++) {
      const [bx, by, bz] = sNodes[k]!;
      const m = 1 + Math.floor(sr() * 2);
      for (let j = 0; j < m; j++) {
        const th = sr() * Math.PI * 2;
        const r = 0.75 + sr() * 0.55;
        sNodes.push([bx + Math.cos(th) * r, by + (sr() - 0.5) * 0.5, bz + Math.sin(th) * r, 0]);
        const idx = sNodes.length - 1;
        sEdges.push([k, idx]);
        if (k + 1 < SP && sr() < 0.5) sEdges.push([idx, k + 1]);
      }
    }
    // a few cross links between neighbouring satellites
    for (let a = SP; a < sNodes.length; a++)
      for (let b2 = a + 1; b2 < sNodes.length; b2++) {
        const A = sNodes[a]!, B = sNodes[b2]!;
        if ((A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2 < 0.55 && sr() < 0.6) sEdges.push([a, b2]);
      }
  }
  for (let i = 0; i < n; i++) {
    const r1 = rand();
    switch (name) {
      case "tesseract": {
        if (r1 < 0.16) {
          // bright knots at the corners
          const c = corners[i % 16]!;
          set4(i, c[0]! + gauss() * 0.035, c[1]! + gauss() * 0.035, c[2]! + gauss() * 0.035, c[3]! + gauss() * 0.035);
        } else if (r1 < 0.93) {
          // the edges, drawn as fine lines of dots
          const [ea, eb] = tedges[i % tedges.length]!;
          const A = corners[ea]!, B = corners[eb]!;
          const u = rand();
          const g = 0.012;
          set4(i, A[0]! + (B[0]! - A[0]!) * u + gauss() * g, A[1]! + (B[1]! - A[1]!) * u + gauss() * g, A[2]! + (B[2]! - A[2]!) * u + gauss() * g, A[3]! + (B[3]! - A[3]!) * u + gauss() * g);
        } else {
          // faint dust inside the hypercube
          set4(i, rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
        }
        break;
      }
      case "ring": {
        // Many thin strands woven into a wavy ring, like a sound wave bent into a circle.
        const k = i % 28;
        const th = rand() * Math.PI * 2;
        const r = 2.3 + 0.16 * Math.sin(3 * th + k * 0.45) + 0.1 * Math.sin(7 * th - k * 0.3) + k * 0.012 + gauss() * 0.012;
        set(i, Math.cos(th) * r * 1.5, Math.sin(th) * r * 1.05, 0.35 * Math.sin(4 * th + k * 0.25) + gauss() * 0.03);
        break;
      }
      case "scatter": {
        // Separate clusters with nothing joining them.
        const C = [
          [-2.6, 1.2, 0], [-0.9, 1.9, -0.6], [1.0, 1.1, 0.4], [2.7, 1.7, -0.3],
          [-2.0, -1.2, 0.5], [0.1, -0.7, -0.4], [2.1, -1.5, 0.2], [-0.6, 0.4, 0.8],
        ];
        if (r1 < 0.12) set(i, (rand() - 0.5) * 8, (rand() - 0.5) * 5, (rand() - 0.5) * 2);
        else {
          const c = C[i % C.length]!;
          const s = 0.22 + (i % 3) * 0.06;
          set(i, c[0]! + gauss() * s, c[1]! + gauss() * s, c[2]! + gauss() * s);
        }
        break;
      }
      case "helix": {
        // Network strand: a winding backbone of agent nodes, each with satellites, all linked.
        if (r1 < 0.15) {
          const q = sNodes[i % sNodes.length]!;
          const g = q[3] ? 0.045 : 0.03;
          set(i, q[0] + gauss() * g, q[1] + gauss() * g, q[2] + gauss() * g);
        } else if (r1 < 0.95) {
          const [ea, eb] = sEdges[i % sEdges.length]!;
          const A = sNodes[ea]!, B = sNodes[eb]!;
          const u = rand();
          const g = 0.011;
          set(i, A[0] + (B[0] - A[0]) * u + gauss() * g, A[1] + (B[1] - A[1]) * u + gauss() * g, A[2] + (B[2] - A[2]) * u + gauss() * g);
        } else {
          const q = sNodes[Math.floor(rand() * sNodes.length)]!;
          set(i, q[0] + gauss() * 0.35, q[1] + gauss() * 0.35, q[2] + gauss() * 0.35);
        }
        break;
      }
      case "funnel": {
        // Wide at the top, narrowing to a point: lots of compute in, a fraction out.
        const u = rand();
        const y = 2.9 - u * 5.8;
        const r = 0.08 + 2.3 * Math.pow(1 - u, 2.2);
        const th = rand() * Math.PI * 2 + u * 9;
        set(i, Math.cos(th) * r + gauss() * 0.03, y, Math.sin(th) * r + gauss() * 0.03);
        break;
      }
      case "galaxy": {
        // A bright core with three orbits: agent–agent, agent–transaction, agent–human.
        if (r1 < 0.14) set(i, gauss() * 0.22, gauss() * 0.12, gauss() * 0.22);
        else if (r1 < 0.28) {
          const r = 0.3 + Math.abs(gauss()) * 2.6;
          const th = rand() * Math.PI * 2 + r * 1.6;
          set(i, Math.cos(th) * r, gauss() * 0.05, Math.sin(th) * r);
        } else {
          const R = [1.15, 1.85, 2.6][i % 3]!;
          const th = rand() * Math.PI * 2;
          const r = R + gauss() * 0.045;
          set(i, Math.cos(th) * r, gauss() * 0.025, Math.sin(th) * r);
        }
        break;
      }
      case "wave": {
        // A horizon of fine lines (rows in depth); the height animates.
        const row = Math.floor(rand() * 34);
        const z = -3.2 + row * 0.13;
        const x = (rand() - 0.5) * 13;
        set(i, x, 0, z);
        break;
      }
      case "blackhole": {
        // A dark centre with a bright rim, and particles strung out as they fall in.
        if (r1 < 0.2) {
          const th = rand() * Math.PI * 2;
          const r = 0.82 + Math.abs(gauss()) * 0.07;
          set(i, Math.cos(th) * r, gauss() * 0.03, Math.sin(th) * r);
        } else {
          const r = 0.95 - Math.log(1 - rand() * 0.985) * 1.05;
          const th = rand() * Math.PI * 2 + 2.2 / r;
          set(i, Math.cos(th) * r, gauss() * 0.04 * r, Math.sin(th) * r);
        }
        break;
      }
    }
  }
  const spins: Record<MorphShape, number> = { tesseract: 0.05, ring: 0.02, scatter: 0.03, helix: 0.18, funnel: 0.25, galaxy: 0.06, wave: 0, blackhole: 0.09 };
  const tilts: Record<MorphShape, number> = { tesseract: 0.42, ring: 0, scatter: 0, helix: 0, funnel: 0, galaxy: 1.2, wave: 0, blackhole: 1.42 };
  return { pts: p, spin: spins[name], tilt: tilts[name], wave: name === "wave", yaw: name === "tesseract" ? 0.62 : 0, p4 };
}

const SHAPES: MorphShape[] = ["tesseract", "ring", "scatter", "helix", "funnel", "galaxy", "wave", "blackhole"];
const PLACE: Record<string, number> = { center: 0, left: -1, right: 1 };

type Sec = { shape: MorphShape; place: number; scale: number; y: number };

const material = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uSize: { value: 2.4 }, uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime; uniform float uPx; uniform float uSize;
      varying vec3 vCol; varying float vA;
      void main() {
        vec3 p = position;
        p += 0.014 * vec3(sin(uTime * 0.6 + aSeed * 40.0), cos(uTime * 0.5 + aSeed * 31.0), sin(uTime * 0.45 + aSeed * 23.0));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float s = mix(0.55, 1.45, fract(aSeed * 7.13));
        gl_PointSize = uSize * s * uPx * (9.0 / -mv.z);
        // Brand gradient across the shape: blue on the left, violet, warm amber on the right.
        float h = clamp(position.x / 5.0 + position.y / 10.0 + 0.5 + (fract(aSeed * 5.31) - 0.5) * 0.4, 0.0, 1.0);
        vec3 blue = vec3(0.2, 0.45, 1.0), vio = vec3(0.68, 0.38, 1.0), warm = vec3(1.0, 0.52, 0.28);
        vCol = h < 0.5 ? mix(blue, vio, h * 2.0) : mix(vio, warm, (h - 0.5) * 2.0);
        vCol = mix(vCol, vec3(1.0), step(0.93, fract(aSeed * 13.7)) * 0.65);
        vA = 0.7 + 0.6 * fract(aSeed * 3.7);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uFade;
      varying vec3 vCol; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d) * vA * uFade;
        gl_FragColor = vec4(vCol * a * 1.35, a);
      }`,
  });

function Field({ reduce, fixed, dim = 1 }: { reduce: boolean; fixed?: Sec; dim?: number }) {
  const { viewport, camera, gl, size } = useThree();
  const mobile = size.width < 700;
  const N = mobile ? 9000 : 20000;
  const shapes = useMemo(() => Object.fromEntries(SHAPES.map((s) => [s, build(s, N)])) as Record<MorphShape, Shape>, [N]);
  const seeds = useMemo(() => {
    const a = new Float32Array(N);
    for (let i = 0; i < N; i++) a[i] = rand();
    return a;
  }, [N]);
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return g;
  }, [N, seeds]);
  const mat = useMemo(material, []);
  const group = useRef<THREE.Group>(null);
  const state = useRef({ pos: 0, x: 0, s: 1, t0: performance.now() });
  const secs = useRef<{ els: HTMLElement[]; data: Sec[] }>({ els: [], data: [] });

  useFrame((st, delta) => {
    // Re-read the sections when the page changes.
    const found = fixed ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-morph]"));
    if (fixed) secs.current = { els: [document.body], data: [fixed] };
    else if (found.length !== secs.current.els.length || found[0] !== secs.current.els[0]) {
      secs.current = {
        els: found,
        data: found.map((el) => ({
          shape: (SHAPES.includes(el.dataset.morph as MorphShape) ? el.dataset.morph : "ring") as MorphShape,
          place: PLACE[el.dataset.place ?? "center"] ?? 0,
          scale: Number(el.dataset.scale ?? 1) || 1,
          y: Number(el.dataset.y ?? 0) || 0,
        })),
      };
    }
    const { els, data } = secs.current;
    if (!els.length || !group.current) return;

    // Where are we between section k and k+1? Hold each shape while its section is centred.
    const vc = window.innerHeight / 2;
    const centers = fixed ? [vc] : els.map((el) => {
      const r = el.getBoundingClientRect();
      return r.top + Math.min(r.height, window.innerHeight * 1.2) / 2;
    });
    let target = 0;
    if (vc <= centers[0]!) target = 0;
    else if (vc >= centers[centers.length - 1]!) target = centers.length - 1;
    else
      for (let k = 0; k < centers.length - 1; k++) {
        if (vc >= centers[k]! && vc < centers[k + 1]!) {
          const t = (vc - centers[k]!) / (centers[k + 1]! - centers[k]!);
          const h = Math.min(1, Math.max(0, (t - 0.1) / 0.8));
          target = k + h * h * (3 - 2 * h);
          break;
        }
      }
    const S = state.current;
    const e = 1 - Math.pow(0.3, delta); // slow, so each morph takes a second or two to settle
    S.pos += (target - S.pos) * e;
    const k = Math.min(data.length - 1, Math.floor(S.pos));
    const t = S.pos - k;
    const A = data[k]!;
    const B = data[Math.min(data.length - 1, k + 1)]!;

    const time = reduce ? 0 : st.clock.elapsedTime;
    mat.uniforms.uTime!.value = time;
    mat.uniforms.uPx!.value = gl.getPixelRatio();
    mat.uniforms.uSize!.value = mobile ? 2.1 : 3.3;

    // Placement and size, blended between the two sections.
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const placeX = (A.place + (B.place - A.place) * t) * (mobile ? 0 : vp.width * 0.24);
    const scale = (A.scale + (B.scale - A.scale) * t) * (mobile ? vp.width / 5.4 : Math.min(1, vp.width / 9.5));
    S.x = placeX;
    S.s = scale;
    group.current.position.x = S.x;
    group.current.position.y = (A.y + (B.y - A.y) * t) * (vp.height / 2);
    group.current.scale.setScalar(S.s);

    // Write positions: each shape spins on its own axis, then particles travel between shapes
    // with a staggered start so the morph reads as a flow rather than a cross-fade.
    const sa = shapes[A.shape];
    const sb = shapes[B.shape];
    const out = geom.attributes.position!.array as Float32Array;
    const aa = time * sa.spin + (sa.yaw ?? 0);
    const ab = time * sb.spin + (sb.yaw ?? 0);
    // 4D turn for the tesseract: rotate in the x–w and z–w planes, then project to 3D with perspective.
    const q = 0.35 + time * 0.22;
    const c1 = Math.cos(q), s1 = Math.sin(q), c2 = Math.cos(q * 0.6), s2 = Math.sin(q * 0.6);
    const fold = (p4: Float32Array, i: number, dst: Float32Array) => {
      const k = i * 4;
      let x = p4[k]!, z = p4[k + 2]!, w = p4[k + 3]!;
      const y = p4[k + 1]!;
      const xr = x * c1 - w * s1;
      w = x * s1 + w * c1;
      x = xr;
      const zr = z * c2 - w * s2;
      w = z * s2 + w * c2;
      z = zr;
      const f = 0.9 * (3 / (3 - w));
      dst[0] = x * f;
      dst[1] = y * f;
      dst[2] = z * f;
    };
    const tmp = new Float32Array(3);
    const ca = Math.cos(aa), sna = Math.sin(aa), cb = Math.cos(ab), snb = Math.sin(ab);
    const cta = Math.cos(sa.tilt), sta = Math.sin(sa.tilt), ctb = Math.cos(sb.tilt), stb = Math.sin(sb.tilt);
    const pa = sa.pts, pb = sb.pts;
    const same = A.shape === B.shape;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      // shape A
      if (sa.p4) {
        fold(sa.p4, i, tmp);
        pa[j] = tmp[0]!;
        pa[j + 1] = tmp[1]!;
        pa[j + 2] = tmp[2]!;
      }
      let x = pa[j]!, y = pa[j + 1]!, z = pa[j + 2]!;
      let rx = x * ca - z * sna, rz = x * sna + z * ca;
      if (sa.wave) y = -1.9 + 0.32 * Math.sin(x * 0.75 + z * 1.2 + time * 0.25) + 0.16 * Math.sin(x * 1.9 - z * 0.8 - time * 0.18);
      let ax = rx, ay = y * cta - rz * sta, az = y * sta + rz * cta;
      if (same || t <= 0.0001) {
        out[j] = ax;
        out[j + 1] = ay;
        out[j + 2] = az;
        continue;
      }
      // shape B
      if (sb.p4) {
        fold(sb.p4, i, tmp);
        pb[j] = tmp[0]!;
        pb[j + 1] = tmp[1]!;
        pb[j + 2] = tmp[2]!;
      }
      x = pb[j]!;
      y = pb[j + 1]!;
      z = pb[j + 2]!;
      rx = x * cb - z * snb;
      rz = x * snb + z * cb;
      if (sb.wave) y = -1.9 + 0.32 * Math.sin(x * 0.75 + z * 1.2 + time * 0.25) + 0.16 * Math.sin(x * 1.9 - z * 0.8 - time * 0.18);
      const bx = rx, by = y * ctb - rz * stb, bz = y * stb + rz * ctb;
      const d = seeds[i]! * 0.4;
      let u = Math.min(1, Math.max(0, (t - d) / 0.6));
      u = u * u * (3 - 2 * u);
      // A slight swirl mid-flight.
      const sw = Math.sin(u * Math.PI) * 0.35;
      out[j] = ax + (bx - ax) * u - sw * (ay + by) * 0.15;
      out[j + 1] = ay + (by - ay) * u + sw * (ax + bx) * 0.15;
      out[j + 2] = az + (bz - az) * u;
    }
    geom.attributes.position!.needsUpdate = true;
    // Fade in on first load.
    mat.uniforms.uFade!.value = Math.min(1, (performance.now() - S.t0) / 1400) * (mobile ? 0.75 : 1) * dim;
  });

  return (
    <group ref={group}>
      <points geometry={geom} material={mat} frustumCulled={false} />
    </group>
  );
}

export function MorphField() {
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="m-field" aria-hidden>
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }} camera={{ position: [0, 0, 9], fov: 35 }}>
        <Field reduce={reduce} />
      </Canvas>
    </div>
  );
}

/** A still frame of the tesseract, used behind the chat and admin sign-in. Renders once, then idles. */
export function NetworkBackdrop() {
  return (
    <div className="m-field m-field-still" aria-hidden>
      <Canvas frameloop="demand" dpr={[1, 2]} gl={{ alpha: true, antialias: false }} camera={{ position: [0, 0, 9], fov: 35 }}>
        <Field reduce fixed={{ shape: "tesseract", place: 0, scale: 1.2, y: 0 }} dim={0.55} />
        <Settle />
      </Canvas>
    </div>
  );
}

/** With frameloop="demand", draw a few frames so the fade-in and positions settle, then stop. */
function Settle() {
  const { invalidate } = useThree();
  const n = useRef(0);
  useFrame(() => {
    if (n.current++ < 120) invalidate();
  });
  return null;
}
