import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isDark, toggleTheme } = useTheme();
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link
            to="/"
            className="brand-link"
            aria-label="Youth Testimony & Worship Events Home"
          >
            <span className="brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 18V6l11-2.5V15.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
                <circle cx="17.5" cy="15.5" r="2.5" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-name">Youth Testimony &amp; Worship Events</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <NavLink
              to="/events"
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
            >
              Events
            </NavLink>
            <NavLink
              to="/songs"
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
            >
              Songbook
            </NavLink>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={
                isDark ? 'Switch to Warm Paper theme' : 'Switch to Stage Dark theme'
              }
            >
              {isDark ? 'Warm Paper' : 'Stage Dark'}
            </button>
            {!isOnline && (
              <span className="offline-badge offline-badge--offline" role="status">
                Offline Mode
              </span>
            )}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <p className="brand-name">Youth Testimony &amp; Worship Events</p>
            <p className="site-footer__note">
              A noncommercial community and youth worship resource for wards,
              stakes, multi-stake nights, and inter-faith gatherings. Not an
              official website of The Church of Jesus Christ of Latter-day
              Saints. Church youth music lyrics are included strictly under
              their incidental, noncommercial church or home use notice, and all
              sheet music PDFs and videos link directly to official sources.
            </p>
          </div>
          <div className="btn-row">
            <Link
              to="/events/springdale-jan-2027"
              className="btn btn--secondary btn--sm"
            >
              Springdale Jan 2027
            </Link>
            <Link
              to="/sing/event/springdale-jan-2027"
              className="btn btn--soft btn--sm"
            >
              Sing-Along Mode
            </Link>
            <Link
              to="/admin"
              className="muted"
              style={{ fontSize: '0.8rem', marginLeft: '0.25rem' }}
            >
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
