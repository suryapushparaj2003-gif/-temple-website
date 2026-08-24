import { useState, useRef } from 'react';

type Slide = {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
};

type Era = {
  label: string;
  slides: Slide[];
};

const DEFAULT_ERAS: Era[] = [
  {
    label: '1800s',
    slides: [
      {
        eyebrow: '1800s',
        title: 'Sacred Origins',
        text: 'The site is first recognized as a powerful Shakti Peedam by wandering Siddhar saints who consecrated the land.',
      },
      {
        eyebrow: '1800s',
        title: 'The First Shrine',
        text: 'A modest stone shrine rises over the consecrated ground, drawing the first pilgrims from nearby villages.',
      },
    ],
  },
  {
    label: '1940s',
    slides: [
      {
        eyebrow: '1940s',
        title: 'A Growing Following',
        text: 'Word of the shrine\u2019s grace spreads across the district, and the first annual festival is established.',
      },
    ],
  },
  {
    label: '1970s',
    slides: [
      {
        eyebrow: '1970s',
        title: 'The Adi Parashakti Era',
        text: 'The temple is reconsecrated under Bangaru Adigalar, beginning its transformation into a major pilgrimage centre.',
      },
    ],
  },
  {
    label: '1990s',
    slides: [
      {
        eyebrow: '1990s',
        title: 'Annadhanam Begins',
        text: 'Daily free meals for every pilgrim are introduced, a practice that continues uninterrupted to this day.',
      },
    ],
  },
  {
    label: '2000s',
    slides: [
      {
        eyebrow: '2000s',
        title: 'A National Landmark',
        text: 'Infrastructure expands to welcome pilgrims arriving from across the country, with new halls and accommodation.',
      },
    ],
  },
  {
    label: 'Today',
    slides: [
      {
        eyebrow: 'Today',
        title: 'A Living Heritage',
        text: 'Online pooja booking, SMS confirmations, and modern pilgrim services carry the tradition into the present day.',
      },
    ],
  },
];

const MAROON_DARK = '#2A0303';
const MAROON = '#3B0505';
const CREAM = '#FBF3DE';
const CREAM_DEEP = '#F3E7C6';
const GOLD_DEEP = '#C8861A';
const INK = '#2A1610';

function UploadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 16V4M12 4l-4 4M12 4l4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `radial-gradient(circle at 30% 20%, rgba(232,192,64,0.18), transparent 55%), linear-gradient(160deg, ${MAROON} 0%, ${MAROON_DARK} 100%)`,
      }}
    >
      <span
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 13,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'rgba(232,192,64,0.55)',
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function JourneyTimeline({
  eras = DEFAULT_ERAS,
  eyebrow = 'Our Journey',
  heading = 'Two Centuries of Grace',
  subheading = 'From a humble consecrated shrine to a living heritage that welcomes pilgrims from around the world.',
}: {
  eras?: Era[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
}) {
  const [eraIndex, setEraIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  // Per-slide uploaded images, keyed by "eraIndex-slideIndex". Lets each slide
  // carry its own uploaded photo without touching the eras data passed in.
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const era = eras[eraIndex];
  const slide = era.slides[slideIndex];
  const slideKey = `${eraIndex}-${slideIndex}`;
  const displayedImage = uploadedImages[slideKey] || slide.image;

  const goToEra = (i: number) => {
    setEraIndex(i);
    setSlideIndex(0);
  };

  const goToSlide = (i: number) => setSlideIndex(i);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImages((prev) => ({ ...prev, [slideKey]: reader.result as string }));
    };
    reader.readAsDataURL(file);
    // reset so re-selecting the same file still fires onChange
    e.target.value = '';
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedImages((prev) => {
      const next = { ...prev };
      delete next[slideKey];
      return next;
    });
  };

  return (
    <section
      style={{
        width: '100%',
        background: CREAM,
        padding: '56px 24px 72px',
        fontFamily: "'Inter', sans-serif",
        boxSizing: 'border-box',
      }}
    >

      {/* Section headline */}
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 14,
          }}
        >
          <span style={{ width: 22, height: 1, background: GOLD_DEEP, opacity: 0.6 }} />
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 12,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: GOLD_DEEP,
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </span>
          <span style={{ width: 22, height: 1, background: GOLD_DEEP, opacity: 0.6 }} />
        </div>

        <h2
          style={{
            margin: '0 0 14px',
            fontFamily: "'Cinzel', serif",
            fontSize: 36,
            lineHeight: 1.18,
            color: INK,
          }}
        >
          {heading}
        </h2>

        {subheading && (
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.7,
              color: 'rgba(42,22,16,0.68)',
            }}
          >
            {subheading}
          </p>
        )}
      </div>

      {/* Era tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 44,
        }}
      >
        {eras.map((e, i) => {
          const active = i === eraIndex;
          return (
            <button
              key={e.label}
              className="journey-tab"
              onClick={() => goToEra(i)}
              style={{
                padding: '9px 20px',
                borderRadius: 6,
                border: active ? `1px solid ${MAROON}` : '1px solid rgba(58,10,10,0.18)',
                background: active ? MAROON : 'transparent',
                color: active ? CREAM : MAROON,
                fontFamily: "'Cinzel', serif",
                fontSize: 12,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {e.label}
            </button>
          );
        })}
      </div>

      {/* Two-frame slide: text frame + image frame */}
      <div
        key={`${eraIndex}-${slideIndex}`}
        style={{
          maxWidth: 1040,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
          gap: 48,
          alignItems: 'center',
        }}
      >
        {/* Text frame */}
        <div className="journey-slide-text">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 14,
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                border: `2px solid ${GOLD_DEEP}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-hidden="true"
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: GOLD_DEEP }} />
            </span>
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 12,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: GOLD_DEEP,
                fontWeight: 700,
              }}
            >
              {slide.eyebrow}
            </span>
          </div>

          <h3
            style={{
              margin: '0 0 14px',
              fontFamily: "'Cinzel', serif",
              fontSize: 30,
              lineHeight: 1.2,
              color: INK,
            }}
          >
            {slide.title}
          </h3>

          <p
            style={{
              margin: '0 0 22px',
              fontSize: 15.5,
              lineHeight: 1.7,
              color: 'rgba(42,22,16,0.78)',
              maxWidth: 440,
            }}
          >
            {slide.text}
          </p>

          {/* Dot pagination for slides within this era */}
          {era.slides.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              {era.slides.map((_, i) => {
                const active = i === slideIndex;
                return (
                  <button
                    key={i}
                    className="journey-dot"
                    onClick={() => goToSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    style={{
                      height: 8,
                      width: active ? 26 : 8,
                      borderRadius: 4,
                      border: 'none',
                      background: active ? GOLD_DEEP : 'rgba(58,10,10,0.22)',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Image frame — click to upload a different image per slide */}
        <div
          className="journey-slide-image journey-image-frame"
          onClick={handleUploadClick}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4 / 3',
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 24px 48px rgba(42,3,3,0.22)',
          }}
        >
          {displayedImage ? (
            <img
              src={displayedImage}
              alt={slide.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <ImagePlaceholder label={slide.eyebrow} />
          )}

          <div className="journey-upload-overlay">
            <UploadIcon />
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 11,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {displayedImage ? 'Replace image' : 'Upload image'}
            </span>
          </div>

          {displayedImage && (
            <button
              className="journey-remove-btn"
              onClick={handleRemoveImage}
              aria-label="Remove uploaded image"
              title="Remove image"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Hidden file input, reused across all slides */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* Prev / next across the whole timeline (era + slide combined) */}
      <div
        style={{
          maxWidth: 1040,
          margin: '36px auto 0',
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <button
          className="journey-nav-btn"
          onClick={() => {
            if (slideIndex > 0) {
              goToSlide(slideIndex - 1);
            } else if (eraIndex > 0) {
              const prevEra = eraIndex - 1;
              setEraIndex(prevEra);
              setSlideIndex(eras[prevEra].slides.length - 1);
            }
          }}
          disabled={eraIndex === 0 && slideIndex === 0}
          style={{
            padding: '9px 18px',
            borderRadius: 6,
            border: `1px solid ${CREAM_DEEP}`,
            background: 'transparent',
            color: MAROON,
            fontFamily: "'Cinzel', serif",
            fontSize: 11,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: eraIndex === 0 && slideIndex === 0 ? 'default' : 'pointer',
            opacity: eraIndex === 0 && slideIndex === 0 ? 0.35 : 1,
          }}
        >
          ← Prev
        </button>
        <button
          className="journey-nav-btn"
          onClick={() => {
            if (slideIndex < era.slides.length - 1) {
              goToSlide(slideIndex + 1);
            } else if (eraIndex < eras.length - 1) {
              goToEra(eraIndex + 1);
            }
          }}
          disabled={eraIndex === eras.length - 1 && slideIndex === era.slides.length - 1}
          style={{
            padding: '9px 18px',
            borderRadius: 6,
            border: `1px solid ${MAROON}`,
            background: MAROON,
            color: CREAM,
            fontFamily: "'Cinzel', serif",
            fontSize: 11,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor:
              eraIndex === eras.length - 1 && slideIndex === era.slides.length - 1 ? 'default' : 'pointer',
            opacity: eraIndex === eras.length - 1 && slideIndex === era.slides.length - 1 ? 0.35 : 1,
          }}
        >
          Next →
        </button>
      </div>
    </section>
  );
}