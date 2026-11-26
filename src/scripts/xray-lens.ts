import { revealWithin } from './enhance';
import { measureXray } from './xray-measure';

/**
 * X-ray lens of the hero. The hero is rendered twice: the polished surface and,
 * stacked on top, a blueprint copy masked by a circle that follows the pointer.
 * Moving the pointer shows how the surface is built underneath.
 */

/** Share of the remaining distance covered each frame: smooth without lagging. */
const FOLLOW = 0.2;
/** Below this gap in pixels the lens snaps to its target and the loop stops. */
const SETTLE = 0.35;

interface Point {
  x: number;
  y: number;
}

function restRadius(stage: HTMLElement): number {
  return Math.round(Math.min(180, Math.max(96, stage.clientWidth * 0.11)));
}

/** Clones the surface into the x-ray layer: same boxes, without ids or behaviour. */
function buildBlueprint(surface: HTMLElement, layer: HTMLElement): void {
  const content = surface.firstElementChild?.cloneNode(true);
  if (!(content instanceof HTMLElement)) return;
  content.dataset.variant = 'xray';
  for (const element of [content, ...content.querySelectorAll<HTMLElement>('[id], [data-xray-toggle]')]) {
    element.removeAttribute('id');
    element.removeAttribute('data-xray-toggle');
  }
  layer.replaceChildren(content);
}

export function mountXrayLens(stage: HTMLElement): void {
  const surface = stage.querySelector<HTMLElement>('[data-xray-surface]');
  const layer = stage.querySelector<HTMLElement>('[data-xray-layer]');
  const ring = stage.querySelector<HTMLElement>('[data-xray-ring]');
  const readout = stage.querySelector<HTMLElement>('[data-xray-readout]');
  const toggle = surface?.querySelector<HTMLButtonElement>('[data-xray-toggle]');
  if (!surface || !layer || !ring || !readout || !toggle) return;

  // From here the lens works: its controls can appear, then the blueprint copies them.
  revealWithin(surface);
  buildBlueprint(surface, layer);

  const root = document.documentElement;
  const labels = stage.querySelectorAll<HTMLElement>('[data-xray-toggle-label]');
  const labelOn = stage.dataset.toggleOn ?? '';
  const labelOff = stage.dataset.toggleOff ?? '';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const target: Point = { x: 0, y: 0 };
  const current: Point = { x: 0, y: 0 };
  const pointer: Point = { x: 0, y: 0 };
  let radius = 0;
  let rest = restRadius(stage);
  let engaged = false;
  let touching = false;
  let pinned = false;
  let heroUnderHeader = true;
  let frame = 0;

  // The fixed header joins the blueprint only while the pinned x-ray sits under it.
  const syncHeader = (): void => {
    root.toggleAttribute('data-xray-header', pinned && heroUnderHeader);
  };
  new IntersectionObserver(
    ([entry]) => {
      heroUnderHeader = entry?.isIntersecting ?? false;
      syncHeader();
    },
    { rootMargin: '0px 0px -92% 0px' },
  ).observe(stage);

  const goalRadius = (): number => {
    if (pinned) return Math.hypot(stage.clientWidth, stage.clientHeight);
    return engaged ? rest : 0;
  };

  const render = (): void => {
    stage.style.setProperty('--lens-x', `${current.x}px`);
    stage.style.setProperty('--lens-y', `${current.y}px`);
    stage.style.setProperty('--lens-r', `${radius}px`);
    const ringShown = !pinned && radius > 1;
    ring.style.opacity = ringShown ? '1' : '0';
    ring.style.transform = `translate3d(${current.x - rest}px, ${current.y - rest}px, 0) scale(${radius / rest})`;
    readout.style.opacity = ringShown && engaged ? '1' : '0';
    readout.style.transform = `translate3d(${current.x + radius * 0.72}px, ${current.y + radius * 0.72}px, 0)`;
    readout.textContent = `x ${Math.round(current.x)}  y ${Math.round(current.y)}`;
  };

  const step = (): void => {
    frame = 0;
    const ease = reducedMotion.matches ? 1 : FOLLOW;
    const goal = goalRadius();
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    radius += (goal - radius) * ease;
    const settled =
      Math.abs(target.x - current.x) < SETTLE &&
      Math.abs(target.y - current.y) < SETTLE &&
      Math.abs(goal - radius) < SETTLE;
    if (settled) {
      current.x = target.x;
      current.y = target.y;
      radius = goal;
    }
    render();
    if (!settled) frame = requestAnimationFrame(step);
  };

  const schedule = (): void => {
    if (frame === 0) frame = requestAnimationFrame(step);
  };

  /** Aims at a viewport position; `jump` skips the glide when the lens appears. */
  const aim = (clientX: number, clientY: number, jump: boolean): void => {
    pointer.x = clientX;
    pointer.y = clientY;
    const box = stage.getBoundingClientRect();
    target.x = clientX - box.left;
    target.y = clientY - box.top;
    if (jump) {
      current.x = target.x;
      current.y = target.y;
    }
  };

  const setPinned = (value: boolean): void => {
    pinned = value;
    toggle.setAttribute('aria-pressed', String(value));
    labels.forEach((label) => {
      label.textContent = value ? labelOff : labelOn;
    });
    if (value) {
      // The reveal grows from the button, so it reads as the button's effect.
      const box = toggle.getBoundingClientRect();
      aim(box.left + box.width / 2, box.top + box.height / 2, radius < 1);
    }
    syncHeader();
    schedule();
  };

  stage.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    engaged = true;
    if (!pinned) aim(event.clientX, event.clientY, radius < 1);
    schedule();
  });

  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' && !touching) return;
    engaged = true;
    if (!pinned) aim(event.clientX, event.clientY, false);
    schedule();
  });

  stage.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    engaged = false;
    schedule();
  });

  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || pinned) return;
    touching = true;
    engaged = true;
    aim(event.clientX, event.clientY, radius < 1);
    schedule();
  });

  const release = (event: PointerEvent): void => {
    if (event.pointerType !== 'touch') return;
    touching = false;
    engaged = false;
    schedule();
  };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  // Scrolling moves the stage under a still pointer: keep the lens under it.
  window.addEventListener(
    'scroll',
    () => {
      if (!engaged || touching || pinned) return;
      aim(pointer.x, pointer.y, true);
      schedule();
    },
    { passive: true },
  );

  toggle.addEventListener('click', () => setPinned(!pinned));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && pinned) setPinned(false);
  });

  const remeasure = (): void => {
    rest = restRadius(stage);
    stage.style.setProperty('--lens-rest', `${rest}px`);
    measureXray(surface, layer);
    schedule();
  };
  // Boxes are watched one by one: a longer button label changes no container size.
  const resizes = new ResizeObserver(remeasure);
  resizes.observe(surface);
  surface.querySelectorAll('[data-box]').forEach((box) => resizes.observe(box));
  void document.fonts.ready.then(remeasure);
}
