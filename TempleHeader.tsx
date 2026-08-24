import { useState, useEffect } from 'react';

const NAV_ITEMS = ['Home', 'History', 'Events', 'Gallery', 'Contact'];
const GOLD = '#E8C040';
const CREAM = 'rgba(250,244,232,0.85)';
const CREAM_DIM = 'rgba(250,244,232,0.7)';
const MAROON_DEEP = '#5C0E1B';

function NavLink({ label, href }: { label: string; href: string }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "'Cinzel', serif",
        fontSize: '0.82rem', letterSpacing: '0.08em',
        color: hov ? GOLD : CREAM,
        textDecoration: 'none',
        padding: '8px 14px', borderRadius: 20,
        background: hov ? 'rgba(232,192,64,0.1)' : 'transparent',
        transition: 'color 0.2s, background 0.2s',
      }}
    >{label}</a>
  );
}

export default function TempleHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: scrolled
        ? `linear-gradient(180deg, ${MAROON_DEEP} 0%, #7A1425 100%)`
        : 'linear-gradient(180deg, rgba(92,14,27,0.92) 0%, rgba(122,20,37,0.82) 100%)',
      boxShadow: scrolled ? '0 4px 18px rgba(0,0,0,0.35)' : '0 2px 10px rgba(0,0,0,0.2)',
      backdropFilter: 'blur(8px)',
      transition: 'background 0.3s, box-shadow 0.3s',
    }}>
      <div style={{
        textAlign: 'center', padding: '5px 12px',
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '0.8rem', letterSpacing: '2px',
        color: GOLD, background: 'rgba(0,0,0,0.18)',
        textTransform: 'uppercase',
      }}>
        ஓம் சக்தி &nbsp;•&nbsp; Om Shakthi
      </div>

      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px',
      }}>
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'linear-gradient(135deg, #8B1A1A, #5A0A0A)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 12px rgba(232,192,64,0.35)',
          }}>
            <span style={{ fontFamily: 'serif', color: GOLD, fontSize: 18 }}>ॐ</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", color: GOLD, fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.15 }}>
              Arulmigu Adhiparasakthi
            </div>
            <div style={{ fontFamily: "'Cinzel', serif", color: CREAM_DIM, fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Siddhar Peedam, Melmaruvathur
            </div>
          </div>
        </a>

        <nav className="th-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {NAV_ITEMS.map(n => <NavLink key={n} label={n} href={`#${n.toLowerCase()}`} />)}
        </nav>

        <div className="th-desktop-cta" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#gallery" style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8rem', color: CREAM_DIM, textDecoration: 'none', letterSpacing: '0.05em' }}>
            🔴 Live
          </a>
          <a href="#seva" style={{
            background: `linear-gradient(135deg, ${GOLD}, #C8861A)`,
            color: '#2A1610', fontFamily: "'Cinzel', serif",
            fontWeight: 700, fontSize: '0.72rem',
            padding: '8px 20px', borderRadius: 2,
            textDecoration: 'none', letterSpacing: '0.08em',
            boxShadow: '0 3px 10px rgba(232,192,64,0.4)',
          }}>Book Seva</a>
        </div>

        <button
          onClick={() => setMobileOpen(o => !o)}
          className="th-mobile-toggle"
          aria-label="Toggle menu"
          style={{ display: 'none', background: 'none', border: 'none', color: GOLD, fontSize: 24, cursor: 'pointer', padding: '4px 8px' }}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`th-mobile-menu${mobileOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map(n => (
          <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMobileOpen(false)} style={{
            fontFamily: "'Cinzel', serif", color: CREAM, fontSize: '0.85rem',
            letterSpacing: '0.12em', textDecoration: 'none',
            padding: '10px 0', display: 'block',
            borderBottom: '1px solid rgba(200,150,12,0.15)',
          }}>{n}</a>
        ))}
        <a href="#seva" style={{
          display: 'block', textAlign: 'center', marginTop: 12,
          background: `linear-gradient(135deg, ${GOLD}, #C8861A)`,
          color: '#2A1610', fontFamily: "'Cinzel', serif",
          fontWeight: 700, fontSize: '0.75rem',
          padding: '10px 20px', borderRadius: 2,
          textDecoration: 'none', letterSpacing: '0.08em',
        }}>Book Seva Online</a>
      </div>

      <div style={{
        height: 6, width: '100%',
        backgroundImage: `radial-gradient(circle, ${GOLD} 1.6px, transparent 1.6px)`,
        backgroundSize: '14px 6px', backgroundPosition: 'center',
        backgroundRepeat: 'repeat-x', opacity: 0.7,
      }} />

      <style>{`
        @media (max-width: 1024px) {
          .th-desktop-nav  { display: none !important; }
          .th-desktop-cta  { display: none !important; }
          .th-mobile-toggle { display: block !important; }
        }
        .th-mobile-menu {
          max-height: 0; overflow: hidden;
          background: #3B0505; padding: 0 24px;
          transition: max-height 0.35s ease, padding 0.35s ease;
        }
        .th-mobile-menu.open { max-height: 400px; padding: 12px 24px 20px; }
      `}</style>
    </header>
  );
}
