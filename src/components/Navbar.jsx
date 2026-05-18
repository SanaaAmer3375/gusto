import { useState, useEffect } from 'react';
import site from '../data/site.json';

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  function handleAbout(e) {
    e.preventDefault();
    setMenuOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 400);
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Logo */}
        <a href="#" onClick={e => { e.preventDefault(); onNavigate('home'); }} className="nav-logo">
          <img src="logo.png" alt={site.name} />
        </a>

        {/* Desktop links */}
        <nav className="nav-links">
          <a href="#" className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={e => { e.preventDefault(); onNavigate('home'); }}>Home</a>
          <a href="#" className={`nav-link ${currentPage === 'menu' ? 'active' : ''}`}
            onClick={e => { e.preventDefault(); onNavigate('menu'); }}>Menu</a>
          <a href="#about" className="nav-link" onClick={handleAbout}>About Us</a>
        </nav>

        {/* Hamburger */}
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle nav" aria-expanded={menuOpen}>
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <a href="#" className="mobile-link" onClick={e => { e.preventDefault(); onNavigate('home'); setMenuOpen(false); }}>Home</a>
        <a href="#" className="mobile-link" onClick={e => { e.preventDefault(); onNavigate('menu'); setMenuOpen(false); }}>Menu</a>
        <a href="#about" className="mobile-link" onClick={handleAbout}>About Us</a>
      </nav>
    </header>
  );
}
