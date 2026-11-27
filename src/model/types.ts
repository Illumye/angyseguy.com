/**
 * Content model of the home page. Copy lives in one object per locale, so the
 * components hold no text and both languages are checked against one shape.
 */

import type { ThemeSetting } from './theme';

export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Layers of the stack, from what the visitor touches down to the processor. */
export const LAYER_IDS = ['interface', 'application', 'runtime', 'system', 'hardware'] as const;
export type LayerId = (typeof LAYER_IDS)[number];

/** Every layer but the deepest one has a boundary below it. */
export type UpperLayerId = Exclude<LayerId, 'hardware'>;

export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface Fact {
  readonly value: string;
  readonly label: string;
}

export interface Layer {
  readonly name: string;
  readonly title: string;
  readonly lead: string;
}

export interface LayerEntry extends Layer {
  readonly id: LayerId;
}

export interface Project {
  readonly name: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly links: readonly Link[];
  readonly facts?: readonly Fact[];
  readonly status?: string;
}

export interface HeaderCopy {
  readonly home: string;
  readonly skip: string;
  readonly navLabel: string;
  readonly railLabel: string;
  readonly contact: string;
  readonly switchLocale: Locale;
  readonly switchLabel: string;
  readonly switchTitle: string;
  readonly theme: {
    readonly label: string;
    readonly options: Readonly<Record<ThemeSetting, string>>;
  };
}

export interface HeroCopy {
  readonly nameLines: readonly string[];
  readonly lead: string;
  readonly toggleOn: string;
  readonly toggleOff: string;
  readonly hintPointer: string;
  readonly hintTouch: string;
  readonly descend: string;
  readonly guides: {
    readonly cap: string;
    readonly xHeight: string;
    readonly baseline: string;
  };
  readonly inspectorTitle: string;
}

export interface ContactCopy {
  readonly label: string;
  readonly title: string;
  readonly lead: string;
  readonly email: string;
  readonly cv: Link;
  readonly links: readonly Link[];
  readonly back: string;
  readonly source: Link;
  readonly owner: string;
}

/** Captures of the UKit app, taken from the KAE-Lab/UKit-website repository. */
export const UKIT_SCREENS = ['planning', 'resto', 'bibliotheques', 'salles'] as const;
export type UkitScreenId = (typeof UKIT_SCREENS)[number];

export interface UkitScreen {
  readonly id: UkitScreenId;
  readonly label: string;
  readonly alt: string;
}

export interface VisualsCopy {
  readonly phone: {
    readonly badges: readonly string[];
    readonly screensLabel: string;
    readonly screens: readonly UkitScreen[];
  };
  readonly sync: {
    readonly room: string;
    readonly speed: string;
    readonly cue: string;
    /** Script excerpt shown on both screens; in English, like the oral it comes from. A slash marks a phrasing break, as in Souffleur. */
    readonly script: readonly { readonly speaker: string; readonly text: string }[];
    readonly screens: readonly [string, string];
    readonly caption: string;
  };
  readonly puzzle: {
    readonly boardLabel: string;
    readonly tile: string;
    readonly hint: string;
    readonly solved: string;
    readonly play: Link;
    readonly pipeline: readonly string[];
    readonly magicCaption: string;
  };
  readonly arena: {
    readonly title: string;
    readonly region: string;
    readonly full: string;
    readonly cursor: string;
    readonly unit: string;
    readonly blocks: readonly [string, string, string, string];
    readonly caption: string;
  };
  readonly events: {
    readonly caption: string;
  };
  readonly pipeline: {
    readonly title: string;
    readonly chartLabel: string;
    readonly comments: {
      readonly exitCode: string;
      readonly exit: string;
    };
    readonly caption: string;
  };
}

export interface HomeContent {
  readonly locale: Locale;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly ogImageAlt: string;
  };
  readonly header: HeaderCopy;
  /** Description announced by screen readers on links that open a new tab. */
  readonly newTabNote: string;
  readonly hero: HeroCopy;
  readonly layers: Readonly<Record<LayerId, Layer>>;
  readonly boundaries: Readonly<Record<UpperLayerId, string>>;
  readonly stackLabel: string;
  /** Headings that only readers without CSS see, where the layout speaks for itself. */
  readonly plainLabels: {
    readonly stack: string;
    readonly links: string;
  };
  readonly projects: {
    readonly ukit: Project;
    readonly souffleur: Project;
    readonly net: Project;
    readonly kit: Project;
    readonly autoclicker: Project;
    readonly now: Project;
  };
  readonly contact: ContactCopy;
  readonly visuals: VisualsCopy;
}
