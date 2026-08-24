import navaratriImg from '@/imports/navaratri.png';

/* Navaratri Festival 2026 — Melamruvathu Aadhiparasakthi Siddhar Peedam */

const GOLD        = '#d9ac4f';
const GOLD_BRIGHT = '#f0cd7c';
const MAGENTA     = '#c81f5f';
const MAGENTA_SOFT= '#e05082';
const CREAM       = '#f4e6c8';
const CREAM_DIM   = '#c9b79a';
const INK         = '#150910';
const PANEL       = '#20101a';
const PANEL_2     = '#2a1420';
const LINE        = '#4a2436';

/* October 2026: starts Thursday (col index 4, Sun=0) */
const WEEKS = [
  [null,null,null,null,1,2,3],
  [4,5,6,7,8,9,10],
  [11,12,13,14,15,16,17],
  [18,19,20,21,22,23,24],
  [25,26,27,28,29,30,31],
];

const DOW = ['ஞா','தி','செ','பு','வி','வெ','ச'];

const KAAPU = [
  { date: '10.10', day: 'சனி',    name: 'தங்கக்கவசம்', extra: '— புரட்டாசி அமாவாசை வேள்விபூஜை', special: true },
  { date: '11.10', day: 'ஞாயிறு', name: 'மஞ்சள் காப்பு' },
  { date: '12.10', day: 'திங்கள்', name: 'ஜவ்வாது காப்பு' },
  { date: '13.10', day: 'செவ்வாய்',name: 'குங்குமக் காப்பு' },
  { date: '14.10', day: 'புதன்',   name: 'விபூதிக் காப்பு' },
  { date: '15.10', day: 'வியாழன்', name: 'சந்தனக் காப்பு' },
  { date: '16.10', day: 'வெள்ளி', name: 'வேப்பிலைக் காப்பு' },
  { date: '17.10', day: 'சனி',    name: 'துளசிக் காப்பு' },
  { date: '18.10', day: 'ஞாயிறு', name: 'நவதானியக் காப்பு' },
  { date: '19.10', day: 'திங்கள்', name: 'கற்கண்டுக் காப்பு' },
  { date: '20.10', day: 'செவ்வாய்',name: 'உலர்பழங்கள் காப்பு' },
];

function dayStatus(n: number | null): 'empty' | 'special' | 'active' | 'normal' {
  if (n === null) return 'empty';
  if (n === 10)   return 'special';
  if (n >= 11 && n <= 20) return 'active';
  return 'normal';
}

function DayCell({ n }: { n: number | null }) {
  const status = dayStatus(n);
  if (status === 'empty') return <div style={{ minHeight: 62 }} />;

  const kaapuDay = KAAPU.find(k => parseInt(k.date) === n);

  const bg = status === 'special'
    ? 'linear-gradient(160deg,#5a1030,#320a1c)'
    : status === 'active'
      ? 'linear-gradient(160deg,#3a2410,#2a1508)'
      : 'rgba(255,255,255,0.02)';

  const border = status === 'special'
    ? `1px solid ${MAGENTA_SOFT}`
    : status === 'active'
      ? `1px solid ${GOLD}`
      : '1px solid rgba(255,255,255,0.05)';

  const numColor = status === 'special' ? '#ffd9ea'
    : status === 'active' ? GOLD_BRIGHT : CREAM_DIM;

  return (
    <div style={{
      minHeight: 62, borderRadius: 8, background: bg, border,
      padding: '6px 5px', display: 'flex', flexDirection: 'column', gap: 3,
      boxShadow: status === 'special'
        ? '0 0 0 1px rgba(200,31,95,.2), 0 6px 18px rgba(200,31,95,.22)'
        : status === 'active'
          ? '0 0 0 1px rgba(217,172,79,.12), 0 5px 14px rgba(217,172,79,.10)'
          : 'none',
    }}>
      <span style={{ fontFamily: "'Catamaran',sans-serif", fontWeight: 700, fontSize: 13, color: numColor }}>{n}</span>
      {kaapuDay && (
        <span style={{ fontSize: 9, lineHeight: 1.3, color: status === 'special' ? '#ffd9ea' : CREAM, fontWeight: 500 }}>
          {kaapuDay.name}
        </span>
      )}
    </div>
  );
}

