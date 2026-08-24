import { useState, useEffect } from 'react';

const VIDEOS = [
  { videoId: 'Gfx-VFZy-Pk', title: 'Moment 1' },
  { videoId: 'xeVH-sx2IbM', title: 'Moment 2' },
  { videoId: '-pyx73asEvI', title: ' Moment 3' },
];

function FlourishRule({ flip }: { flip?: boolean }) {
  return (
    <svg width="48" height="10" viewBox="0 0 48 10" fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined, opacity: 0.7 }}>
      <path d="M0 5 Q12 0 24 5 Q36 10 48 5" stroke="rgb(205, 0, 0)" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function VideoCard({ videoId, title, bg }: { videoId: string; title: string; bg?: string }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'block',
        textDecoration: 'none',
        background: bg ?? 'rgba(20,15,10,0.6)',
        border: '1px solid rgba(232,169,77,0.25)',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: hov
          ? '0 14px 46px rgba(255,140,26,0.22), 0 0 0 1px rgba(232,169,77,0.4)'
          : '0 8px 30px rgba(0,0,0,0.5)',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
    >
      <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
        <div
          aria-label={`Watch ${title} on YouTube`}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)`,
            backgroundSize: 'cover', backgroundPosition: 'center',
          }}
        >
          <span style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.25)',
          }}>
            <span style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'rgba(205,0,0,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 18px rgba(0,0,0,0.5)',
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFF5D6">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </div>
      </div>
      <div style={{ padding: '16px 18px' }}>
        <div style={{
          fontFamily: 'Cinzel, serif', fontSize: 14, fontWeight: 600,
          color: '#FFD98A', letterSpacing: '0.03em',
        }}>
          {title}
        </div>
      </div>
    </a>
  );
}

export default function WatchColumn() {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w < 700 ? 1 : w < 1024 ? 2 : 3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <section style={{
      background: 'rgb(255, 245, 214)',
      padding: '90px 48px 110px',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 700, height: 300,
        background: 'radial-gradient(ellipse, rgba(255,140,26,0.10) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />
      <div style={{ textAlign: 'center', marginBottom: 56, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 10 }}>
          <FlourishRule />
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: 11, color: 'rgb(205, 0, 0)', letterSpacing: '0.35em', textTransform: 'uppercase' }}>
            Sacred Moments
          </span>
          <FlourishRule flip />
        </div>
        <h2 style={{
          fontFamily: 'Cinzel, serif', fontSize: 32, fontWeight: 600,
          color: 'rgb(205, 0, 0)', margin: 0, letterSpacing: '0.02em',
          textShadow: '0 0 24px rgba(232,169,77,0.25)',
        }}>
          Video Gallery
        </h2>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 32,
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
      }}>
        {VIDEOS.map((v, i) => (
          <VideoCard key={v.videoId} videoId={v.videoId} title={v.title} bg={i === 1 ? 'rgba(0,0,0,0.6)' : undefined} />
        ))}
      </div>
    </section>
  );
}