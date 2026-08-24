import { useState, useEffect, useRef } from 'react';

const GOLD       = '#D4AF37';
const GOLD_LIGHT = '#F0D28E';
const CREAM      = '#F3E4C8';
const CREAM_DIM  = '#D8C6A5';
const FLAME1     = '#FFB23E';
const FLAME2     = '#FFE58A';
const BG         = '#2E0E14';
const BG2        = '#3D141B';
const LINE_COL   = '#6E4A2E';

interface PoojaEvent {
  time: string;
  mins: number;
  title: string;
  color: string;
  text: string;
  x: number;
  y: number;
}

const EVENTS: PoojaEvent[] = [
  { time: '3:00 AM',        mins: 180,  title: 'Opening',        color: '#E0A63C', text: '#3D2600', x: 40,   y: 20  },
  { time: '3:00–4:00 AM',   mins: 180,  title: 'Abishekam',      color: '#3FA391', text: '#ffffff', x: 320,  y: 250 },
  { time: '4:00–5:30 AM',   mins: 240,  title: 'Alangaram',      color: '#6C9BD1', text: '#ffffff', x: 600,  y: 20  },
  { time: '5:30 AM',        mins: 330,  title: 'Darshan starts', color: '#E8C24B', text: '#3D2600', x: 880,  y: 250 },
  { time: '11:00 AM',       mins: 660,  title: 'Guru pooja',     color: '#D96A47', text: '#ffffff', x: 1160, y: 20  },
  { time: '8:00 PM',        mins: 1200, title: 'Temple closes',  color: '#B478BE', text: '#ffffff', x: 1440, y: 250 },
];
const EW = 260, EH = 110;

function pad(n: number) { return n.toString().padStart(2, '0'); }

