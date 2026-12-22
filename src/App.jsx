import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Tournament from './pages/Tournament.jsx';
import Team from './pages/Team.jsx';
import Championship from './pages/Championship.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Admin from './pages/Admin.jsx';
import logo from '../logo.png';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main>
        <img id="wm" src={logo} alt="" aria-hidden="true" />
        <div className="w">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tournament" element={<Tournament />} />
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
