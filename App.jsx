import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';
import ArchivePage from './pages/ArchivePage';
import NotFoundPage from './pages/NotFoundPage';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
const [fade, setFade] = useState(false);

useEffect(() => {
  setFade(true);
  const timeout = setTimeout(() => setFade(false), 200);
  return () => clearTimeout(timeout);
}, [location]);

  const [theme, setTheme] = useState('dark');

useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme);
}, [theme]);

function toggleTheme() {
  setTheme(theme === 'dark' ? 'light' : 'dark');
}
  return (
    <div className="app-container">
      <header>
        <button className="toggle-theme" onClick={toggleTheme}>
  {theme === 'dark' ? '🌙' : '☀️'}
</button>
        <h1>Aplikasi Catatan</h1>
        <nav className="navigation">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/archives">Arsip</Link></li>
          </ul>
        </nav>
      </header>

      <main className={fade ? 'fade' : ''}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/notes/new" element={<AddPage />} />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="/archives" element={<ArchivePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;