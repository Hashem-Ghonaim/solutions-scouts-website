'use client';

import { useEffect, useRef, useState } from 'react';

export default function WorkFilter({ labels, children }: { labels: Record<string, string>; children: React.ReactNode }) {
  const [active, setActive] = useState('all');
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    grid.current?.querySelectorAll<HTMLElement>('[data-category]').forEach((el) => {
      const c = el.dataset.category;
      el.hidden = !(active === 'all' || c === 'all' || c === active);
      if (!el.hidden) el.classList.add('is-in');
    });
  }, [active]);
  return (
    <>
      <div className="filters" role="group">
        {Object.entries(labels).map(([k, v]) => (
          <button key={k} type="button" className="filter" aria-pressed={active === k} onClick={() => setActive(k)}>{v}</button>
        ))}
      </div>
      <div className="work-grid" ref={grid} aria-live="polite">{children}</div>
    </>
  );
}
