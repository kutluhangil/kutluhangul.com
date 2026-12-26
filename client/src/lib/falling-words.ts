import Matter from "matter-js";

// Words as small tags that fall, pile up and can be thrown. The feel comes from 21st.dev's "Portfolio Hero"
// (@romanvasnev); this one takes new words while it runs, and on a phone gravity follows the way it is held.

const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = Matter;

const GRAVITY = 2.1;
const STEP = 1000 / 120;
const WALL = 200;
const STAGGER_MS = 55;
const TILT_STEP = 0.05;
const BODY = { restitution: 0.04, friction: 0.9, frictionStatic: 1.4, frictionAir: 0.012, density: 0.006, sleepThreshold: 40, slop: 0.01 };
/** On a tilted phone the tags have to slide instead of holding on to the floor. */
const SLIPPERY = { friction: 0.08, frictionStatic: 0.12 };

type Tag = { body: Matter.Body; el: HTMLElement; w: number; h: number; spoken: boolean };
type Tone = "plain" | "strong" | "hint";
export type FallingWords = ReturnType<typeof startFallingWords>;

const between = (a: number, b: number) => a + Math.random() * (b - a);

/** `still` lays everything out at once, for visitors who asked for less motion. */
export function startFallingWords(zone: HTMLElement, { skills, hint, maxSpoken, still }: { skills: string[]; hint: string; maxSpoken: number; still: boolean }) {
  const engine = Engine.create({ enableSleeping: true, positionIterations: 24, velocityIterations: 16, constraintIterations: 4 });
  engine.gravity.y = GRAVITY;
  const world = engine.world;

  let tags: Tag[] = [];
  let edges: Matter.Body[] = [];
  let width = 0;
  let height = 0;
  let surface = {};
  let closed = false; // the ceiling, once the first tags are in
  let held: { tag: Tag; grip: Matter.Constraint } | null = null;
  let visible = true;
  let frame = 0;
  let last = 0;
  let owed = 0;
  const timers: number[] = [];

  const draw = () => {
    for (const { body, el, w, h } of tags) el.style.transform = `translate(${(body.position.x - w / 2).toFixed(1)}px, ${(body.position.y - h / 2).toFixed(1)}px) rotate(${body.angle.toFixed(4)}rad)`;
  };
  const tick = (now: number) => {
    owed += Math.min(50, now - (last || now));
    last = now;
    for (; owed >= STEP; owed -= STEP) Engine.update(engine, STEP);
    draw();
    frame = !visible || (!held && tags.every((t) => t.body.isSleeping)) ? 0 : requestAnimationFrame(tick);
  };
  const run = () => {
    if (frame || !visible) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    tags.forEach((t) => Sleeping.set(t.body, false));
    run();
  };

  const build = () => {
    Composite.remove(world, edges);
    const edge = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 1, slop: 0.01, ...surface });
    const side = height + 2400;
    edges = [
      edge(width / 2, height + WALL / 2, width * 3, WALL),
      edge(-WALL / 2, height / 2 - 600, WALL, side),
      edge(width + WALL / 2, height / 2 - 600, WALL, side),
      edge(width / 2, (closed ? 0 : -1400) - WALL / 2, width * 3, WALL),
    ];
    Composite.add(world, edges);
  };

  const resize = new ResizeObserver(() => {
    const [w, h] = [zone.clientWidth, zone.clientHeight];
    if (!w || (Math.abs(w - width) < 2 && Math.abs(h - height) < 2)) return;
    [width, height] = [w, h];
    build();
    for (const t of tags) Body.setPosition(t.body, { x: Math.min(Math.max(t.body.position.x, t.w / 2), w - t.w / 2), y: Math.min(t.body.position.y, h - t.h / 2) });
    wake();
  });

  const add = (label: string, tone: Tone, place: (w: number, h: number) => { x: number; y: number }, spoken: boolean) => {
    const el = document.createElement("span");
    el.className = "fall-tag";
    el.dataset.tone = tone;
    if (spoken) el.dataset.spoken = "";
    el.append(Object.assign(document.createElement("span"), { textContent: label }));
    zone.append(el);
    const [w, h] = [el.offsetWidth, el.offsetHeight];
    const { x, y } = place(w, h);
    const body = Bodies.rectangle(Math.min(Math.max(x, w / 2 + 2), width - w / 2 - 2), y, w, h, { chamfer: { radius: 12 }, ...BODY, ...surface });
    const tag = { body, el, w, h, spoken };
    tags.push(tag);
    Composite.add(world, body);
    return tag;
  };

  const retire = (tag: Tag) => {
    tags = tags.filter((t) => t !== tag);
    Composite.remove(world, tag.body);
    tag.el.dataset.gone = "";
    timers.push(window.setTimeout(() => tag.el.remove(), 500));
    wake(); // whatever lay on it has to fall
  };

  const grab = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(".fall-tag");
    const tag = tags.find((t) => t.el === el);
    if (!tag || held) return;
    if (e.pointerType === "mouse") e.preventDefault(); // no text selection
    tag.el.setPointerCapture(e.pointerId);
    const at = point(e);
    const [dx, dy] = [at.x - tag.body.position.x, at.y - tag.body.position.y];
    const [cos, sin] = [Math.cos(-tag.body.angle), Math.sin(-tag.body.angle)];
    const grip = Constraint.create({ pointA: at, bodyB: tag.body, pointB: { x: dx * cos - dy * sin, y: dx * sin + dy * cos }, stiffness: 0.12, damping: 0.08, length: 0 });
    held = { tag, grip };
    tag.el.dataset.held = "";
    Composite.add(world, grip);
    wake();
  };
  const point = (e: PointerEvent) => {
    const box = zone.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const drag = (e: PointerEvent) => {
    if (!held) return;
    held.grip.pointA = point(e);
    Sleeping.set(held.tag.body, false);
  };
  const release = () => {
    if (!held) return;
    Composite.remove(world, held.grip);
    delete held.tag.el.dataset.held;
    held = null;
    wake();
  };
  zone.addEventListener("pointerdown", grab);
  zone.addEventListener("pointermove", drag);
  zone.addEventListener("pointerup", release);
  zone.addEventListener("pointercancel", release);

  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) run();
  });

  const pull = (x: number, y: number) => {
    if (Math.abs(engine.gravity.x - x * GRAVITY) + Math.abs(engine.gravity.y - y * GRAVITY) < TILT_STEP * GRAVITY) return;
    engine.gravity.x = x * GRAVITY;
    engine.gravity.y = y * GRAVITY;
    wake();
  };
  const tilt = (e: DeviceOrientationEvent) => {
    if (e.beta === null || e.gamma === null) return;
    if (!Object.keys(surface).length) {
      surface = SLIPPERY;
      tags.forEach((t) => Object.assign(t.body, surface));
      build();
    }
    const [beta, gamma, turn] = [e.beta, e.gamma, screen.orientation?.angle ?? 0].map((deg) => (deg * Math.PI) / 180);
    const [x, y] = [Math.cos(beta) * Math.sin(gamma), Math.sin(beta)];
    // lying flat there is no down, so the tags keep a little weight
    const down = y * Math.cos(turn) - x * Math.sin(turn);
    pull(x * Math.cos(turn) + y * Math.sin(turn), Math.abs(down) < 0.2 ? 0.2 : down);
  };
  /** Safe to call again: on an iPhone the listener has to be added after the permission. */
  const followTilt = () => {
    window.removeEventListener("deviceorientation", tilt);
    window.addEventListener("deviceorientation", tilt);
  };

  [width, height] = [zone.clientWidth, zone.clientHeight];
  build();
  const letFall = (label: string, tone: Tone, i: number) => {
    const { body } = add(label, tone, (w) => ({ x: between(w / 2, width - w / 2), y: still ? -60 - i * 45 : -50 - between(0, 120) }), false);
    Body.setAngle(body, between(-0.7, 0.7));
    Body.setVelocity(body, { x: between(-1.2, 1.2), y: between(3, 6) });
    Body.setAngularVelocity(body, between(-0.04, 0.04));
    run();
  };
  const first: [string, Tone][] = [...skills.map((s): [string, Tone] => [s, "plain"]), [hint, "hint"]];
  if (still) {
    first.forEach(([label, tone], i) => letFall(label, tone, i));
    for (let i = 0; i < 1800; i++) Engine.update(engine, STEP);
    draw();
  } else first.forEach(([label, tone], i) => timers.push(window.setTimeout(() => letFall(label, tone, i), 300 + i * STAGGER_MS)));
  timers.push(
    window.setTimeout(() => {
      closed = true;
      build();
    }, 3000),
  );
  resize.observe(zone);
  watch.observe(zone);

  return {
    followTilt,
    /** A word leaves its place in the headline and shrinks into a tag on the way down. */
    drop(label: string, from: DOMRect, strong: boolean) {
      const box = zone.getBoundingClientRect();
      const { body, el, h } = add(label, strong ? "strong" : "plain", () => ({ x: from.left - box.left + from.width / 2, y: from.top - box.top + from.height / 2 }), true);
      el.style.setProperty("--from", (from.height / h).toFixed(2));
      Body.setVelocity(body, { x: between(-1.6, 1.6), y: between(-3, 0) });
      Body.setAngularVelocity(body, between(-0.06, 0.06));
      const spoken = tags.filter((t) => t.spoken);
      if (spoken.length > maxSpoken) retire(spoken.find((t) => t !== held?.tag)!);
      draw();
      run();
    },
    stop() {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      resize.disconnect();
      watch.disconnect();
      window.removeEventListener("deviceorientation", tilt);
      zone.removeEventListener("pointerdown", grab);
      zone.removeEventListener("pointermove", drag);
      zone.removeEventListener("pointerup", release);
      zone.removeEventListener("pointercancel", release);
      Composite.clear(world, false);
      Engine.clear(engine);
      zone.replaceChildren();
    },
  };
}
