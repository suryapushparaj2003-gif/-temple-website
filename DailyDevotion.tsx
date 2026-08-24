import { useState, useRef, useCallback } from 'react';

const LEATHER      = '#4a2f22';
const LEATHER_DARK = '#2c1a12';
const GOLD         = '#c79a4b';
const GOLD_LIGHT   = '#e8cf9a';
const PAGE         = '#f6efdd';
const PAGE_SHADE   = '#ead9b4';
const INK          = '#2b2318';
const INK_SOFT     = '#6e5f47';

const ENTRIES = [
  {
    name: 'அம்மா பங்காரு அடிகளார்',
    role: 'மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்',
    title: 'On Stillness',
    ref: 'Thirumoolar — Verse 5',
    quote: 'Be still, and in that stillness the divine light shall reveal itself within you.',
    reflection: 'Before the day fills with noise, sit in silence a while. Let inner quiet be the first prayer you offer.',
    img: statueCircleColor('#8B7355'),
  },
  {
    name: 'அம்மா பங்காரு அடிகளார்',
    role: 'மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்',
    title: 'On Devotion',
    ref: 'Thirukural — Kural 1',
    quote: 'He who worships the feet of the One without beginning shall be freed from the bondage of birth.',
    reflection: 'Begin each day with a heart turned toward the divine. Even one moment of true surrender is enough.',
    img: statueCircleColor('#7A5C3E'),
  },
  {
    name: 'அம்மா பங்காரு அடிகளார்',
    role: 'மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்',
    title: 'On Compassion',
    ref: 'Thirukural — Kural 321',
    quote: 'All living beings are kin; the one who knows this walks without fear.',
    reflection: 'Today, meet every person you encounter as a reflection of the divine. Give without counting the cost.',
    img: statueCircleColor('#6B4C2A'),
  },
  {
    name: 'அம்மா பங்காரு அடிகளார்',
    role: 'மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்',
    title: 'On Surrender',
    ref: 'Thirumoolar — Verse 1487',
    quote: 'When the self dissolves into the feet of the guru, liberation follows of its own accord.',
    reflection: 'Release one thing you are gripping too tightly today. Trust the grace that has carried you this far.',
    img: statueCircleColor('#5C3D1E'),
  },
  {
    name: 'அம்மா பங்காரு அடிகளார்',
    role: 'மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்',
    title: 'On Service',
    ref: 'Bhagavad Gita — 3:19',
    quote: 'Do your work without attachment to the fruit; through selfless action one attains the highest.',
    reflection: 'Give your energy to one act of service today, asking for nothing in return. That is the path.',
    img: statueCircleColor('#4a2f22'),
  },
];

/* SVG placeholder portrait — warm tondi circle with Om */
function statueCircleColor(fill: string) { return fill; }

function Portrait({ color, name }: { color: string; name: string }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', borderRadius: '50%', display: 'block' }}>
      <circle cx="50" cy="50" r="50" fill={color} />
      <text x="50" y="62" textAnchor="middle" fill={GOLD_LIGHT} fontSize="38" fontFamily="serif" opacity="0.9">ॐ</text>
    </svg>
  );
}

