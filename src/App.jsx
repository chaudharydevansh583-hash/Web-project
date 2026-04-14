import { useState, useEffect, useRef, useCallback } from 'react';

const MOVIES = [
  { id: 1,  title: 'breaking bad',       category: 'Trending',     rating: 9.1, genre: 'Thriller',  year: 2024, duration: '2h 14m', tags: ['Dark','Psychological'], accent: '#FF3B5C', glowHue: '0',   symbol: '♩', description: 'A jazz musician discovers every note he plays rewrites someone else\'s memories. As the city unravels, he must choose between art and existence.' },
  { id: 2,  title: 'inception',     category: 'Trending',     rating: 8.7, genre: 'Sci-Fi',    year: 2024, duration: '1h 58m', tags: ['AI','Mind-bending'],   accent: '#00D4FF', glowHue: '195', symbol: '⌬', description: 'An AI trained on human dreams begins predicting deaths 72 hours before they occur. A skeptic races to disprove it — until her own name appears.' },
  { id: 3,  title: 'seven',      category: 'Trending',     rating: 8.4, genre: 'Drama',     year: 2023, duration: '2h 3m',  tags: ['Romance','Intense'],   accent: '#FF9F1C', glowHue: '37',  symbol: '❧', description: 'Two strangers meet at the ruins of a city neither remembers burning. A love story built on the ashes of who they used to be.' },
  { id: 4,  title: 'Gravity Thieves',    category: 'Trending',     rating: 7.9, genre: 'Action',    year: 2024, duration: '1h 47m', tags: ['Heist','Sci-Fi'],      accent: '#39FF14', glowHue: '107', symbol: '◈', description: 'On a station where gravity is currency, a crew of rebels pull off the most impossible heist in orbital history.' },
  { id: 5,  title: 'Mirrorborn',         category: 'New Releases', rating: 9.3, genre: 'Horror',    year: 2024, duration: '1h 52m', tags: ['Supernatural','Cerebral'], accent: '#BF5FFF', glowHue: '280', symbol: '⬡', description: 'She finds a mirror that shows not her reflection but her perfect life. The only cost: one memory erased per glance.' },
  { id: 6,  title: 'Last Station',       category: 'New Releases', rating: 8.1, genre: 'Sci-Fi',    year: 2024, duration: '2h 21m', tags: ['Space','Survival'],    accent: '#00FFD1', glowHue: '168', symbol: '✦', description: 'The last unmanned outpost on Mars receives a transmission in a language no human ever spoke. One researcher stays behind to listen.' },
  { id: 7,  title: 'Vantablack',         category: 'New Releases', rating: 8.6, genre: 'Crime',     year: 2023, duration: '2h 8m',  tags: ['Noir','Complex'],      accent: '#FF2D78', glowHue: '340', symbol: '◆', description: 'In a city that banned darkness, a detective investigates murders committed only in shadows. The killer isn\'t human. The shadows aren\'t natural.' },
  { id: 8,  title: 'animal',         category: 'New Releases', rating: 7.8, genre: 'Fantasy',   year: 2024, duration: '1h 59m', tags: ['Mythic','Visual'],     accent: '#FFE44D', glowHue: '52',  symbol: '⛩', description: 'Ancient spirits made of origami walk among the living, trading fates like currency. A girl folds her destiny into something unbreakable.' },
  { id: 9,  title: 'Dissolve',           category: 'Top Rated',    rating: 9.5, genre: 'Drama',     year: 2023, duration: '2h 35m', tags: ['Award-winning','Emotional'], accent: '#A8DADC', glowHue: '183', symbol: '∿', description: 'A composer with early-onset amnesia records her entire life as music. When the memories fade, the symphony remains — but it tells a different story.' },
  { id: 10, title: 'The Hollow Kind',    category: 'Top Rated',    rating: 9.0, genre: 'Horror',    year: 2024, duration: '2h 2m',  tags: ['Atmospheric','Slow-burn'], accent: '#E9C46A', glowHue: '43',  symbol: '⌂', description: 'A family inherits a forest that breathes. The trees remember every sin committed beneath them. And they\'ve been waiting.' },
  { id: 11, title: 'Chromatic',          category: 'Top Rated',    rating: 8.8, genre: 'Sci-Fi',    year: 2023, duration: '1h 55m', tags: ['Visual','Unique'],     accent: '#F4A261', glowHue: '27',  symbol: '◉', description: 'When a woman loses her ability to perceive color, she discovers she can now see things that exist between visible spectrums — and they see her back.' },
  { id: 12, title: 'Dead Letter Office', category: 'Top Rated',    rating: 8.3, genre: 'Mystery',   year: 2024, duration: '1h 44m', tags: ['Witty','Gripping'],    accent: '#06D6A0', glowHue: '161', symbol: '✉', description: 'Letters addressed to the dead keep arriving at a post office. The new clerk discovers they contain confessions — for crimes not yet committed.' },
  { id: 13, title: 'Ironblood',          category: 'Trending',     rating: 8.2, genre: 'Action',    year: 2024, duration: '2h 11m', tags: ['Epic','Brutal'],       accent: '#FF6B35', glowHue: '18',  symbol: '⚔', description: 'A disgraced general must cross enemy territory alone to deliver a message that could end a 50-year war — or ignite the next one.' },
  { id: 14, title: 'White Noise',        category: 'New Releases', rating: 8.5, genre: 'Thriller',  year: 2024, duration: '1h 49m', tags: ['Tense','Atmospheric'], accent: '#E8F4F8', glowHue: '200', symbol: '~', description: 'A deaf radio operator begins hearing frequencies that shouldn\'t exist. The signals are getting closer. And they know she can hear them.' },
  { id: 15, title: 'Verdant',            category: 'Top Rated',    rating: 9.2, genre: 'Drama',     year: 2023, duration: '2h 18m', tags: ['Poetic','Slow cinema'], accent: '#52B788', glowHue: '145', symbol: '✿', description: 'Three generations of women tend to the same garden. The soil holds every secret. The flowers bloom only when the truth is spoken aloud.' },
];

