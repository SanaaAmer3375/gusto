import { useEffect } from 'react';
import MenuCard from '../components/MenuCard';
import StatCounter from '../components/StatCounter';
import Footer from '../components/Footer';
import { useScrollReveal } from '../hooks/useScrollReveal';
import site from '../data/site.json';
import menuData from '../data/menu.json';

export default function HomePage({ onNavigate }) {
  // Scroll reveal refs
  const heroRef   = useScrollReveal();
  const sectionRef = useScrollReveal();
  const aboutRef  = useScrollReveal();
  const contactRef = useScrollReveal();

  useEffect(() => {
    // Re-observe reveals whenever home page mounts
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); }
      }, { threshold: 0.1 });
      obs.observe(el);
    });
  }, []);

  const featuredItems = ['food', 'drinks', 'desserts'].map(cat =>
    menuData.find(d => d.category === cat)
  ).filter(Boolean);

  const CATS = [
    { cat: 'food',     icon: '🍽', label: 'Food' },
    { cat: 'drinks',   icon: '🥤', label: 'Drinks' },
    { cat: 'desserts', icon: '🍰', label: 'Desserts' },
  ];

  function scrollToAbout() {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <main className="page-enter">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-blobs" aria-hidden="true">
          <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
        </div>
        <div className="hero-inner">
          <div className="hero-content reveal" ref={heroRef}>
            <div className="hero-pill">{site.pill}</div>
            <h1 className="hero-title">
              A Taste<br /><em>Worth Remembering</em>
            </h1>
            <p className="hero-sub">{site.sub}</p>
            <div className="hero-ctas">
              <button className="btn-primary" onClick={() => onNavigate('menu')}>Explore Menu</button>
              <a href="#about" className="btn-ghost" onClick={e => { e.preventDefault(); scrollToAbout(); }}>Our Story ↓</a>
            </div>
            <div className="hero-chips">
              {site.chips.map(c => <span key={c} className="chip">{c}</span>)}
            </div>
          </div>

          {/* Floating card stack */}
          <div className="hero-visual" aria-hidden="true">
            <div className="card-stack">
              <div className="fcard fcard-back">
                <img src={site.heroImages[0]} alt="" loading="lazy" />
              </div>
              <div className="fcard fcard-mid">
                <img src={site.heroImages[1]} alt="" loading="lazy" />
              </div>
              <div className="fcard fcard-front">
                <img src={site.heroImages[2]} alt="Classic Burger" loading="lazy" />
                <div className="fcard-tag">
                  <span>{site.heroCardLabel}</span>
                  <strong>{site.heroCardPrice}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="featured-section" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="section-head reveal" ref={sectionRef} style={{ marginBottom: '2.5rem' }}>
            <span className="section-eyebrow">Popular Now</span>
            <h2>Our Categories</h2>
          </div>

          <div className="cat-grid">
            {CATS.map((c, i) => {
              const item = featuredItems.find(f => f.category === c.cat);
              if (!item) return null;
              return (
                <div
                  key={c.cat}
                  className="cat-card"
                  onClick={() => onNavigate('menu', c.cat)}
                >
                  <img
                    src={item.image}
                    alt={c.label}
                    onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=60'; }}
                  />
                  <div className="cat-overlay" />
                  <div className="cat-content">
                    <div className="cat-icon">{c.icon}</div>
                    <div className="cat-name">{c.label}</div>
                    <button className="cat-cta">Explore →</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about-strip" id="about" style={{ background: 'var(--surface-2)' }}>
        <div className="container about-inner">
          <div className="about-text reveal" ref={aboutRef}>
            <span className="section-eyebrow">{site.about.eyebrow}</span>
            <h2>{site.about.title}</h2>
            <p>{site.about.body}</p>
            <button className="btn-primary" onClick={() => onNavigate('menu')} style={{ marginTop: '1.6rem' }}>
              Browse Our Menu →
            </button>
          </div>
          <div className="about-stats">
            {site.stats.map((s, i) => (
              <StatCounter key={s.label} target={s.target} suffix={s.suffix} label={s.label} delay={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="contact-strip reveal" ref={contactRef} id="contact">
        <div className="container contact-inner">
          <div className="contact-item"><span className="ci-icon">📍</span><p>{site.contact.address}</p></div>
          <span className="c-dot" />
          <div className="contact-item"><span className="ci-icon">📞</span><p>{site.contact.phone}</p></div>
          <span className="c-dot" />
          <div className="contact-item"><span className="ci-icon">🕙</span><p>{site.contact.hours}</p></div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} onAbout={scrollToAbout} />
    </main>
  );
}