function LeftPage({ entry, pageNum }: { entry: typeof ENTRIES[0]; pageNum: number }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {/* Portrait ring */}
      <div style={{
        width: '54%', aspectRatio: '1/1', borderRadius: '50%', padding: 6,
        background: `conic-gradient(from 180deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})`,
        boxShadow: '0 10px 24px rgba(0,0,0,0.32)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: `3px solid ${PAGE}`, overflow: 'hidden' }}>
          <Portrait color={entry.img} name={entry.name} />
        </div>
      </div>
      <p style={{ marginTop: 16, fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(13px,2vw,18px)', color: INK, textAlign: 'center', lineHeight: 1.3 }}>
        {entry.name}
      </p>
      <p style={{ marginTop: 2, fontSize: 'clamp(10px,1.2vw,12px)', color: INK_SOFT, fontStyle: 'italic', textAlign: 'center', fontFamily: "'Cormorant Garamond', serif" }}>
        {entry.role}
      </p>
      <span style={{ position: 'absolute', bottom: 0, right: 0, fontSize: 11, color: INK_SOFT, letterSpacing: '0.05em', fontFamily: "'Cormorant Garamond', serif" }}>
        {pageNum}
      </span>
    </div>
  );
}

function RightPage({ entry, pageNum }: { entry: typeof ENTRIES[0]; pageNum: number }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(13px,1.8vw,17px)', color: INK, textAlign: 'center', marginBottom: 4 }}>
        {entry.title}
      </p>
      <p style={{ fontSize: 'clamp(10px,1.2vw,12px)', letterSpacing: '0.08em', textTransform: 'uppercase', color: GOLD, textAlign: 'center', marginBottom: 12, fontFamily: "'Cormorant Garamond', serif" }}>
        {entry.ref}
      </p>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, lineHeight: 0.5, color: GOLD, opacity: 0.7, textAlign: 'center', marginBottom: 4 }}>&ldquo;</div>
      <p style={{ fontSize: 'clamp(12px,1.6vw,15px)', lineHeight: 1.55, color: INK, fontStyle: 'italic', textAlign: 'center', fontFamily: "'Cormorant Garamond', serif" }}>
        {entry.quote}
      </p>
      <p style={{ marginTop: 12, fontSize: 'clamp(11px,1.3vw,13px)', lineHeight: 1.5, color: INK_SOFT, textAlign: 'center', fontFamily: "'Cormorant Garamond', serif" }}>
        {entry.reflection}
      </p>
      <span style={{ position: 'absolute', bottom: 0, left: 0, fontSize: 11, color: INK_SOFT, letterSpacing: '0.05em', fontFamily: "'Cormorant Garamond', serif" }}>
        {pageNum}
      </span>
    </div>
  );
}

const LEAF_BASE: React.CSSProperties = {
  position: 'absolute',
  top: 16, bottom: 16,
  background: PAGE,
  borderRadius: 2,
  boxShadow: '0 10px 26px rgba(0,0,0,0.4)',
  padding: '28px 26px',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
};

