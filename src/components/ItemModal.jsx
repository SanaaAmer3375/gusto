import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const FALLBACK = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=60';

export default function ItemModal({ item, onClose }) {
  const open = !!item;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!item) return null;

  const badge = item.category.charAt(0).toUpperCase() + item.category.slice(1);

  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 9999,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: '#fff',
        borderRadius: '22px',
        maxWidth: '480px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'modalIn .3s ease both',
      }}>
        {/* Image */}
        <div style={{ position: 'relative', aspectRatio: '4/3', flexShrink: 0, overflow: 'hidden', borderRadius: '22px 22px 0 0' }}>
          <img
            src={item.image}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={e => { e.currentTarget.src = FALLBACK; }}
          />
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute', top: '12px', right: '12px',
              width: '34px', height: '34px', borderRadius: '50%', border: 'none',
              background: 'rgba(0,0,0,0.45)', color: '#fff', cursor: 'pointer',
              fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>
          <div style={{ position: 'absolute', bottom: '12px', left: '14px' }}>
            <span className={`card-badge badge-${item.category}`}>{badge}</span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '1.4rem 1.6rem 1.8rem' }}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.6rem', color: '#1E1C18' }}>
            {item.name}
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#5A5750', lineHeight: 1.65 }}>
            {item.description}
          </p>
          <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.07)', margin: '1rem 0' }} />
          <span style={{ fontSize: '1.3rem', fontWeight: 700, color: '#B8864E' }}>
            EGP {item.price}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}