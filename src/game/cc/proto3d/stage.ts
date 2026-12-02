// 3D prototype — STAGE 01 ("Opening Range").
//
// A single hand-authored, chart-shaped stage used by the Three.js prototype at
// /play/proto3d. Deliberately self-contained: it reads no market data, touches
// no scoreboard, and changes nothing in the shipped Canvas game. The point is
// to feel the camera, the jump and the readability of candle tops in 3D.
//
// Mechanics mirror the shipped engine's core rules: fixed-timestep integration,
// coyote time, jump buffering, one life, green = holds, red = crumbles.

export type PlatformKind = "solid" | "crumble" | "goal";

export interface CandlePlatform {
  id: number;
  /** center X (lateral) */
  x: number;
  /** center Z (up the chart / forward) */
  z: number;
  /** walkable top surface height */
  top: number;
  /** width along X */
  w: number;
  /** depth along Z */
  d: number;
  /** visual body height below the top */
  h: number;
  kind: PlatformKind;
}

export const STAGE_NAME = "STAGE 01 · OPENING RANGE";

/** Tuned for a ~2.0 unit jump apex and ~3.5 unit horizontal reach. */
export const PLAYER = {
  radius: 0.34,
  height: 1.1,
  speed: 5.6,
  groundAccel: 62,
  airAccel: 34,
  gravity: -26,
  jumpSpeed: 10.4,
  coyoteTime: 0.1,
  jumpBufferTime: 0.12,
  crumbleDelay: 0.45,
} as const;

/** Fall below this and the run is over — the liquidation floor. */
export const KILL_Y = -6;

export const STAGE: CandlePlatform[] = [
  { id: 0, x: 0.0, z: 0.0, top: 0.6, w: 4.6, d: 4.6, h: 2.2, kind: "solid" },
  { id: 1, x: 0.9, z: 4.6, top: 1.5, w: 2.4, d: 2.4, h: 2.4, kind: "solid" },
  { id: 2, x: -0.7, z: 8.4, top: 2.4, w: 2.2, d: 2.2, h: 2.6, kind: "solid" },
  { id: 3, x: 1.0, z: 12.0, top: 3.2, w: 2.0, d: 2.0, h: 2.4, kind: "crumble" },
  { id: 4, x: 0.0, z: 15.6, top: 4.0, w: 2.4, d: 2.4, h: 2.8, kind: "solid" },
  { id: 5, x: -1.5, z: 19.0, top: 4.9, w: 2.0, d: 2.0, h: 2.6, kind: "solid" },
  { id: 6, x: 0.3, z: 22.4, top: 5.7, w: 2.0, d: 2.0, h: 2.4, kind: "crumble" },
  { id: 7, x: 1.7, z: 25.8, top: 6.5, w: 1.9, d: 1.9, h: 2.6, kind: "crumble" },
  { id: 8, x: 0.2, z: 29.2, top: 7.3, w: 3.0, d: 2.8, h: 3.0, kind: "solid" },
  { id: 9, x: -1.4, z: 32.8, top: 8.1, w: 2.0, d: 2.0, h: 2.8, kind: "solid" },
  { id: 10, x: 0.1, z: 36.2, top: 8.9, w: 1.9, d: 1.9, h: 2.6, kind: "crumble" },
  { id: 11, x: 1.2, z: 39.6, top: 9.6, w: 2.2, d: 2.2, h: 2.8, kind: "solid" },
  { id: 12, x: 0.1, z: 43.4, top: 10.5, w: 4.0, d: 4.0, h: 3.4, kind: "goal" },
];

export const GOAL_TOP = STAGE[STAGE.length - 1].top;
export const START_TOP = STAGE[0].top;

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface RunInput {
  /** -1 left .. +1 right (world X) */
  x: number;
  /** -1 back .. +1 forward (world Z) */
  z: number;
  jump: boolean;
}

export type RunStatus = "running" | "dead" | "clear";

export interface RunState {
  pos: Vec3;
  vel: Vec3;
  /** id of the platform currently underfoot, or null */
  groundedId: number | null;
  /** seconds of coyote grace remaining */
  coyote: number;
  /** seconds of buffered jump input remaining */
  jumpBuffer: number;
  /** id → seconds since the candle started crumbling */
  crumble: Record<number, number>;
  /** ids of candles that have collapsed */
  broken: number[];
  /** highest feet height reached */
  peak: number;
  /** seconds spent running */
  elapsed: number;
  status: RunStatus;
}

