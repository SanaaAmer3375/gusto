function SkeletonCard() {
  return (
    <div className="sk-card">
      <div className="sk-img" />
      <div className="sk-body">
        <div className="sk-line w75" />
        <div className="sk-line w55" />
        <div className="sk-line w55" />
        <div className="sk-foot">
          <div className="sk-price" />
          <div className="sk-circle" />
        </div>
      </div>
    </div>
  );
}

export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className="menu-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}
