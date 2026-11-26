/**
 * The static HTML is the document: it must read well in a text browser, a
 * reader or a crawler. Controls that only work with JavaScript ship marked
 * `data-enhance` with an inline `display: none`, which text browsers honour
 * (they ignore the `hidden` attribute and stylesheets). The script that makes
 * a control work reveals it, so a control is never shown without its behaviour.
 */

export const ENHANCE_SELECTOR = '[data-enhance]';

export function reveal(element: HTMLElement | null | undefined): void {
  element?.style.removeProperty('display');
}

export function revealWithin(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(ENHANCE_SELECTOR).forEach(reveal);
}