const CATEGORIES = ['All', 'Trending', 'New Releases', 'Top Rated'];
const RATINGS = ['Any Rating', '7+', '8+', '9+'];
const GENRES = ['All Genres', 'Thriller', 'Sci-Fi', 'Drama', 'Action', 'Horror', 'Crime', 'Fantasy', 'Mystery'];

function getPosterGrad(m) {
  const h = m.glowHue;
  return `conic-gradient(from 180deg at 30% 70%, hsl(${h},70%,6%) 0deg, hsl(${(+h + 60) % 360},60%,10%) 120deg, hsl(${(+h + 180) % 360},50%,7%) 240deg, hsl(${h},70%,6%) 360deg)`;
}

function Scanlines() {
  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      mixBlendMode: 'overlay'
    }} />
  );
}

function GrainOverlay() {
  return (
    <svg style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', opacity: 0.025, pointerEvents: 'none', zIndex: 9998 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

function SpotlightCursor({ accent }) {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div style={{
      position: 'fixed', pointerEvents: 'none', zIndex: 1,
      left: pos.x - 300, top: pos.y - 300,
      width: 600, height: 600,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${accent}11 0%, transparent 70%)`,
      transition: 'left 0.12s ease, top 0.12s ease, background 0.6s ease'
    }} />
  );
}

function MovieCard({ movie, onClick, inMyList, onToggleList }) {
  const [hov, setHov] = useState(false);
  const t = useRef(null);

  return (
    <div
      onMouseEnter={() => { t.current = setTimeout(() => setHov(true), 300); }}
      onMouseLeave={() => { clearTimeout(t.current); setHov(false); }}
      onClick={() => onClick(movie)}
      style={{
        flex: '0 0 210px', height: '300px', borderRadius: '10px',
        position: 'relative', cursor: 'pointer', overflow: 'hidden',
        border: hov ? `1px solid ${movie.accent}55` : '1px solid rgba(255,255,255,0.06)',
        transform: hov ? 'scale(1.07) translateY(-10px)' : 'scale(1)',
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, box-shadow 0.4s',
        boxShadow: hov ? `0 28px 60px rgba(0,0,0,0.7), 0 0 40px ${movie.accent}30` : '0 8px 24px rgba(0,0,0,0.4)',
        zIndex: hov ? 10 : 1,
      }}
    >
      <div style={{ position: 'absolute', inset: 0, background: getPosterGrad(movie) }} />

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div style={{
          fontSize: '9rem', lineHeight: 1, color: `${movie.accent}18`,
          fontFamily: "'Cormorant Garamond', serif",
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          userSelect: 'none', letterSpacing: '-4px'
        }}>
          {movie.symbol}
        </div>
        <svg viewBox="0 0 200 280" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 }}>
          <circle cx="100" cy="140" r="90" fill="none" stroke={movie.accent} strokeWidth="0.5" />
          <circle cx="100" cy="140" r="60" fill="none" stroke={movie.accent} strokeWidth="0.3" />
          <line x1="10" y1="140" x2="190" y2="140" stroke={movie.accent} strokeWidth="0.3" />
          <line x1="100" y1="50" x2="100" y2="230" stroke={movie.accent} strokeWidth="0.3" />
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%',
        background: 'linear-gradient(transparent, rgba(5,5,12,0.97))'
      }} />

      <div style={{
        position: 'absolute', top: 12, right: 12,
        background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
        border: `1px solid ${movie.accent}55`,
        borderRadius: '20px', padding: '3px 10px',
        fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', color: movie.accent,
        letterSpacing: '1px'
      }}>
        ★ {movie.rating}
      </div>

      <div style={{
        position: 'absolute', top: 12, left: 12,
        background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '20px', padding: '3px 10px',
        fontFamily: "'DM Mono', monospace", fontSize: '0.6rem',
        color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1.5px'
      }}>
        {movie.genre}
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 14px 14px',
        opacity: hov ? 0 : 1, transition: 'opacity 0.25s'
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '1.1rem',
          color: '#fff', lineHeight: 1.2, marginBottom: 4
        }}>{movie.title}</div>
        <div style={{
          fontFamily: "'DM Mono', monospace", fontSize: '0.62rem',
          color: 'rgba(255,255,255,0.35)', letterSpacing: '2px', textTransform: 'uppercase'
        }}>{movie.year} · {movie.duration}</div>
      </div>

      <div style={{
        position: 'absolute', inset: 0, padding: '18px 16px',
        background: 'linear-gradient(160deg, rgba(5,5,12,0.98) 0%, rgba(5,5,12,0.92) 100%)',
        backdropFilter: 'blur(6px)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        opacity: hov ? 1 : 0, transition: 'opacity 0.3s ease',
      }}>
        <div style={{ borderTop: `2px solid ${movie.accent}`, paddingTop: 14 }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
            fontSize: '1.3rem', color: '#fff', lineHeight: 1.15, marginBottom: 6
          }}>{movie.title}</div>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.62rem',
            color: 'rgba(255,255,255,0.35)', letterSpacing: '2px', marginBottom: 10
          }}>{movie.year} · {movie.duration}</div>
          <p style={{
            fontSize: '0.75rem', lineHeight: 1.55,
            color: 'rgba(255,255,255,0.6)', fontFamily: "'Lato', sans-serif",
            display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden'
          }}>{movie.description}</p>
        </div>
        <div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {movie.tags.map(t => (
              <span key={t} style={{
                fontFamily: "'DM Mono', monospace", fontSize: '0.58rem',
                padding: '3px 8px', borderRadius: '3px',
                background: `${movie.accent}18`, color: movie.accent,
                border: `1px solid ${movie.accent}33`, letterSpacing: '0.5px'
              }}>{t}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={e => { e.stopPropagation(); onClick(movie); }}
              style={{
                flex: 1, background: movie.accent, border: 'none',
                borderRadius: '5px', padding: '9px 0',
                color: '#050510', fontFamily: "'Lato', sans-serif",
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                letterSpacing: '1px', transition: 'opacity 0.2s'
              }}
            >▶ PLAY</button>
            <button
              onClick={e => { e.stopPropagation(); onToggleList(movie); }}
              style={{
                width: 38, background: inMyList ? `${movie.accent}25` : 'rgba(255,255,255,0.07)',
                border: `1px solid ${inMyList ? movie.accent : 'rgba(255,255,255,0.15)'}`,
                borderRadius: '5px', color: inMyList ? movie.accent : '#fff',
                cursor: 'pointer', fontSize: '1rem',
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >{inMyList ? '✓' : '+'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, movies, onClick, myList, onToggle }) {
  const ref = useRef(null);
  const scroll = (d) => ref.current?.scrollBy({ left: d * 460, behavior: 'smooth' });

  if (!movies.length) return null;
  return (
    <div style={{ marginBottom: 52 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, paddingRight: 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
            fontSize: '1.55rem', color: '#fff', letterSpacing: '1px'
          }}>{label}</span>
          <span style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.25)', letterSpacing: '3px', textTransform: 'uppercase'
          }}>{movies.length} titles</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['‹','›'].map((ch, i) => (
            <button key={i} onClick={() => scroll(i === 0 ? -1 : 1)} style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s'
            }}>{ch}</button>
          ))}
        </div>
      </div>
      <div ref={ref} style={{
        display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 14,
        scrollbarWidth: 'none'
      }}>
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} onClick={onClick}
            inMyList={myList.some((x) => x.id === m.id)} onToggleList={onToggle} />
        ))}
      </div>
    </div>
  );
}

function HeroSection({ movie, onPlay, onInfo }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 80);
    return () => clearInterval(id);
  }, [movie]);

  return (
    <div style={{
      height: '92vh', position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'flex-end',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 20% 60%, ${movie.accent}22 0%, transparent 55%),
          radial-gradient(ellipse at 80% 20%, ${movie.accent}12 0%, transparent 45%),
          linear-gradient(160deg, #06061a 0%, #0a0818 40%, #050510 100%)
        `,
        transition: 'background 1.2s ease'
      }} />

      <div style={{
        position: 'absolute', right: '6vw', top: '50%', transform: 'translateY(-50%)',
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(12rem, 22vw, 22rem)',
        color: `${movie.accent}08`, userSelect: 'none', pointerEvents: 'none',
        lineHeight: 1, transition: 'color 1.2s ease'
      }}>{movie.symbol}</div>

      <svg style={{
        position: 'absolute', right: '5vw', top: '50%', transform: 'translateY(-50%)',
        width: 'clamp(200px, 35vw, 480px)', height: 'clamp(200px, 35vw, 480px)',
        opacity: 0.1, pointerEvents: 'none'
      }} viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="190" fill="none" stroke={movie.accent} strokeWidth="0.6" />
        <circle cx="200" cy="200" r="140" fill="none" stroke={movie.accent} strokeWidth="0.4" />
        <circle cx="200" cy="200" r="90" fill="none" stroke={movie.accent} strokeWidth="0.4" />
        <line x1="10" y1="200" x2="390" y2="200" stroke={movie.accent} strokeWidth="0.4" />
        <line x1="200" y1="10" x2="200" y2="390" stroke={movie.accent} strokeWidth="0.4" />
        <polygon points="200,20 380,310 20,310" fill="none" stroke={movie.accent} strokeWidth="0.4" />
      </svg>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '65%',
        background: 'linear-gradient(transparent, #050510)'
      }} />
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '55%',
        background: 'linear-gradient(to right, #050510 20%, transparent)'
      }} />

      <div style={{ position: 'relative', zIndex: 2, padding: '0 6vw 7vmin', maxWidth: 680 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.65rem',
            color: movie.accent, letterSpacing: '4px', textTransform: 'uppercase'
          }}>Featured · {movie.genre}</div>
          <div style={{ flex: 1, height: 1, background: `${movie.accent}40`, maxWidth: 80 }} />
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.3)', letterSpacing: '3px'
          }}>{movie.year}</div>
        </div>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
          fontSize: 'clamp(3.5rem, 7.5vw, 6.5rem)', lineHeight: 0.92, letterSpacing: '-1px',
          color: '#fff', marginBottom: 22, textShadow: `0 0 80px ${movie.accent}30`
        }}>{movie.title}</h1>

        <p style={{
          fontFamily: "'Lato', sans-serif", fontWeight: 300,
          fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', lineHeight: 1.75,
          color: 'rgba(255,255,255,0.62)', maxWidth: 480, marginBottom: 34
        }}>{movie.description}</p>

        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 28 }}>
          <button onClick={() => onPlay(movie)} style={{
            background: '#fff', color: '#050510', border: 'none', borderRadius: '4px',
            padding: '13px 34px', fontFamily: "'Lato', sans-serif", fontWeight: 800,
            fontSize: '0.88rem', cursor: 'pointer', letterSpacing: '2px', textTransform: 'uppercase',
            display: 'flex', alignItems: 'center', gap: 10, transition: 'opacity 0.2s, transform 0.2s',
            boxShadow: `0 4px 30px ${movie.accent}40`
          }}>▶ Play Now</button>
          <button onClick={() => onInfo(movie)} style={{
            background: 'rgba(255,255,255,0.08)', color: '#fff',
            border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px',
            padding: '13px 28px', fontFamily: "'Lato', sans-serif", fontWeight: 500,
            fontSize: '0.88rem', cursor: 'pointer', letterSpacing: '1.5px', textTransform: 'uppercase',
            backdropFilter: 'blur(10px)', transition: 'background 0.2s'
          }}>More Info</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.7rem',
            color: '#FFD700', letterSpacing: '2px'
          }}>{'★'.repeat(Math.round(movie.rating / 2))}{'☆'.repeat(5 - Math.round(movie.rating / 2))}</div>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px'
          }}>
            {movie.rating}/10 · {movie.duration}
          </div>
        </div>
      </div>
    </div>
  );
}

