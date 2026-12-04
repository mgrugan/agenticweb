"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The landing page's 3D centrepiece: the Nexa star in chrome, a glowing ring and a comet tail,
 * pinned behind the page. Scrolling turns it through full 360° angles and glides it between
 * centre, right and left as the sections change.
 */

// Where the star sits over the page (scroll progress 0..1 → x in "half-widths", y in world units, scale).
const KEYS = [
  { p: 0, x: 0, y: -1.2, s: 0.62 },
  { p: 0.16, x: 0.62, y: 0.1, s: 0.66 },
  { p: 0.36, x: -0.62, y: 0, s: 0.62 },
  { p: 0.56, x: 0.62, y: 0, s: 0.62 },
  { p: 0.78, x: -0.6, y: 0, s: 0.6 },
  { p: 1, x: 0, y: 0.2, s: 0.58 },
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

function starGeometry() {
  const shape = new THREE.Shape();
  const ry = 1.6; // vertical arms a little longer, like the logo
  const rx = 1.2;
  const c = 0.1; // how tightly the sides pinch in
  shape.moveTo(0, ry);
  shape.quadraticCurveTo(c, c, rx, 0);
  shape.quadraticCurveTo(c, -c, 0, -ry);
  shape.quadraticCurveTo(-c, -c, -rx, 0);
  shape.quadraticCurveTo(-c, c, 0, ry);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.26,
    bevelSize: 0.1,
    bevelSegments: 10,
    curveSegments: 64,
  });
  g.center();
  g.computeVertexNormals();
  return g;
}

const tailMaterial = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader:
      "varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.4) * (1.0 - abs(vUv.x - 0.5) * 1.6); vec3 c = mix(vec3(0.25,0.45,1.0), vec3(1.0), pow(vUv.y, 3.0)); gl_FragColor = vec4(c, a * 0.4); }",
  });

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Star({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const { viewport, camera } = useThree();
  const geom = useMemo(starGeometry, []);
  const tail = useMemo(tailMaterial, []);
  const cur = useRef({ x: 0, y: -1.15, s: 0.78, ry: 0, rx: 0 });

  useFrame((state, delta) => {
    if (!group.current || !spin.current || !ring.current) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    const k = at(p);
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const half = vp.width / 2;
    const narrow = vp.width < 6; // phones: stay nearer the middle
    const tx = k.x * half * (narrow ? 0.3 : 0.66);
    const ty = narrow && p < 0.08 ? k.y * 1.2 : k.y;
    const ts = k.s * (narrow ? 0.7 : 1);
    const t = state.clock.elapsedTime;
    // Two full turns over the page, plus a slow idle drift.
    const try_ = p * Math.PI * 4 + (reduce ? 0 : t * 0.12);
    const trx = Math.sin(p * Math.PI * 3) * 0.55 + 0.12;
    const e = 1 - Math.pow(0.0015, delta); // frame-rate independent easing
    const c = cur.current;
    c.x += (tx - c.x) * e;
    c.y += (ty - c.y) * e;
    c.s += (ts - c.s) * e;
    c.ry += (try_ - c.ry) * e;
    c.rx += (trx - c.rx) * e;
    group.current.position.set(c.x, c.y, 0);
    group.current.scale.setScalar(c.s);
    spin.current.rotation.set(c.rx, c.ry, Math.sin(c.ry * 0.5) * 0.2);
    ring.current.rotation.set(1.2 + Math.sin(c.ry * 0.5) * 0.25, c.ry * 0.35, -0.37 + Math.cos(c.ry * 0.5) * 0.2);
  });

  return (
    <group ref={group}>
      {/* glowing ring behind the star */}
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[2.45, 0.028, 16, 220]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
        {[0.07, 0.15, 0.3].map((w, i) => (
          <mesh key={w}>
            <torusGeometry args={[2.45, w, 16, 220]} />
            <meshBasicMaterial color={i === 2 ? "#4f7bff" : "#cfe0ff"} transparent opacity={[0.3, 0.1, 0.04][i]} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>

      <group ref={spin}>
        {/* chrome star */}
        <mesh geometry={geom}>
          <meshPhysicalMaterial color="#b9c4e6" metalness={1} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.15} />
        </mesh>
        {/* comet tail, streaming away from the star */}
        <mesh material={tail} position={[1.9, 1.9, -0.2]} rotation={[0, 0, Math.PI * 0.75]}>
          <coneGeometry args={[0.32, 5.4, 48, 1, true]} />
        </mesh>
      </group>
    </group>
  );
}

export function StarScene() {
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="n-star-scene" aria-hidden>
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 9], fov: 35 }}>
        <Environment />
        <ambientLight intensity={0.15} />
        <directionalLight position={[-4, 5, 6]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[5, -2, -6]} intensity={2.2} color="#6f93ff" />
        <pointLight position={[0, 0, 4]} intensity={8} distance={12} color="#ffd88a" />
        <Star reduce={reduce} />
      </Canvas>
    </div>
  );
}
