"use client";

import { useEffect, useRef, useState } from "react";
import { MARK_PATH } from "./Logo";
import { REVEAL_EVENT } from "./Preloader";

/**
 * Hero scene in outer space: a spiral galaxy of particles orbiting the Kodfinity
 * ribbon (also drawn in particles), with a twinkling starfield and violet-blue nebula
 * dust behind it. When it first comes into view, the particles gather into
 * the ribbon and the galaxy spreads outward. Three.js loads only in the browser.
 */

// Galaxy colour by distance from the core: [radius, colour]
const GALAXY_COLORS: [number, string][] = [
  [0.0, "#ffffff"],
  [1.4, "#e4d9ff"],
  [2.6, "#9b7bff"],
  [4.2, "#6a4dff"],
  [6.2, "#3f56e6"],
  [9.5, "#16205c"],
];

const ringVertex = /* glsl */ `
  attribute float aRadius;
  attribute float aAngle;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aRand;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float grow = 0.25 + 0.75 * uIntro;
    float r = aRadius * grow;
    float a = aAngle + uTime * aSpeed;
    vec3 p = vec3(cos(a) * r, position.y * grow, sin(a) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(aSize * uPixelRatio * (22.0 / -mv.z), 3.2 * uPixelRatio);
    vColor = aColor;
    float twinkle = 0.6 + 0.4 * sin(uTime * 1.7 + aRand * 60.0);
    vAlpha = uIntro * twinkle;
  }
`;

const ribbonVertex = /* glsl */ `
  attribute vec3 aScatter;
  attribute float aRand;
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float t = clamp(uIntro * 1.25 - aRand * 0.25, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - t, 3.0);
    vec3 p = mix(position + aScatter, position, e);
    p += 0.012 * vec3(sin(uTime * 2.1 + aRand * 40.0), cos(uTime * 1.7 + aRand * 31.0), 0.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.4 + aRand * 1.6) * uPixelRatio * (22.0 / -mv.z);
    vColor = mix(vec3(0.46, 0.27, 1.0), vec3(1.0), smoothstep(0.2, 2.2, position.y) * 0.85);
    // About 12% of the particles are Electric Mint (#5EEAD4), scattered through the violet.
    vColor = mix(vColor, vec3(0.37, 0.92, 0.83), step(0.88, fract(aRand * 37.0)));
    vAlpha = (0.35 + 0.65 * e) * (0.7 + 0.3 * sin(uTime * 3.0 + aRand * 80.0));
  }
`;

const starVertex = /* glsl */ `
  attribute float aSize;
  attribute float aRand;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio;
    vColor = aColor;
    vAlpha = (0.35 + 0.65 * uIntro) * (0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (0.6 + aRand * 2.4) + aRand * 90.0), 3.0));
  }
`;

const nebulaFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float s = exp(-d * d * 4.0);
    gl_FragColor = vec4(vColor * s * vAlpha, 1.0);
  }
`;

const pointFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float s = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor * s * vAlpha, 1.0);
  }
`;

const glowFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uIntro;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float g = pow(max(0.0, 1.0 - d), 2.4);
    gl_FragColor = vec4(vec3(0.46, 0.27, 1.0) * g * 0.55 * uIntro, 1.0);
  }