function Modal({ movie, onClose, inMyList, onToggleList }) {
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!movie) return null;

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 9000,
      background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      animation: 'modalFadeIn 0.25s ease'
    }}>
      <style>{`
        @keyframes modalFadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes modalSlideUp { from { opacity:0; transform:scale(0.93) translateY(24px) } to { opacity:1; transform:none } }
      `}</style>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 'min(740px, 96vw)', maxHeight: '90vh', overflowY: 'auto',
        background: '#0c0c1e', borderRadius: 14,
        border: `1px solid ${movie.accent}33`,
        boxShadow: `0 50px 120px rgba(0,0,0,0.8), 0 0 80px ${movie.accent}20`,
        scrollbarWidth: 'none', animation: 'modalSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1)'
      }}>
        <div style={{
          height: 300, position: 'relative', overflow: 'hidden',
          background: getMovieBackground(movie), display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: '14px 14px 0 0'
        }}>
          <div style={{
            fontSize: '16rem', color: `${movie.accent}10`,
            fontFamily: "'Cormorant Garamond', serif", lineHeight: 1, userSelect: 'none'
          }}>{movie.symbol}</div>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }} viewBox="0 0 740 300">
            <circle cx="370" cy="150" r="130" fill="none" stroke={movie.accent} strokeWidth="0.6" />
            <circle cx="370" cy="150" r="90" fill="none" stroke={movie.accent} strokeWidth="0.4" />
            <line x1="0" y1="150" x2="740" y2="150" stroke={movie.accent} strokeWidth="0.4" />
            <line x1="370" y1="0" x2="370" y2="300" stroke={movie.accent} strokeWidth="0.4" />
          </svg>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, #0c0c1e 0%, transparent 60%)'
          }} />
          <button onClick={onClose} style={{
            position: 'absolute', top: 16, right: 16, zIndex: 3,
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff', cursor: 'pointer', fontSize: '0.85rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}>✕</button>
          <div style={{
            position: 'absolute', top: 16, left: 20, zIndex: 3,
            fontFamily: "'DM Mono', monospace", fontSize: '0.65rem',
            letterSpacing: '2px', textTransform: 'uppercase',
            background: 'rgba(0,0,0,0.7)', border: `1px solid ${movie.accent}66`,
            color: movie.accent, padding: '5px 14px', borderRadius: '20px', backdropFilter: 'blur(4px)'
          }}>{movie.genre}</div>
        </div>

        <div style={{ padding: '28px 36px 40px' }}>
          <div style={{ borderLeft: `3px solid ${movie.accent}`, paddingLeft: 18, marginBottom: 20 }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
              fontSize: '2.6rem', color: '#fff', lineHeight: 1, marginBottom: 10
            }}>{movie.title}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              {[movie.year, movie.duration, movie.category].map((v, i) => (
                <span key={i} style={{
                  fontFamily: "'DM Mono', monospace", fontSize: '0.72rem',
                  color: 'rgba(255,255,255,0.35)', letterSpacing: '2px'
                }}>{v}</span>
              ))}
              <span style={{
                fontFamily: "'DM Mono', monospace", fontSize: '0.72rem',
                color: '#FFD700', letterSpacing: '2px'
              }}>★ {movie.rating}</span>
            </div>
          </div>

          <p style={{
            fontFamily: "'Lato', sans-serif", fontWeight: 300,
            fontSize: '0.95rem', lineHeight: 1.8,
            color: 'rgba(255,255,255,0.68)', marginBottom: 24
          }}>{movie.description}</p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 30 }}>
            {movie.tags.map((t) => (
              <span key={t} style={{
                fontFamily: "'DM Mono', monospace", fontSize: '0.68rem',
                padding: '5px 14px', borderRadius: '4px',
                background: `${movie.accent}14`, color: movie.accent,
                border: `1px solid ${movie.accent}33`, letterSpacing: '1px', textTransform: 'uppercase'
              }}>{t}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 14 }}>
            <button style={{
              background: '#fff', color: '#0a0a1a', border: 'none', borderRadius: '6px',
              padding: '14px 40px', fontFamily: "'Lato', sans-serif", fontWeight: 800,
              fontSize: '0.9rem', cursor: 'pointer', letterSpacing: '2px', textTransform: 'uppercase',
              display: 'flex', alignItems: 'center', gap: 10, boxShadow: `0 4px 30px ${movie.accent}50`
            }}>▶ Play Now</button>
            <button onClick={() => onToggleList(movie)} style={{
              background: inMyList ? `${movie.accent}20` : 'transparent',
              border: `1px solid ${inMyList ? movie.accent : 'rgba(255,255,255,0.2)'}`,
              color: inMyList ? movie.accent : '#fff', borderRadius: '6px',
              padding: '14px 28px', fontFamily: "'Lato', sans-serif", fontWeight: 500,
              fontSize: '0.9rem', cursor: 'pointer', letterSpacing: '1px', transition: 'all 0.25s'
            }}>{inMyList ? '✓ In My List' : '+ Add to List'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCat, setActiveCat] = useState('All');
  const [minRating, setMinRating] = useState('Any Rating');
  const [genre, setGenre] = useState('All Genres');
  const [myList, setMyList] = useState([]);
  const [modal, setModal] = useState(null);
  const [showMyList, setShowMyList] = useState(false);
  const [search, setSearch] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const toggleList = useCallback((m) => {
    setMyList((prev) => prev.some((x) => x.id === m.id) ? prev.filter((x) => x.id !== m.id) : [...prev, m]);
  }, []);

  const minR = minRating === 'Any Rating' ? 0 : parseFloat(minRating);

  const filtered = MOVIES.filter((m) => {
    const catOk = activeCat === 'All' || m.category === activeCat;
    const rOk = m.rating >= minR;
    const gOk = genre === 'All Genres' || m.genre === genre;
    const sOk = !search || m.title.toLowerCase().includes(search.toLowerCase()) || m.genre.toLowerCase().includes(search.toLowerCase()) || m.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return catOk && rOk && gOk && sOk;
  });

  const showHero = !showMyList && !search && activeCat === 'All' && genre === 'All Genres';
  const heroMovie = MOVIES[4];
  const cats = ['Trending', 'New Releases', 'Top Rated'];

  const renderRows = () => {
    if (showMyList) {
      return myList.length === 0
        ? <EmptyState icon="⊡" title="Your List Is Empty" sub="Hover a title and click + to save it" />
        : <Row label="My List" movies={myList} onClick={setModal} myList={myList} onToggle={toggleList} />;
    }

    if (search) {
      return filtered.length === 0
        ? <EmptyState icon="⌕" title="No Results" sub={`No matches for "${search}"`} />
        : <Row label={`Results for "${search}"`} movies={filtered} onClick={setModal} myList={myList} onToggle={toggleList} />;
    }

    if (activeCat !== 'All' || genre !== 'All Genres') {
      return filtered.length === 0
        ? <EmptyState icon="◌" title="Nothing Here" sub="Try adjusting your filters" />
        : <Row label={activeCat !== 'All' ? activeCat : genre} movies={filtered} onClick={setModal} myList={myList} onToggle={toggleList} />;
    }

    return cats.map((cat) => {
      const ms = MOVIES.filter((m) => m.category === cat && m.rating >= minR);
      return <Row key={cat} label={cat} movies={ms} onClick={setModal} myList={myList} onToggle={toggleList} />;
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050510', color: '#fff', overflowX: 'hidden' }}>
      <Scanlines />
      <GrainOverlay />
      <SpotlightCursor accent={heroMovie.accent} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Lato:wght@300;400;700;900&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #050510; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        input::placeholder { color: rgba(255,255,255,0.25); }
        input:focus { outline: none; }
        select:focus { outline: none; }
        button:focus { outline: none; }
        .nav-btn:hover { color: #fff !important; background: rgba(255,255,255,0.07) !important; }
        .scroll-btn:hover { background: rgba(255,255,255,0.15) !important; color: #fff !important; }
      `}</style>

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(20px, 4vw, 56px)',
        background: scrolled ? 'rgba(5,5,16,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        transition: 'all 0.4s ease'
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
          fontSize: '1.55rem', letterSpacing: '6px', textTransform: 'uppercase',
          cursor: 'pointer', userSelect: 'none',
          background: 'linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.5))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }} onClick={() => { setShowMyList(false); setSearch(''); setActiveCat('All'); setGenre('All Genres'); }}>
          RIFT
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} className="nav-btn" onClick={() => { setActiveCat(cat); setShowMyList(false); setSearch(''); }} style={{
              background: activeCat === cat && !showMyList ? 'rgba(255,255,255,0.1)' : 'none',
              border: 'none', color: activeCat === cat && !showMyList ? '#fff' : 'rgba(255,255,255,0.4)',
              fontFamily: "'DM Mono', monospace", fontSize: '0.68rem',
              padding: '6px 14px', borderRadius: '20px', cursor: 'pointer',
              letterSpacing: '2px', textTransform: 'uppercase', transition: 'all 0.2s'
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowMyList(false); }}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
              placeholder="Search…"
              style={{
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px', padding: '7px 16px 7px 34px',
                color: '#fff', fontFamily: "'DM Mono', monospace", fontSize: '0.7rem',
                width: searchOpen || search ? 200 : 140, transition: 'width 0.3s ease',
                letterSpacing: '0.5px'
              }}
            />
            <span style={{
              position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
              fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', pointerEvents: 'none'
            }}>⌕</span>
          </div>

          <select value={genre} onChange={(e) => { setGenre(e.target.value); setShowMyList(false); }} style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px', padding: '7px 14px',
            color: 'rgba(255,255,255,0.65)', fontFamily: "'DM Mono', monospace", fontSize: '0.68rem',
            cursor: 'pointer', letterSpacing: '1px'
          }}>
            {GENRES.map((g) => <option key={g} value={g} style={{ background: '#0c0c1e' }}>{g}</option>)}
          </select>

          <select value={minRating} onChange={(e) => setMinRating(e.target.value)} style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px', padding: '7px 14px',
            color: 'rgba(255,255,255,0.65)', fontFamily: "'DM Mono', monospace", fontSize: '0.68rem',
            cursor: 'pointer', letterSpacing: '1px'
          }}>
            {RATINGS.map((r) => <option key={r} value={r} style={{ background: '#0c0c1e' }}>{r}</option>)}
          </select>

          <button onClick={() => setShowMyList((p) => !p)} style={{
            background: showMyList ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.07)',
            border: `1px solid ${showMyList ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '20px', padding: '7px 16px',
            color: showMyList ? '#fff' : 'rgba(255,255,255,0.55)',
            fontFamily: "'DM Mono', monospace", fontSize: '0.68rem', cursor: 'pointer', letterSpacing: '2px', textTransform: 'uppercase',
            position: 'relative', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 8
          }}>
            My List
            {myList.length > 0 && (
              <span style={{
                background: '#BF5FFF', color: '#fff', borderRadius: '50%',
                width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.6rem', fontWeight: 700
              }}>{myList.length}</span>
            )}
          </button>
        </div>
      </nav>

      {showHero && (
        <HeroSection movie={heroMovie} onPlay={setModal} onInfo={setModal} />
      )}

      <main style={{
        padding: `${showHero ? '0' : '90px'} clamp(20px,4vw,56px) 80px`, position: 'relative', zIndex: 2,
        marginTop: showHero ? -80 : 0
      }}>
        {renderRows()}
      </main>

      {modal && (
        <Modal
          movie={modal}
          onClose={() => setModal(null)}
          inMyList={myList.some((m) => m.id === modal.id)}
          onToggleList={toggleList}
        />
      )}

      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)', padding: '30px clamp(20px,4vw,56px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', letterSpacing: '6px', color: 'rgba(255,255,255,0.2)'
        }}>RIFT</div>
        <div style={{
          fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '3px'
        }}>{MOVIES.length} TITLES · {new Date().getFullYear()}</div>
      </footer>

      <div style={{
        position: 'fixed', bottom: -200, left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 400, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse, rgba(30,30,120,0.12) 0%, transparent 70%)'
      }} />
    </div>
  );
}

function EmptyState({ icon, title, sub }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '100px 40px', textAlign: 'center', opacity: 0.4
    }}>
      <div style={{ fontSize: '3.5rem', marginBottom: 18, fontFamily: "'Cormorant Garamond', serif" }}>{icon}</div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '2rem', letterSpacing: '3px', marginBottom: 10 }}>{title}</div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px' }}>{sub}</div>
    </div>
  );
}
