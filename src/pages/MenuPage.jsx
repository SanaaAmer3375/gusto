import { useState, useEffect } from 'react';
import MenuCard from '../components/MenuCard';
import CategoryTabs from '../components/CategoryTabs';
import SkeletonGrid from '../components/SkeletonGrid';
import ItemModal from '../components/ItemModal';
import Footer from '../components/Footer';
import { useMenuFilter } from '../hooks/useMenuFilter';

export default function MenuPage({ onNavigate, initialCategory = 'all' }) {
  const { category, setCategory, search, setSearch, sort, setSort, filtered, reset, hasFilters } = useMenuFilter(initialCategory);
  const [loading,      setLoading]      = useState(true);
  const [activeItem,   setActiveItem]   = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  

  const q = search.trim();
  const catLabel = category === 'all' ? 'All items' : category.charAt(0).toUpperCase() + category.slice(1);
  const resultsLabel = q
    ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${q}"`
    : `${catLabel} · ${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

  function scrollToAbout() {
    onNavigate('home');
    setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 450);
  }

  return (
    <main className="page-enter">

      {/* Banner */}
      <div className="menu-banner">
        <div className="menu-banner-glow" />
        <div className="container menu-banner-inner">
          <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,.5)' }}>Explore</span>
          <h1>Our Full Menu</h1>
          <p>Discover flavours crafted with passion</p>
        </div>
      </div>

      <section className="menu-section" style={{ padding: '3rem 0 5rem' }}>
        <div className="container">

          {/* Toolbar */}
          <div className="toolbar">
            {/* Search */}
            <div className="search-box">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search dishes, drinks…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoComplete="off"
                aria-label="Search"
              />
              {search && (
                <button className="clear-btn" onClick={() => setSearch('')} aria-label="Clear search">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="sort-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
              <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort by">
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="name-asc">Name A → Z</option>
              </select>
            </div>
          </div>

          {/* Category tabs */}
          <div style={{ marginBottom: '1.5rem' }}>
            <CategoryTabs active={category} onChange={setCategory} />
          </div>

          {/* Results meta */}
          {!loading && (
            <div className="results-meta">
              <span className="results-label">{resultsLabel}</span>
              {hasFilters && (
                <button className="reset-link" onClick={reset}>✕ Clear filters</button>
              )}
            </div>
          )}

          {/* Skeleton / Grid / Empty */}
          {loading ? (
            <SkeletonGrid count={6} />
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-lottie">🍽</div>
              <h3>No dishes found</h3>
              <p>Try a different search term or browse all categories.</p>
              <button className="btn-primary" onClick={reset}>Clear All Filters</button>
            </div>
          ) : (
            <div className="menu-grid" role="list">
              {filtered.map((item, i) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  style={{ animationDelay: `${i * 55}ms` }}
                  onClick={setActiveItem}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer onNavigate={onNavigate} onAbout={scrollToAbout} />

      {/* Item detail modal */}
      <ItemModal item={activeItem} onClose={() => setActiveItem(null)} />
    </main>
  );
}
