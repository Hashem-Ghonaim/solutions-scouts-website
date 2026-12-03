import type { Messages } from '@/lib/i18n';
import { BrandSymbol } from './Logo';
import { Check, Search } from './Icons';

export function Frame({ url, children, className = '' }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      <div className="frame__bar">
        <span className="frame__dots"><i /><i /><i /></span>
        <span className="frame__url">{url}</span>
      </div>
      {children}
    </div>
  );
}

/** Hero composition: a site mock and a live dashboard card, layered for mouse parallax. */
export function HeroComposition({ m }: { m: Messages['hero']['mock'] }) {
  const bars = [38, 52, 44, 66, 58, 80, 92];
  return (
    <div className="hc" data-parallax aria-hidden="true">
      <div className="hc__layer hc__browser">
        <div className="hc__in" style={{ ['--d' as string]: '0.5s' }}>
          <div className="hc__tilt-a">
            <Frame url={m.url}>
              <div className="site">
                <div className="site__nav">
                  <BrandSymbol className="s-logo" />
                  <span className="s-links"><span>{m.navA}</span><span>{m.navB}</span><span>{m.navC}</span></span>
                  <span className="s-pill">{m.heroBtn}</span>
                </div>
                <div className="site__hero">
                  <div>
                    <p className="site__h">{m.heroTitle}</p>
                    <div style={{ marginTop: 10 }}>
                      <div className="skel" style={{ width: '92%' }} />
                      <div className="skel" style={{ width: '70%' }} />
                    </div>
                    <span className="site__btn">{m.heroBtn}</span>
                  </div>
                  <div className="site__art">
                    <i style={{ width: '78%', height: '16%', left: '-6%', top: '52%', background: '#fff' }} />
                    <i style={{ width: '60%', height: '16%', left: '10%', top: '26%', background: 'rgba(255,255,255,.55)' }} />
                    <i style={{ width: '54%', height: '16%', left: '44%', top: '60%', background: '#F9C301' }} />
                    <i style={{ width: '16%', height: '16%', left: '74%', top: '16%', background: '#F9C301', borderRadius: '50%' }} />
                  </div>
                </div>
                <div className="site__cards">
                  {[0, 1, 2].map((i) => (
                    <div className="site__card" key={i}>
                      <div className="dot" />
                      <div className="skel" style={{ width: '80%' }} />
                      <div className="skel" style={{ width: '55%' }} />
                    </div>
                  ))}
                </div>
              </div>
            </Frame>
          </div>
        </div>
      </div>

      <div className="hc__layer hc__dash">
        <div className="hc__in" style={{ ['--d' as string]: '0.8s' }}>
          <div className="hc__tilt-b">
            <div className="frame">
              <div className="dash">
                <div className="dash__head"><span>{m.dashTitle}</span><span className="live">{m.dashLive}</span></div>
                <div className="dash__kpis">
                  <div className="kpi"><small>{m.revenue}</small><b>$4,820</b><em>+12%</em></div>
                  <div className="kpi"><small>{m.orders}</small><b>128</b><em>+8</em></div>
                </div>
                <div className="bars" aria-label={m.chartLabel}>
                  {bars.map((h, i) => (
                    <i key={i} style={{ ['--h' as string]: `${h}%`, ['--i' as string]: i }} />
                  ))}
                </div>
                <div className="rows">
                  <div className="row row--new"><b>#1045</b><span className="st st--y">{m.newOrder}</span></div>
                  {m.rows.slice(0, 2).map(([id, s], i) => (
                    <div className="row" key={id}><b>{id}</b><span className={`st ${i === 0 ? 'st--y' : ''}`}>{s}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hc__layer hc__chip">
        <div className="hc__in" style={{ ['--d' as string]: '1.3s' }}>
          <span className="chip"><span className="chip__ic"><Check /></span>{m.deployed}</span>
        </div>
      </div>
    </div>
  );
}

/** Café POS mini UI (illustrative). */
export function PosMock() {
  const items = ['Latte', 'Espresso', 'Mocha', 'Croissant', 'Cold brew', 'Muffin'];
  return (
    <div className="pos" dir="ltr">
      <div className="pos__grid">
        {items.map((n, i) => (
          <div className="pos__item" key={n}><i /><b>{n}</b><span>${(2.5 + i * 0.75).toFixed(2)}</span></div>
        ))}
      </div>
      <div className="pos__ticket">
        <b>Order #1045</b>
        <div className="ln"><span>2× Latte</span><span>$7.00</span></div>
        <div className="ln"><span>1× Croissant</span><span>$4.75</span></div>
        <div className="ln"><span>1× Mocha</span><span>$4.00</span></div>
        <div className="ln tot"><span>Total</span><span>$15.75</span></div>
        <div className="pay">Charge</div>
      </div>
    </div>
  );
}

/** Medical device reference mini UI (illustrative). */
export function RefMock() {
  return (
    <div className="ref" dir="ltr">
      <div className="ref__search"><Search /> Search devices or accessories</div>
      <div className="ref__filters"><span>All</span><span>Monitors</span><span>Sensors</span><span>Cables</span></div>
      <div className="ref__list">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div className="ref__card" key={i}>
            <i />
            <div style={{ flex: 1 }}>
              <div className="skel" style={{ width: '85%' }} />
              <div className="skel" style={{ width: '50%' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectMock({ slug, large = false }: { slug: string; large?: boolean }) {
  return (
    <Frame url={slug === 'cafe-pos-system' ? 'pos.cafe.app' : 'devices.reference.app'} className={large ? 'frame--lg' : ''}>
      {slug === 'cafe-pos-system' ? <PosMock /> : <RefMock />}
    </Frame>
  );
}

/** Decorative capsule cluster used across heroes. */
export function Capsules({ variant = 'hero' }: { variant?: 'hero' | 'page' }) {
  if (variant === 'page') {
    return (
      <div className="phero__caps" aria-hidden="true">
        <span className="cap cap--y" style={{ width: '34vw', height: '5.2vw', insetInlineEnd: '-8vw', top: '30%', ['--d' as string]: '0.1s' }} />
        <span className="cap cap--o" style={{ width: '40vw', height: '5.2vw', insetInlineEnd: '2vw', top: '52%', ['--d' as string]: '0.25s' }} />
        <span className="cap cap--n" style={{ width: '22vw', height: '5.2vw', insetInlineEnd: '18vw', top: '14%', ['--d' as string]: '0.35s' }} />
      </div>
    );
  }
  return (
    <div className="hero__capsules" aria-hidden="true">
      <span className="cap cap--n" style={{ width: '46vw', height: '7vw', insetInlineEnd: '-10vw', top: '62%', ['--d' as string]: '0.1s' }} />
      <span className="cap cap--o" style={{ width: '38vw', height: '7vw', insetInlineEnd: '18vw', top: '74%', ['--d' as string]: '0.2s' }} />
      <span className="cap cap--y" style={{ width: '26vw', height: '3.2vw', insetInlineEnd: '-4vw', top: '18%', ['--d' as string]: '0.35s' }} />
      <span className="cap cap--o" style={{ width: '18vw', height: '3.2vw', insetInlineEnd: '12vw', top: '6%', ['--d' as string]: '0.45s' }} />
    </div>
  );
}
