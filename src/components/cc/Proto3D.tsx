"use client";

// Interactive 3D prototype of one stage (Three.js, no extra render deps).
// Isolated from the shipped game: its own route, its own stage data, no
// leaderboard/score writes. Built to answer three questions — does the follow
// camera feel good, can you judge landings in depth, and do candle tops still
// read as safe/unsafe at a glance?

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  GOAL_TOP,
  KILL_Y,
  PLAYER,
  STAGE,
  STAGE_NAME,
  START_TOP,
  createRun,
  stepRun,
  type CandlePlatform,
  type RunInput,
  type RunState,
  type RunStatus,
} from "@/game/cc/proto3d/stage";

const KIND_COLOR: Record<CandlePlatform["kind"], number> = {
  solid: 0x34d399,
  crumble: 0xf43f5e,
  goal: 0xfbbf24,
};

const FIXED_DT = 1 / 60;
const CAMERA_BACK = 7.4;
const CAMERA_HEIGHT = 3.3;

interface Keys {
  left: boolean;
  right: boolean;
  forward: boolean;
  back: boolean;
  jump: boolean;
}

const emptyKeys = (): Keys => ({ left: false, right: false, forward: false, back: false, jump: false });

export default function Proto3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const keysRef = useRef<Keys>(emptyKeys());
  const touchRef = useRef<Keys>(emptyKeys());
  const [status, setStatus] = useState<RunStatus>("running");
  const [hud, setHud] = useState({ peak: 0, elapsed: 0, alt: 0 });
  const [ready, setReady] = useState(false);

  const press = useCallback((key: keyof Keys, on: boolean) => {
    touchRef.current[key] = on;
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07060f);
    scene.fog = new THREE.Fog(0x07060f, 20, 66);

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 300);
    camera.position.set(0, 4.4, -CAMERA_BACK);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    // ---- lights -------------------------------------------------------------
    scene.add(new THREE.HemisphereLight(0x9fb4ff, 0x05060a, 0.55));
    const key = new THREE.DirectionalLight(0xdfe7ff, 1.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -16;
    key.shadow.camera.right = 16;
    key.shadow.camera.top = 20;
    key.shadow.camera.bottom = -12;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 70;
    key.shadow.bias = -0.0008;
    scene.add(key);
    scene.add(key.target);

    const rimCyan = new THREE.PointLight(0x22d3ee, 60, 40, 2);
    rimCyan.position.set(-9, 8, 8);
    scene.add(rimCyan);
    const rimPink = new THREE.PointLight(0xf472b6, 45, 40, 2);
    rimPink.position.set(10, 12, 30);
    scene.add(rimPink);

    const goalLight = new THREE.PointLight(0xfbbf24, 90, 34, 2);
    const goalPlatform = STAGE[STAGE.length - 1];
    goalLight.position.set(goalPlatform.x, goalPlatform.top + 2.6, goalPlatform.z);
    scene.add(goalLight);

    // ---- liquidation floor grid + stars -------------------------------------
    const grid = new THREE.GridHelper(90, 45, 0x1d3350, 0x111a2c);
    grid.position.set(0, KILL_Y, 24);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.65;
    scene.add(grid);

    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 90;
      starPos[i * 3 + 1] = Math.random() * 34 - 4;
      starPos[i * 3 + 2] = Math.random() * 80 - 12;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x8fa4ff,
      size: 0.16,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // ---- candles ------------------------------------------------------------
    interface PlatformView {
      group: THREE.Group;
      body: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
      plate: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
      baseX: number;
      baseZ: number;
      kind: CandlePlatform["kind"];
    }

    const views: PlatformView[] = STAGE.map((p) => {
      const color = KIND_COLOR[p.kind];
      const group = new THREE.Group();
      group.position.set(p.x, 0, p.z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(p.w, p.h, p.d),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(color).multiplyScalar(0.16),
          emissive: color,
          emissiveIntensity: p.kind === "goal" ? 0.55 : 0.32,
          roughness: 0.52,
          metalness: 0.18,
        }),
      );
      body.position.y = p.top - p.h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      // Lower wick — kept below the body so the landing surface stays clean.
      const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6),
        new THREE.MeshStandardMaterial({ color: 0x0b1020, emissive: color, emissiveIntensity: 0.5 }),
      );
      wick.position.y = p.top - p.h - 0.55;
      group.add(wick);

      // Landing plate: the readable "this top is safe" surface.
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(p.w * 0.94, p.d * 0.94),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: p.kind === "goal" ? 0.34 : 0.2,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      plate.rotation.x = -Math.PI / 2;
      plate.position.y = p.top + 0.008;
      group.add(plate);

      scene.add(group);
      return { group, body, plate, baseX: p.x, baseZ: p.z, kind: p.kind };
    });

    // Goal beacon + slow ring.
    const beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.7, 26, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.06,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    beacon.position.set(goalPlatform.x, goalPlatform.top + 13, goalPlatform.z);
    scene.add(beacon);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.06, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(goalPlatform.x, goalPlatform.top + 2.2, goalPlatform.z);
    scene.add(ring);

    // ---- player -------------------------------------------------------------
    const player = new THREE.Group();
    const playerMat = new THREE.MeshStandardMaterial({
      color: 0x1b2340,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.22,
      roughness: 0.36,
      metalness: 0.55,
    });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.66, 0.5), playerMat);
    torso.position.y = -0.12;
    torso.castShadow = true;
    player.add(torso);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.44), playerMat);
    head.position.y = 0.4;
    head.castShadow = true;
    player.add(head);
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.1, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 }),
    );
    visor.position.set(0, 0.42, 0.23);
    player.add(visor);
    const shadowBlob = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 24),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.16, depthWrite: false }),
    );
    shadowBlob.rotation.x = -Math.PI / 2;
    shadowBlob.position.y = -PLAYER.height / 2 + 0.02;
    player.add(shadowBlob);
    scene.add(player);

    // ---- run state ----------------------------------------------------------
    let state: RunState = createRun();
    let reportedStatus: RunStatus = state.status;
    let reportedHud = 0;

    const lookAt = new THREE.Vector3(state.pos.x, state.pos.y + 0.9, state.pos.z + 2.4);
    const desiredCam = new THREE.Vector3();

    const syncViews = (): void => {
      for (let i = 0; i < views.length; i += 1) {
        const view = views[i];
        const p = STAGE[i];
        const broken = state.broken.includes(p.id);
        view.group.visible = !broken;
        if (broken) continue;
        const fuse = state.crumble[p.id];
        if (fuse === undefined) {
          view.group.position.set(view.baseX, 0, view.baseZ);
          view.body.material.emissiveIntensity = view.kind === "goal" ? 0.55 : 0.32;
          view.plate.material.opacity = view.kind === "goal" ? 0.34 : 0.2;
        } else {
          const shake = Math.sin(fuse * 70) * 0.06;
          view.group.position.set(view.baseX + shake, Math.sin(fuse * 90) * 0.02, view.baseZ + shake);
          view.body.material.emissiveIntensity = 0.35 + fuse * 1.6;
          view.plate.material.opacity = 0.2 + fuse * 0.7;
        }
      }
    };

    const reset = (): void => {
      state = createRun();
      reportedStatus = state.status;
      setStatus(state.status);
      setHud({ peak: 0, elapsed: 0, alt: START_TOP });
      reportedHud = 0;
      camera.position.set(state.pos.x, state.pos.y + CAMERA_HEIGHT + 1.1, state.pos.z - CAMERA_BACK);
      lookAt.set(state.pos.x, state.pos.y + 0.9, state.pos.z + 2.4);
      syncViews();
    };
    resetRef.current = reset;
    syncViews();

    // ---- input --------------------------------------------------------------
    const keyMap: Record<string, keyof Keys> = {
      ArrowLeft: "left",
      KeyA: "left",
      ArrowRight: "right",
      KeyD: "right",
      ArrowUp: "forward",
      KeyW: "forward",
      ArrowDown: "back",
      KeyS: "back",
      Space: "jump",
    };
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.code === "KeyR") {
        reset();
        return;
      }
      const mapped = keyMap[e.code];
      if (!mapped) return;
      if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
      keysRef.current[mapped] = true;
    };
    const onKeyUp = (e: KeyboardEvent): void => {
      const mapped = keyMap[e.code];
      if (!mapped) return;
      keysRef.current[mapped] = false;
    };
    const onBlur = (): void => {
      keysRef.current = emptyKeys();
      touchRef.current = emptyKeys();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);

    // ---- resize -------------------------------------------------------------
    const resize = (): void => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ---- loop ---------------------------------------------------------------
    const input: RunInput = { x: 0, z: 0, jump: false };
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let facing = 0;

    const frame = (now: number): void => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const k = keysRef.current;
      const t = touchRef.current;
      const left = k.left || t.left;
      const right = k.right || t.right;
      const forward = k.forward || t.forward;
      const back = k.back || t.back;
      input.x = (right ? 1 : 0) - (left ? 1 : 0);
      input.z = (forward ? 1 : 0) - (back ? 1 : 0);
      input.jump = k.jump || t.jump;

      acc += dt;
      let guard = 0;
      while (acc >= FIXED_DT && guard < 6) {
        stepRun(state, input, FIXED_DT);
        acc -= FIXED_DT;
        guard += 1;
      }

      // player transform + facing
      player.position.set(state.pos.x, state.pos.y, state.pos.z);
      const planarSpeed = Math.hypot(state.vel.x, state.vel.z);
      if (planarSpeed > 0.5) {
        const target = Math.atan2(state.vel.x, state.vel.z);
        let delta = target - facing;
        while (delta > Math.PI) delta -= Math.PI * 2;
        while (delta < -Math.PI) delta += Math.PI * 2;
        facing += delta * Math.min(1, dt * 12);
      }
      player.rotation.y = facing;

      // follow camera
      desiredCam.set(
        state.pos.x * 0.55,
        state.pos.y + CAMERA_HEIGHT,
        state.pos.z - CAMERA_BACK,
      );
      camera.position.lerp(desiredCam, 1 - Math.exp(-dt * 6));
      lookAt.lerp(
        new THREE.Vector3(state.pos.x * 0.7, state.pos.y + 0.9, state.pos.z + 2.4),
        1 - Math.exp(-dt * 8),
      );
      camera.lookAt(lookAt);

      // shadow-casting light tracks the player
      key.position.set(state.pos.x + 9, state.pos.y + 18, state.pos.z - 7);
      key.target.position.set(state.pos.x, state.pos.y, state.pos.z);

      ring.rotation.z += dt * 0.8;
      ring.position.y = goalPlatform.top + 2.2 + Math.sin(now * 0.0015) * 0.25;

      syncViews();

      if (state.status !== reportedStatus) {
        reportedStatus = state.status;
        setStatus(state.status);
      }
      if (now - reportedHud > 200) {
        reportedHud = now;
        setHud({
          peak: state.peak,
          elapsed: state.elapsed,
          alt: state.pos.y - PLAYER.height / 2,
        });
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);
    setReady(true);

    // ---- teardown -----------------------------------------------------------
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      resetRef.current = () => {};
    };
  }, []);

  const progress = Math.max(0, Math.min(1, (hud.peak - STAGE[0].top) / (GOAL_TOP - STAGE[0].top)));
  const statusLabel = status === "running" ? "RUNNING" : status === "dead" ? "LIQUIDATED" : "STAGE CLEARED";

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#07060f] text-foreground select-none">
      <div ref={mountRef} className="absolute inset-0" aria-label="3D prototype stage" />

      {/* HUD */}
      <div className="pointer-events-none absolute inset-0 flex flex-col p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
              Candle Climber · 3D
            </p>
            <h1 className="font-mono text-sm font-bold uppercase tracking-wider sm:text-base">{STAGE_NAME}</h1>
            <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[color:var(--neon-gold)] transition-[width] duration-200"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <Link
              href="/play/classic"
              className="pointer-events-auto mt-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/70 backdrop-blur transition-colors hover:border-white/35 hover:text-white"
            >
              2D classic →
            </Link>
          </div>
          <div className="rounded-md border border-white/10 bg-black/40 px-3 py-2 text-right font-mono text-[10px] uppercase tracking-widest backdrop-blur">
            <p className={status === "dead" ? "text-rose-400" : status === "clear" ? "text-[color:var(--neon-gold)]" : "text-emerald-300"}>
              {statusLabel}
            </p>
            <p className="mt-1 text-white/60">{hud.elapsed.toFixed(1)}s · alt {hud.alt.toFixed(1)}</p>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4">
          <p className="hidden font-mono text-[10px] uppercase leading-relaxed tracking-widest text-white/45 sm:block">
            WASD / arrows move
            <br />
            space jump · R restart
          </p>
          <p className="max-w-[10rem] font-mono text-[9px] uppercase leading-relaxed tracking-widest text-white/35 sm:max-w-none">
            green holds · red crumbles
          </p>
        </div>
      </div>

      {/* touch pad — small screens only */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:hidden">
        <div className="pointer-events-auto grid grid-cols-3 grid-rows-3 gap-1">
          <span />
          <TouchButton label="▲" onPress={(on) => press("forward", on)} />
          <span />
          <TouchButton label="◀" onPress={(on) => press("left", on)} />
          <span />
          <TouchButton label="▶" onPress={(on) => press("right", on)} />
          <span />
          <TouchButton label="▼" onPress={(on) => press("back", on)} />
          <span />
        </div>
        <button
          type="button"
          className="pointer-events-auto flex h-20 w-20 items-center justify-center rounded-full border border-[color:var(--neon-cyan)]/60 bg-[color:var(--neon-cyan)]/15 font-mono text-[10px] font-bold uppercase tracking-widest text-[color:var(--neon-cyan)] active:bg-[color:var(--neon-cyan)]/35"
          onPointerDown={(e) => {
            e.preventDefault();
            press("jump", true);
          }}
          onPointerUp={() => press("jump", false)}
          onPointerLeave={() => press("jump", false)}
          onPointerCancel={() => press("jump", false)}
        >
          Jump
        </button>
      </div>

      {/* end-of-run overlay */}
      {status !== "running" && ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-6 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-[#0b0a16]/90 p-6 text-center">
            <p
              className={`font-mono text-xs uppercase tracking-[0.35em] ${
                status === "dead" ? "text-rose-400" : "text-[color:var(--neon-gold)]"
              }`}
            >
              {status === "dead" ? "Liquidated" : "Stage cleared"}
            </p>
            <p className="mt-3 font-mono text-2xl font-bold">
              {status === "dead" ? "Off the chart" : `${hud.elapsed.toFixed(1)}s`}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/45">
              peak {hud.peak.toFixed(1)} · one life, no rewinds
            </p>
            <button
              type="button"
              onClick={() => resetRef.current()}
              className="mt-5 w-full rounded-lg border border-[color:var(--neon-cyan)]/50 bg-[color:var(--neon-cyan)]/15 px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[color:var(--neon-cyan)] hover:bg-[color:var(--neon-cyan)]/25"
            >
              Run it again
            </button>
            <Link
              href="/play/classic"
              className="mt-3 block font-mono text-[9px] uppercase tracking-widest text-white/45 hover:text-white/80"
            >
              Switch to 2D classic
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function TouchButton({ label, onPress }: { label: string; onPress: (on: boolean) => void }) {
  return (
    <button
      type="button"
      className="flex h-12 w-12 items-center justify-center rounded-md border border-white/15 bg-black/45 text-sm text-white/80 backdrop-blur active:bg-white/20"
      onPointerDown={(e) => {
        e.preventDefault();
        onPress(true);
      }}
      onPointerUp={() => onPress(false)}
      onPointerLeave={() => onPress(false)}
      onPointerCancel={() => onPress(false)}
    >
      {label}
    </button>
  );
}