export function createRun(): RunState {
  return {
    pos: { x: 0, y: START_TOP + PLAYER.height / 2, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    groundedId: STAGE[0].id,
    coyote: 0,
    jumpBuffer: 0,
    crumble: {},
    broken: [],
    peak: START_TOP,
    elapsed: 0,
    status: "running",
  };
}

function approach(value: number, target: number, maxDelta: number): number {
  if (value < target) return Math.min(value + maxDelta, target);
  return Math.max(value - maxDelta, target);
}

function supportOf(state: RunState, platforms: CandlePlatform[]): CandlePlatform | null {
  if (state.groundedId === null) return null;
  const p = platforms.find((c) => c.id === state.groundedId);
  if (!p || state.broken.includes(p.id)) return null;
  const feet = state.pos.y - PLAYER.height / 2;
  const insideX = Math.abs(state.pos.x - p.x) <= p.w / 2 + PLAYER.radius * 0.35;
  const insideZ = Math.abs(state.pos.z - p.z) <= p.d / 2 + PLAYER.radius * 0.35;
  return insideX && insideZ && Math.abs(feet - p.top) < 0.3 ? p : null;
}

/** Cheap AABB side blocking so candles feel solid when walked into. */
function resolveSides(state: RunState, platforms: CandlePlatform[]): void {
  const r = PLAYER.radius;
  const feet = state.pos.y - PLAYER.height / 2;
  for (const p of platforms) {
    if (state.broken.includes(p.id)) continue;
    if (feet > p.top - 0.08) continue; // above the top: nothing to block
    if (feet + PLAYER.height < p.top - p.h) continue; // below the body: no overlap
    const dx = state.pos.x - p.x;
    const dz = state.pos.z - p.z;
    const hx = p.w / 2 + r;
    const hz = p.d / 2 + r;
    if (Math.abs(dx) >= hx || Math.abs(dz) >= hz) continue;
    const penX = hx - Math.abs(dx);
    const penZ = hz - Math.abs(dz);
    if (penX < penZ) {
      state.pos.x = p.x + (dx < 0 ? -hx : hx);
      state.vel.x = 0;
    } else {
      state.pos.z = p.z + (dz < 0 ? -hz : hz);
      state.vel.z = 0;
    }
  }
}

/**
 * Advance one fixed timestep. Mutates `state` in place (the render loop owns it,
 * exactly like the shipped engine's step function).
 */
export function stepRun(
  state: RunState,
  input: RunInput,
  dt: number,
  platforms: CandlePlatform[] = STAGE,
): void {
  if (state.status !== "running") return;
  const P = PLAYER;

  // Standing support is validated first so walking off an edge starts coyote time.
  const support = supportOf(state, platforms);
  if (state.groundedId !== null && !support) state.groundedId = null;

  state.coyote = state.groundedId !== null ? P.coyoteTime : Math.max(0, state.coyote - dt);
  state.jumpBuffer = input.jump ? P.jumpBufferTime : Math.max(0, state.jumpBuffer - dt);
  state.elapsed += dt;

  const len = Math.hypot(input.x, input.z);
  const nx = len > 1 ? input.x / len : input.x;
  const nz = len > 1 ? input.z / len : input.z;
  const accel = (state.groundedId !== null ? P.groundAccel : P.airAccel) * dt;
  state.vel.x = approach(state.vel.x, nx * P.speed, accel);
  state.vel.z = approach(state.vel.z, nz * P.speed, accel);

  if (state.jumpBuffer > 0 && (state.groundedId !== null || state.coyote > 0)) {
    state.vel.y = P.jumpSpeed;
    state.groundedId = null;
    state.coyote = 0;
    state.jumpBuffer = 0;
  }

  const feetBefore = state.pos.y - P.height / 2;
  state.vel.y += P.gravity * dt;
  state.pos.x += state.vel.x * dt;
  state.pos.z += state.vel.z * dt;
  state.pos.y += state.vel.y * dt;

  resolveSides(state, platforms);

  if (state.vel.y <= 0) {
    const feetNow = state.pos.y - P.height / 2;
    let landing: CandlePlatform | null = null;
    for (const p of platforms) {
      if (state.broken.includes(p.id)) continue;
      if (Math.abs(state.pos.x - p.x) > p.w / 2 + P.radius * 0.35) continue;
      if (Math.abs(state.pos.z - p.z) > p.d / 2 + P.radius * 0.35) continue;
      if (feetBefore < p.top - 0.08 || feetNow > p.top) continue;
      if (!landing || p.top > landing.top) landing = p;
    }
    if (landing) {
      state.pos.y = landing.top + P.height / 2;
      state.vel.y = 0;
      state.groundedId = landing.id;
      if (landing.kind === "goal") state.status = "clear";
      if (landing.kind === "crumble" && state.crumble[landing.id] === undefined) {
        state.crumble[landing.id] = 0;
      }
    }
  }

  // Crumbling candles: tick every lit fuse, collapse when it runs out.
  for (const key of Object.keys(state.crumble)) {
    const id = Number(key);
    if (state.broken.includes(id)) continue;
    state.crumble[id] += dt;
    if (state.crumble[id] >= P.crumbleDelay) {
      state.broken.push(id);
      if (state.groundedId === id) state.groundedId = null;
    }
  }

  state.peak = Math.max(state.peak, state.pos.y - P.height / 2);

  if (state.status === "running" && state.pos.y - P.height / 2 < KILL_Y) {
    state.status = "dead";
  }
}