`;

const glowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** Sample points inside the logo mark by drawing its path onto a hidden canvas. */
function sampleMark(count: number) {
  const W = 560;
  const scale = W / 1130;
  const H = Math.ceil(760 * scale);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];
  ctx.scale(scale, scale);
  ctx.fill(new Path2D(MARK_PATH), "evenodd");
  const data = ctx.getImageData(0, 0, W, H).data;
  const filled: number[] = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 128) filled.push(x, y);
    }
  }
  const pts: [number, number][] = [];
  const n = filled.length / 2;
  for (let i = 0; i < count && n > 0; i++) {
    const k = Math.floor(Math.random() * n) * 2;
    pts.push([filled[k] + Math.random(), filled[k + 1] + Math.random()]);
  }
  return pts.map(([x, y]) => [x / W, y / H, W / H] as const);
}

export function SpaceScene({ lookY = 0.95, distance = 10.5 }: { lookY?: number; distance?: number }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 768;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      const pr = Math.min(window.devicePixelRatio, 1.75);
      renderer.setPixelRatio(pr);
      renderer.setClearColor(0x07070b, 1);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      const target = new THREE.Vector3(0, lookY, 0);

      const uniforms = {
        uTime: { value: 0 },
        uIntro: { value: reduce ? 1 : 0 },
        uPixelRatio: { value: pr },
      };

      // Spiral galaxy: particles along logarithmic arms, denser and hotter near the core
      const total = small ? 34000 : 75000;
      const radius = new Float32Array(total);
      const angle = new Float32Array(total);
      const speed = new Float32Array(total);
      const size = new Float32Array(total);
      const rand = new Float32Array(total);
      const color = new Float32Array(total * 3);
      const position = new Float32Array(total * 3);
      const stops = GALAXY_COLORS.map(([r, c]) => [r, new THREE.Color(c)] as const);
      const colorAt = (r: number, out: InstanceType<typeof THREE.Color>) => {
        for (let k = 1; k < stops.length; k++) {
          if (r <= stops[k][0]) {
            const [r0, c0] = stops[k - 1];
            const [r1, c1] = stops[k];
            return out.copy(c0).lerp(c1, (r - r0) / (r1 - r0));
          }
        }
        return out.copy(stops[stops.length - 1][1]);
      };
      const arms = 4;
      const twist = 0.62;
      const c = new THREE.Color();
      const mint = new THREE.Color("#5eead4");
      for (let i = 0; i < total; i++) {
        const core = i < total * 0.14;
        // Radius: a bright compact core plus arms that thin out with distance.
        const r = core ? 0.2 + Math.pow(Math.random(), 1.6) * 1.6 : 1.0 + Math.pow(Math.random(), 1.35) * 8.6;
        const arm = Math.floor(Math.random() * arms);
        const spread = core
          ? Math.PI
          : (0.18 + r * 0.035) * (Math.random() - 0.5) * 2 * (Math.random() < 0.25 ? 2.6 : 1);
        radius[i] = r;
        angle[i] = (arm / arms) * Math.PI * 2 + Math.log(r + 1) / twist + spread;
        speed[i] = 0.045 + 0.09 / (r + 0.6);
        size[i] = (core ? 1.1 : 0.8) + Math.random() * 1.5;
        rand[i] = Math.random();
        position[i * 3 + 1] = (Math.random() - 0.5) * (core ? 0.35 : 0.12) * Math.exp(-r * 0.15);
        colorAt(r + (Math.random() - 0.5) * 0.8, c);
        if (!core && Math.random() < 0.14) c.lerp(mint, 0.92);
        const bright = 0.7 + Math.random() * 0.5;
        color[i * 3] = c.r * bright;
        color[i * 3 + 1] = c.g * bright;
        color[i * 3 + 2] = c.b * bright;
      }
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute("position", new THREE.BufferAttribute(position, 3));
      ringGeo.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
      ringGeo.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
      ringGeo.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
      ringGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
      ringGeo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
      ringGeo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
      ringGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
      const pointMat = (vertexShader: string) =>
        new THREE.ShaderMaterial({
          uniforms,
          vertexShader,
          fragmentShader: pointFragment,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
      const rings = new THREE.Points(ringGeo, pointMat(ringVertex));
      scene.add(rings);

      // Soft glow on the disk under the ribbon
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 6),
        new THREE.ShaderMaterial({
          uniforms,
          vertexShader: glowVertex,
          fragmentShader: glowFragment,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      glow.rotation.x = -Math.PI / 2;
      scene.add(glow);

      // Starfield: a far-away shell of twinkling stars
      const starCount = small ? 1800 : 3500;
      const sp = new Float32Array(starCount * 3);
      const ss = new Float32Array(starCount);
      const sr = new Float32Array(starCount);
      const sc = new Float32Array(starCount * 3);
      const tint = [
        new THREE.Color("#ffffff"),
        new THREE.Color("#cfd8ff"),
        new THREE.Color("#d9ccff"),
        new THREE.Color("#fff1dc"),
        new THREE.Color("#c4f7ee"),
      ];
      for (let i = 0; i < starCount; i++) {
        const u = Math.random() * 2 - 1;
        const th = Math.random() * Math.PI * 2;
        const rr = 45 + Math.random() * 25;
        const q = Math.sqrt(1 - u * u);
        sp[i * 3] = Math.cos(th) * q * rr;
        sp[i * 3 + 1] = Math.abs(u) * rr * 0.9 - 6;
        sp[i * 3 + 2] = -Math.abs(Math.sin(th) * q * rr);
        ss[i] = Math.random() < 0.06 ? 2.6 + Math.random() * 1.6 : 0.8 + Math.random() * 1.4;
        sr[i] = Math.random();
        const t = tint[Math.floor(Math.random() * tint.length)];
        sc[i * 3] = t.r;
        sc[i * 3 + 1] = t.g;
        sc[i * 3 + 2] = t.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
      starGeo.setAttribute("aSize", new THREE.BufferAttribute(ss, 1));
      starGeo.setAttribute("aRand", new THREE.BufferAttribute(sr, 1));
      starGeo.setAttribute("aColor", new THREE.BufferAttribute(sc, 3));
      const stars = new THREE.Points(starGeo, pointMat(starVertex));
      scene.add(stars);

      // Nebula dust: large, very soft clouds behind the galaxy. Mostly violet and blue,
      // with two Electric Mint clouds (upper left, right) as a secondary accent.
      // [x, y, z, spread, colour, strength]
      const clouds: [number, number, number, number, string, number][] = [
        [-12, 4, -26, 11, "#5b3df0", 1],
        [10, 5, -28, 12, "#2f46d8", 1],
        [0, 8, -34, 14, "#7545ff", 1],
        [18, 3, -24, 10, "#2fc9b4", 1.5],
        [-17, 10, -30, 9, "#2fc9b4", 1.3],
        [-20, 0, -24, 10, "#2438a8", 1],
      ];
      const perCloud = small ? 120 : 220;
      const np = new Float32Array(clouds.length * perCloud * 3);
      const nsz = new Float32Array(clouds.length * perCloud);
      const nr = new Float32Array(clouds.length * perCloud);
      const nc = new Float32Array(clouds.length * perCloud * 3);
      let n = 0;
      clouds.forEach(([cx, cy, cz, spreadR, col, k]) => {
        const cc = new THREE.Color(col);
        for (let j = 0; j < perCloud; j++, n++) {
          const g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
          np[n * 3] = cx + g() * spreadR * 1.6;
          np[n * 3 + 1] = cy + g() * spreadR * 0.7;
          np[n * 3 + 2] = cz + g() * spreadR;
          nsz[n] = 160 + Math.random() * 260;
          nr[n] = Math.random();
          nc[n * 3] = cc.r * 0.018 * k;
          nc[n * 3 + 1] = cc.g * 0.018 * k;
          nc[n * 3 + 2] = cc.b * 0.018 * k;
        }
      });
      const nebulaGeo = new THREE.BufferGeometry();
      nebulaGeo.setAttribute("position", new THREE.BufferAttribute(np, 3));
      nebulaGeo.setAttribute("aSize", new THREE.BufferAttribute(nsz, 1));
      nebulaGeo.setAttribute("aRand", new THREE.BufferAttribute(nr, 1));
      nebulaGeo.setAttribute("aColor", new THREE.BufferAttribute(nc, 3));
      const nebula = new THREE.Points(
        nebulaGeo,
        new THREE.ShaderMaterial({
          uniforms,
          vertexShader: starVertex,
          fragmentShader: nebulaFragment,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      scene.add(nebula);

      // The ribbon mark in particles, standing upright at the centre
      const markPts = sampleMark(small ? 5000 : 9000);
      const mp = new Float32Array(markPts.length * 3);
      const ms = new Float32Array(markPts.length * 3);
      const mr = new Float32Array(markPts.length);
      const markH = 2.0;
      markPts.forEach(([u, v, aspect], i) => {
        mp[i * 3] = (u - 0.5) * markH * aspect;
        mp[i * 3 + 1] = (1 - v) * markH + 0.25;
        mp[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
        const th = Math.random() * Math.PI * 2;
        const rr = 2 + Math.random() * 4;
        ms[i * 3] = Math.cos(th) * rr;
        ms[i * 3 + 1] = (Math.random() - 0.3) * 3;
        ms[i * 3 + 2] = Math.sin(th) * rr;
        mr[i] = Math.random();
      });
      const markGeo = new THREE.BufferGeometry();
      markGeo.setAttribute("position", new THREE.BufferAttribute(mp, 3));
      markGeo.setAttribute("aScatter", new THREE.BufferAttribute(ms, 3));
      markGeo.setAttribute("aRand", new THREE.BufferAttribute(mr, 1));
      markGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 8);
      const mark = new THREE.Points(markGeo, pointMat(ribbonVertex));
      scene.add(mark);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const dist = w / h < 1.4 ? distance * 1.35 : distance;
        // On tall phone screens, aim higher so the scene sits lower, below the text.
        target.y = w / h < 0.8 ? lookY + 1.5 : lookY;
        camera.position.set(0, 1.25, dist);
        camera.lookAt(target);
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(mount);
      resize();

      const pointer = { x: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove);

      // Animate only while visible; start the intro the first time it shows,
      // and not before the preloader curtain has lifted.
      let visible = false;
      let revealed = !document.documentElement.classList.contains("preload");
      let introStart = -1;
      const maybeStart = () => {
        if (visible && revealed && introStart < 0) introStart = performance.now();
      };
      const onReveal = () => {
        revealed = true;
        maybeStart();
      };
      window.addEventListener(REVEAL_EVENT, onReveal);
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          maybeStart();
        },
        { threshold: 0.2 },
      );
      io.observe(mount);

      const clock = new THREE.Clock();
      let frame = 0;
      const render = () => {
        renderer.render(scene, camera);
      };
      const tick = () => {
        frame = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;
        if (introStart >= 0) {
          const p = Math.min(1, (performance.now() - introStart) / 2600);
          uniforms.uIntro.value = 1 - Math.pow(1 - p, 3);
        }
        mark.rotation.y = Math.sin(t * 0.35) * 0.28 + pointer.x * 0.25;
        stars.rotation.y = t * 0.004;
        nebula.rotation.y = Math.sin(t * 0.05) * 0.03;
        camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.03;
        camera.lookAt(target);
        render();
      };

      if (reduce) {
        uniforms.uTime.value = 8;
        render();
        const redraw = () => render();
        ro.disconnect();
        const ro2 = new ResizeObserver(() => {
          resize();
          redraw();
        });
        ro2.observe(mount);
        cleanup = () => ro2.disconnect();
      } else {
        tick();
      }
      setReady(true);

      const dispose = cleanup;
      cleanup = () => {
        dispose();
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener(REVEAL_EVENT, onReveal);
        [ringGeo, markGeo, starGeo, nebulaGeo, glow.geometry].forEach((g) => g.dispose());
        [rings.material, mark.material, stars.material, nebula.material, glow.material].forEach((m) =>
          (m as InstanceType<typeof THREE.Material>).dispose(),
        );
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [lookY, distance]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 transition-opacity duration-1000 [&_canvas]:h-full [&_canvas]:w-full ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