export default function NavaratriSection() {
  return (
    <section style={{
      background: 'rgb(255, 253, 229)',
      color: CREAM,
      fontFamily: "'Baloo Thambi 2','Catamaran',sans-serif",
      padding: '60px 24px 80px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* ── Masthead ── */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
            letterSpacing: '.14em', textTransform: 'uppercase',
            color: GOLD, fontSize: 14, margin: '0 0 6px',
          }}>குருவே இறைவன்</p>
          <h2 style={{
            fontFamily: "'Catamaran',sans-serif", fontWeight: 800,
            fontSize: 'clamp(22px,3.5vw,38px)', margin: 0,
            background: `linear-gradient(180deg,${GOLD_BRIGHT},${GOLD} 60%,#a97a2c)`,
            WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
            lineHeight: 1.18,
          }}>மேல்மருவத்தூர் ஆதிபராசக்தி சித்தர்பீடம்</h2>
          <p style={{
            fontFamily: "'Catamaran',sans-serif", fontWeight: 700,
            fontSize: 'clamp(17px,2.2vw,24px)', color: MAGENTA_SOFT, margin: '8px 0 0',
          }}>நவராத்திரி விழா 2026</p>
          <div style={{ width: 120, height: 3, margin: '18px auto 0', background: `linear-gradient(90deg,transparent,${GOLD},transparent)`, borderRadius: 2 }} />
        </div>

        {/* ── Two-column grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,0.85fr)',
          gap: 28, alignItems: 'start',
        }}
          className="navaratri-grid"
        >

          {/* ── Calendar card ── */}
          <div style={{
            background: 'rgb(70, 3, 3)',
            border: `1px solid ${LINE}`, borderRadius: 18,
            boxShadow: '0 20px 60px rgba(0,0,0,.55)',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Corner accents */}
            {[
              { top: 14, left: 14, borderRight: 'none', borderBottom: 'none', borderRadius: '10px 0 0 0' },
              { bottom: 14, right: 14, borderLeft: 'none', borderTop: 'none', borderRadius: '0 0 10px 0' },
            ].map((s, i) => (
              <div key={i} style={{
                position: 'absolute', width: 52, height: 52,
                border: `2px solid ${GOLD}`, opacity: .5, ...s,
              }} />
            ))}

            <div style={{ padding: '26px 28px 10px', textAlign: 'center' }}>
              <p style={{ fontFamily: "'Catamaran',sans-serif", fontWeight: 800, fontSize: 20, color: GOLD_BRIGHT, letterSpacing: '.02em', margin: 0 }}>அக்டோபர் 2026</p>
              <p style={{ fontSize: 12, color: CREAM_DIM, letterSpacing: '.08em', textTransform: 'uppercase', marginTop: 3, fontFamily: "'Cormorant Garamond',serif" }}>Navaratri Kaapu Calendar</p>
            </div>

            {/* Day-of-week headers */}
            <div style={{ padding: '0 18px', display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 5 }}>
              {DOW.map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 10.5, letterSpacing: '.05em', color: CREAM_DIM, padding: '5px 0 8px', fontFamily: "'Catamaran',sans-serif", fontWeight: 700 }}>{d}</div>
              ))}
            </div>

            {/* Weeks */}
            <div style={{ padding: '0 18px 22px', display: 'flex', flexDirection: 'column', gap: 5 }}>
              {WEEKS.map((week, wi) => (
                <div key={wi} style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 5 }}>
                  {week.map((n, di) => <DayCell key={di} n={n} />)}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', padding: '0 18px 20px', flexWrap: 'wrap', fontSize: 11.5, color: CREAM_DIM }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: MAGENTA_SOFT, display: 'inline-block' }} />
                புரட்டாசி அமாவாசை வேள்விபூஜை
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: GOLD, display: 'inline-block' }} />
                தினசரி காப்பு நிகழ்வுகள்
              </span>
            </div>

          </div>

          {/* ── Right: decorative panel ── */}
          <div style={{
            background: 'rgb(58, 8, 8)',
            border: `1px solid ${LINE}`, borderRadius: 18,
            boxShadow: '0 20px 60px rgba(0,0,0,.55)',
            position: 'relative', overflow: 'hidden',
            padding: '36px 28px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28,
            width: 304,
          }}>
            {/* Corner accents */}
            {[
              { top: 14, left: 14, borderRight: 'none', borderBottom: 'none', borderRadius: '10px 0 0 0' },
              { bottom: 14, right: 14, borderLeft: 'none', borderTop: 'none', borderRadius: '0 0 10px 0' },
            ].map((s, i) => (
              <div key={i} style={{ position: 'absolute', width: 52, height: 52, border: `2px solid ${GOLD}`, opacity: .5, ...s }} />
            ))}

            {/* Navaratri image */}
            <img
              src={navaratriImg}
              alt="Navaratri festival decoration"
              style={{
                width: '100%', borderRadius: 10,
                objectFit: 'cover',
                boxShadow: `0 0 32px rgba(217,172,79,0.25)`,
              }}
            />


          </div>
        </div>

        {/* ── Footer note ── */}
        <p style={{
          textAlign: 'center', marginTop: 44,
          color: 'rgb(162, 91, 0)',
          fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
          fontSize: 17, lineHeight: 1.7,
        }}>
          பக்தர்கள், தொண்டர்கள் நவராத்திரி காப்பு அபிடேகத்தில் கலந்து கொண்டு<br />
          அருள்மிகு பங்காரு அம்மா அவர்களின் <span style={{ color: 'rgb(178, 0, 0)', fontStyle: 'normal', fontWeight: 600 }}>குருவருள்</span> பெறுக..!!
        </p>

      </div>

      {/* Responsive grid collapse */}
      <style>{`
        @media (max-width: 860px) {
          .navaratri-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
