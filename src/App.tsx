import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AdminSetlistPage } from './pages/AdminSetlistPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { EventPosterPage } from './pages/EventPosterPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { SingAlongPage } from './pages/SingAlongPage';
import { SongDetailPage } from './pages/SongDetailPage';
import { SongsPage } from './pages/SongsPage';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {/* Full-screen distraction-free Sing-Along Mode */}
        <Route path="/sing/event/:eventSlug" element={<SingAlongPage />} />
        <Route path="/sing/song/:songSlug" element={<SingAlongPage />} />
        <Route path="/sing" element={<SingAlongPage />} />

        {/* Standard site layout */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:eventSlug" element={<EventDetailPage />} />
                <Route
                  path="/events/:eventSlug/poster"
                  element={<EventPosterPage />}
                />
                <Route path="/songs" element={<SongsPage />} />
                <Route path="/songs/:songSlug" element={<SongDetailPage />} />
                <Route path="/admin" element={<AdminSetlistPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
