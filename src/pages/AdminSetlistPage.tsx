import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../data/events';
import { getSongBySlug, SONGS } from '../data/songs';
import type { Song } from '../types/content';
import {
  clearLocalSetlistOverride,
  getDefaultSetlists,
  getEffectiveSetlist,
  hasLocalSetlistOverride,
  saveLocalSetlistOverride,
} from '../utils/eventSetlists';

const GITHUB_TOKEN_KEY = 'tw_admin_github_pat';
const GITHUB_OWNER = 'jrownak';
const GITHUB_REPO = 'testimony-worship';
const SETLIST_FILE_PATH = 'src/data/eventSetlists.json';

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary);
}

export function AdminSetlistPage() {
  const events = useMemo(() => getEvents(), []);
  const [selectedEventSlug, setSelectedEventSlug] = useState(
    events[0]?.slug ?? 'springdale-jan-2027'
  );
  const [songSlugs, setSongSlugs] = useState<string[]>(() =>
    getEffectiveSetlist(events[0]?.slug ?? 'springdale-jan-2027')
  );
  const [search, setSearch] = useState('');
  const [githubToken, setGithubToken] = useState<string>(
    () => window.localStorage.getItem(GITHUB_TOKEN_KEY) ?? ''
  );
  const [rememberToken, setRememberToken] = useState<boolean>(() =>
    Boolean(window.localStorage.getItem(GITHUB_TOKEN_KEY))
  );
  const [publishing, setPublishing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectEvent = (slug: string) => {
    setSelectedEventSlug(slug);
    setSongSlugs(getEffectiveSetlist(slug));
    setStatus(null);
    setError(null);
  };

  const selectedSongs = useMemo(
    () =>
      songSlugs
        .map((slug) => getSongBySlug(slug))
        .filter((s): s is Song => Boolean(s)),
    [songSlugs]
  );

  const availableSongs = useMemo(() => {
    const selectedSet = new Set(songSlugs);
    const q = search.trim().toLowerCase();
    return SONGS.filter((song) => {
      if (selectedSet.has(song.slug)) return false;
      if (!q) return true;
      return (
        song.title.toLowerCase().includes(q) ||
        song.artist.toLowerCase().includes(q) ||
        song.album.toLowerCase().includes(q)
      );
    });
  }, [songSlugs, search]);

  const moveSong = (index: number, delta: -1 | 1) => {
    const nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= songSlugs.length) return;
    const copy = [...songSlugs];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIndex, 0, moved);
    setSongSlugs(copy);
    saveLocalSetlistOverride(selectedEventSlug, copy);
    setStatus('Updated order locally (previewing on this device).');
    setError(null);
  };

  const removeSong = (slug: string) => {
    const next = songSlugs.filter((s) => s !== slug);
    setSongSlugs(next);
    saveLocalSetlistOverride(selectedEventSlug, next);
    setStatus('Removed song locally (previewing on this device).');
    setError(null);
  };

  const addSong = (slug: string) => {
    if (songSlugs.includes(slug)) return;
    const next = [...songSlugs, slug];
    setSongSlugs(next);
    saveLocalSetlistOverride(selectedEventSlug, next);
    setStatus('Added song locally (previewing on this device).');
    setError(null);
  };

  const handleReset = () => {
    clearLocalSetlistOverride(selectedEventSlug);
    const defaults = getDefaultSetlists()[selectedEventSlug] ?? [];
    setSongSlugs(defaults);
    setStatus('Reset to the published setlist.');
    setError(null);
  };

  const buildUpdatedJson = () => {
    const full = {
      ...getDefaultSetlists(),
      [selectedEventSlug]: songSlugs,
    };
    return JSON.stringify(full, null, 2) + '\n';
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(buildUpdatedJson());
      setStatus('Copied updated eventSetlists.json to clipboard.');
      setError(null);
    } catch {
      setError('Could not access clipboard. Select and copy manually.');
    }
  };

  const handlePublishToGitHub = async () => {
    const token = githubToken.trim();
    if (!token) {
      setError(
        'Enter a GitHub Fine-Grained Personal Access Token with Contents: Read & Write on jrownak/testimony-worship.'
      );
      return;
    }

    if (rememberToken) {
      window.localStorage.setItem(GITHUB_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(GITHUB_TOKEN_KEY);
    }

    setPublishing(true);
    setError(null);
    setStatus('Publishing setlist to GitHub...');

    try {
      const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${SETLIST_FILE_PATH}`;
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      };

      const getRes = await fetch(apiUrl, { headers });
      if (!getRes.ok) {
        throw new Error(
          `GitHub read failed (${getRes.status}). Check that your token has Contents read/write access on ${GITHUB_OWNER}/${GITHUB_REPO}.`
        );
      }
      const existing = (await getRes.json()) as { sha: string };

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Update ${selectedEventSlug} setlist (${songSlugs.length} songs) via Admin UI`,
          content: toBase64Utf8(buildUpdatedJson()),
          sha: existing.sha,
          branch: 'main',
        }),
      });

      if (!putRes.ok) {
        const body = await putRes.text();
        throw new Error(`GitHub publish failed (${putRes.status}): ${body}`);
      }

      clearLocalSetlistOverride(selectedEventSlug);
      setStatus(
        'Published to GitHub! GitHub Pages will rebuild and go live for everyone in ~30 seconds.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Publish failed.');
      setStatus(null);
    } finally {
      setPublishing(false);
    }
  };

  const isOverridden = hasLocalSetlistOverride(selectedEventSlug);

  return (
    <section className="section">
      <div className="container stack-lg">
        <div className="stack-md" style={{ maxWidth: 780 }}>
          <p className="eyebrow">Admin · Setlist Organizer</p>
          <h1>Manage Event Song Lists</h1>
          <p className="lead">
            Add, remove, and reorder songs for any event. Every change previews
            immediately on this device, and you can publish live to GitHub Pages
            in one click with your GitHub token (or copy the JSON).
          </p>

          <div className="btn-row">
            <label htmlFor="admin-event-select" style={{ fontWeight: 600 }}>
              Event:
            </label>
            <select
              id="admin-event-select"
              className="select"
              style={{ width: 'auto', minWidth: 260 }}
              value={selectedEventSlug}
              onChange={(e) => handleSelectEvent(e.target.value)}
            >
              {events.map((ev) => (
                <option key={ev.slug} value={ev.slug}>
                  {ev.shortTitle} ({ev.dateLabel})
                </option>
              ))}
            </select>
            <Link
              to={`/events/${selectedEventSlug}`}
              className="btn btn--secondary btn--sm"
            >
              Preview Event Page
            </Link>
            <Link
              to={`/sing/event/${selectedEventSlug}`}
              className="btn btn--soft btn--sm"
            >
              Preview Sing-Along
            </Link>
            {isOverridden && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={handleReset}
              >
                Reset to Published
              </button>
            )}
          </div>

          {status && (
            <p role="status" className="tag tag--sage" style={{ alignSelf: 'flex-start' }}>
              {status}
            </p>
          )}
          {error && (
            <p role="alert" className="tag tag--accent" style={{ alignSelf: 'flex-start' }}>
              {error}
            </p>
          )}
        </div>

        <div className="song-layout">
          {/* Left: Current Event Setlist */}
          <div className="surface stack-md">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <div>
                <p className="eyebrow">Event Order</p>
                <h2>Selected Songs ({selectedSongs.length})</h2>
              </div>
              {isOverridden && (
                <span className="tag tag--gold">Local Draft Active</span>
              )}
            </div>

            {selectedSongs.length === 0 ? (
              <p className="muted">
                No songs selected yet. Add songs from the Songbook on the right.
              </p>
            ) : (
              <div className="stack-sm">
                {selectedSongs.map((song, idx) => (
                  <div
                    key={song.slug}
                    className="setlist-item"
                    style={{ padding: '0.85rem 1rem' }}
                  >
                    <div className="setlist-item__left" style={{ gap: '0.75rem' }}>
                      <span className="setlist-num">{idx + 1}.</span>
                      <div className="stack-sm" style={{ gap: '0.1rem' }}>
                        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                          {song.title}
                        </strong>
                        <span className="muted" style={{ fontSize: '0.82rem' }}>
                          {song.artist}
                        </span>
                      </div>
                    </div>

                    <div className="btn-row" style={{ gap: '0.4rem' }}>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => moveSong(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${song.title} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => moveSong(idx, 1)}
                        disabled={idx === selectedSongs.length - 1}
                        aria-label={`Move ${song.title} down`}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="btn btn--soft btn--sm"
                        onClick={() => removeSong(song.slug)}
                        aria-label={`Remove ${song.title}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Add from Songbook + Publish Panel */}
          <aside className="stack-lg">
            <div className="surface stack-md">
              <div>
                <p className="eyebrow">Songbook Library</p>
                <h2>Add Songs ({availableSongs.length} available)</h2>
              </div>
              <input
                type="search"
                className="input"
                placeholder="Filter available songs…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Filter available songs"
              />
              {availableSongs.length === 0 ? (
                <p className="muted" style={{ fontSize: '0.9rem' }}>
                  {search
                    ? `No available songs matched “${search}”.`
                    : 'All songbook songs are already in this event.'}
                </p>
              ) : (
                <div className="stack-sm">
                  {availableSongs.map((song) => (
                    <div
                      key={song.slug}
                      className="setlist-item"
                      style={{ padding: '0.75rem 1rem' }}
                    >
                      <div className="stack-sm" style={{ gap: '0.1rem' }}>
                        <strong style={{ fontSize: '0.95rem' }}>{song.title}</strong>
                        <span className="muted" style={{ fontSize: '0.8rem' }}>
                          {song.artist}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => addSong(song.slug)}
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="surface stack-md">
              <div>
                <p className="eyebrow">Go Live</p>
                <h2>Publish to Public Site</h2>
              </div>
              <p className="muted" style={{ fontSize: '0.88rem' }}>
                Paste a GitHub Fine-Grained Personal Access Token (scoped only
                to <strong>Contents: Read &amp; Write</strong> on{' '}
                <code>jrownak/testimony-worship</code>) to commit this setlist
                directly to GitHub Pages. Your token never leaves your browser
                except to authenticate with GitHub’s API.
              </p>

              <div className="stack-sm">
                <label
                  htmlFor="github-pat-input"
                  style={{ fontWeight: 600, fontSize: '0.86rem' }}
                >
                  GitHub Fine-Grained Token
                </label>
                <input
                  id="github-pat-input"
                  type="password"
                  className="input"
                  placeholder="github_pat_..."
                  value={githubToken}
                  onChange={(e) => setGithubToken(e.target.value)}
                />
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.85rem',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={rememberToken}
                    onChange={(e) => {
                      setRememberToken(e.target.checked);
                      if (!e.target.checked) {
                        window.localStorage.removeItem(GITHUB_TOKEN_KEY);
                      }
                    }}
                  />
                  Remember token on this device only
                </label>
              </div>

              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={handlePublishToGitHub}
                  disabled={publishing}
                >
                  {publishing ? 'Publishing…' : 'Publish Live to Site'}
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleCopyJson}
                >
                  Copy JSON
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
