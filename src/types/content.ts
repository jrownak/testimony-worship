export type RightsStatus =
  | 'church-noncommercial'
  | 'public-domain'
  | 'licensed-permission'
  | 'official-link-only';

export interface SheetMusicLink {
  label: string;
  url: string;
  instrument?: string;
}

export interface ScriptureReference {
  reference: string;
  excerpt: string;
  url: string;
  connection: string;
}

export interface LyricSection {
  section?: string;
  lines: string[];
}

export interface Song {
  slug: string;
  title: string;
  subtitle?: string;
  artist: string;
  album: string;
  year: number;
  writers?: string;
  keySignature?: string;
  tempoNote?: string;
  rightsStatus: RightsStatus;
  copyright: string;
  youtubeId?: string;
  officialMusicUrl: string;
  officialLyricsUrl: string;
  sheetMusicLinks: SheetMusicLink[];
  scriptures: ScriptureReference[];
  story: string[];
  reflectionPrompts: string[];
  /**
   * Included only for songs verified as 'church-noncommercial' (with required notice),
   * 'public-domain', or 'licensed-permission'.
   */
  bundledLyrics?: LyricSection[];
}

export type EventSettingType =
  | 'Ward'
  | 'Multi-Ward'
  | 'Stake'
  | 'Multi-Stake'
  | 'Inter-Faith';

export interface EventSegment {
  step: string;
  title: string;
  description: string;
  featuredSongSlugs?: string[];
}

export interface WorshipEvent {
  slug: string;
  title: string;
  shortTitle: string;
  dateLabel: string;
  dateIso: string;
  settingType: EventSettingType;
  location: string;
  themeTitle?: string;
  themeScripture?: string;
  themeScriptureUrl?: string;
  summary: string;
  invitation: string;
  segments: EventSegment[];
  songSlugs: string[];
  stationNote: string;
}
