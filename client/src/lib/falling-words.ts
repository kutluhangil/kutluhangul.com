import Matter from "matter-js";

// Words as physical tags that land on the hero shelf above the app preview, accumulate over time,
// spill off the shelf's left and right edges, and tumble all the way down to the footer floor.
// Left open long enough they stack upward from the footer. On phones, tilting steers gravity.

const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = Matter;

const GRAVITY = 2.1;
const STEP = 1000 / 120;
const WALL = 220;
const SHELF_H = 20;
const STAGGER_MS = 55;
const TILT_STEP = 0.04;
const BODY = {
  restitution: 0.14,
  friction: 0.42,
  frictionStatic: 0.65,
  frictionAir: 0.008,
  density: 0.006,
  sleepThreshold: 45,
  slop: 0.01,
};
/** On a tilted phone the tags slide realistically off the shelf and across the page. */
const SLIPPERY = { friction: 0.05, frictionStatic: 0.08 };

type Tag = {
  body: Matter.Body;
  el: HTMLElement;
  w: number;
  h: number;
  spoken: boolean;
  settled: boolean;
};
type Tone = "plain" | "strong" | "hint";
export type FallingWords = ReturnType<typeof startFallingWords>;

const between = (a: number, b: number) => a + Math.random() * (b - a);

export type FallingWordsOptions = {
  skills: string[];
  hint: string;
  /** Maximum simultaneous tags before the oldest buried spoken tag is recycled (keeps long sessions smooth). */
  maxTags: number;
  still: boolean;
  /** Element whose bottom edge defines the hero shelf (typically `.hero-copy`). */
  shelfRef?: HTMLElement | null;
};

