import { LAYER_IDS, type HomeContent, type LayerEntry, type LayerId, type Locale } from '../model/types';
import { en } from './en';
import { fr } from './fr';

const CONTENT: Readonly<Record<Locale, HomeContent>> = { fr, en };

export function getContent(locale: Locale): HomeContent {
  return CONTENT[locale];
}

/** Home page path of a locale; every page of the site lives under its locale. */
export function localeHome(locale: Locale): string {
  return `/${locale}/`;
}

export function layerEntry(content: HomeContent, id: LayerId): LayerEntry {
  return { id, ...content.layers[id] };
}

/** Layers in stack order, top to bottom, with their ids attached. */
export function orderedLayers(content: HomeContent): readonly LayerEntry[] {
  return LAYER_IDS.map((id) => layerEntry(content, id));
}
