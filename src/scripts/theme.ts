import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  isThemeSetting,
  type ThemeSetting,
} from '../model/theme';
import { reveal } from './enhance';

/**
 * Appearance switch. The site follows the system theme until the visitor pins
 * light or dark; the choice is stored and set as `data-theme` on the root,
 * which flips `color-scheme`, so every token switches through light-dark().
 */

function storedSetting(): ThemeSetting {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeSetting(value) ? value : 'system';
  } catch {
    return 'system';
  }
}

function store(setting: ThemeSetting): void {
  try {
    if (setting === 'system') localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, setting);
  } catch {
    // Storage can be blocked: the choice then lasts as long as the page.
  }
}

/** Keeps the browser chrome in step: both metas carry the pinned colour, or their own. */
function syncThemeColor(setting: ThemeSetting): void {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const scheme = meta.media.includes('dark') ? 'dark' : 'light';
    meta.content = THEME_COLORS[setting === 'system' ? scheme : setting];
  });
}

function apply(setting: ThemeSetting): void {
  const root = document.documentElement;
  if (setting === 'system') delete root.dataset.theme;
  else root.dataset.theme = setting;
  syncThemeColor(setting);
  store(setting);
}

export function mountThemeSwitch(): void {
  const options = document.querySelectorAll<HTMLInputElement>('[data-theme-option]');
  const menu = document.getElementById('theme-menu');
  const current = storedSetting();
  syncThemeColor(current);
  reveal(document.querySelector<HTMLElement>('[data-theme-switch]'));
  options.forEach((option) => {
    option.checked = option.value === current;
    // A pointer choice closes the menu; arrow keys browse the options and keep it open.
    option.addEventListener('click', (event) => {
      if (event.detail > 0 && typeof menu?.hidePopover === 'function') menu.hidePopover();
    });
    option.addEventListener('change', () => {
      const setting = option.value;
      if (!option.checked || !isThemeSetting(setting)) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // A cross-fade makes the switch read as one change rather than a flash.
      if (!reducedMotion && typeof document.startViewTransition === 'function') {
        document.startViewTransition(() => apply(setting));
      } else {
        apply(setting);
      }
    });
  });
}
