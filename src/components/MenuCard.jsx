const FALLBACK = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=60';

const BADGE_LABELS = { food: 'Food', drinks: 'Drinks', desserts: 'Desserts' };

export default function MenuCard({ item, style, onClick }) {
  return (
    <article
      className="card"
      role="listitem"
      style={style}
      onClick={() => onClick && onClick(item)}
    >
      <div className="card-img">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={e => { e.currentTarget.src = FALLBACK; }}
        />
      </div>
      <div className="card-body">
        <h3 className="card-name" title={item.name}>{item.name}</h3>
        <p className="card-desc">{item.description}</p>
        <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="card-price">EGP {item.price}</span>
        </div>
      </div>
    </article>
  );
}
