import type { LyricSection } from '../types/content';

const STORAGE_KEY = 'tw_local_lyrics_v1';

export type LocalLyricsMap = Record<string, string>;

export function loadAllLocalLyrics(): LocalLyricsMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const cleaned: LocalLyricsMap = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string' && v.trim().length > 0) {
          cleaned[k] = v;
        }
      }
      return cleaned;
    }
    return {};
  } catch {
    return {};
  }
}

export function getLocalLyricsRaw(slug: string): string {
  const all = loadAllLocalLyrics();
  return all[slug] ?? '';
}

export function saveLocalLyricsRaw(slug: string, rawText: string): void {
  const all = loadAllLocalLyrics();
  const trimmed = rawText.trim();
  if (!trimmed) {
    delete all[slug];
  } else {
    all[slug] = trimmed;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function clearLocalLyrics(slug: string): void {
  saveLocalLyricsRaw(slug, '');
}

export function exportLocalLyricsJson(): string {
  const all = loadAllLocalLyrics();
  return JSON.stringify(
    {
      format: 'testimony-worship-local-lyrics-v1',
      exportedAt: new Date().toISOString(),
      note: 'Device-only personal/local lyrics pack. Do not publish copyrighted lyrics publicly without permission.',
      songs: all,
    },
    null,
    2
  );
}

export function importLocalLyricsJson(jsonText: string): number {
  const parsed = JSON.parse(jsonText);
  const incoming: Record<string, unknown> =
    parsed && typeof parsed === 'object' && parsed.songs && typeof parsed.songs === 'object'
      ? parsed.songs
      : parsed;

  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
    throw new Error('Invalid lyrics pack format. Expected a JSON object.');
  }

  const existing = loadAllLocalLyrics();
  let count = 0;
  for (const [slug, value] of Object.entries(incoming)) {
    if (typeof value === 'string' && value.trim().length > 0) {
      existing[slug] = value.trim();
      count += 1;
    }
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  return count;
}

/**
 * Parses plain-text lyrics into structured sections for Sing-Along Mode.
 * Supports optional section headings like [Verse 1], [Chorus], Verse 1:, Chorus:
 * and splits stanzas on blank lines.
 */
export function parseRawLyrics(rawText: string): LyricSection[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n\s*\n+/);
  const sections: LyricSection[] = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    const first = lines[0];
    const bracketMatch = first.match(/^\[(.+)\]$/);
    const labelMatch = first.match(
      /^(Verse\s*\d*|Chorus|Pre-Chorus|Bridge|Refrain|Outro|Intro|Tag|Coda):?$/i
    );

    if ((bracketMatch || labelMatch) && lines.length > 1) {
      sections.push({
        section: bracketMatch ? bracketMatch[1].trim() : labelMatch![1].trim(),
        lines: lines.slice(1),
      });
    } else {
      sections.push({ lines });
    }
  }

  return sections;
}
