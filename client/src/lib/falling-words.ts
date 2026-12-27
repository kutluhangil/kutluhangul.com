import Matter from "matter-js";

// Words as physical tags that cascade down the entire page like a terrace/Plinko board.
// Every visible UI block (`[data-solid]`) — devices, cards, service columns, headings, buttons,
// photo, circular globe, notes, contact panel, footer tiles and app names — is a solid obstacle,
// so words bounce, pile up, spill off edges and collect below without covering readable text.
// The sticky ProjectDeck card (`[data-solid-sticky]`) moves with scroll, launching or dropping
// resting words as the visitor scrolls up and down.
//
// Performance: 60Hz fixed step, lean solver iterations, aggressive sleeping, hardware-aware tag
// caps, zero DOM reads in the tick loop, and an adaptive frame-budget guard for older PCs.

const { Bodies, Body, Composite, Constraint, Engine, Events, Sleeping } = Matter;

const GRAVITY = 2.0;
const STEP = 1000 / 60;
const WALL = 220;
const SHELF_H = 20;
const STAGGER_MS = 55;
const TILT_STEP = 0.04;
const MAX_SPEED = 22; // prevents tunneling through thin buttons/cards at 60Hz

const BODY = {
  restitution: 0.16,
  friction: 0.38,
  frictionStatic: 0.58,
  frictionAir: 0.008,
  density: 0.006,
  sleepThreshold: 32,
  slop: 0.02,
};
/** On a tilted phone the tags slide realistically off edges and across terraces. */
const SLIPPERY = { friction: 0.05, frictionStatic: 0.08 };

type Tag = {
  body: Matter.Body;
  el: HTMLElement;
  w: number;
  h: number;
  spoken: boolean;
  settled: boolean;
  lx: number;
  ly: number;
  la: number;
};

type ObstacleRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  cx: number;
  cy: number;
  r?: number;
};

type Tone = "plain" | "strong" | "hint";
export type FallingWords = ReturnType<typeof startFallingWords>;

const between = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

/** Pick a smooth tag ceiling based on viewport and CPU cores so older PCs never lag. */
export function recommendedMaxTags(viewportWidth: number): number {
  if (viewportWidth < 700) return 90;
  const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
  if (cores <= 4) return 140;
  if (cores <= 8) return 190;
  return 250;
}

export type FallingWordsOptions = {
  skills: string[];
  hint: string;
  maxTags: number;
  still: boolean;
  /** Fallback shelf element if `.device` hasn't mounted yet. */
  shelfRef?: HTMLElement | null;
};