function connPath(e: PoojaEvent, next: PoojaEvent) {
  const x1 = e.x + EW, y1 = e.y + EH / 2;
  const x2 = next.x,   y2 = next.y + EH / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

const TICKS = Array.from({ length: 12 }, (_, i) => {
  const deg = i * 30, rad = (deg * Math.PI) / 180;
  return {
    x1: 150 + 96 * Math.sin(rad), y1: 150 - 96 * Math.cos(rad),
    x2: 150 + 112 * Math.sin(rad), y2: 150 - 112 * Math.cos(rad),
  };
});

export default function PoojaTimings() {
  const [time, setTime] = useState(new Date());
  const [trailTime, setTrailTime] = useState(new Date());
  const trailRefs = useRef<(SVGPathElement | null)[]>([]);
  const moverRef  = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTrailTime(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const h = time.getHours(), m = time.getMinutes(), s = time.getSeconds();
  const secDeg  = s * 6;
  const minDeg  = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;
  const h12 = (h % 12) || 12;
  const ampm = h < 12 ? 'AM' : 'PM';
  const digital = `${pad(h12)}:${pad(m)}:${pad(s)} ${ampm}`;
  const dateline = time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  const nowMin = h * 60 + m + s / 60;
  let activeIdx = -1;
  for (let i = 0; i < EVENTS.length; i++) {
    if (nowMin >= EVENTS[i].mins) activeIdx = i; else break;
  }

  useEffect(() => {
    const nowMinExact = trailTime.getHours() * 60 + trailTime.getMinutes() + trailTime.getSeconds() / 60;
    let ai = -1;
    for (let i = 0; i < EVENTS.length; i++) {
      if (nowMinExact >= EVENTS[i].mins) ai = i; else break;
    }

    trailRefs.current.forEach((trail, i) => {
      if (!trail) return;
      const len = trail.getTotalLength();
      trail.setAttribute('stroke-dasharray', String(len));
      if (ai >= EVENTS.length - 1) {
        trail.setAttribute('stroke-dashoffset', '0');
      } else if (i < ai) {
        trail.setAttribute('stroke-dashoffset', '0');
      } else if (i === ai) {
        const segStart = EVENTS[ai].mins, segEnd = EVENTS[ai + 1].mins;
        const frac = Math.max(0, Math.min(1, (nowMinExact - segStart) / (segEnd - segStart)));
        trail.setAttribute('stroke-dashoffset', String(len * (1 - frac)));
        if (moverRef.current) {
          const pt = trail.getPointAtLength(frac * len);
          moverRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
          moverRef.current.style.display = 'block';
        }
      } else {
        trail.setAttribute('stroke-dashoffset', String(trail.getTotalLength()));
      }
    });

    if (ai < 0 || ai >= EVENTS.length - 1) {
      if (moverRef.current) moverRef.current.style.display = 'none';
    }
  }, [trailTime]);

  return (
    <section style={{
      background: 'rgb(96, 3, 3)',
      color: CREAM,
      fontFamily: "'Inter', sans-serif",
      padding: '60px 32px 72px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Dot-grid texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(circle, ${GOLD} 1px, transparent 1px)`,
        backgroundSize: '32px 32px', opacity: 0.045,
      }} />

      {/* Om mark top */}
      <div style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', fontFamily: "'Cinzel',serif", color: GOLD, opacity: 0.65, fontSize: 18, letterSpacing: 2 }}>ॐ</div>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>

        {/* ── Header ── */}
        <header style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 13, letterSpacing: 6, color: GOLD, textTransform: 'uppercase' }}>
            Divine Schedule
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(32px,4vw,52px)', fontWeight: 600, color: CREAM, lineHeight: 1.08, marginTop: 10 }}>
            Daily Pooja Timings
          </div>
          <div style={{ width: 90, height: 1, background: GOLD, margin: '16px auto 0', opacity: 0.55 }} />
        </header>

        {/* ── Clock ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginBottom: 36 }}>
          <svg width="150" height="150" viewBox="0 0 300 300" role="img" aria-label="Live analog clock">
            <circle cx="150" cy="150" r="128" fill="none" stroke={GOLD} strokeWidth="16" strokeLinecap="round" />
            {TICKS.map((t, i) => (
              <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={GOLD} strokeWidth="8" strokeLinecap="round" />
            ))}
            <line x1="150" y1="150" x2="150" y2="90"  stroke={CREAM}  strokeWidth="12" strokeLinecap="round" transform={`rotate(${hourDeg} 150 150)`} />
            <line x1="150" y1="150" x2="150" y2="60"  stroke={CREAM}  strokeWidth="10" strokeLinecap="round" transform={`rotate(${minDeg} 150 150)`} />
            <line x1="150" y1="172" x2="150" y2="48"  stroke={FLAME1} strokeWidth="4"  strokeLinecap="round" transform={`rotate(${secDeg} 150 150)`} />
            <circle cx="150" cy="150" r="12" fill={GOLD} />
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 'clamp(20px,2.5vw,34px)', fontWeight: 500, color: GOLD_LIGHT, letterSpacing: 2 }}>
              {digital}
            </div>
            <div style={{ fontSize: 13, color: CREAM_DIM, letterSpacing: 1, marginTop: 6 }}>
              {dateline}
            </div>
          </div>
        </div>

        {/* ── Timeline ── */}
        <div style={{ width: '100%', maxWidth: 1100, overflowX: 'auto' }}>
          <svg viewBox="0 0 1740 380" style={{ width: '100%', minWidth: 700, height: 'auto', display: 'block' }} role="img">
            <title>Pooja timings — daily schedule</title>

            {EVENTS.slice(0, -1).map((e, i) => {
              const d = connPath(e, EVENTS[i + 1]);
              return (
                <g key={i}>
                  <path d={d} stroke={LINE_COL} strokeWidth="3" fill="none" />
                  <path
                    d={d}
                    ref={el => { trailRefs.current[i] = el; }}
                    stroke={GOLD_LIGHT} strokeWidth="3.5" fill="none"
                    strokeDasharray="9999" strokeDashoffset="9999"
                  />
                </g>
              );
            })}

            {/* Diya mover */}
            <g ref={moverRef} style={{ display: 'none' }}>
              <ellipse cx="0" cy="6" rx="13" ry="6" fill="#7a3b1e" />
              <path d="M-13 6 Q0 15 13 6 L11 9 Q0 14 -11 9 Z" fill="#5c2a13" />
              <path d="M0 -16 C5 -10, 4 -3, 0 1 C-4 -3, -5 -10, 0 -16 Z" fill={FLAME1} />
              <path d="M0 -11 C2.5 -7, 2.5 -2, 0 0 C-2.5 -2, -2.5 -7, 0 -11 Z" fill={FLAME2} />
            </g>

            {EVENTS.map((e, i) => {
              const isActive = i === activeIdx;
              return (
                <g key={i} opacity={isActive ? 1 : 0.55} style={{ transition: 'opacity 0.4s' }}>
                  <rect x={e.x} y={e.y} width={EW} height={EH} rx="12" fill={e.color} stroke={BG2} strokeWidth={isActive ? 5 : 2.5} />
                  <text x={e.x + EW / 2} y={e.y + 46} textAnchor="middle" fill={e.text} fontSize="23" fontFamily="'Inter',sans-serif" fontWeight="600">
                    {e.title}
                  </text>
                  <text x={e.x + EW / 2} y={e.y + 76} textAnchor="middle" fill={e.text} fontSize="17" fontFamily="'IBM Plex Mono',monospace">
                    {e.time}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* ── Footer ── */}
        <footer style={{
          marginTop: 28, fontSize: 12, letterSpacing: 3,
          color: CREAM_DIM, opacity: 0.65, textTransform: 'uppercase',
          fontFamily: "'Cinzel',serif",
        }}>
          Om Namah Shivaya
        </footer>

      </div>
    </section>
  );
}
