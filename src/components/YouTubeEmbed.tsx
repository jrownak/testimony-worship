import { useState } from 'react';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

export function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="yt-facade">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="yt-facade">
      <button
        type="button"
        className="yt-facade__btn"
        onClick={() => setLoaded(true)}
        aria-label={`Play official video: ${title}`}
      >
        <img
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt={`Video thumbnail for ${title}`}
          className="yt-facade__thumb"
          loading="lazy"
        />
        <span className="yt-facade__play">
          <span className="yt-facade__circle" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="yt-facade__label">Play Official Video</span>
        </span>
      </button>
    </div>
  );
}