/** `still` lays everything out at once on the top terrace, for visitors who asked for less motion. */
export function startFallingWords(zone: HTMLElement, { skills, hint, maxTags, still, shelfRef }: FallingWordsOptions) {
  const engine = Engine.create({
    enableSleeping: true,
    positionIterations: 8,
    velocityIterations: 6,
    constraintIterations: 3,
  });
  engine.gravity.y = GRAVITY;
  const world = engine.world;

  // Clamp maximum velocity each step so fast-falling tags can never tunnel through a thin card or pill.
  // Also gently nudge tags falling straight down the outer left/right margins back inward when they
  // enter open horizontal air above a terrace, so words cascade across Services, ProjectDeck, About/Globe,
  // Notes, Contact and Footer instead of dropping untouched down the outer margins.
  Events.on(engine, "beforeUpdate", () => {
    const edgeBand = Math.max(48, Math.min(130, (width - 1160) * 0.65));
    for (const t of tags) {
      if (t.body.isSleeping || (held && held.tag === t)) continue;
      let { x, y } = t.body.velocity;
      if (width >= 760 && y > 3.5 && t.body.position.y > heroFloorY + 120) {
        const px = t.body.position.x;
        const py = t.body.position.y;
        const nearLeft = px < edgeBand;
        const nearRight = px > width - edgeBand;
        if (nearLeft || nearRight) {
          // Only drift inward when no solid obstacle sits right beside this y (prevents wedging).
          let clear = true;
          for (const r of obstacleRects) {
            if (py + t.h * 0.6 > r.top && py - t.h * 0.6 < r.bottom) {
              if ((nearLeft && r.left < edgeBand + 80) || (nearRight && r.right > width - edgeBand - 80)) {
                clear = false;
                break;
              }
            }
          }
          if (clear) x += nearLeft ? 0.38 : -0.38;
        }
      }
      const spd2 = x * x + y * y;
      if (spd2 > MAX_SPEED * MAX_SPEED) {
        const s = MAX_SPEED / Math.sqrt(spd2);
        x *= s;
        y *= s;
      }
      if (x !== t.body.velocity.x || y !== t.body.velocity.y) {
        Body.setVelocity(t.body, { x, y });
      }
    }
  });

  let tags: Tag[] = [];
  let walls: Matter.Body[] = [];
  let obstacles: Matter.Body[] = [];
  let obstacleRects: ObstacleRect[] = [];
  let stickyBody: Matter.Body | null = null;
  let stickyRect: ObstacleRect | null = null;
  let width = 0;
  let height = 0;
  let heroFloorY = 460;
  let heroSpanLeft = 100;
  let heroSpanRight = 800;
  let surface: Partial<Matter.IChamferableBodyDefinition> = {};
  let closed = false;
  let held: { tag: Tag; grip: Matter.Constraint } | null = null;
  let active = !document.hidden;
  let frame = 0;
  let last = 0;
  let owed = 0;
  let avgStepMs = 1.5;
  let skipToggle = false;
  let rebuildTimer = 0;
  let scrollRaf = 0;
  const timers: number[] = [];

  const drawTag = (t: Tag, force = false) => {
    const x = t.body.position.x - t.w / 2;
    const y = t.body.position.y - t.h / 2;
    const a = t.body.angle;
    if (!force && Math.abs(x - t.lx) < 0.25 && Math.abs(y - t.ly) < 0.25 && Math.abs(a - t.la) < 0.0025) return;
    t.lx = x;
    t.ly = y;
    t.la = a;
    t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${a.toFixed(4)}rad)`;
  };

  const draw = (forceAll = false) => {
    for (const t of tags) {
      if (forceAll || !t.body.isSleeping || !t.settled) {
        drawTag(t, forceAll);
        t.settled = t.body.isSleeping;
      }
    }
  };

  /** Ensure no tag is ever left trapped inside a solid obstacle (keeps all text 100% readable). */
  const ejectOverlaps = (rects: ObstacleRect[]) => {
    for (const t of tags) {
      if (held && held.tag === t) continue;
      let px = t.body.position.x;
      let py = t.body.position.y;
      let moved = false;
      for (const r of rects) {
        if (r.r) {
          const dx = px - r.cx;
          const dy = py - r.cy;
          const minD = r.r + Math.min(t.w, t.h) * 0.45;
          const d2 = dx * dx + dy * dy;
          if (d2 < minD * minD) {
            const d = Math.sqrt(d2) || 1;
            px = r.cx + (dx / d) * (minD + 2);
            py = r.cy + (dy / d) * (minD + 2);
            moved = true;
          }
          continue;
        }
        const halfW = t.w * 0.4;
        const halfH = t.h * 0.4;
        if (px + halfW > r.left && px - halfW < r.right && py + halfH > r.top && py - halfH < r.bottom) {
          const toTop = py - (r.top - halfH - 3);
          const toLeft = px - (r.left - halfW - 3);
          const toRight = r.right + halfW + 3 - px;
          const toBottom = r.bottom + halfH + 3 - py;
          // Prefer pushing upward or sideways so words never drop into text below.
          if (toTop <= toLeft && toTop <= toRight && toTop <= toBottom + 24 && r.top - halfH - 3 > 12) {
            py = r.top - halfH - 3;
          } else if (toLeft <= toRight && r.left - halfW - 3 > 4) {
            px = r.left - halfW - 3;
          } else if (r.right + halfW + 3 < width - 4) {
            px = r.right + halfW + 3;
          } else {
            py = Math.max(12, r.top - halfH - 3);
          }
          moved = true;
        }
      }
      if (moved) {
        px = clamp(px, t.w / 2 + 2, Math.max(t.w / 2 + 2, width - t.w / 2 - 2));
        py = clamp(py, t.h / 2 + 2, Math.max(t.h / 2 + 2, height - t.h / 2 - 2));
        Body.setPosition(t.body, { x: px, y: py });
        Sleeping.set(t.body, false);
        t.settled = false;
      }
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(64, now - (last || now));
    last = now;

    // Self-protecting frame budget: only halve cadence if physics itself threatens 60fps (>14ms/step).
    if (avgStepMs > 14 && (skipToggle = !skipToggle)) {
      frame = active ? requestAnimationFrame(tick) : 0;
      return;
    }

    const t0 = performance.now();
    owed += dt;
    let steps = 0;
    while (owed >= STEP && steps < 3) {
      Engine.update(engine, STEP);
      owed -= STEP;
      steps++;
    }
    if (owed > STEP) owed = 0;
    draw();
    const cost = performance.now() - t0;
    avgStepMs = avgStepMs * 0.88 + cost * 0.12;

    frame = !active || (!held && tags.every((t) => t.body.isSleeping)) ? 0 : requestAnimationFrame(tick);
  };

  const run = () => {
    if (frame || !active) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    for (const t of tags) {
      Sleeping.set(t.body, false);
      t.settled = false;
    }
    run();
  };

  const wakeNear = (minY: number, maxY: number) => {
    let any = false;
    for (const t of tags) {
      if (t.body.position.y >= minY && t.body.position.y <= maxY) {
        Sleeping.set(t.body, false);
        t.settled = false;
        any = true;
      }
    }
    if (any) run();
  };

  const buildWalls = () => {
    Composite.remove(world, walls);
    const opts = { isStatic: true, friction: 0.24, restitution: 0.25, slop: 0.02, ...surface };
    const side = height + 2400;
    walls = [
      Bodies.rectangle(width / 2, height + WALL / 2, width * 3, WALL, opts),
      Bodies.rectangle(-WALL / 2, height / 2 - 600, WALL, side, opts),
      Bodies.rectangle(width + WALL / 2, height / 2 - 600, WALL, side, opts),
      Bodies.rectangle(width / 2, (closed ? 0 : -1400) - WALL / 2, width * 3, WALL, opts),
    ];
    Composite.add(world, walls);
  };

  /** Measure every visible `[data-solid]` element on the page and turn it into a real static collider. */
  const buildObstacles = () => {
    Composite.remove(world, obstacles);
    obstacles = [];
    obstacleRects = [];

    const zoneBox = zone.getBoundingClientRect();
    const opts = { isStatic: true, friction: 0.24, restitution: 0.22, slop: 0.02, ...surface };
    const narrow = width < 700;
    let foundDevice = false;

    const nodes = document.querySelectorAll<HTMLElement>("[data-solid]");
    nodes.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 12) return;
      const shape = el.dataset.solid;
      let left = r.left - zoneBox.left;
      let right = r.right - zoneBox.left;
      const top = r.top - zoneBox.top;
      const bottom = r.bottom - zoneBox.top;
      if (bottom < 0 || top > height + 40) return;

      if (el.classList.contains("device")) {
        if (!foundDevice) {
          foundDevice = true;
          heroFloorY = Math.round(top);
          heroSpanLeft = left;
          heroSpanRight = right;
        } else {
          heroFloorY = Math.min(heroFloorY, Math.round(top));
          heroSpanLeft = Math.min(heroSpanLeft, left);
          heroSpanRight = Math.max(heroSpanRight, right);
        }
      }

      if (shape === "circle") {
        const rad = Math.min(r.width, r.height) * 0.46;
        const cx = (left + right) / 2;
        const cy = (top + bottom) / 2;
        obstacles.push(Bodies.circle(cx, cy, rad, opts, 20));
        obstacleRects.push({ left: cx - rad, right: cx + rad, top: cy - rad, bottom: cy + rad, cx, cy, r: rad });
        return;
      }

      // On narrow mobile screens, trim only the outer border padding of full-width cards so 26px tags can tip off and tumble down the sides.
      if (narrow) {
        const minSide = 32;
        if (left < minSide && right > width - minSide && right - left > 180) {
          const inset = Math.min(16, Math.max(0, minSide - Math.min(left, width - right)));
          left += inset;
          right -= inset;
        }
      }

      const w = right - left;
      const h = bottom - top;
      const cx = (left + right) / 2;
      const cy = (top + bottom) / 2;
      const radius = shape === "pill" ? Math.min(h / 2, 22) : Math.min(14, h / 3, w / 4);
      obstacles.push(Bodies.rectangle(cx, cy, w, h, { chamfer: { radius }, ...opts }));
      obstacleRects.push({ left, right, top, bottom, cx, cy });
    });

    // Fallback shelf if AppsShowcase devices haven't measured yet on initial paint.
    if (!foundDevice) {
      const box = shelfRef?.getBoundingClientRect();
      heroFloorY = box ? Math.max(240, Math.round(box.bottom - zoneBox.top)) : 460;
      const sw = narrow ? Math.max(150, width - 130) : Math.max(360, Math.min(640, Math.round(width * 0.5)));
      heroSpanLeft = (width - sw) / 2;
      heroSpanRight = (width + sw) / 2;
      obstacles.push(Bodies.rectangle(width / 2, heroFloorY + SHELF_H / 2, sw, SHELF_H, { chamfer: { radius: 10 }, ...opts }));
      obstacleRects.push({ left: heroSpanLeft, right: heroSpanRight, top: heroFloorY, bottom: heroFloorY + SHELF_H, cx: width / 2, cy: heroFloorY + SHELF_H / 2 });
    }

    Composite.add(world, obstacles);
    syncStickyCard(true);
    ejectOverlaps(stickyRect ? [...obstacleRects, stickyRect] : obstacleRects);
  };

  /** Measure and sync the sticky ProjectDeck card so scrolling shakes, lifts or drops words resting on it. */
  const syncStickyCard = (rebuild = false) => {
    const host = document.querySelector<HTMLElement>("[data-solid-sticky]");
    if (!host) {
      if (stickyBody) {
        Composite.remove(world, stickyBody);
        stickyBody = null;
        stickyRect = null;
      }
      return;
    }

    // Pick the topmost visible card inside the sticky deck.
    const cards = host.querySelectorAll<HTMLElement>("article");
    let target: HTMLElement | null = null;
    for (const c of cards) {
      if (c.style.display !== "none") target = c;
    }
    const cardBox = (target?.firstElementChild as HTMLElement | null)?.getBoundingClientRect();
    if (!cardBox || cardBox.width < 40 || cardBox.height < 40) return;

    const zoneBox = zone.getBoundingClientRect();
    const left = cardBox.left - zoneBox.left;
    const right = cardBox.right - zoneBox.left;
    const top = cardBox.top - zoneBox.top;
    const bottom = cardBox.bottom - zoneBox.top;
    const w = right - left;
    const h = bottom - top;
    const cx = (left + right) / 2;
    const cy = (top + bottom) / 2;
    const prev = stickyRect;

    const sizeChanged = !stickyBody || !prev || Math.abs(prev.right - prev.left - w) > 8 || Math.abs(prev.bottom - prev.top - h) > 8;
    if (rebuild || sizeChanged) {
      if (stickyBody) Composite.remove(world, stickyBody);
      stickyBody = Bodies.rectangle(cx, cy, w, h, {
        isStatic: true,
        friction: 0.3,
        restitution: 0.18,
        slop: 0.02,
        chamfer: { radius: 18 },
        ...surface,
      });
      Composite.add(world, stickyBody);
      stickyRect = { left, right, top, bottom, cx, cy };
      return;
    }

    if (!stickyBody || !prev) return;
    const dy = cy - prev.cy;
    const dx = cx - prev.cx;
    if (Math.abs(dy) < 0.5 && Math.abs(dx) < 0.5) return;

    Body.setPosition(stickyBody, { x: cx, y: cy });
    stickyRect = { left, right, top, bottom, cx, cy };

    // Interact with tags resting on or around the moving card!
    let woke = false;
    for (const t of tags) {
      if (held && held.tag === t) continue;
      const bx = t.body.position.x;
      const by = t.body.position.y;
      const inBandX = bx + t.w * 0.5 > left - 24 && bx - t.w * 0.5 < right + 24;
      const nearTop = by >= Math.min(prev.top, top) - 180 && by <= Math.max(prev.top, top) + 48;
      const inside = bx + t.w * 0.4 > left && bx - t.w * 0.4 < right && by + t.h * 0.4 > top && by - t.h * 0.4 < bottom;

      if (inside) {
        // Fast scroll caught a tag: pop it cleanly onto the top edge or side margin so it's never trapped behind the card.
        const sideLeft = bx - left;
        const sideRight = right - bx;
        if (Math.min(sideLeft, sideRight) < 60 && left > t.w / 2 + 8 && width - right > t.w / 2 + 8) {
          Body.setPosition(t.body, { x: sideLeft < sideRight ? left - t.w / 2 - 4 : right + t.w / 2 + 4, y: by });
        } else {
          Body.setPosition(t.body, { x: bx, y: Math.max(t.h / 2 + 4, top - t.h / 2 - 4) });
        }
        Body.setVelocity(t.body, { x: between(-2.2, 2.2), y: clamp(dy * 0.14, -8, 1.5) });
        Sleeping.set(t.body, false);
        t.settled = false;
        woke = true;
      } else if (inBandX && nearTop) {
        if (dy < -1) {
          // Scrolling UP: the rising card gently hops resting words and nudges them sideways toward the edges.
          Body.setVelocity(t.body, {
            x: t.body.velocity.x + between(-1.4, 1.4),
            y: Math.min(t.body.velocity.y, clamp(dy * 0.12, -7.5, -1.6)),
          });
        }
        Sleeping.set(t.body, false);
        t.settled = false;
        woke = true;
      }
    }
    if (woke) run();
    else wakeNear(Math.min(prev.top, top) - 120, Math.max(prev.bottom, bottom) + 60);
  };

  const scheduleRebuild = (delay = 140) => {
    clearTimeout(rebuildTimer);
    rebuildTimer = window.setTimeout(() => {
      const [w, h] = [zone.clientWidth, zone.clientHeight];
      if (!w || !h) return;
      [width, height] = [w, h];
      buildWalls();
      buildObstacles();
      for (const t of tags) {
        const x = clamp(t.body.position.x, t.w / 2 + 2, Math.max(t.w / 2 + 2, w - t.w / 2 - 2));
        const y = clamp(t.body.position.y, t.h / 2 + 2, Math.max(t.h / 2 + 2, h - t.h / 2 - 2));
        if (x !== t.body.position.x || y !== t.body.position.y) Body.setPosition(t.body, { x, y });
      }
      wake();
    }, delay);
  };

  const resize = new ResizeObserver(() => scheduleRebuild(120));

  // Detect dynamically mounted solid sections (ActivitySkyline, LinkedIn widget, App devices).
  const mut = new MutationObserver(() => scheduleRebuild(220));
  const mainEl = document.getElementById("main");
  if (mainEl) mut.observe(mainEl, { childList: true, subtree: true });

  let lastScrollY = window.scrollY;
  const onScroll = () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const sy = window.scrollY;
      const sdy = sy - lastScrollY;
      lastScrollY = sy;
      syncStickyCard(false);
      // Zero-reflow scroll inertia: zone starts at document top (y = 0), so window.scrollY is exact.
      if (Math.abs(sdy) > 36 && tags.length > 0) {
        const viewTop = sy;
        const viewBot = sy + window.innerHeight;
        let woke = false;
        for (const t of tags) {
          if (held && held.tag === t) continue;
          const by = t.body.position.y;
          if (by >= viewTop - 60 && by <= viewBot + 60) {
            const kickY = clamp(-sdy * 0.03, -3.2, 2.2);
            const kickX = between(-0.85, 0.85);
            Body.setVelocity(t.body, { x: t.body.velocity.x + kickX, y: t.body.velocity.y + kickY });
            Sleeping.set(t.body, false);
            t.settled = false;
            woke = true;
          }
        }
        if (woke) run();
      }
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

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
      clamp(x, w / 2 + 2, Math.max(w / 2 + 2, width - w / 2 - 2)),
      y,
      w,
      h,
      { chamfer: { radius: 10 }, ...BODY, ...surface },
    );
    const tag: Tag = { body, el, w, h, spoken, settled: false, lx: NaN, ly: NaN, la: NaN };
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
      for (const t of tags) Object.assign(t.body, surface);
      for (const b of walls) Object.assign(b, surface);
      for (const b of obstacles) Object.assign(b, surface);
      if (stickyBody) Object.assign(stickyBody, surface);
    }
    const [beta, gamma, turn] = [e.beta, e.gamma, screen.orientation?.angle ?? 0].map((deg) => (deg * Math.PI) / 180);
    const [x, y] = [Math.cos(beta) * Math.sin(gamma), Math.sin(beta)];
    const down = y * Math.cos(turn) - x * Math.sin(turn);
    pull(x * Math.cos(turn) + y * Math.sin(turn), Math.abs(down) < 0.25 ? 0.25 : down);
  };

  const followTilt = () => {
    window.removeEventListener("deviceorientation", tilt);
    window.addEventListener("deviceorientation", tilt);
  };

  [width, height] = [zone.clientWidth, zone.clientHeight];
  buildWalls();
  buildObstacles();

  const letFall = (label: string, tone: Tone, i: number) => {
    const { body } = add(
      label,
      tone,
      (w) => {
        // Spread skills across the top device terrace (including close to its edges so cascades start early).
        const lo = Math.max(w / 2 + 8, heroSpanLeft + w / 2 + 4);
        const hi = Math.min(width - w / 2 - 8, heroSpanRight - w / 2 - 4);
        const x = hi > lo ? between(lo, hi) : width / 2;
        const y = still ? heroFloorY - 90 - i * 36 : Math.max(12, heroFloorY - 240) - between(0, 90);
        return { x, y };
      },
      false,
    );
    Body.setAngle(body, between(-0.45, 0.45));
    Body.setVelocity(body, { x: between(-1.4, 1.4), y: between(2.5, 5) });
    Body.setAngularVelocity(body, between(-0.03, 0.03));
    run();
  };

  const first: [string, Tone][] = [...skills.map((s): [string, Tone] => [s, "plain"]), [hint, "hint"]];
  if (still) {
    first.forEach(([label, tone], i) => letFall(label, tone, i));
    for (let i = 0; i < 900; i++) Engine.update(engine, STEP);
    draw(true);
  } else {
    first.forEach(([label, tone], i) => timers.push(window.setTimeout(() => letFall(label, tone, i), 300 + i * STAGGER_MS)));
  }

  timers.push(
    window.setTimeout(() => {
      closed = true;
      buildWalls();
      buildObstacles();
    }, 2600),
  );

  resize.observe(zone);
  if (shelfRef) resize.observe(shelfRef);

  return {
    followTilt,
    /** A word leaves the headline, bounces on the devices, spills onto lower terraces and eventually reaches the footer basin. */
    drop(label: string, from: DOMRect, strong: boolean) {
      // If a slow PC is already above its frame budget, pause adding more tags until things settle.
      if (avgStepMs > 10 && tags.length > 50) return;
      const box = zone.getBoundingClientRect();
      const { body, el, h } = add(
        label,
        strong ? "strong" : "plain",
        () => ({ x: from.left - box.left + from.width / 2, y: from.top - box.top + from.height / 2 }),
        true,
      );
      el.style.setProperty("--from", (from.height / h).toFixed(2));
      // Give words a lively lateral scatter so they bounce across the devices and cascade onto every section below.
      const pushSide = (Math.random() < 0.5 ? -1 : 1) * between(3.6, 8.8);
      Body.setVelocity(body, { x: pushSide, y: between(-3.8, 0.4) });
      Body.setAngularVelocity(body, between(-0.1, 0.1));
      if (tags.length > maxTags) {
        const victim = tags.find((t) => t.spoken && t !== held?.tag);
        if (victim) retire(victim);
      }
      drawTag(tags[tags.length - 1], true);
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollRaf);
      clearTimeout(rebuildTimer);
      timers.forEach(clearTimeout);
      resize.disconnect();
      mut.disconnect();
      window.removeEventListener("scroll", onScroll);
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
