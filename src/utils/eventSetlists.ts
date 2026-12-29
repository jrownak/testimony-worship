import defaultSetlists from '../data/eventSetlists.json';

const OVERRIDE_KEY = 'tw_admin_setlists_v1';

export type SetlistMap = Record<string, string[]>;

export function getDefaultSetlists(): SetlistMap {
  return defaultSetlists as SetlistMap;
}

export function getLocalSetlistOverrides(): SetlistMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(OVERRIDE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as SetlistMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function getEffectiveSetlist(eventSlug: string): string[] {
  const overrides = getLocalSetlistOverrides();
  if (Array.isArray(overrides[eventSlug])) {
    return overrides[eventSlug];
  }
  const defaults = getDefaultSetlists();
  return Array.isArray(defaults[eventSlug]) ? defaults[eventSlug] : [];
}

export function saveLocalSetlistOverride(
  eventSlug: string,
  songSlugs: string[]
): void {
  const current = getLocalSetlistOverrides();
  current[eventSlug] = songSlugs;
  window.localStorage.setItem(OVERRIDE_KEY, JSON.stringify(current));
}

export function clearLocalSetlistOverride(eventSlug: string): void {
  const current = getLocalSetlistOverrides();
  delete current[eventSlug];
  if (Object.keys(current).length === 0) {
    window.localStorage.removeItem(OVERRIDE_KEY);
  } else {
    window.localStorage.setItem(OVERRIDE_KEY, JSON.stringify(current));
  }
}

export function hasLocalSetlistOverride(eventSlug: string): boolean {
  const current = getLocalSetlistOverrides();
  return Array.isArray(current[eventSlug]);
}
