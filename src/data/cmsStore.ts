import {
  BOARD_MEMBERS,
  MEMBERS,
  REPERTOIRE_2026,
  TOUR_2026,
  TOUR_2027,
  type BoardMember,
  type Member,
  type RepertoireSong,
  type TourEvent,
} from './siteData';

export interface NewsProbeConfig {
  badge: string;
  title: string;
  description: string;
  dateLabel: string;
  timeLabel: string;
  locationLabel: string;
  eligibilityLabel: string;
}

export interface EditableSiteContent {
  newsProbe: NewsProbeConfig;
  tour: TourEvent[];
  tour2026: TourEvent[];
  repertoire: RepertoireSong[];
  members: Member[];
  board: BoardMember[];
}

export const DEFAULT_NEWS_PROBE: NewsProbeConfig = {
  badge: 'Top-Event 2027',
  title: 'Schränzerball 2027 – World of Games',
  description:
    'Das große Heimspiel am Fasnachtssamstag! Mit Livemusik von SIX4YOU, Kellerbar mit DJ DIRK sowie Halli Galli Maulburg, Los Chrachos Todtnau, Gugge-Brass-Band Murg und Zieefägge Efringen-Kirchen.',
  dateLabel: 'Samstag, 06.02.2027',
  timeLabel: 'ab 19:00 Uhr · Eintritt 10 €',
  locationLabel: 'Schulsporthalle Öflingen',
  eligibilityLabel: 'Ab 18 · Verkleiden ist Pflicht · Keine Muttizettel',
};

const STORAGE_KEY = 'rws_cms_overrides_v2';

export function getDefaultContent(): EditableSiteContent {
  return {
    newsProbe: { ...DEFAULT_NEWS_PROBE },
    tour: TOUR_2027.map((e) => ({ ...e })),
    tour2026: TOUR_2026.map((e) => ({ ...e })),
    repertoire: REPERTOIRE_2026.map((s) => ({ ...s })),
    members: MEMBERS.map((m) => ({ ...m })),
    board: BOARD_MEMBERS.map((b) => ({ ...b })),
  };
}

export function loadSiteContent(): EditableSiteContent {
  const defaults = getDefaultContent();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<EditableSiteContent>;
    return {
      newsProbe: { ...defaults.newsProbe, ...(parsed.newsProbe || {}) },
      tour: Array.isArray(parsed.tour) ? parsed.tour : defaults.tour,
      tour2026: Array.isArray(parsed.tour2026) ? parsed.tour2026 : defaults.tour2026,
      repertoire: Array.isArray(parsed.repertoire) ? parsed.repertoire : defaults.repertoire,
      members: Array.isArray(parsed.members) ? parsed.members : defaults.members,
      board: Array.isArray(parsed.board) ? parsed.board : defaults.board,
    };
  } catch {
    return defaults;
  }
}

export function saveSiteContent(content: EditableSiteContent): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function resetSiteContent(): EditableSiteContent {
  window.localStorage.removeItem(STORAGE_KEY);
  return getDefaultContent();
}

export function hasCustomOverrides(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * Loads published `cms-content.json` (if present on GitHub Pages) when no local preview overrides exist.
 */
export async function loadPublishedSiteContent(): Promise<EditableSiteContent> {
  if (hasCustomOverrides()) {
    return loadSiteContent();
  }
  const defaults = getDefaultContent();
  try {
    const res = await fetch('./cms-content.json', { cache: 'no-cache' });
    if (!res.ok) return defaults;
    const parsed = (await res.json()) as Partial<EditableSiteContent>;
    return {
      newsProbe: { ...defaults.newsProbe, ...(parsed.newsProbe || {}) },
      tour: Array.isArray(parsed.tour) ? parsed.tour : defaults.tour,
      tour2026: Array.isArray(parsed.tour2026) ? parsed.tour2026 : defaults.tour2026,
      repertoire: Array.isArray(parsed.repertoire) ? parsed.repertoire : defaults.repertoire,
      members: Array.isArray(parsed.members) ? parsed.members : defaults.members,
      board: Array.isArray(parsed.board) ? parsed.board : defaults.board,
    };
  } catch {
    return defaults;
  }
}
