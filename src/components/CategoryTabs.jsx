import { useRef, useLayoutEffect } from 'react';
import site from '../data/site.json';

export default function CategoryTabs({ active, onChange }) {
  const barRef = useRef(null);
  const inkRef = useRef(null);

  function moveInk(btn) {
    if (!barRef.current || !inkRef.current || !btn) return;
    const barRect = barRef.current.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    inkRef.current.style.left  = `${btnRect.left - barRect.left}px`;
    inkRef.current.style.width = `${btnRect.width}px`;
  }

  useLayoutEffect(() => {
    const activeBtn = barRef.current?.querySelector('.tab-btn.active');
    if (!activeBtn) return;
    // No transition on initial position
    const ink = inkRef.current;
    if (ink) ink.style.transition = 'none';
    requestAnimationFrame(() => {
      moveInk(activeBtn);
      requestAnimationFrame(() => {
        if (ink) ink.style.transition = '';
      });
    });
  }, []);

  function handleClick(e, key) {
    if (key === active) return;
    onChange(key);
    moveInk(e.currentTarget);
  }

  return (
    <div className="tab-bar" ref={barRef} role="tablist">
      <div className="tab-ink" ref={inkRef} />
      {site.categories.map(cat => (
        <button
          key={cat.key}
          className={`tab-btn ${active === cat.key ? 'active' : ''}`}
          role="tab"
          aria-selected={active === cat.key}
          onClick={e => handleClick(e, cat.key)}
        >
          <span>{cat.icon}</span> {cat.label}
        </button>
      ))}
    </div>
  );
}
