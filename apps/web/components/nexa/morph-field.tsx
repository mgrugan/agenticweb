"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * One pinned particle field behind the landing page that morphs into a different shape for each
 * section as you scroll. Sections opt in with `data-morph="<shape>"`, and can set where the shape
 * sits with `data-place="center|left|right"` and how big with `data-scale`.
 *
 * Shapes: ring (hero frame), scatter (disconnected services), helix (the tested foundation),
 * funnel (compute narrowing), galaxy (an orbiting ecosystem), wave (a horizon), blackhole (pull).
 */

export type MorphShape = "ring" | "scatter" | "helix" | "funnel" | "galaxy" | "wave" | "blackhole";

type Shape = { pts: Float32Array; spin: number; tilt: number; wave?: boolean };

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
  for (let i = 0; i < n; i++) {
    const r1 = rand();
    switch (name) {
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
        const y = (rand() - 0.5) * 7.2;
        const a = y * 1.35;
        if (r1 < 0.16) {
          // rungs between the strands
          const step = Math.round(y * 3) / 3;
          const aa = step * 1.35;
          const u = rand() * 2 - 1;
          set(i, Math.cos(aa) * 0.75 * u, step + gauss() * 0.02, Math.sin(aa) * 0.75 * u);
        } else {
          const off = i % 2 ? Math.PI : 0;
          const j = 0.09 + Math.abs(gauss()) * 0.05;
          set(i, Math.cos(a + off) * 0.78 + gauss() * j, y + gauss() * 0.03, Math.sin(a + off) * 0.78 + gauss() * j);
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
  const spins: Record<MorphShape, number> = { ring: 0.03, scatter: 0.05, helix: 0.35, funnel: 0.5, galaxy: 0.12, wave: 0, blackhole: 0.18 };
  const tilts: Record<MorphShape, number> = { ring: 0, scatter: 0, helix: 0, funnel: 0, galaxy: 1.2, wave: 0, blackhole: 1.42 };
  return { pts: p, spin: spins[name], tilt: tilts[name], wave: name === "wave" };
}

const SHAPES: MorphShape[] = ["ring", "scatter", "helix", "funnel", "galaxy", "wave", "blackhole"];
const PLACE: Record<string, number> = { center: 0, left: -1, right: 1 };

type Sec = { shape: MorphShape; place: number; scale: number };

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
        p += 0.018 * vec3(sin(uTime * 1.3 + aSeed * 40.0), cos(uTime * 1.1 + aSeed * 31.0), sin(uTime * 0.9 + aSeed * 23.0));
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

function Field({ reduce }: { reduce: boolean }) {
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
    const found = Array.from(document.querySelectorAll<HTMLElement>("[data-morph]"));
    if (found.length !== secs.current.els.length || found[0] !== secs.current.els[0]) {
      secs.current = {
        els: found,
        data: found.map((el) => ({
          shape: (SHAPES.includes(el.dataset.morph as MorphShape) ? el.dataset.morph : "ring") as MorphShape,
          place: PLACE[el.dataset.place ?? "center"] ?? 0,
          scale: Number(el.dataset.scale ?? 1) || 1,
        })),
      };
    }
    const { els, data } = secs.current;
    if (!els.length || !group.current) return;

    // Where are we between section k and k+1? Hold each shape while its section is centred.
    const vc = window.innerHeight / 2;
    const centers = els.map((el) => {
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
          const h = Math.min(1, Math.max(0, (t - 0.2) / 0.6));
          target = k + h * h * (3 - 2 * h);
          break;
        }
      }
    const S = state.current;
    const e = 1 - Math.pow(0.004, delta);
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
    const scale = (A.scale + (B.scale - A.scale) * t) * Math.min(1, vp.width / 9.5) * (mobile ? 1.2 : 1);
    S.x = placeX;
    S.s = scale;
    group.current.position.x = S.x;
    group.current.scale.setScalar(S.s);

    // Write positions: each shape spins on its own axis, then particles travel between shapes
    // with a staggered start so the morph reads as a flow rather than a cross-fade.
    const sa = shapes[A.shape];
    const sb = shapes[B.shape];
    const out = geom.attributes.position!.array as Float32Array;
    const aa = time * sa.spin;
    const ab = time * sb.spin;
    const ca = Math.cos(aa), sna = Math.sin(aa), cb = Math.cos(ab), snb = Math.sin(ab);
    const cta = Math.cos(sa.tilt), sta = Math.sin(sa.tilt), ctb = Math.cos(sb.tilt), stb = Math.sin(sb.tilt);
    const pa = sa.pts, pb = sb.pts;
    const same = A.shape === B.shape;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      // shape A
      let x = pa[j]!, y = pa[j + 1]!, z = pa[j + 2]!;
      let rx = x * ca - z * sna, rz = x * sna + z * ca;
      if (sa.wave) y = -1.9 + 0.32 * Math.sin(x * 0.75 + z * 1.2 + time * 0.5) + 0.16 * Math.sin(x * 1.9 - z * 0.8 - time * 0.35);
      let ax = rx, ay = y * cta - rz * sta, az = y * sta + rz * cta;
      if (same || t <= 0.0001) {
        out[j] = ax;
        out[j + 1] = ay;
        out[j + 2] = az;
        continue;
      }
      // shape B
      x = pb[j]!;
      y = pb[j + 1]!;
      z = pb[j + 2]!;
      rx = x * cb - z * snb;
      rz = x * snb + z * cb;
      if (sb.wave) y = -1.9 + 0.32 * Math.sin(x * 0.75 + z * 1.2 + time * 0.5) + 0.16 * Math.sin(x * 1.9 - z * 0.8 - time * 0.35);
      const bx = rx, by = y * ctb - rz * stb, bz = y * stb + rz * ctb;
      const d = seeds[i]! * 0.35;
      let u = Math.min(1, Math.max(0, (t - d) / 0.65));
      u = u * u * (3 - 2 * u);
      // A slight swirl mid-flight.
      const sw = Math.sin(u * Math.PI) * 0.35;
      out[j] = ax + (bx - ax) * u - sw * (ay + by) * 0.15;
      out[j + 1] = ay + (by - ay) * u + sw * (ax + bx) * 0.15;
      out[j + 2] = az + (bz - az) * u;
    }
    geom.attributes.position!.needsUpdate = true;
    // Fade in on first load.
    mat.uniforms.uFade!.value = Math.min(1, (performance.now() - S.t0) / 1400) * (mobile ? 0.6 : 1);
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