export default function DailyDevotion() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [flipped, setFlipped] = useState(false);

  /* content shown in the turning page faces during animation */
  const [turnFront, setTurnFront] = useState<typeof ENTRIES[0] | null>(null);
  const [turnBack, setTurnBack] = useState<typeof ENTRIES[0] | null>(null);
  const [turnFrontPage, setTurnFrontPage] = useState(0);
  const [turnBackPage, setTurnBackPage] = useState(0);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goNext = useCallback(() => {
    if (animating) return;
    const next = (current + 1) % ENTRIES.length;
    setTurnFront(ENTRIES[current]);
    setTurnFrontPage(current * 2 + 2);
    setTurnBack(ENTRIES[next]);
    setTurnBackPage(next * 2 + 1);
    setAnimating(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => setFlipped(true));
    });

    timerRef.current = setTimeout(() => {
      setCurrent(next);
      setFlipped(false);
      setAnimating(false);
      setTurnFront(null);
      setTurnBack(null);
    }, 1100);
  }, [animating, current]);

  const entry = ENTRIES[current];

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(ellipse at 50% 20%, #3c281c 0%, #1c120c 75%)',
      fontFamily: "'Cormorant Garamond', serif",
      padding: '48px 16px',
    }}>
      <div style={{ width: '100%', maxWidth: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>

        {/* Eyebrow */}
        <span style={{ color: GOLD_LIGHT, letterSpacing: '0.3em', fontSize: 12, textTransform: 'uppercase', fontFamily: "'Playfair Display', serif" }}>
          Book of Daily Devotion
        </span>

        {/* Book */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', perspective: 2600 }}>

          {/* Gilded page-block edge */}
          <div style={{
            position: 'absolute', top: 22, bottom: 22, left: 20, right: 20, zIndex: 0,
            background: `repeating-linear-gradient(90deg, ${GOLD_LIGHT} 0px, ${GOLD_LIGHT} 1px, #d8bd85 1px, #d8bd85 2px)`,
            borderRadius: 2, opacity: 0.5,
          }} />

          {/* Cover */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 1,
            background: `linear-gradient(145deg, ${LEATHER} 0%, ${LEATHER_DARK} 100%)`,
            borderRadius: 10,
            boxShadow: '0 34px 70px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(199,154,75,0.4), inset 0 0 50px rgba(0,0,0,0.45)',
          }}>
            <div style={{ position: 'absolute', inset: 14, border: '1px solid rgba(199,154,75,0.45)', borderRadius: 4, pointerEvents: 'none' }} />
          </div>

          {/* Spine */}
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0, width: 34, transform: 'translateX(-17px)',
            background: 'linear-gradient(90deg, rgba(0,0,0,0.5), rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0.5))',
            zIndex: 6, pointerEvents: 'none',
          }} />

          {/* Static left leaf */}
          <div style={{ ...LEAF_BASE, left: 16, width: 'calc(50% - 34px)', backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.08), transparent 26px)', zIndex: 2 }}>
            <LeftPage entry={entry} pageNum={current * 2 + 1} />
          </div>

          {/* Static right leaf */}
          <div style={{ ...LEAF_BASE, right: 16, width: 'calc(50% - 34px)', backgroundImage: 'linear-gradient(-90deg, rgba(0,0,0,0.08), transparent 26px)', zIndex: 2 }}>
            <RightPage entry={entry} pageNum={current * 2 + 2} />
          </div>

          {/* Lift shadow */}
          <div style={{
            position: 'absolute', top: 16, bottom: 16, right: 16, width: 'calc(50% - 34px)', zIndex: 3,
            borderRadius: 2,
            background: 'radial-gradient(ellipse at 30% 50%, rgba(0,0,0,0.35), transparent 70%)',
            opacity: animating ? 1 : 0,
            transition: 'opacity 0.5s ease',
            pointerEvents: 'none',
          }} />

          {/* Turning page */}
          <div style={{
            position: 'absolute', top: 16, bottom: 16, right: 16, width: 'calc(50% - 34px)',
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            zIndex: 10,
            transform: flipped ? 'rotateY(-179.5deg)' : 'rotateY(0deg)',
            transition: animating ? 'transform 1.1s cubic-bezier(.45,.03,.4,1)' : 'none',
          }}>
            {/* Front face — current right page */}
            <div style={{
              position: 'absolute', inset: 0,
              background: PAGE,
              backgroundImage: 'linear-gradient(-90deg, rgba(0,0,0,0.08), transparent 26px)',
              borderRadius: 2, padding: '28px 26px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              backfaceVisibility: 'hidden',
              boxShadow: '0 10px 26px rgba(0,0,0,0.4)',
            }}>
              {turnFront && <RightPage entry={turnFront} pageNum={turnFrontPage} />}
              {/* Curl shadow */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 2,
                background: 'linear-gradient(90deg, rgba(0,0,0,0.35), transparent 40%)',
                opacity: flipped ? 1 : 0,
                transition: 'opacity 1.1s ease',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Back face — next left page */}
            <div style={{
              position: 'absolute', inset: 0,
              background: PAGE,
              backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.08), transparent 26px)',
              borderRadius: 2, padding: '28px 26px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              boxShadow: '0 10px 26px rgba(0,0,0,0.4)',
            }}>
              {turnBack && <LeftPage entry={turnBack} pageNum={turnBackPage} />}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {/* Dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            {ENTRIES.map((_, i) => (
              <span key={i} style={{
                width: 7, height: 7, borderRadius: '50%', display: 'block',
                background: i === current ? GOLD : 'rgba(246,239,221,0.28)',
                transition: 'background 0.3s',
              }} />
            ))}
          </div>

          {/* Turn page button */}
          <button
            onClick={goNext}
            disabled={animating}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 15, letterSpacing: '0.04em',
              color: PAGE,
              background: `linear-gradient(145deg, ${LEATHER} 0%, ${LEATHER_DARK} 100%)`,
              border: `1px solid ${GOLD}`,
              padding: '12px 28px', borderRadius: 30,
              cursor: animating ? 'default' : 'pointer',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
              opacity: animating ? 0.5 : 1,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease, opacity 0.2s',
            }}
          >
            Turn page
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
