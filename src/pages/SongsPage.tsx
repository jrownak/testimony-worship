import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SONGS } from '../data/songs';
import { getLocalLyricsRaw } from '../utils/localLyrics';

export function SongsPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SONGS;
    return SONGS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.album.toLowerCase().includes(q) ||
        s.scriptures.some((sc) => sc.reference.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <section className="section">
      <div className="container stack-lg">
        <div className="stack-md" style={{ maxWidth: 720 }}>
          <p className="eyebrow">Songbook Library</p>
          <h1>Songs for Worship &amp; Home Study</h1>
          <p className="lead">
            Explore lyrics, official PDF sheet music, videos, scriptures, and
            the story behind each song—ready to sing together at events or learn
            at home, even offline.
          </p>
          <div style={{ maxWidth: 420 }}>
            <label htmlFor="song-search" className="sr-only">
              Search songs by title, artist, album, or scripture
            </label>
            <input
              id="song-search"
              type="search"
              className="input"
              placeholder="Search by title, album, or scripture…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-2">
          {filtered.map((song) => {
            const hasOfflineLyrics =
              Boolean(song.bundledLyrics?.length) ||
              Boolean(getLocalLyricsRaw(song.slug));
            return (
              <Link
                key={song.slug}
                to={`/songs/${song.slug}`}
                className="card-link"
              >
                <div className="btn-row">
                  <span className="tag tag--accent">{song.year}</span>
                  <span className="tag">{song.album}</span>
                  {hasOfflineLyrics && (
                    <span className="tag tag--sage">Lyrics Ready Offline</span>
                  )}
                </div>
                <h2>{song.title}</h2>
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  {song.artist}
                </p>
                <p className="muted" style={{ fontSize: '0.93rem' }}>
                  {song.story[0]}
                </p>
                <div className="btn-row" style={{ marginTop: 'auto' }}>
                  {song.scriptures.slice(0, 2).map((sc) => (
                    <span key={sc.reference} className="tag tag--gold">
                      {sc.reference}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="muted">
            No songs matched “{query}”. Try clearing your search.
          </p>
        )}
      </div>
    </section>
  );
}
