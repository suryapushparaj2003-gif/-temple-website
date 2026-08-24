import { useState, useEffect } from 'react';
import templeImg  from '@/imports/ChatGPT_Image_Aug_23__2026__06_23_16_PM__2_.png';
import statueImg  from '@/imports/ChatGPT_Image_Aug_22__2026__03_48_38_PM-Photoroom.png';
import stoneImg   from '@/imports/ChatGPT_Image_Aug_23__2026__12_27_42_PM-Photoroom.png';
import mandalaImg from '@/imports/OmDrumSign-Photoroom.png';
import NavaratriSection from '@/NavaratriSection';
import PoojaTimings from '@/PoojaTimings';
import WatchColumn from '@/WatchColumn';
import TempleServices from '@/TempleServices';
import NoticeTicker from '@/NoticeTicker';
import JourneyTimeline from '@/JourneyTimeline';
import SiteFooter from '@/SiteFooter';
import StorybookReader from '@/BookReader';
import { CornerFlourish, FlourishRule, MantraCard, QuoteCard } from '@/HeroCards';

const NAV = ['Home', 'About', 'Gallery', 'Contact'];

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

function sr(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5;
  return x - Math.floor(x);
}

const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  x:        sr(i * 3 + 0) * 100,
  yStart:   20 + sr(i * 3 + 1) * 75,
  size:     2 + sr(i * 3 + 2) * 2.5,
  op:       0.22 + sr(i * 7 + 1) * 0.55,
  dur:      5 + sr(i * 5 + 2) * 8,
  delay:    -(sr(i * 11 + 3) * 12),
  twinkDur: 2 + sr(i * 7 + 5) * 2.5,
  twinkDel: -(sr(i * 13 + 7) * 4),
  swayAmp:  4 + sr(i * 9 + 4) * 12,
}));

const PETALS = Array.from({ length: 2 }, (_, i) => ({
  x:     20 + sr(i * 17 + 0) * 60,
  size:  7 + sr(i * 17 + 1) * 8,
  color: i % 3 === 0 ? '#E8912D' : i % 3 === 1 ? '#B4172A' : '#FFD98A',
  dur:   12 + sr(i * 17 + 2) * 14,
  delay: -(sr(i * 17 + 3) * 14),
  rot:   sr(i * 17 + 4) * 360,
}));

const RAYS = [
  { angle: -28, x: 48, y: 12, w: 130, h: 520 },
  { angle:   8, x: 50, y: 12, w: 100, h: 560 },
  { angle:  38, x: 53, y: 16, w: 80,  h: 440 },
];

const WISPS = [
  { x: 50, delay: '0s', dur: '9s', rot: 3 },
];

const FLAMES = [
  { x: 50, y: 5,  size: 105, blur: 18, op: 0.90, dur: 2.4, del: -0.8 },
  { x: 45, y: 8,  size: 125, blur: 26, op: 0.50, dur: 3.0, del: -1.5 },
];

