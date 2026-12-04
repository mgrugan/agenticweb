"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * The landing page's centrepiece: a real-looking shooting star (white-hot head, lens flare and a
 * long particle tail fading from warm yellow into blue), pinned behind the page. Scrolling swings
 * it through full 360° angles in 3D and glides it between centre, right and left.
 */

// Where the comet sits over the page (scroll progress 0..1 → x in half-widths, y in world units, scale).
const KEYS = [
  { p: 0, x: 0.1, y: -1.25, s: 0.9 },
  { p: 0.16, x: 0.6, y: 0.2, s: 1 },
  { p: 0.36, x: -0.6, y: 0, s: 0.95 },
  { p: 0.56, x: 0.6, y: 0.1, s: 0.95 },
  { p: 0.78, x: -0.58, y: 0, s: 0.9 },
  { p: 1, x: 0, y: 0.3, s: 0.85 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
function at(p: number) {
  for (let i = 1; i < KEYS.length; i++) {
    const a = KEYS[i - 1]!;
    const b = KEYS[i]!;
    if (p <= b.p) {
      const t = smooth((p - a.p) / (b.p - a.p || 1));
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t };
    }
  }
  return KEYS[KEYS.length - 1]!;
}

const TAIL = 4.6; // tail length in world units

/** Soft radial sprite texture drawn on a canvas. */
function glowTexture(stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, col] of stops) r.addColorStop(o, col);
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Four thin light spikes, like a camera lens flare on a bright star. */
function flareTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.translate(128, 128);
  for (const [len, w, a] of [
    [128, 3, 0],
    [128, 3, Math.PI / 2],
    [70, 1.6, Math.PI / 4],
    [70, 1.6, -Math.PI / 4],
  ] as const) {
    g.save();
    g.rotate(a);
    const lg = g.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, "rgba(160,190,255,0)");
    lg.addColorStop(0.5, "rgba(255,255,255,1)");
    lg.addColorStop(1, "rgba(160,190,255,0)");
    g.fillStyle = lg;
    g.beginPath();
    g.ellipse(0, 0, len, w, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Particles that stream off the head and spread, fade and cool as they fall behind. */
function tailMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uPx;
      varying float vU;
      void main() {
        float u = fract(aSeed.x + uTime * (0.22 + aSeed.y * 0.18));
        vU = u;
        float ang = aSeed.z * 6.2831853;
        float spread = (0.03 + u * u * 0.75) * (0.35 + aSeed.y);
        vec3 p = vec3(-u * ${TAIL.toFixed(1)}, cos(ang) * spread, sin(ang) * spread);
        p.y += sin(u * 9.0 + aSeed.z * 20.0) * 0.04 * u;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = mix(34.0, 3.0, pow(u, 0.6)) * (0.5 + aSeed.y) * uPx * (6.0 / -mv.z);
      }`,
    fragmentShader: /* glsl */ `
      varying float vU;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        a *= pow(1.0 - vU, 1.7);
        vec3 warm = vec3(1.0, 0.86, 0.55);
        vec3 cool = vec3(0.36, 0.55, 1.0);
        vec3 c = mix(vec3(1.0), warm, smoothstep(0.0, 0.12, vU));
        c = mix(c, cool, smoothstep(0.1, 0.55, vU));
        gl_FragColor = vec4(c, a * 0.55);
      }`,
  });
}

/** The smooth bright streak at the heart of the tail (two crossed planes so it reads from every angle). */
function streakMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float along = vUv.x;              // 1 at the head, 0 at the tail end
        float across = abs(vUv.y - 0.5) * 2.0;
        float width = mix(0.08, 1.0, along);
        float a = pow(along, 2.2) * smoothstep(width, 0.0, across);
        vec3 c = mix(vec3(0.35, 0.55, 1.0), vec3(1.0, 0.9, 0.7), pow(along, 3.0));
        c = mix(c, vec3(1.0), pow(along, 10.0));
        gl_FragColor = vec4(c, a * 0.9);
      }`,
  });
}

function Comet({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const flare = useRef<THREE.Sprite>(null);
  const { viewport, camera, gl } = useThree();
  const cur = useRef({ x: 0.1, y: -1.25, s: 0.9, a: 0, b: 0 });

  const tail = useMemo(tailMaterial, []);
  const streak = useMemo(streakMaterial, []);
  const points = useMemo(() => {
    const n = 900;
    const seeds = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) seeds[i] = Math.random();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));
    return g;
  }, []);
  const tex = useMemo(
    () => ({
      core: glowTexture([
        [0, "rgba(255,255,255,1)"],
        [0.18, "rgba(255,248,225,0.95)"],
        [0.4, "rgba(255,215,140,0.35)"],
        [1, "rgba(255,200,120,0)"],
      ]),
      halo: glowTexture([
        [0, "rgba(170,195,255,0.55)"],
        [0.35, "rgba(90,130,255,0.18)"],
        [1, "rgba(60,100,255,0)"],
      ]),
      flare: flareTexture(),
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current || !body.current) return;
    const t = reduce ? 0 : state.clock.elapsedTime;
    tail.uniforms.uTime!.value = t;
    tail.uniforms.uPx!.value = gl.getPixelRatio();

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    const k = at(p);
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const narrow = vp.width < 6;
    const tx = k.x * (vp.width / 2) * (narrow ? 0.3 : 0.62);
    const ts = k.s * (narrow ? 0.62 : 1);
    // The tail swings round two full turns over the page, tilting through depth as it goes.
    const ta = 0.42 + p * Math.PI * 4;
    const tb = Math.sin(p * Math.PI * 3) * 0.9;

    const e = 1 - Math.pow(0.002, delta);
    const c = cur.current;
    c.x += (tx - c.x) * e;
    c.y += (k.y - c.y) * e;
    c.s += (ts - c.s) * e;
    c.a += (ta - c.a) * e;
    c.b += (tb - c.b) * e;
    group.current.position.set(c.x, c.y + Math.sin(t * 0.6) * 0.04, 0);
    group.current.scale.setScalar(c.s);
    body.current.rotation.set(c.b * 0.5, c.b, c.a);
    if (flare.current) {
      flare.current.material.rotation = c.a * 0.25 + t * 0.05;
      const tw = 1 + Math.sin(t * 3.1) * 0.06 + Math.sin(t * 7.3) * 0.03;
      flare.current.scale.set(2.6 * tw, 2.6 * tw, 1);
    }
  });

  const sprite = (map: THREE.Texture, opacity = 1) => (
    <spriteMaterial map={map} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
  );

  return (
    <group ref={group}>
      <group ref={body}>
        <points geometry={points} material={tail} frustumCulled={false} />
        {[0, Math.PI / 2].map((r) => (
          <mesh key={r} material={streak} position={[-TAIL / 2, 0, 0]} rotation={[r, 0, 0]}>
            <planeGeometry args={[TAIL, 0.34]} />
          </mesh>
        ))}
      </group>
      <sprite scale={[3.4, 3.4, 1]}>{sprite(tex.halo, 0.6)}</sprite>
      <sprite scale={[0.95, 0.95, 1]}>{sprite(tex.core)}</sprite>
      <sprite ref={flare} scale={[2.6, 2.6, 1]}>{sprite(tex.flare, 0.85)}</sprite>
    </group>
  );
}

export function StarScene() {
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="n-star-scene" aria-hidden>
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 9], fov: 35 }}>
        <Comet reduce={reduce} />
      </Canvas>
    </div>
  );
}
