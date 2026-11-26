import { reveal } from './enhance';

/**
 * Follows the layer under the middle of the viewport and how deep the visitor
 * has scrolled. Both are written on the root element; the header and the rail
 * style themselves from there, so this module never touches presentation.
 */
export function mountDepthTracker(): void {
  const root = document.documentElement;
  const sections = document.querySelectorAll<HTMLElement>('[data-layer]');
  const items = [...document.querySelectorAll<HTMLAnchorElement>('[data-rail-item]')];
  const currentIndex = document.querySelector<HTMLElement>('[data-current-index]');
  const currentName = document.querySelector<HTMLElement>('[data-current-name]');
  reveal(document.querySelector<HTMLElement>('[data-current-layer]'));

  const activate = (layer: string | undefined): void => {
    if (!layer || root.dataset.activeLayer === layer) return;
    root.dataset.activeLayer = layer;
    items.forEach((item, position) => {
      if (item.dataset.railItem !== layer) {
        item.removeAttribute('aria-current');
        return;
      }
      item.setAttribute('aria-current', 'location');
      if (currentIndex) currentIndex.textContent = String(position + 1).padStart(2, '0');
      if (currentName) currentName.textContent = item.dataset.layerName ?? '';
    });
  };

  // A zero-height band at mid-viewport: the section crossing it is the active layer.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          activate(entry.target.dataset.layer);
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  let pending = false;
  const measureDepth = (): void => {
    pending = false;
    const travel = root.scrollHeight - window.innerHeight;
    const depth = travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
    root.style.setProperty('--depth', depth.toFixed(4));
  };
  const requestDepth = (): void => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(measureDepth);
  };
  window.addEventListener('scroll', requestDepth, { passive: true });
  window.addEventListener('resize', requestDepth);
  measureDepth();
}
