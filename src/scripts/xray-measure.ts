/**
 * Fills the blueprint copy of the hero with measurements taken on the surface:
 * element boxes, type metrics and computed styles. Nothing is hard-coded, so
 * the x-ray stays true whenever the design changes.
 */

export const INSPECTED_PROPERTIES = [
  'font-family',
  'font-size',
  'font-weight',
  'letter-spacing',
  'line-height',
  'color',
] as const;

type InspectedProperty = (typeof INSPECTED_PROPERTIES)[number];

export function measureXray(surface: HTMLElement, layer: HTMLElement): void {
  labelBoxes(surface, layer);
  placeTypeGuides(surface, layer);
  fillInspector(surface, layer);
}

function labelBoxes(surface: HTMLElement, layer: HTMLElement): void {
  for (const box of surface.querySelectorAll<HTMLElement>('[data-box]')) {
    const key = box.dataset.box;
    if (!key) continue;
    const twin = layer.querySelector<HTMLElement>(`[data-box="${CSS.escape(key)}"]`);
    if (!twin) continue;
    const { width, height } = box.getBoundingClientRect();
    twin.dataset.boxSize = `${Math.round(width)} × ${Math.round(height)}`;
  }
}

/** Positions the cap-height, x-height and baseline guides from the font's metrics. */
function placeTypeGuides(surface: HTMLElement, layer: HTMLElement): void {
  const name = surface.querySelector<HTMLElement>('[data-name]');
  const line = name?.querySelector<HTMLElement>('[data-line]');
  const twin = layer.querySelector<HTMLElement>('[data-name]');
  const context = document.createElement('canvas').getContext('2d');
  if (!name || !line || !twin || !context) return;

  const style = getComputedStyle(name);
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const capital = context.measureText('H');
  const lower = context.measureText('x');
  const ascent = capital.fontBoundingBoxAscent;
  const contentHeight = ascent + capital.fontBoundingBoxDescent;
  // CSS splits the leading evenly above and below the content area, even when it is negative.
  const baseline = (line.getBoundingClientRect().height - contentHeight) / 2 + ascent;

  twin.style.setProperty('--g-base', `${baseline}px`);
  twin.style.setProperty('--g-x', `${baseline - lower.actualBoundingBoxAscent}px`);
  twin.style.setProperty('--g-cap', `${baseline - capital.actualBoundingBoxAscent}px`);
}

function fillInspector(surface: HTMLElement, layer: HTMLElement): void {
  const name = surface.querySelector<HTMLElement>('[data-name]');
  if (!name) return;
  const style = getComputedStyle(name);
  for (const property of INSPECTED_PROPERTIES) {
    const cell = layer.querySelector<HTMLElement>(`[data-prop="${property}"]`);
    if (cell) cell.textContent = formatValue(property, style.getPropertyValue(property));
  }
}

function formatValue(property: InspectedProperty, value: string): string {
  switch (property) {
    case 'font-family':
      return familyName(value);
    case 'color':
      return toHex(value);
    case 'font-size':
    case 'letter-spacing':
    case 'line-height':
      return roundPixels(value);
    case 'font-weight':
      return value;
  }
}

/** First family of the stack, without the hash suffix the font pipeline adds to its names. */
function familyName(stack: string): string {
  const first = stack.split(',')[0]?.trim() ?? stack;
  return first.replace(/^["']|["']$/g, '').replace(/-[0-9a-f]{8,}$/i, '');
}

function roundPixels(value: string): string {
  const pixels = Number.parseFloat(value);
  return Number.isFinite(pixels) ? `${Math.round(pixels * 10) / 10}px` : value;
}

function toHex(color: string): string {
  const channels = color.match(/[\d.]+/g);
  if (!color.startsWith('rgb') || !channels || channels.length < 3) return color;
  const hex = channels
    .slice(0, 3)
    .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0'))
    .join('');
  return `#${hex}`;
}
