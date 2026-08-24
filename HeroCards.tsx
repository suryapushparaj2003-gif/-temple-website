import { useState } from 'react';

/* ── Corner flourish ── */
export function CornerFlourish({ deg = 0, color = 'rgba(232,169,77,0.5)' }: { deg?: number; color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none"
      style={{ transform: `rotate(${deg}deg)`, display: 'block', flexShrink: 0 }}>
      <path d="M2 24 L2 5 Q2 2 5 2 L24 2" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M2 13 Q7 13 7 8" stroke={color} strokeWidth="0.75" fill="none" strokeLinecap="round" />
      <circle cx="2" cy="2" r="1.4" fill={color} />
    </svg>
  );
}

/* ── Flanking rule flourish ── */
export function FlourishRule({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="38" height="8" viewBox="0 0 38 8" fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <line x1="0" y1="4" x2="26" y2="4" stroke="rgba(232,169,77,0.4)" strokeWidth="0.7" />
      <circle cx="29.5" cy="4" r="1.3" fill="rgba(180,23,42,0.65)" />
      <circle cx="34.5" cy="4" r="0.75" fill="rgba(232,169,77,0.38)" />
    </svg>
  );
}

/* ── Dotted progress strip ── */
function DottedProgress({ playing }: { playing: boolean }) {
  const filled = playing ? 9 : 3;
  return (
    <div style={{ width: '100%', position: 'relative', height: 14 }}>
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0,
        height: 1, background: 'rgba(180,23,42,0.15)', transform: 'translateY(-50%)',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', height: '100%' }}>
        {Array.from({ length: 26 }, (_, i) => (
          <div key={i} style={{
            width: i < filled ? 5 : 3, height: i < filled ? 5 : 3,
            borderRadius: '50%',
            background: i < filled ? '#B4172A' : 'rgba(180,23,42,0.25)',
            flexShrink: 0,
            transition: 'background 0.35s, width 0.25s, height 0.25s',
          }} />
        ))}
      </div>
    </div>
  );
}

/* ── Daily Mantra Card ── */
export function MantraCard({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{
      background: 'rgba(10,8,6,0.82)',
      backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
      border: '1px solid rgba(232,169,77,0.3)', borderRadius: 14,
      padding: '22px 20px 20px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 15,
      position: 'relative',
      boxShadow: '0 10px 50px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(232,169,77,0.07)',
    }}>
      <div style={{ position: 'absolute', top: 7, left: 7 }}><CornerFlourish deg={0} /></div>
      <div style={{ position: 'absolute', top: 7, right: 7 }}><CornerFlourish deg={90} /></div>
      <div style={{ position: 'absolute', bottom: 7, right: 7 }}><CornerFlourish deg={180} /></div>
      <div style={{ position: 'absolute', bottom: 7, left: 7 }}><CornerFlourish deg={270} /></div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
        <FlourishRule />
        <span style={{ fontFamily: 'Cinzel, serif', fontSize: 9, color: '#E8A94D', letterSpacing: '0.35em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          Day 24
        </span>
        <FlourishRule flip />
      </div>

      <div style={{ fontFamily: 'Cinzel, serif', fontSize: 8, color: 'rgba(232,169,77,0.45)', letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: -8 }}>
        Daily Mantra
      </div>

      <button
        onClick={onToggle}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        aria-label={playing ? 'Pause mantra' : 'Play mantra'}
        style={{
          width: 78, height: 78, borderRadius: '50%', border: 'none', cursor: 'pointer',
          background: 'radial-gradient(circle at 36% 32%, #FFD98A 0%, #F5A623 38%, #E8620A 72%, #B4172A 100%)',
          boxShadow: hov
            ? '0 0 52px 22px rgba(255,140,26,0.76), 0 0 0 3px rgba(232,169,77,0.32)'
            : '0 0 32px 12px rgba(255,140,26,0.52), 0 0 0 2px rgba(232,169,77,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, color: 'rgba(255,255,255,0.95)',
          transform: hov ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.18s, box-shadow 0.2s',
        }}
      >
        {playing ? '⏸' : '▶'}
      </button>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'Cinzel, serif', fontSize: 13, color: '#FFD98A', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 5, textShadow: '0 0 16px rgba(232,169,77,0.32)' }}>
          Om Namah Shivaya
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.33)', letterSpacing: '0.08em' }}>
          Listen to today's mantra
        </div>
      </div>

      <DottedProgress playing={playing} />
    </div>
  );
}

/* ── Sun ornament ── */
function SunOrnament() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="6" fill="#B4172A" />
      <circle cx="14" cy="14" r="8.2" stroke="#B4172A" strokeWidth="0.8" fill="none" opacity="0.45" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI * 2) / 8;
        return <line key={i}
          x1={14 + Math.cos(a) * 9.5} y1={14 + Math.sin(a) * 9.5}
          x2={14 + Math.cos(a) * 13}  y2={14 + Math.sin(a) * 13}
          stroke="#B4172A" strokeWidth="1.2" strokeLinecap="round" />;
      })}
    </svg>
  );
}

function ArrowFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <line x1="4" y1="5" x2="20" y2="5" stroke="rgba(180,23,42,0.48)" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M8 2 L2 5 L8 8" stroke="rgba(180,23,42,0.48)" strokeWidth="0.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Devotional Quote Card ── */
export function QuoteCard() {
  return (
    <div style={{
      background: '#F7ECD3', borderRadius: 3,
      border: '1.5px solid rgba(180,23,42,0.2)',
      boxShadow: 'inset 0 0 0 6px rgba(180,23,42,0.06), 0 10px 50px rgba(0,0,0,0.5)',
      padding: '26px 26px 22px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(100,58,18,0.10) 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
      <div style={{ position: 'absolute', top: 6, left: 6 }}><CornerFlourish deg={0}   color="rgba(180,23,42,0.32)" /></div>
      <div style={{ position: 'absolute', top: 6, right: 6 }}><CornerFlourish deg={90}  color="rgba(180,23,42,0.32)" /></div>
      <div style={{ position: 'absolute', bottom: 6, right: 6 }}><CornerFlourish deg={180} color="rgba(180,23,42,0.32)" /></div>
      <div style={{ position: 'absolute', bottom: 6, left: 6 }}><CornerFlourish deg={270} color="rgba(180,23,42,0.32)" /></div>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
        <ArrowFlourish />
        <SunOrnament />
        <ArrowFlourish flip />
      </div>

      <blockquote style={{
        position: 'relative', margin: 0,
        fontFamily: 'Georgia, "EB Garamond", serif',
        fontSize: 15.5, lineHeight: 1.88,
        color: '#2A1104', textAlign: 'center', fontStyle: 'italic',
      }}>
        "The divine flame that burns within you is the same light that illuminates the cosmos. Seek, and you shall find the eternal."
      </blockquote>

      <p style={{ position: 'relative', margin: 0, fontFamily: 'Georgia, "EB Garamond", serif', fontSize: 12.5, color: '#7A5C2A', letterSpacing: '0.05em' }}>
        — Daily Reflection
      </p>

      <div style={{ position: 'relative', display: 'flex', gap: 7, alignItems: 'center' }}>
        <div style={{ width: 3,   height: 3,   borderRadius: '50%', background: 'rgba(122,92,42,0.38)' }} />
        <div style={{ width: 4.5, height: 4.5, borderRadius: '50%', background: 'rgba(180,23,42,0.38)' }} />
        <div style={{ width: 3,   height: 3,   borderRadius: '50%', background: 'rgba(122,92,42,0.38)' }} />
      </div>
    </div>
  );
}
