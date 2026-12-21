"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A 3D infinity loop (lemniscate tube) with a glowing pulse travelling along it.
 * Three.js is loaded only in the browser. Falls back to nothing if WebGL is missing.
 */
export function Infinity3D() {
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

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      // Lemniscate of Bernoulli with a gentle twist in depth.
      const points = Array.from({ length: 240 }, (_, i) => {
        const s = (i / 240) * Math.PI * 2;
        const d = 1 + Math.sin(s) ** 2;
        const a = 2.6;
        return new THREE.Vector3((a * Math.cos(s)) / d, (a * Math.sin(s) * Math.cos(s)) / d, Math.sin(2 * s) * 0.55);
      });
      const curve = new THREE.CatmullRomCurve3(points, true, "centripetal");

      const group = new THREE.Group();
      scene.add(group);

      // Main glossy tube
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 400, 0.34, 48, true),
        new THREE.MeshPhysicalMaterial({
          color: 0x1b1d19,
          metalness: 0.6,
          roughness: 0.22,
          clearcoat: 1,
          clearcoatRoughness: 0.15,
          iridescence: 0.25,
        }),
      );
      group.add(tube);

      // Thin violet wire wrapped along the loop
      const wire = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 400, 0.36, 10, true),
        new THREE.MeshBasicMaterial({ color: 0x7545ff, wireframe: true, transparent: true, opacity: 0.16 }),
      );
      group.add(wire);

      // Travelling pulse
      const pulseCount = 3;
      const pulses = Array.from({ length: pulseCount }, (_, i) => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(i === 0 ? 0.2 : 0.12, 24, 24),
          new THREE.MeshBasicMaterial({ color: 0xa68bff }),
        );
        const light = new THREE.PointLight(0x7545ff, i === 0 ? 14 : 6, 4, 1.6);
        m.add(light);
        group.add(m);
        return m;
      });

      // Lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 6, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x7545ff, 3);
      rim.position.set(-6, -3, -4);
      scene.add(rim);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 1.2 ? 11 : 9;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(mount);
      resize();

      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove);

      // Only animate while visible
      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(mount);

      const clock = new THREE.Clock();
      let frame = 0;
      const tick = () => {
        frame = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        const speed = reduce ? 0 : 1;
        group.rotation.y += ((pointer.x * 0.5 + Math.sin(t * 0.3) * 0.25 * speed) - group.rotation.y) * 0.04;
        group.rotation.x += ((pointer.y * 0.3 + 0.35) - group.rotation.x) * 0.04;
        wire.rotation.x = t * 0.05 * speed;
        pulses.forEach((p, i) => {
          const u = (t * 0.09 * speed + i * 0.045) % 1;
          curve.getPoint(u, p.position);
        });
        renderer.render(scene, camera);
      };
      tick();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((obj) => {
          const mesh = obj as InstanceType<typeof THREE.Mesh>;
          if (mesh.geometry) mesh.geometry.dispose();
          const mat = mesh.material as InstanceType<typeof THREE.Material> | undefined;
          if (mat) mat.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full">
      <div
        ref={mountRef}
        className={`absolute inset-0 transition-opacity duration-1000 [&_canvas]:h-full [&_canvas]:w-full ${ready ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
        <span>Build</span>
        <span className="text-accent">Verify</span>
        <span>Ship</span>
      </div>
    </div>
  );
}
