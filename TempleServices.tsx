import { useState } from 'react';
import arulVakkuImg  from '@/imports/DSC04555__1_.jpg';
import archanaImg    from '@/imports/DSC03989.JPG';
import assistantImg  from '@/imports/ChatGPT_Image_Aug_23__2026__10_14_51_PM.png';

const GOLD      = '#e8c477';
const GOLD_SOFT = '#c9a860';
const MAROON    = '#7a0e0e';
const MAROON_DP = '#3a0505';
const CARD_BG   = '#1c1c1c';
const CARD_FT   = '#3a0808';

const SERVICES = [
  {
    icon: '🕉',
    desc: 'Receive divine guidance and sacred oracle predictions',
    title: 'Arul Vakku',
    btn: 'View Details',
    href: 'https://melmaruvathur-website.vercel.app/arulvakku',
  },
  {
    icon: '🎫',
    desc: 'Book your Archana ticket online for a smooth darshan',
    title: 'Archana Ticket Booking',
    btn: 'Book Now',
    href: 'https://melmaruvathur-website.vercel.app/archana',
  },
  {
    icon: '🎟',
    desc: 'Get your special entry Temple Pass for quick access',
    title: 'Temple assistant',
    btn: 'Get information',
    href: 'https://melmaruvathur-website.vercel.app/ai',
  },
];

function ServiceCard({ icon, desc, title, btn, href, image }: {
  icon: string; desc: string; title: string; btn: string; href: string; image?: string;
}) {
  const [hov, setHov] = useState(false);
  const [btnHov, setBtnHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: CARD_BG,
        borderRadius: 6,
        overflow: 'hidden',
        boxShadow: hov ? '0 18px 40px rgba(0,0,0,0.55)' : '0 12px 30px rgba(0,0,0,0.45)',
        border: '1px solid rgba(232,196,119,0.15)',
        display: 'flex', flexDirection: 'column',
        transform: hov ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      }}
    >
      {/* top */}
      <div style={{
        padding: image ? '0' : '40px 24px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center', gap: 14,
        minHeight: 210, justifyContent: 'center', overflow: 'hidden',
        position: 'relative',
      }}>
        {image ? (
          <>
            <img
              src={image}
              alt={title}
              style={{ width: '100%', height: 210, objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)',
              pointerEvents: 'none',
            }} />
          </>
        ) : (
          <>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              border: `2px solid ${GOLD_SOFT}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, color: GOLD,
            }}>{icon}</div>
            <p style={{
              color: '#c9c9c9', fontFamily: "'Segoe UI', sans-serif",
              fontSize: 13, letterSpacing: '0.3px', maxWidth: 220, lineHeight: 1.5, margin: 0,
            }}>{desc}</p>
          </>
        )}
      </div>

      {/* footer */}
      <div style={{ background: CARD_FT, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ color: GOLD, fontWeight: 600, fontSize: 16, letterSpacing: '0.5px', fontFamily: "'Cinzel', serif" }}>
          {title}
        </div>
        <a
          href={href}
          onMouseEnter={() => setBtnHov(true)}
          onMouseLeave={() => setBtnHov(false)}
          style={{
            background: `linear-gradient(180deg, ${GOLD} 0%, ${GOLD_SOFT} 100%)`,
            color: MAROON_DP, border: 'none',
            padding: '11px 18px', borderRadius: 4,
            fontFamily: "'Cinzel', serif", fontWeight: 600,
            letterSpacing: '0.5px', fontSize: 13,
            cursor: 'pointer', textTransform: 'uppercase',
            transform: btnHov ? 'translateY(-2px)' : 'translateY(0)',
            boxShadow: btnHov ? '0 6px 16px rgba(232,196,119,0.35)' : 'none',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            textDecoration: 'none',
            textAlign: 'center',
            display: 'inline-block',
          }}
        >{btn}</a>
      </div>
    </div>
  );
}

export default function TempleServices() {
  return (
    <section style={{
      background: 'radial-gradient(ellipse at top, #9c1414 0%, #7a0e0e 45%, #3a0505 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '60px 24px 100px',
      fontFamily: "'Cinzel', serif",
    }}>
      {/* Eyebrow */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        color: GOLD_SOFT, letterSpacing: 4, fontSize: 13, marginBottom: 6,
      }}>
        <span style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${GOLD_SOFT})`, display: 'block' }} />
        TEMPLE SERVICES
        <span style={{ width: 60, height: 1, background: `linear-gradient(90deg, ${GOLD_SOFT}, transparent)`, display: 'block' }} />
      </div>

      {/* Heading */}
      <h2 style={{
        fontFamily: "'Cinzel Decorative', serif",
        color: GOLD, fontSize: 'clamp(1.6rem, 3vw, 2.6rem)',
        textAlign: 'center', marginBottom: 50, margin: '0 0 50px',
        textShadow: '0 2px 10px rgba(0,0,0,0.4)',
      }}>connect with amma</h2>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 32, width: '100%', maxWidth: 1100,
      }}>
        {SERVICES.map((s, i) => (
          <ServiceCard
            key={s.title}
            {...s}
            image={i === 0 ? arulVakkuImg : i === 1 ? archanaImg : assistantImg}
          />
        ))}
      </div>
    </section>
  );
}