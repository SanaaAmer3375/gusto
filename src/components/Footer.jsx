import site from '../data/site.json';

export default function Footer({ onNavigate, onAbout }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <img src="logo.png" alt={site.name} className="footer-logo" />
        <p>{site.copyright}</p>
        <div className="footer-links">
          <a href="#" onClick={e => { e.preventDefault(); onNavigate('menu'); }}>Menu</a>
          <a href="#about" onClick={e => { e.preventDefault(); onAbout(); }}>About Us</a>
        </div>
      </div>
    </footer>
  );
}