const BOKEH = [
  { x: 50, y: 42, size: 300, blur: 80, op: 0.07, warm: 140, dur: 8.5, del: -4.0 },
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? clamp(window.scrollY / max, 0, 1) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onScroll2 = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll2, { passive: true });
    return () => window.removeEventListener('scroll', onScroll2);
  }, []);

  // Load the Tamil devotional display face once, alongside the rest of the type system.
  useEffect(() => {
    const id = 'kavivanar-font-link';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Kavivanar&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Instant transition: completes by 1.5% scrolled — fires almost the moment scrolling starts.
  const transitionProgress = clamp(progress / 0.015, 0, 1);
  const bgY       = Math.min(15, progress * 30);
  const bgOp      = clamp(1 - transitionProgress, 0, 1); // reaches exactly 0 -> temple image fully hidden
  const panelProg = transitionProgress;
  const cardProg  = panelProg;
  const hintOp    = clamp(1 - progress * 10, 0, 1);
  const atmosOp   = clamp(0.45 + transitionProgress * 0.55, 0.45, 1);
  const statueProg = transitionProgress; // reaches exactly 1 -> stone statue fully shown
  const pushIn    = 1 + transitionProgress * 0.025;

  return (
    <div style={{ background: '#0A0A0A' }}>
      {/* Bare-minimum scroll track — transition fires almost the instant you touch the scroll. */}
      <div style={{ height: '105vh' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>

          <div style={{ position: 'absolute', inset: 0, background: '#0A0A0A', zIndex: 0 }} />

          <style>{`
            @keyframes mandalaSpin {
              from { transform: rotate(0deg); }
              to   { transform: rotate(360deg); }
            }
          `}</style>

          <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
            <video
              autoPlay loop muted playsInline
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover', display: 'block', filter: 'brightness(0.6)', zIndex: 2,
              }}
            >
              <source src="https://aswayogamfoundation.org/wp-content/uploads/2026/08/Melamruvathu-Kovil-Video_1.mp4" type="video/mp4" />
            </video>

            <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              <div style={{
                position: 'absolute', bottom: '12%', left: '50%',
                width: 650, height: 420, transform: 'translateX(-50%)',
                background: 'radial-gradient(ellipse, rgba(200,80,10,0.22) 0%, rgba(150,45,5,0.10) 45%, transparent 70%)',
                filter: 'blur(45px)',
                animation: 'ambientPulse 4.5s ease-in-out infinite',
              }} />
              {FLAMES.map((f, i) => (
                <div key={i} style={{
                  position: 'absolute', left: `${f.x}%`, bottom: `${f.y}%`,
                  width: f.size, height: f.size, transform: 'translateX(-50%)',
                  background: `radial-gradient(circle at 50% 65%, rgba(255,145,20,${f.op}) 0%, rgba(210,80,10,${f.op * 0.6}) 38%, rgba(160,30,5,${f.op * 0.28}) 65%, transparent 100%)`,
                  filter: `blur(${f.blur}px)`, borderRadius: '50% 50% 42% 42%',
                  animation: `flameFlicker ${f.dur}s ease-in-out ${f.del}s infinite`,
                }} />
              ))}
              {BOKEH.map((b, i) => (
                <div key={i} style={{
                  position: 'absolute', left: `${b.x}%`, top: `${b.y}%`,
                  width: b.size, height: b.size,
                  transform: 'translateX(-50%) translateY(-50%)',
                  background: `radial-gradient(circle, rgba(255,${b.warm},40,${b.op}) 0%, transparent 70%)`,
                  filter: `blur(${b.blur}px)`, borderRadius: '50%',
                  animation: `bokehFloat ${b.dur}s ease-in-out ${b.del}s infinite`,
                }} />
              ))}
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.38)' }} />
            </div>
          </div>

          <div style={{
            position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 55% 45% at 50% 65%, rgba(180,23,42,0.09) 0%, transparent 70%)',
            opacity: cardProg,
          }} />

          <div style={{
            position: 'absolute', inset: 0, zIndex: 3,
            transform: `translateY(-${bgY}vh) scale(${pushIn})`, opacity: bgOp,
            willChange: 'transform, opacity',
          }}>
            <img
              src={templeImg}
              alt="Golden South Indian temple at sunrise"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.12) 65%, rgba(0,0,0,0.52) 100%)',
            }} />
          </div>

          <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none', opacity: atmosOp }}>
            {RAYS.map((r, i) => (
              <div key={i} style={{
                position: 'absolute', left: `${r.x}%`, top: `${r.y}%`,
                width: r.w, height: r.h,
                transform: `translateX(-50%) rotate(${r.angle}deg)`,
                transformOrigin: 'top center',
                background: 'linear-gradient(to bottom, rgba(255,180,80,0.22) 0%, rgba(255,180,80,0.06) 55%, transparent 100%)',
                filter: 'blur(22px)',
                animation: `rayShimmer ${5 + i * 0.9}s ease-in-out ${-i * 1.2}s infinite`,
              }} />
            ))}
          </div>

          <div style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none', opacity: atmosOp }}>
            {PARTICLES.map((p, i) => (
              <div key={i} style={{
                position: 'absolute', left: `${p.x}%`, top: `${p.yStart}%`,
                width: p.size, height: p.size, borderRadius: '50%',
                background: `rgba(255,225,170,${p.op})`,
                boxShadow: `0 0 ${p.size * 2.5}px rgba(255,210,140,${p.op * 0.5})`,
                animation: [
                  `particleDrift ${p.dur}s linear ${p.delay}s infinite`,
                  `particleTwinkle ${p.twinkDur}s ease-in-out ${p.twinkDel}s infinite`,
                ].join(', '),
                ['--sway' as string]: `${p.swayAmp}px`,
              }} />
            ))}
          </div>

          <div style={{ position: 'absolute', inset: 0, zIndex: 6, pointerEvents: 'none', opacity: atmosOp }}>
            {WISPS.map((w, i) => (
              <div key={i} style={{
                position: 'absolute', left: `${w.x}%`, bottom: '8%',
                width: 18, height: 240,
                transform: `translateX(-50%) rotate(${w.rot}deg)`,
                transformOrigin: 'bottom center',
                background: 'linear-gradient(to top, rgba(255,240,220,0.18) 0%, rgba(255,240,220,0.10) 40%, rgba(255,240,220,0.03) 75%, transparent 100%)',
                filter: 'blur(10px)', borderRadius: '50% 50% 0 0',
                animation: `smokeDrift ${w.dur} ease-in-out ${w.delay} infinite`,
              }} />
            ))}
          </div>

          <div style={{ position: 'absolute', inset: 0, zIndex: 7, pointerEvents: 'none', opacity: atmosOp }}>
            {PETALS.map((p, i) => (
              <div key={i} style={{
                position: 'absolute', left: `${p.x}%`, top: '-4%',
                width: p.size, height: p.size * 0.55,
                borderRadius: '50% 50% 40% 40%',
                background: p.color, opacity: 0.72, filter: 'blur(0.5px)',
                animation: `petalFall ${p.dur}s ease-in ${p.delay}s infinite`,
                transform: `rotate(${p.rot}deg)`, transformOrigin: 'center center',
              }} />
            ))}
          </div>

          <div style={{
            position: 'absolute',
            bottom: 'calc(62vh - 55px + 175px - 260px)',
            left: '50%', transform: 'translateX(-50%)',
            width: 520, height: 520, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,140,26,0.18) 0%, rgba(255,100,20,0.08) 40%, transparent 70%)',
            filter: 'blur(32px)', zIndex: 8, pointerEvents: 'none',
            animation: 'outerHaloBreath 5s ease-in-out infinite',
            opacity: atmosOp,
          }} />

          <div style={{
            position: 'absolute', bottom: 0, left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9,
            paddingLeft: 33, paddingRight: 33,
            marginLeft: 27, marginRight: 27,
            opacity: 1,
          }}>
            <div style={{ position: 'relative', height: '62vh' }}>
              <div style={{
                position: 'absolute', top: -55, left: '50%', marginLeft: -175,
                width: 350, height: 350, zIndex: 0,
              }}>
                <div style={{
                  position: 'absolute', inset: -170, borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,150,30,0.22) 25%, rgba(255,120,20,0.10) 55%, transparent 75%)',
                  filter: 'blur(60px)',
                  animation: 'pulseGlow 3s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
                <img
                  src={mandalaImg} alt="" aria-hidden="true"
                  style={{
                    width: '100%', height: '100%', position: 'relative', zIndex: 1,
                    animation: 'mandalaSpin 40s linear infinite',
                    transformOrigin: '50% 50%',
                  }}
                />
              </div>
              <div style={{
                position: 'relative', height: '100%',
                display: 'flex', justifyContent: 'center', zIndex: 1,
              }}>
                <img
                  src={statueImg}
                  alt="Revered spiritual guru in red robes seated in meditation"
                  style={{
                    position: 'relative', height: '100%', width: 'auto', display: 'block',
                    filter: 'drop-shadow(0 6px 40px rgba(255,200,100,0.26))',
                    opacity: 1 - statueProg,
                    visibility: statueProg >= 1 ? 'hidden' : 'visible',
                  }}
                />
                <img
                  src={stoneImg}
                  alt="Guru immortalized as a stone statue, adorned with garlands"
                  style={{
                    position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                    height: '100%', width: 'auto', display: 'block',
                    filter: 'drop-shadow(0 6px 40px rgba(255,200,100,0.26))',
                    opacity: statueProg,
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{
            position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 45%, rgba(0,0,0,0.16) 100%)',
          }} />

          <header style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
            background: scrolled
              ? 'linear-gradient(180deg,#5C0E1B 0%,#7A1425 100%)'
              : 'linear-gradient(180deg,rgba(92,14,27,0.88) 0%,rgba(122,20,37,0.72) 100%)',
            boxShadow: scrolled ? '0 4px 18px rgba(0,0,0,0.35)' : 'none',
            backdropFilter: 'blur(6px)',
            transition: 'background 0.3s, box-shadow 0.3s',
          }}>
            <div style={{
              textAlign: 'center', padding: '4px 12px',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.78rem', letterSpacing: '2px',
              color: '#E8C040', background: 'rgba(0,0,0,0.18)',
              textTransform: 'uppercase',
            }}>
              ஓம் சக்தி &nbsp;•&nbsp; Om Shakthi
            </div>

            <div style={{
              maxWidth: 1280, margin: '0 auto',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 24px',
            }}>
              <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#8B1A1A,#5A0A0A)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(232,192,64,0.35)',
                }}>
                  <span style={{ fontFamily: 'serif', color: '#E8C040', fontSize: 17 }}>ॐ</span>
                </div>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", color: '#E8C040', fontSize: '0.92rem', fontWeight: 700, lineHeight: 1.15 }}>
                    Arulmigu Adhiparasakthi
                  </div>
                  <div style={{ fontFamily: "'Cinzel',serif", color: 'rgba(250,244,232,0.65)', fontSize: '0.52rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    Siddhar Peedam, Melmaruvathur
                  </div>
                </div>
              </a>

              <nav className="th-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {['Home','History','Events','Gallery','Contact'].map(n => (
                  <NavLink key={n}>{n}</NavLink>
                ))}
              </nav>

              <div className="th-desktop-cta" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <a href="#gallery" style={{ fontFamily: "'Cinzel',serif", fontSize: '0.78rem', color: 'rgba(250,244,232,0.7)', textDecoration: 'none' }}>
                  🔴 Live
                </a>
                <a href="#seva" style={{
                  background: 'linear-gradient(135deg,#E8C040,#C8861A)',
                  color: '#2A1610', fontFamily: "'Cinzel',serif",
                  fontWeight: 700, fontSize: '0.7rem',
                  padding: '7px 18px', borderRadius: 2,
                  textDecoration: 'none', letterSpacing: '0.07em',
                  boxShadow: '0 3px 10px rgba(232,192,64,0.4)',
                }}>Book Seva</a>
              </div>

              <button
                onClick={() => setMobileOpen(o => !o)}
                className="th-mobile-toggle"
                aria-label="Toggle menu"
                style={{ display: 'none', background: 'none', border: 'none', color: '#E8C040', fontSize: 22, cursor: 'pointer', padding: '4px 6px' }}
              >
                {mobileOpen ? '✕' : '☰'}
              </button>
            </div>

            {mobileOpen && (
              <div style={{ background: '#3B0505', padding: '12px 24px 20px' }}>
                {['Home','History','Events','Gallery','Contact'].map(n => (
                  <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMobileOpen(false)} style={{
                    fontFamily: "'Cinzel',serif", color: 'rgba(250,244,232,0.85)', fontSize: '0.85rem',
                    letterSpacing: '0.12em', textDecoration: 'none',
                    padding: '10px 0', display: 'block',
                    borderBottom: '1px solid rgba(200,150,12,0.15)',
                  }}>{n}</a>
                ))}
                <a href="#seva" style={{
                  display: 'block', textAlign: 'center', marginTop: 12,
                  background: 'linear-gradient(135deg,#E8C040,#C8861A)',
                  color: '#2A1610', fontFamily: "'Cinzel',serif",
                  fontWeight: 700, fontSize: '0.75rem',
                  padding: '10px 20px', borderRadius: 2,
                  textDecoration: 'none', letterSpacing: '0.08em',
                }}>Book Seva Online</a>
              </div>
            )}

            <div style={{
              height: 5, width: '100%',
              backgroundImage: 'radial-gradient(circle,#E8C040 1.4px,transparent 1.4px)',
              backgroundSize: '14px 5px', backgroundPosition: 'center',
              backgroundRepeat: 'repeat-x', opacity: 0.6,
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

          <div style={{
            position: 'absolute', bottom: 38, left: '50%',
            zIndex: 25, pointerEvents: 'none', userSelect: 'none',
            opacity: hintOp,
            animation: 'scrollFloat 2.4s ease-in-out infinite',
            fontFamily: 'Inter, sans-serif', fontSize: 9.5,
            color: '#FFD98A', letterSpacing: '0.24em', textTransform: 'uppercase',
          }}>
            ↓ &thinsp; Scroll to Reveal &thinsp; ↓
          </div>

          <div style={{
            position: 'absolute', left: 48, top: '50%',
            transform: `translateX(${(1 - panelProg) * -70}px) translateY(-50%)`,
            opacity: panelProg, zIndex: 20, width: 284,
            pointerEvents: panelProg > 0.05 ? 'auto' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
          }}>
            <DivineTitle align="left" width={179}>ஓம் சக்தி</DivineTitle>
            <MantraCard playing={playing} onToggle={() => setPlaying(p => !p)} />
          </div>

          <div style={{
            position: 'absolute', right: 48, top: '50%',
            transform: `translateX(${(1 - panelProg) * 70}px) translateY(-50%)`,
            opacity: panelProg, zIndex: 20, width: 308,
            filter: `blur(${(1 - panelProg) * 6}px)`,
            pointerEvents: panelProg > 0.05 ? 'auto' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
          }}>
            <DivineTitle align="right" width={184}>பராசக்தி</DivineTitle>
            <QuoteCard />
          </div>

        </div>
      </div>

      {/* Scrolling notices — sits right under the hero, before the deeper story content */}
      <NoticeTicker />

      {/* Temple history / journey through the eras — now shown right after the notice ticker */}
      <JourneyTimeline />

      <TempleServices />
      <StorybookReader />

      <NavaratriSection />
      <PoojaTimings />
      <WatchColumn />
      <SiteFooter />
    </div>
  );
}

