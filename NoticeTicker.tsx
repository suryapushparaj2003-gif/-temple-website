import { useMemo } from 'react';

type NoticeItem = {
  icon?: string;
  text: string;
};

const DEFAULT_ITEMS: NoticeItem[] = [
  { icon: '📿', text: 'Annadhanam served daily to all pilgrims — No registration required.' },
  { icon: '🪔', text: 'New: Online Pooja booking available 24/7. Receive SMS confirmation.' },
  { icon: '🏨', text: 'Pilgrim accommodation booking open for Oct–Dec 2026.' },
  { icon: '🔱', text: 'Skanda Shashti Kavadi registration closes October 20, 2026.' },
  { icon: '🪷', text: 'Navaratri Mahotsavam — September 2 to October 2, 2026.' },
];

export default function NoticeTicker({
  items = DEFAULT_ITEMS,
  speedSeconds = 32,
}: {
  items?: NoticeItem[];
  speedSeconds?: number;
}) {
  const run = useMemo(
    () =>
      items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {it.icon && <span aria-hidden="true">{it.icon}</span>}
          <span>{it.text}</span>
          <span style={{ color: 'rgba(232,192,64,0.5)', margin: '0 22px' }}>•</span>
        </span>
      )),
    [items]
  );

  return (
    <div style={{
      position: 'relative', width: '100%', overflow: 'hidden',
      background: 'linear-gradient(180deg,#3B0505 0%,#2A0303 100%)',
      borderTop: '1px solid rgba(232,192,64,0.18)',
      borderBottom: '1px solid rgba(232,192,64,0.18)',
      display: 'flex', alignItems: 'stretch',
    }}>
      <style>{`
        @keyframes noticeMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .notice-track { animation: noticeMarquee ${speedSeconds}s linear infinite; }
        .notice-track:hover { animation-play-state: paused; }
      `}</style>

      {/* NOTICE badge */}
      <div style={{
        flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8,
        padding: '10px 18px',
        background: 'linear-gradient(135deg,#E8C040,#C8861A)',
        color: '#2A1610', fontFamily: "'Cinzel', serif",
        fontWeight: 700, fontSize: 11, letterSpacing: '0.14em',
        textTransform: 'uppercase', zIndex: 2,
        boxShadow: '4px 0 14px rgba(0,0,0,0.35)',
      }}>
        <span aria-hidden="true">📌</span>
        Notice
      </div>

      {/* Scrolling track */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div className="notice-track" style={{
          display: 'flex', whiteSpace: 'nowrap',
          fontFamily: "'Inter', sans-serif", fontSize: 13,
          color: 'rgba(250,244,232,0.88)', padding: '10px 0',
        }}>
          <span style={{ display: 'flex' }}>{run}</span>
          <span style={{ display: 'flex' }} aria-hidden="true">{run}</span>
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 28, background: 'linear-gradient(90deg,#3B0505 0%,transparent 100%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 28, background: 'linear-gradient(270deg,#2A0303 0%,transparent 100%)', pointerEvents: 'none' }} />
      </div>
    </div>
  );
}
