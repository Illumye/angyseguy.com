/** Id of the shared description that announces links opening a new tab. */
export const NEW_TAB_NOTE_ID = 'new-tab-note';

const EXTERNAL_LINK = /^https?:\/\//i;
const DOCUMENT_LINK = /\.pdf$/i;

/**
 * Attributes of a link. Pages of other sites and documents such as the CV open
 * in a new tab, so the portfolio stays open behind them; screen readers hear it
 * through the shared description. Anchors, mail links and the language switch
 * stay in place.
 */
export function linkAttributes(href: string): Readonly<Record<string, string>> {
  if (!EXTERNAL_LINK.test(href) && !DOCUMENT_LINK.test(href)) return {};
  return { target: '_blank', rel: 'noopener', 'aria-describedby': NEW_TAB_NOTE_ID };
}
