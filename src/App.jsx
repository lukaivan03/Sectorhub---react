import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Tournament from './pages/Tournament.jsx';
import TournamentResults from './pages/TournamentResults.jsx';
import TournamentPhotos from './pages/TournamentPhotos.jsx';
import Team from './pages/Team.jsx';
import Championship from './pages/Championship.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Admin from './pages/Admin.jsx';
import logo from '../logo.png';
import { prefetchAboutPhotos } from './utils/aboutCache.js';
import { prefetchTournamentPhotos } from './utils/tournamentPhotosCache.js';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    prefetchAboutPhotos();
    prefetchTournamentPhotos('t2', { preloadLimit: 6 });
    prefetchTournamentPhotos('t1', { preloadLimit: 4 });
  }, []);

  useEffect(() => {
    let lastTouchEnd = 0;

    const onTouchStart = (e) => {
      if (e.touches.length > 1) e.preventDefault();
    };

    const onTouchEnd = (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };

    const onGesture = (e) => e.preventDefault();

    document.addEventListener('touchstart', onTouchStart, { passive: false });
    document.addEventListener('touchend', onTouchEnd, { passive: false });
    document.addEventListener('gesturestart', onGesture, { passive: false });
    document.addEventListener('gesturechange', onGesture, { passive: false });

    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('gesturestart', onGesture);
      document.removeEventListener('gesturechange', onGesture);
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <img id="wm" src={logo} alt="" aria-hidden="true" />
        <div className="w">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tournament" element={<Tournament />} />
            <Route path="/tournament/:tournamentId/results" element={<TournamentResults />} />
            <Route path="/tournament/:tournamentId/photos" element={<TournamentPhotos />} />
            <Route path="/team/:k" element={<Team />} />
            <Route path="/team/:k/player/:playerId" element={<Team />} />
            <Route path="/championship" element={<Championship />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}
