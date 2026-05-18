import { useRef, useEffect, useState } from 'react';

export default function StatCounter({ target, suffix, label, delay = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animated.current) return;
      animated.current = true;
      const dur = 1200;
      const start = performance.now();
      function tick(now) {
        const pct = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - pct, 3);
        setCount(Math.round(ease * target));
        if (pct < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className={`stat-card reveal delay-${delay}`} ref={ref}>
      <div>
        <span className="stat-num">{count}</span>
        {suffix && <span className="stat-suffix">{suffix}</span>}
      </div>
      <p>{label}</p>
    </div>
  );
}
