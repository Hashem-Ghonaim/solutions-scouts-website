'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { BrandSymbol } from './Logo';

/**
 * One small behaviour layer for the whole site, driven by data attributes so the
 * markup stays server-rendered and readable without JS:
 *   [data-reveal]        fade + 24px rise once when visible
 *   [data-tilt]          3D tilt (max 4deg) + corner glow, desktop pointer only
 *   [data-parallax]      mouse parallax (max 12px) via --mx / --my
 *   [data-count]         count up once when visible
 *   [data-scroll-words]  scroll-linked word opacity (20% -> 100%)
 *   [data-process]       pinned process track progress
 *   [data-carousel]      drag-to-scroll carousel with prev/next
 * Plus Lenis smooth scroll, the cursor follower and the page wipe.
 * Everything is disabled or reduced under prefers-reduced-motion.
 */
export default function Motion() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  // global, once
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const cleanups: Array<() => void> = [];

    // Lenis, loaded after first paint
    if (!reduce) {
      let raf = 0;
      let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
      const w = window as unknown as { __lenis?: unknown };
      const id = window.setTimeout(async () => {
        const { default: Lenis } = await import('lenis');
        lenis = new Lenis({ lerp: 0.11, smoothWheel: true, anchors: true });
        w.__lenis = lenis;
        const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      }, 300);
      cleanups.push(() => { clearTimeout(id); cancelAnimationFrame(raf); lenis?.destroy(); w.__lenis = undefined; });
    }

    // cursor follower
    if (!reduce && fine) {
      const c = document.createElement('div');
      c.className = 'cursor';
      document.body.appendChild(c);
      let x = -100, y = -100, cx = x, cy = y, raf = 0;
      const move = (e: PointerEvent) => {
        x = e.clientX; y = e.clientY; c.classList.add('is-on');
        const t = e.target as Element | null;
        c.classList.toggle('is-hover', !!t?.closest('a, button, summary, [data-tilt], label'));
      };
      const leave = () => c.classList.remove('is-on');
      const tick = () => {
        cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
        c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', leave);
      cleanups.push(() => { cancelAnimationFrame(raf); c.remove(); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); });
    }

    // "Start a project" buttons open the contact modal (links still work without JS)
    const open = (e: MouseEvent) => {
      const a = (e.target as Element)?.closest('[data-open-contact]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      // capture phase + stopPropagation so next/link never starts a navigation
      e.preventDefault();
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent('ss:open-contact'));
    };
    document.addEventListener('click', open, true);
    cleanups.push(() => document.removeEventListener('click', open, true));

    return () => cleanups.forEach((f) => f());
  }, []);

  // per page
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const cleanups: Array<() => void> = [];
    const rtl = document.documentElement.dir === 'rtl';

    // page wipe (skip the very first load)
    if (lastPath.current !== null && lastPath.current !== pathname && !reduce && wipeRef.current) {
      const w = wipeRef.current;
      w.classList.remove('is-run'); void w.offsetWidth; w.classList.add('is-run');
    }
    lastPath.current = pathname;

    // reveal
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // counters
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement; cio.unobserve(el);
        const to = Number(el.dataset.count || 0);
        if (reduce) { el.textContent = String(to); return; }
        const start = performance.now(); const dur = 1400;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur); const e = 1 - Math.pow(1 - p, 4);
          el.textContent = String(Math.round(to * e));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
    cleanups.push(() => cio.disconnect());

    // card glow + tilt
    document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
      const tilt = card.hasAttribute('data-tilt') && fine && !reduce;
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        if (tilt) card.style.transform = `perspective(900px) translateY(-6px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 8}deg)`;
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
    });

    // hero parallax
    const par = document.querySelector<HTMLElement>('[data-parallax]');
    if (par && fine && !reduce) {
      const move = (e: PointerEvent) => {
        const mx = (e.clientX / innerWidth - 0.5) * 2, my = (e.clientY / innerHeight - 0.5) * 2;
        par.style.setProperty('--mx', mx.toFixed(3));
        par.style.setProperty('--my', my.toFixed(3));
      };
      window.addEventListener('pointermove', move, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', move));
    }

    // scroll-driven bits share one rAF-throttled handler
    const words = document.querySelector<HTMLElement>('[data-scroll-words]');
    const wordEls = words ? Array.from(words.querySelectorAll<HTMLElement>('.sw')) : [];
    const hls = words ? Array.from(words.querySelectorAll<HTMLElement>('.hl')) : [];
    const proc = document.querySelector<HTMLElement>('[data-process]');
    const steps = proc ? Array.from(proc.querySelectorAll<HTMLElement>('.step')) : [];
    const num = document.querySelector<HTMLElement>('[data-process-num]');
    const fill = proc?.querySelector<HTMLElement>('.track__fill');
    const runner = proc?.querySelector<HTMLElement>('.track__runner');
    const header = document.querySelector<HTMLElement>('.header');
    let lastY = scrollY, ticking = false;

    const update = () => {
      ticking = false;
      const vh = innerHeight;
      if (words && wordEls.length) {
        const r = words.getBoundingClientRect();
        const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const lit = p * wordEls.length * 1.15;
        wordEls.forEach((w, i) => w.style.setProperty('--o', String(Math.min(1, Math.max(0.2, 0.2 + (lit - i) * 0.8)))));
        hls.forEach((h) => h.style.setProperty('--hx', p > 0.85 ? '1' : '0'));
      }
      if (proc && steps.length) {
        const r = proc.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height));
        fill?.style.setProperty('--p', p.toFixed(3));
        if (runner) {
          const max = r.height - 46;
          runner.style.setProperty('--y', `${Math.min(max, Math.max(0, (vh * 0.5 - r.top) - 23)).toFixed(0)}px`);
        }
        let active = 0;
        steps.forEach((s, i) => { const sr = s.getBoundingClientRect(); if (sr.top < vh * 0.55) active = i; });
        steps.forEach((s, i) => { s.classList.toggle('is-active', i === active); s.classList.toggle('is-done', i < active); });
        if (num) num.textContent = String(active + 1).padStart(2, '0');
      }
      if (header) {
        const y = scrollY;
        header.classList.toggle('is-scrolled', y > 24);
        header.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
        if (y < lastY - 4) header.classList.remove('is-hidden');
        lastY = y;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    cleanups.push(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); });

    // carousels
    document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
      const track = root.querySelector<HTMLElement>('.carousel__track');
      const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
      const next = root.querySelector<HTMLButtonElement>('[data-next]');
      if (!track) return;
      const stepSize = () => (track.firstElementChild as HTMLElement)?.offsetWidth + 24 || 400;
      const dirMul = rtl ? -1 : 1;
      const sync = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        const pos = Math.abs(track.scrollLeft);
        if (prev) prev.disabled = pos <= 2;
        if (next) next.disabled = pos >= max;
      };
      const go = (d: number) => track.scrollBy({ left: d * dirMul * stepSize(), behavior: reduce ? 'auto' : 'smooth' });
      const p = () => go(-1), n = () => go(1);
      prev?.addEventListener('click', p); next?.addEventListener('click', n);
      track.addEventListener('scroll', sync, { passive: true }); sync();
      // drag
      let down = false, sx = 0, sl = 0, moved = 0;
      const pd = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; };
      const pm = (e: PointerEvent) => {
        if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
        if (moved > 6) { track.classList.add('is-dragging'); track.scrollLeft = sl - dx; }
      };
      const pu = () => { if (!down) return; down = false; setTimeout(() => track.classList.remove('is-dragging'), 0); };
      const kd = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(rtl ? -1 : 1); if (e.key === 'ArrowLeft') go(rtl ? 1 : -1); };
      track.addEventListener('pointerdown', pd); window.addEventListener('pointermove', pm); window.addEventListener('pointerup', pu); track.addEventListener('keydown', kd);
      cleanups.push(() => {
        prev?.removeEventListener('click', p); next?.removeEventListener('click', n); track.removeEventListener('scroll', sync);
        track.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu); track.removeEventListener('keydown', kd);
      });
    });

    return () => cleanups.forEach((f) => f());
  }, [pathname]);

  return (
    <div className="wipe" ref={wipeRef} aria-hidden="true">
      <div className="wipe__panel" />
      <div className="wipe__mark">
        <BrandSymbol tone="color-dark" />
        <span className="wipe__bar"><i /></span>
      </div>
    </div>
  );
}