/* ── Divine Tamil headline ──────────────────────────────────────────────── */
function DivineTitle({ children, align = 'left', width }: { children: string; align?: 'left' | 'right'; width?: string | number }) {
  return (
    <div style={{
      position: 'relative',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      width: '100%',
    }}>
      <span style={{
        fontFamily: '"Kavoon", cursive',
        fontSize: 30,
        lineHeight: 1,
        letterSpacing: '0.01em',
        textAlign: align === 'left' ? 'left' : 'right',
        width: width ?? '100%',
        background: 'linear-gradient(180deg, #FFE9A8 0%, #F6C453 55%, #C8860A 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        textShadow: '0 0 18px rgba(246,196,83,0.5)',
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.55))',
        userSelect: 'none',
      }}>
        {children}
      </span>
      <div style={{
        marginTop: 6,
        width: '58%',
        alignSelf: align === 'left' ? 'flex-start' : 'flex-end',
        height: 1,
        background: 'linear-gradient(90deg, rgba(246,196,83,0.9), rgba(246,196,83,0))',
        transform: align === 'right' ? 'scaleX(-1)' : 'none',
        opacity: 0.85,
      }} />
    </div>
  );
}

/* ── Nav link ───────────────────────────────────────────────────────────── */
function NavLink({ children }: { children: string }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href="#"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: 'Inter, sans-serif', fontSize: 13,
        color: hov ? '#FFD98A' : 'white',
        textDecoration: 'none', letterSpacing: '0.06em',
        transition: 'color 0.22s',
      }}
    >
      {children}
    </a>
  );
}