/** `still` lays everything out at once on the shelf, for visitors who asked for less motion. */
export function startFallingWords(zone: HTMLElement, { skills, hint, maxTags, still, shelfRef }: FallingWordsOptions) {
  const engine = Engine.create({
    enableSleeping: true,
    positionIterations: 18,
    velocityIterations: 12,
    constraintIterations: 4,
  });
  engine.gravity.y = GRAVITY;
  const world = engine.world;

  let tags: Tag[] = [];
  let edges: Matter.Body[] = [];
  let width = 0;
  let height = 0;
  let shelfY = 460;
  let shelfW = 680;
  let surface: Partial<Matter.IChamferableBodyDefinition> = {};
  let closed = false; // the top ceiling, once the first skills are in
  let held: { tag: Tag; grip: Matter.Constraint } | null = null;
  let active = !document.hidden;
  let frame = 0;
  let last = 0;
  let owed = 0;
  const timers: number[] = [];

  const measureShelf = () => {
    const zoneBox = zone.getBoundingClientRect();
    if (shelfRef) {
      const box = shelfRef.getBoundingClientRect();
      shelfY = Math.max(240, Math.round(box.bottom - zoneBox.top));
    } else {
      shelfY = Math.min(520, Math.round(height * 0.45));
    }
    // Narrower than the page so overflowing words naturally tip over both edges and drop to the footer.
    if (width < 700) {
      shelfW = Math.max(150, Math.min(width - 130, Math.round(width * 0.56)));
    } else {
      shelfW = Math.max(320, Math.min(540, Math.round(width * 0.42)));
    }
  };

  const drawTag = (t: Tag) => {
    t.el.style.transform = `translate(${(t.body.position.x - t.w / 2).toFixed(1)}px, ${(t.body.position.y - t.h / 2).toFixed(1)}px) rotate(${t.body.angle.toFixed(4)}rad)`;
  };

  const draw = (forceAll = false) => {
    for (const t of tags) {
      if (forceAll || !t.body.isSleeping || !t.settled) {
        drawTag(t);
        t.settled = t.body.isSleeping;
      }
    }
  };

  const tick = (now: number) => {
    owed += Math.min(50, now - (last || now));
    last = now;
    // Keep 60fps smooth as hundreds of tags accumulate toward the top of the screen.
    const heavy = tags.length > 90;
    engine.positionIterations = heavy ? 10 : 18;
    engine.velocityIterations = heavy ? 8 : 12;
    for (; owed >= STEP; owed -= STEP) Engine.update(engine, STEP);
    draw();
    frame = !active || (!held && tags.every((t) => t.body.isSleeping)) ? 0 : requestAnimationFrame(tick);
  };

  const run = () => {
    if (frame || !active) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    tags.forEach((t) => {
      Sleeping.set(t.body, false);
      t.settled = false;
    });
    run();
  };

  const build = () => {
    Composite.remove(world, edges);
    const wallOpts = { isStatic: true, friction: 0.45, slop: 0.01, ...surface };
    const edge = (x: number, y: number, w: number, h: number, extra?: Matter.IChamferableBodyDefinition) =>
      Bodies.rectangle(x, y, w, h, { ...wallOpts, ...extra });
    const side = height + 2400;
    edges = [
      // Footer floor at the very bottom of the page
      edge(width / 2, height + WALL / 2, width * 3, WALL),
      // Left and right full-page walls
      edge(-WALL / 2, height / 2 - 600, WALL, side),
      edge(width + WALL / 2, height / 2 - 600, WALL, side),
      // Ceiling above the page (closes after initial drop)
      edge(width / 2, (closed ? 0 : -1400) - WALL / 2, width * 3, WALL),
      // Finite hero shelf above the app preview; chamfered ends let overflowing words tip off realistically
      edge(width / 2, shelfY + SHELF_H / 2, shelfW, SHELF_H, { chamfer: { radius: 10 } }),
    ];
    Composite.add(world, edges);
  };

  const syncGeometry = () => {
    const [w, h] = [zone.clientWidth, zone.clientHeight];
    if (!w || !h) return;
    const prevY = shelfY;
    const prevW = shelfW;
    const resized = Math.abs(w - width) >= 2 || Math.abs(h - height) >= 2;
    [width, height] = [w, h];
    measureShelf();
    if (!resized && Math.abs(shelfY - prevY) < 2 && Math.abs(shelfW - prevW) < 2) return;
    build();
    for (const t of tags) {
      const x = Math.min(Math.max(t.body.position.x, t.w / 2 + 2), w - t.w / 2 - 2);
      const y = Math.min(t.body.position.y, h - t.h / 2 - 2);
      if (x !== t.body.position.x || y !== t.body.position.y) Body.setPosition(t.body, { x, y });
    }
    wake();
  };

  const resize = new ResizeObserver(syncGeometry);

  const add = (label: string, tone: Tone, place: (w: number, h: number) => { x: number; y: number }, spoken: boolean) => {
    const el = document.createElement("span");
    el.className = "fall-tag";
    el.dataset.tone = tone;
    if (spoken) el.dataset.spoken = "";
    el.append(Object.assign(document.createElement("span"), { textContent: label }));
    zone.append(el);
    const [w, h] = [el.offsetWidth, el.offsetHeight];
    const { x, y } = place(w, h);
    const body = Bodies.rectangle(
      Math.min(Math.max(x, w / 2 + 2), Math.max(w / 2 + 2, width - w / 2 - 2)),
      y,
      w,
      h,
      { chamfer: { radius: 12 }, ...BODY, ...surface },
    );
    const tag: Tag = { body, el, w, h, spoken, settled: false };
    tags.push(tag);
    Composite.add(world, body);
    return tag;
  };

  const retire = (tag: Tag) => {
    tags = tags.filter((t) => t !== tag);
    Composite.remove(world, tag.body);
    tag.el.dataset.gone = "";
    timers.push(window.setTimeout(() => tag.el.remove(), 450));
    wake();
  };

  const point = (e: PointerEvent) => {
    const box = zone.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const grab = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(".fall-tag");
    const tag = tags.find((t) => t.el === el);
    if (!tag || held) return;
    if (e.pointerType === "mouse") e.preventDefault();
    try {
      tag.el.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic pointer events in tests may not carry a capturable pointerId.
    }
    const at = point(e);
    const [dx, dy] = [at.x - tag.body.position.x, at.y - tag.body.position.y];
    const [cos, sin] = [Math.cos(-tag.body.angle), Math.sin(-tag.body.angle)];
    const grip = Constraint.create({
      pointA: at,
      bodyB: tag.body,
      pointB: { x: dx * cos - dy * sin, y: dx * sin + dy * cos },
      stiffness: 0.14,
      damping: 0.08,
      length: 0,
    });
    held = { tag, grip };
    tag.el.dataset.held = "";
    Composite.add(world, grip);
    wake();
  };

  const drag = (e: PointerEvent) => {
    if (!held) return;
    held.grip.pointA = point(e);
    Sleeping.set(held.tag.body, false);
    held.tag.settled = false;
  };

  const release = () => {
    if (!held) return;
    Composite.remove(world, held.grip);
    delete held.tag.el.dataset.held;
    held = null;
    wake();
  };

  zone.addEventListener("pointerdown", grab);
  window.addEventListener("pointermove", drag);
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  const onVisibility = () => {
    active = !document.hidden;
    if (active) run();
  };
  document.addEventListener("visibilitychange", onVisibility);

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
    const down = y * Math.cos(turn) - x * Math.sin(turn);
    // Keep downward pull so tilted tags cascade naturally off the shelf and slide across the footer.
    pull(x * Math.cos(turn) + y * Math.sin(turn), Math.abs(down) < 0.25 ? 0.25 : down);
  };

  const followTilt = () => {
    window.removeEventListener("deviceorientation", tilt);
    window.addEventListener("deviceorientation", tilt);
  };

  [width, height] = [zone.clientWidth, zone.clientHeight];
  measureShelf();
  build();

  const shelfLeft = () => (width - shelfW) / 2;
  const shelfRight = () => (width + shelfW) / 2;

  const letFall = (label: string, tone: Tone, i: number) => {
    const { body } = add(
      label,
      tone,
      (w) => {
        const lo = Math.max(w / 2 + 4, shelfLeft() + w / 2 + 6);
        const hi = Math.min(width - w / 2 - 4, shelfRight() - w / 2 - 6);
        const x = hi > lo ? between(lo, hi) : width / 2;
        const y = still ? shelfY - 90 - i * 38 : Math.max(12, shelfY - 260) - between(0, 90);
        return { x, y };
      },
      false,
    );
    Body.setAngle(body, between(-0.45, 0.45));
    Body.setVelocity(body, { x: between(-0.9, 0.9), y: between(2.5, 5) });
    Body.setAngularVelocity(body, between(-0.03, 0.03));
    run();
  };

  const first: [string, Tone][] = [...skills.map((s): [string, Tone] => [s, "plain"]), [hint, "hint"]];
  if (still) {
    first.forEach(([label, tone], i) => letFall(label, tone, i));
    for (let i = 0; i < 1600; i++) Engine.update(engine, STEP);
    draw(true);
  } else {
    first.forEach(([label, tone], i) => timers.push(window.setTimeout(() => letFall(label, tone, i), 300 + i * STAGGER_MS)));
  }

  timers.push(
    window.setTimeout(() => {
      closed = true;
      build();
    }, 2800),
  );

  resize.observe(zone);
  if (shelfRef) resize.observe(shelfRef);

  return {
    followTilt,
    /** A word leaves its place in the headline, lands on the shelf, and eventually overflows down to the footer. */
    drop(label: string, from: DOMRect, strong: boolean) {
      const box = zone.getBoundingClientRect();
      const { body, el, h } = add(
        label,
        strong ? "strong" : "plain",
        () => ({ x: from.left - box.left + from.width / 2, y: from.top - box.top + from.height / 2 }),
        true,
      );
      el.style.setProperty("--from", (from.height / h).toFixed(2));
      Body.setVelocity(body, { x: between(-2.2, 2.2), y: between(-2.8, 0.2) });
      Body.setAngularVelocity(body, between(-0.07, 0.07));
      // Only recycle once the page is packed with hundreds of tags, keeping long-running tabs silky-smooth.
      if (tags.length > maxTags) {
        const victim = tags.find((t) => t.spoken && t !== held?.tag);
        if (victim) retire(victim);
      }
      drawTag(tags[tags.length - 1]);
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      resize.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("deviceorientation", tilt);
      zone.removeEventListener("pointerdown", grab);
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      Composite.clear(world, false);
      Engine.clear(engine);
      zone.replaceChildren();
    },
  };
}
