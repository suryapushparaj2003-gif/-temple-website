const FOOTER_COLS = [
  { title: 'Quick Links',  links: ['Home','About','Pooja Timings','Festival Calendar','Gallery'] },
  { title: 'Temple Info',  links: ['History','Presiding Deity','Siddhar Peedam','Trust Administration','Annual Report'] },
  { title: 'Visit Us',     links: ['How to Reach','Accommodation','Dress Code','Darshan Info','Pilgrim Guide'] },
  { title: 'Services',     links: ['Online Seva Booking','Annadhanam','Charitable Trust','Volunteer','Donations'] },
];

export default function SiteFooter() {
  return (
    <footer style={{
      background: 'rgb(92, 3, 3)',
      color: 'rgba(250,244,232,0.7)',
      padding: '64px 24px 40px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7A1212,#3B0505)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 0 28px rgba(232,192,64,0.28)',
          }}>
            <span style={{ fontFamily: 'serif', color: '#E8C040', fontSize: 30 }}>ॐ</span>
          </div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", color: '#E8C040', fontSize: 20, fontWeight: 600, margin: '0 0 4px' }}>
            Arulmigu Adhiparasakthi Siddhar Peedam
          </h3>
          <p style={{ fontFamily: "'Baloo Thambi 2',sans-serif", color: '#C8960C', fontSize: 15, margin: '0 0 4px' }}>
            அருள்மிகு ஆதிபராசக்தி சித்தர் பீடம்
          </p>
          <p style={{ fontFamily: "'Inter',sans-serif", color: 'rgba(200,150,12,0.5)', fontSize: 11, margin: 0 }}>
            Melmaruvathur, Chengalpattu District, Tamil Nadu — 603 319
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 40, marginBottom: 44 }}>
          {FOOTER_COLS.map(col => (
            <div key={col.title}>
              <h4 style={{
                fontFamily: "'Cinzel',serif", color: '#C8960C',
                fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase',
                fontWeight: 700, margin: '0 0 16px',
              }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#home" style={{
                      fontFamily: "'Inter',sans-serif",
                      color: 'rgba(250,244,232,0.45)', fontSize: 12,
                      textDecoration: 'none', transition: 'color 0.2s',
                    }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#E8C040')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,244,232,0.45)')}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 40, flexWrap: 'wrap' }}>
          {['📘 Facebook','📸 Instagram','▶ YouTube','🐦 Twitter'].map(s => (
            <a key={s} href="#home" style={{
              fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.12em',
              color: 'rgba(200,150,12,0.5)', textDecoration: 'none', transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C8960C')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,150,12,0.5)')}
            >{s}</a>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginBottom: 20, opacity: 0.55 }}>
          <span style={{ fontFamily: "'Baloo Thambi 2',sans-serif", color: '#C8960C', fontSize: 14 }}>
            ஓம் சக்தி &nbsp;ஓம் சக்தி &nbsp;ஓம் சக்தி
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, color: 'rgba(200,150,12,0.35)', fontFamily: "'Inter',sans-serif", fontSize: 10 }}>
          <p style={{ margin: 0 }}>© 2026 Arulmigu Adhiparasakthi Siddhar Peedam. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy Policy','Terms of Use','Sitemap'].map(l => (
              <a key={l} href="#home" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C8960C')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,150,12,0.35)')}
              >{l}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
