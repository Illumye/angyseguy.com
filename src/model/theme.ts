/**
 * Appearance settings shared by the layout, which applies the stored choice
 * before the first paint, and by the switch in the header.
 */

export const THEME_SETTINGS = ['system', 'light', 'dark'] as const;
export type ThemeSetting = (typeof THEME_SETTINGS)[number];
export type ColorScheme = Exclude<ThemeSetting, 'system'>;

export const THEME_STORAGE_KEY = 'theme';

/** Browser chrome colour of each scheme; mirrors --interface-bg in tokens.css. */
export const THEME_COLORS: Readonly<Record<ColorScheme, string>> = {
  light: '#f5f5f7',
  dark: '#1c1c1e',
};

export function isThemeSetting(value: string | null): value is ThemeSetting {
  return THEME_SETTINGS.some((setting) => setting === value);
}
