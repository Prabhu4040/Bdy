import { useState, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

type Photo = {
  src: string;
  caption: string;
};

type SliceLine = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
} | null;

type CakeSVGProps = {
  sliceLine: SliceLine;
  sliced: boolean;
  lit: boolean[];
  svgRef: React.RefObject<SVGSVGElement | null>;
  onDown: (e: any) => void;
  onMove: (e: any) => void;
  onUp: (e: any) => void;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const MOM_NAME = 'Amma';
const BIRTH_YEAR = 1979;

const MY_MESSAGE = `Happy Birthday Amma 💛

Love you always.

— Prabhu`;

const HERO_PHOTOS: Photo[] = [
  { src: '/photos/photo1.jpg', caption: '💛' },
  { src: '/photos/photo2.jpg', caption: '🏠' },
  { src: '/photos/photo3.jpg', caption: '🎂' },
];

const FAMILY_PHOTOS: Photo[] = [
  { src: '/photos/photo4.jpg', caption: 'Mama Athai 🙏' },
  { src: '/photos/photo5.jpg', caption: 'Thatha and Paati 🌟' },
];

const PET_PHOTOS: Photo[] = [
  { src: '/photos/photo6.jpg', caption: 'Ceaser🤍' },
  { src: '/photos/photo7.jpg', caption: 'Shasha & Papu 🖤' },
  { src: '/photos/photo8.jpg', caption: 'kiliopatra 🐱' },
  { src: '/photos/photo9.jpg', caption: 'The Kittens 🐾' },
  { src: '/photos/photo10.jpg', caption: '...' },
];
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// MUSIC PLAYER — auto-plays on load, falls back to first user tap
function MusicPlayer() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const tryPlay = async () => {
      try {
        await audio.current?.play();
        setPlaying(true);
        setStarted(true);
      } catch {
        setPlaying(false);
      }
    };

    const t = setTimeout(tryPlay, 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (started) return;

    const unlock = async () => {
      try {
        await audio.current?.play();
        setPlaying(true);
        setStarted(true);
        document.removeEventListener('touchstart', unlock);
        document.removeEventListener('pointerdown', unlock);
      } catch {}
    };

    document.addEventListener('touchstart', unlock);
    document.addEventListener('pointerdown', unlock);

    return () => {
      document.removeEventListener('touchstart', unlock);
      document.removeEventListener('pointerdown', unlock);
    };
  }, [started]);

  const toggle = () => {
    if (!audio.current) return;

    if (playing) {
      audio.current.pause();
      setPlaying(false);
    } else {
      void audio.current.play();
      setPlaying(true);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 12,
        right: 12,
        zIndex: 999,
        background: 'rgba(20,5,50,0.92)',
        border: '1px solid gold',
        borderRadius: 40,
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <audio ref={audio} src="/chinna.mp3" loop />
      <button
        onClick={toggle}
        style={{
          background: 'linear-gradient(135deg,#FF69B4,gold)',
          border: 'none',
          borderRadius: '50%',
          width: 36,
          height: 36,
          fontSize: 16,
          cursor: 'pointer',
        }}
      >
        {playing ? '⏸' : '▶️'}
      </button>
      <div>
        <p style={{ color: 'gold', fontSize: 11, margin: 0 }}>
          🎵 Chinna Chinna Aasai
        </p>
        <p style={{ color: '#aaa', fontSize: 10, margin: 0 }}>
          {playing ? 'Playing...' : 'Tap anywhere to start'}
        </p>
      </div>
    </div>
  );
}

// FLOATING BALLOONS
function Balloons() {
  const items = [
    '🎈',
    '🎀',
    '✨',
    '⭐',
    '💛',
    '🌸',
    '🎊',
    '💕',
    '🎉',
    '🌟',
    '🎈',
    '🎊',
    '🌸',
    '⭐',
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {items.map((emoji, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            bottom: -60,
            left: `${(i * 7.2) % 100}%`,
            fontSize: `${14 + (i % 4) * 7}px`,
            animation: `floatUp ${4 + (i % 3)}s linear infinite`,
            animationDelay: `${(i * 0.5) % 4}s`,
            opacity: 0.75,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}

// FIREWORKS
function Fireworks({ active }: { active: boolean }) {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const anim = useRef<number | null>(null);
  const parts = useRef<any[]>([]);

  useEffect(() => {
    if (!active) return;

    const c = canvas.current;
    if (!c) return;

    const ctx = c.getContext('2d');
    if (!ctx) return;

    c.width = window.innerWidth;
    c.height = window.innerHeight;

    const colors = [
      'gold',
      '#FF69B4',
      '#FF4500',
      '#00FFFF',
      '#FF1493',
      '#FFA500',
      '#ADFF2F',
    ];

    let frame = 0;

    function launch() {
      const x = 80 + Math.random() * (c.width - 160);
      const y = 60 + Math.random() * (c.height * 0.45);
      const color = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < 65; i++) {
        const angle = (Math.PI * 2 * i) / 65;
        const speed = 2 + Math.random() * 5;

        parts.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          r: 2 + Math.random() * 2.5,
        });
      }
    }

    function loop() {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(0, 0, c.width, c.height);

      if (frame % 22 === 0) launch();
      frame++;

      parts.current = parts.current.filter((p) => p.alpha > 0.02);

      for (const p of parts.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.97;
        p.alpha -= 0.013;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      anim.current = requestAnimationFrame(loop);
    }

    loop();

    return () => {
      if (anim.current) cancelAnimationFrame(anim.current);
      ctx.clearRect(0, 0, c.width, c.height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvas}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    />
  );
}

// HERO PHOTO CAROUSEL
function Carousel({ photos }: { photos: Photo[] }) {
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % photos.length),
      3500
    );
    return () => clearInterval(t);
  }, [photos.length]);

  return (
    <div
      onTouchStart={(e: any) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e: any) => {
        if (touchX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchX.current;

        if (diff < -40) setCurrent((c) => (c + 1) % photos.length);
        if (diff > 40)
          setCurrent((c) => (c - 1 + photos.length) % photos.length);

        touchX.current = null;
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(200px,55vw,360px)',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(255,105,180,0.4)',
        marginBottom: 16,
      }}
    >
      {photos.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: i === current ? 1 : 0,
            transform: i === current ? 'scale(1)' : 'scale(1.04)',
            transition: 'opacity 0.8s, transform 0.8s',
          }}
        >
          <img
            src={p.src}
            alt={p.caption}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (
                e.currentTarget as HTMLImageElement
              ).src = `https://placehold.co/600x400/1a0a2e/FFD700?text=${encodeURIComponent(
                p.caption
              )}`;
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent,rgba(0,0,0,0.8))',
              padding: '28px 16px 14px',
              color: 'gold',
              fontSize: 18,
              fontWeight: 'bold',
              textAlign: 'center',
            }}
          >
            {p.caption}
          </div>
        </div>
      ))}

      <div
        style={{
          position: 'absolute',
          bottom: 10,
          right: 14,
          display: 'flex',
          gap: 6,
        }}
      >
        {photos.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'gold',
              opacity: i === current ? 1 : 0.35,
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// POLAROID PHOTO GRID
function PolaroidGrid({ photos }: { photos: Photo[] }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2,1fr)',
        gap: 16,
        marginBottom: 24,
      }}
    >
      {photos.map((p, i) => (
        <div
          key={i}
          style={{
            background: 'white',
            borderRadius: 8,
            padding: '10px 10px 18px',
            boxShadow: '0 8px 28px rgba(0,0,0,0.5)',
            transform: i % 2 === 0 ? 'rotate(-2deg)' : 'rotate(2deg)',
          }}
        >
          <img
            src={p.src}
            alt={p.caption}
            style={{
              width: '100%',
              aspectRatio: '1/1',
              objectFit: 'cover',
              borderRadius: 4,
            }}
            onError={(e) => {
              (
                e.currentTarget as HTMLImageElement
              ).src = `https://placehold.co/300x300/2a1a4e/FFD700?text=${encodeURIComponent(
                p.caption
              )}`;
            }}
          />
          <p
            style={{
              color: '#333',
              fontSize: 12,
              fontWeight: 'bold',
              textAlign: 'center',
              marginTop: 8,
              fontFamily: 'Georgia,serif',
            }}
          >
            {p.caption}
          </p>
        </div>
      ))}
    </div>
  );
}

// PET CIRCULAR ROW
function PetRow({ photos }: { photos: Photo[] }) {
  return (
    <>
      <h3
        style={{
          color: '#FF69B4',
          fontSize: 20,
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        🐾 ........
      </h3>
      <div
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: 16,
          paddingBottom: 12,
          scrollSnapType: 'x mandatory',
        }}
      >
        {photos.map((p, i) => (
          <div
            key={i}
            style={{
              minWidth: 110,
              textAlign: 'center',
              scrollSnapAlign: 'start',
            }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '3px solid gold',
                margin: '0 auto',
                boxShadow: '0 0 18px rgba(255,215,0,0.45)',
              }}
            >
              <img
                src={p.src}
                alt={p.caption}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  (
                    e.currentTarget as HTMLImageElement
                  ).src = `https://placehold.co/200x200/1a2a1e/ADFF2F?text=${encodeURIComponent(
                    p.caption
                  )}`;
                }}
              />
            </div>
            <p
              style={{
                color: 'gold',
                fontSize: 11,
                marginTop: 8,
                fontWeight: 'bold',
              }}
            >
              {p.caption}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

// CAKE
function CakeSVG({
  sliceLine,
  sliced,
  lit,
  svgRef,
  onDown,
  onMove,
  onUp,
}: CakeSVGProps) {
  const CX = [48, 72, 100, 128, 152];
  const COL = ['#FF69B4', 'gold', '#FF4500', '#9B59B6', '#00BCD4'];

  const leftClip = () => {
    if (!sliceLine) return '';
    const { x1, y1, x2, y2 } = sliceLine;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const ext = 1000;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = (dx / len) * ext;
    const ey = (dy / len) * ext;
    const ax = x1 - ex;
    const ay = y1 - ey;
    const bx = x2 + ex;
    const by = y2 + ey;
    const nx = (-dy / len) * ext;
    const ny = (dx / len) * ext;

    const pts = [
      [ax, ay],
      [bx, by],
      [bx + nx, by + ny],
      [ax + nx, ay + ny],
    ];

    return pts.map((p) => p.join(',')).join(' ');
  };

  const rightClip = () => {
    if (!sliceLine) return '';
    const { x1, y1, x2, y2 } = sliceLine;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const ext = 1000;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = (dx / len) * ext;
    const ey = (dy / len) * ext;
    const ax = x1 - ex;
    const ay = y1 - ey;
    const bx = x2 + ex;
    const by = y2 + ey;
    const nx = (dy / len) * ext;
    const ny = (-dx / len) * ext;

    const pts = [
      [ax, ay],
      [bx, by],
      [bx + nx, by + ny],
      [ax + nx, ay + ny],
    ];

    return pts.map((p) => p.join(',')).join(' ');
  };

  const cakeBody = (
    <>
      <ellipse cx="100" cy="168" rx="84" ry="11" fill="#d4a86a" opacity="0.7" />
      <rect x="22" y="103" width="156" height="62" rx="7" fill="#f4a261" />
      <rect x="22" y="82" width="156" height="26" rx="6" fill="#e76f51" />
      <rect x="22" y="63" width="156" height="24" rx="6" fill="#f4a261" />
      {[38, 62, 86, 110, 134, 158].map((x, i) => (
        <path
          key={i}
          d={`M${x},63 Q${x + 5},76 ${x + 2},88`}
          stroke="white"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}
    </>
  );

  const innerFill = '#c0392b';

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 185"
      style={{ width: '100%', maxWidth: 280, overflow: 'visible' }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      <defs>
        {sliced && sliceLine && (
          <>
            <clipPath id="leftClip">
              <polygon points={leftClip()} />
            </clipPath>
            <clipPath id="rightClip">
              <polygon points={rightClip()} />
            </clipPath>
          </>
        )}
      </defs>

      {!sliced && (
        <>
          {cakeBody}
          {sliceLine && (
            <line
              x1={sliceLine.x1}
              y1={sliceLine.y1}
              x2={sliceLine.x2}
              y2={sliceLine.y2}
              stroke="rgba(255,255,255,0.95)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          )}
        </>
      )}

      {sliced && sliceLine && (
        <>
          <g
            clipPath="url(#leftClip)"
            style={{
              transform: 'translateX(-8px)',
              transition: 'transform 0.5s ease',
            }}
          >
            {cakeBody}
            <line
              x1={sliceLine.x1}
              y1={sliceLine.y1}
              x2={sliceLine.x2}
              y2={sliceLine.y2}
              stroke={innerFill}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={sliceLine.x1}
              y1={sliceLine.y1}
              x2={sliceLine.x2}
              y2={sliceLine.y2}
              stroke="#e8b4b8"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>

          <g
            clipPath="url(#rightClip)"
            style={{
              transform: 'translateX(8px)',
              transition: 'transform 0.5s ease',
            }}
          >
            {cakeBody}
            <line
              x1={sliceLine.x1}
              y1={sliceLine.y1}
              x2={sliceLine.x2}
              y2={sliceLine.y2}
              stroke={innerFill}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={sliceLine.x1}
              y1={sliceLine.y1}
              x2={sliceLine.x2}
              y2={sliceLine.y2}
              stroke="#e8b4b8"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>

          <line
            x1={sliceLine.x1}
            y1={sliceLine.y1}
            x2={sliceLine.x2}
            y2={sliceLine.y2}
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <line
            x1={sliceLine.x1}
            y1={sliceLine.y1}
            x2={sliceLine.x2}
            y2={sliceLine.y2}
            stroke="gold"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.3"
          />
        </>
      )}

      {CX.map((x, i) => (
        <g key={i}>
          <rect x={x - 3} y={40} width={6} height={23} rx={2} fill={COL[i]} />
          {lit[i] ? (
            <>
              <ellipse cx={x} cy={37} rx={5} ry={9} fill="gold" opacity="0.9">
                <animate
                  attributeName="ry"
                  values="9;11;9"
                  dur="0.4s"
                  repeatCount="indefinite"
                />
              </ellipse>
              <ellipse
                cx={x}
                cy={35}
                rx={2.5}
                ry={5}
                fill="white"
                opacity="0.6"
              >
                <animate
                  attributeName="ry"
                  values="5;7;5"
                  dur="0.5s"
                  repeatCount="indefinite"
                />
              </ellipse>
            </>
          ) : (
            <text x={x} y={34} textAnchor="middle" fontSize="11">
              💨
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function Cake({ onCelebrate }: { onCelebrate: () => void }) {
  const [lit, setLit] = useState([true, true, true, true, true]);
  const [blown, setBlown] = useState(false);
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState(false);
  const [sliced, setSliced] = useState(false);
  const [sliceLine, setSliceLine] = useState<SliceLine>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const loopRef = useRef<number | null>(null);
  const dragging = useRef(false);
  const startPt = useRef<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const actx = new AudioContext();
      const src = actx.createMediaStreamSource(stream);
      const analyser = actx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);

      setListening(true);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let blows = 0;
      let nextIdx = 0;

      loopRef.current = window.setInterval(() => {
        analyser.getByteFrequencyData(data);
        const avg = data.slice(0, 10).reduce((a, b) => a + b, 0) / 10;

        if (avg > 38) {
          blows++;

          if (blows > 3 && nextIdx < 5) {
            const idx = nextIdx++;
            setLit((prev) => {
              const c = [...prev];
              c[idx] = false;
              return c;
            });
            blows = 0;

            if (nextIdx === 5) {
              stopMic();
              celebrate();
            }
          }
        }
      }, 100);
    } catch {
      setMicError(true);
    }
  };

  const stopMic = () => {
    if (loopRef.current !== null) {
      clearInterval(loopRef.current);
      loopRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setListening(false);
  };

  const celebrate = () => {
    setBlown(true);
    onCelebrate();
  };

  const blowAll = () => {
    stopMic();
    setLit([false, false, false, false, false]);
    celebrate();
  };

  useEffect(() => () => stopMic(), []);

  const toSVG = (clientX: any, clientY: any) => {
    const svg = svgRef.current;
    if (!svg) return null;

    const r = svg.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / r.width) * 200,
      y: ((clientY - r.top) / r.height) * 185,
    };
  };

  const getClient = (e: any) => {
    if (e.touches && e.touches.length) {
      return { cx: e.touches[0].clientX, cy: e.touches[0].clientY };
    }

    if (e.changedTouches && e.changedTouches.length) {
      return {
        cx: e.changedTouches[0].clientX,
        cy: e.changedTouches[0].clientY,
      };
    }

    return { cx: e.clientX, cy: e.clientY };
  };

  const onDown = (e: any) => {
    if (sliced) return;

    const { cx, cy } = getClient(e);
    const pt = toSVG(cx, cy);
    if (!pt) return;

    dragging.current = true;
    startPt.current = pt;
    setSliceLine({ x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y });
  };

  const onMove = (e: any) => {
    if (!dragging.current || sliced || !startPt.current) return;

    const { cx, cy } = getClient(e);
    const pt = toSVG(cx, cy);
    if (!pt) return;

    setSliceLine({
      x1: startPt.current.x,
      y1: startPt.current.y,
      x2: pt.x,
      y2: pt.y,
    });
  };

  const onUp = (e: any) => {
    if (!dragging.current || !startPt.current) return;

    dragging.current = false;

    const { cx, cy } = getClient(e);
    const endPt = toSVG(cx, cy);
    if (!endPt) return;

    const dx = endPt.x - startPt.current.x;
    const dy = endPt.y - startPt.current.y;

    if (Math.sqrt(dx * dx + dy * dy) > 40) {
      setSliced(true);
      onCelebrate();
    } else {
      setSliceLine(null);
      startPt.current = null;
    }
  };

  return (
    <section style={S.section}>
      <h2 style={S.sectionTitle}>🎂 Cut the Cake, {MOM_NAME}!</h2>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          userSelect: 'none',
          touchAction: 'none',
          cursor: sliced ? 'default' : 'crosshair',
          transform: sliced ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 0.4s',
        }}
      >
        <CakeSVG
          svgRef={svgRef}
          sliceLine={sliceLine}
          sliced={sliced}
          lit={lit}
          onDown={onDown}
          onMove={onMove}
          onUp={onUp}
        />

        {sliced && (
          <div
            style={{
              marginTop: 14,
              padding: '6px 24px',
              borderRadius: 20,
              background: 'linear-gradient(90deg,gold,#FF69B4)',
              color: '#000',
              fontWeight: 'bold',
              fontSize: 15,
            }}
          >
            ✂️ Cake Sliced! 🎉
          </div>
        )}
      </div>

      {!sliced && (
        <p
          style={{
            color: '#aaa',
            fontSize: 13,
            textAlign: 'center',
            marginTop: 8,
          }}
        >
          👆 Draw any line across the cake to slice it in two!
        </p>
      )}

      <div
        style={{
          marginTop: 24,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,215,0,0.2)',
          borderRadius: 20,
          padding: 24,
          textAlign: 'center',
        }}
      >
        <h3 style={{ color: 'gold', fontSize: 20, marginBottom: 14 }}>
          🕯️ Blow the Candles!
        </h3>

        {blown ? (
          <p style={{ color: '#ADFF2F', fontSize: 18, fontWeight: 'bold' }}>
            🎉 All candles blown! Make a wish, {MOM_NAME}! 🌟
          </p>
        ) : micError ? (
          <>
            <p style={{ color: '#ff9999', marginBottom: 10 }}>
              Mic not available — tap below!
            </p>
            <button style={S.btn} onClick={blowAll}>
              💨 Blow All Candles!
            </button>
          </>
        ) : listening ? (
          <>
            <p style={{ fontSize: 42, marginBottom: 8 }}>🎤</p>
            <p style={{ color: '#00FFFF', marginBottom: 12 }}>
              Listening… Blow into the mic!
              <br />
              <span style={{ fontSize: 13, opacity: 0.7 }}>
                ({lit.filter(Boolean).length} candles left)
              </span>
            </p>
            <button
              style={{ ...S.btn, background: 'rgba(255,80,80,0.25)' }}
              onClick={blowAll}
            >
              💨 Skip — Blow All
            </button>
          </>
        ) : (
          <>
            <button style={S.btn} onClick={startMic}>
              🎤 Start Blowing!
            </button>
            <button
              style={{
                ...S.btn,
                background: 'rgba(255,255,255,0.1)',
                marginTop: 10,
              }}
              onClick={blowAll}
            >
              💨 Tap to Blow All
            </button>
          </>
        )}
      </div>
    </section>
  );
}

// ENVELOPE LETTER
function Envelope() {
  const [open, setOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const tap = () => {
    if (open) return;
    setOpen(true);
    setTimeout(() => setShowLetter(true), 700);
  };

  return (
    <section style={S.section}>
      <h2 style={S.sectionTitle}>💌 A Letter for {MOM_NAME}</h2>
      <p style={{ color: '#ddd', textAlign: 'center', marginBottom: 28 }}>
        Tap the envelope to open your special message
      </p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          onClick={tap}
          style={{
            width: 'min(300px,88vw)',
            cursor: open ? 'default' : 'pointer',
          }}
        >
          <div
            style={{
              width: '100%',
              height: 76,
              background: 'linear-gradient(135deg,#e8c99a,#c8956c)',
              clipPath: 'polygon(0 0, 50% 70%, 100% 0)',
              transformOrigin: 'top center',
              transform: open ? 'rotateX(180deg)' : 'rotateX(0deg)',
              transition: 'transform 0.65s ease',
              position: 'relative',
              zIndex: 2,
            }}
          />
          <div
            style={{
              background: 'linear-gradient(160deg,#f5e6c8,#e8c99a)',
              borderRadius: '0 0 12px 12px',
              padding: '18px 24px 24px',
              textAlign: 'center',
              minHeight: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: -2,
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            {!open && (
              <>
                <span style={{ fontSize: 42 }}>💛</span>
                <p
                  style={{
                    color: '#7c3d12',
                    fontSize: 13,
                    marginTop: 8,
                    fontWeight: 'bold',
                  }}
                >
                  Tap to open
                </p>
              </>
            )}
            {open && !showLetter && (
              <p style={{ color: '#7c3d12' }}>✨ Opening…</p>
            )}
          </div>
        </div>

        {showLetter && (
          <div
            style={{
              width: 'min(340px,92vw)',
              marginTop: 20,
              animation: 'slideUpFade 0.7s ease forwards',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(160deg,#fffef5,#fff8e7)',
                borderRadius: 12,
                padding: 28,
                boxShadow: '0 14px 44px rgba(0,0,0,0.55)',
                border: '1px solid #e8d5a3',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 16,
                  borderBottom: '2px dashed #d4a86a',
                }}
              >
                <span style={{ fontSize: 26 }}>🌸</span>
                <h3
                  style={{
                    color: '#7c3d12',
                    fontSize: 17,
                    fontFamily: 'Georgia,serif',
                  }}
                >
                  To My Dearest {MOM_NAME}
                </h3>
                <span style={{ fontSize: 26 }}>🌸</span>
              </div>

              {MY_MESSAGE.split('\n').map((line, i) => (
                <p
                  key={i}
                  style={{
                    color: '#4a2c0a',
                    fontSize: 14,
                    lineHeight: 1.9,
                    margin: '2px 0',
                    fontFamily: 'Georgia,serif',
                  }}
                >
                  {line || '\u00A0'}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// SHARED STYLES
const S: Record<string, CSSProperties> = {
  section: { maxWidth: 680, margin: '0 auto', padding: '40px 20px' },
  sectionTitle: {
    fontSize: 'clamp(22px,5vw,30px)',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 28,
    color: 'gold',
    textShadow: '0 0 20px rgba(255,215,0,0.5)',
  },
  btn: {
    background: 'linear-gradient(135deg,#FF69B4,gold)',
    border: 'none',
    color: '#1a0535',
    padding: '13px 30px',
    borderRadius: 50,
    fontSize: 16,
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'block',
    margin: '0 auto',
    boxShadow: '0 4px 20px rgba(255,105,180,0.4)',
  },
};

// MAIN APP
export default function App() {
  const [fireworks, setFireworks] = useState(false);

  const celebrate = () => {
    setFireworks(true);
    setTimeout(() => setFireworks(false), 9000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg,#0d0620 0%,#1a0535 40%,#2d0a4e 70%,#0d1a35 100%)',
        fontFamily: 'Georgia, serif',
        color: 'white',
        overflowX: 'hidden',
      }}
    >
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        @keyframes floatUp {
          0%   { transform:translateY(0) rotate(0deg); opacity:0; }
          10%  { opacity:0.75; }
          90%  { opacity:0.4; }
          100% { transform:translateY(-110vh) rotate(20deg); opacity:0; }
        }
        @keyframes shimmer {
          from { background-position:0% center; }
          to   { background-position:200% center; }
        }
        @keyframes fadeInUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes slideUpFade {
          from { opacity:0; transform:translateY(32px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes pulse {
          0%,100% { transform:scale(1); }
          50%     { transform:scale(1.07); }
        }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-thumb { background:#FF69B4; border-radius:4px; }
      `}</style>

      <Fireworks active={fireworks} />
      <Balloons />
      <MusicPlayer />

      <header
        style={{
          textAlign: 'center',
          padding: '100px 20px 56px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 400,
            height: 400,
            pointerEvents: 'none',
            background:
              'radial-gradient(circle,rgba(255,105,180,0.2) 0%,transparent 70%)',
          }}
        />

        <p
          style={{
            color: 'gold',
            fontSize: 15,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          🎊 Today is your special day 🎊
        </p>

        <h1
          style={{
            fontSize: 'clamp(36px,9vw,72px)',
            fontWeight: 'bold',
            lineHeight: 1.15,
            textShadow: '0 0 40px rgba(255,105,180,0.8)',
            animation: 'fadeInUp 1.2s ease',
            marginBottom: 8,
          }}
        >
          Happy Birthday
          <br />
          <span
            style={{
              background: 'linear-gradient(90deg,gold,#FF69B4,gold)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
              animation: 'shimmer 3s linear infinite',
            }}
          >
            {MOM_NAME}!
          </span>
        </h1>

        <p
          style={{
            color: 'rgba(255,215,0,0.85)',
            fontSize: 16,
            letterSpacing: 1.5,
            marginTop: 14,
            fontStyle: 'italic',
            fontFamily: 'Georgia, serif',
          }}
        >
          The woman who made everything possible. 💛
        </p>

        <div
          style={{
            margin: '32px auto 0',
            maxWidth: 340,
            padding: '22px 32px',
            background: 'rgba(255,215,0,0.04)',
            border: '1px solid rgba(255,215,0,0.28)',
            borderRadius: 0,
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -1,
              left: -1,
              width: 16,
              height: 16,
              borderTop: '2px solid gold',
              borderLeft: '2px solid gold',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -1,
              right: -1,
              width: 16,
              height: 16,
              borderTop: '2px solid gold',
              borderRight: '2px solid gold',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -1,
              left: -1,
              width: 16,
              height: 16,
              borderBottom: '2px solid gold',
              borderLeft: '2px solid gold',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -1,
              right: -1,
              width: 16,
              height: 16,
              borderBottom: '2px solid gold',
              borderRight: '2px solid gold',
            }}
          />

          <p
            style={{
              color: 'rgba(255,215,0,0.5)',
              fontSize: 10,
              letterSpacing: 6,
              textTransform: 'uppercase',
              fontFamily: 'Georgia,serif',
              marginBottom: 10,
            }}
          >
            Est.
          </p>

          <p
            style={{
              color: 'gold',
              fontSize: 'clamp(40px,11vw,64px)',
              fontWeight: 'bold',
              fontFamily: 'Georgia,serif',
              letterSpacing: 6,
              lineHeight: 1,
              textShadow: '0 0 30px rgba(255,215,0,0.65)',
            }}
          >
            {BIRTH_YEAR}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              marginTop: 10,
            }}
          >
            <div
              style={{
                height: 1,
                width: 44,
                background: 'rgba(255,215,0,0.4)',
              }}
            />
            <p
              style={{
                color: 'rgba(255,215,0,0.7)',
                fontSize: 11,
                letterSpacing: 5,
                textTransform: 'uppercase',
                fontFamily: 'Georgia,serif',
              }}
            >
              Since
            </p>
            <div
              style={{
                height: 1,
                width: 44,
                background: 'rgba(255,215,0,0.4)',
              }}
            />
          </div>
        </div>

        <p
          style={{
            fontSize: 17,
            color: '#FF69B4',
            marginTop: 24,
            letterSpacing: 2,
            animation: 'pulse 2.2s ease infinite',
          }}
        >
          🌸 With all our love 🌸
        </p>
      </header>

      <section style={S.section}>
        <h2 style={S.sectionTitle}>📸 Our Beautiful Memories</h2>
        <Carousel photos={HERO_PHOTOS} />
      </section>

      <Cake onCelebrate={celebrate} />

      <section style={S.section}>
        <PolaroidGrid photos={FAMILY_PHOTOS} />
        <PetRow photos={PET_PHOTOS} />
      </section>

      <Envelope />

      <footer
        style={{
          textAlign: 'center',
          padding: '48px 20px 64px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <p style={{ fontSize: 32 }}>🎂🌸💛🌸🎂</p>
        <p
          style={{
            color: 'gold',
            fontWeight: 'bold',
            fontSize: 20,
            marginTop: 10,
          }}
        >
          Many more happy years, {MOM_NAME}!
        </p>
        <p style={{ color: '#777', fontSize: 13, marginTop: 10 }}>by Prabhu</p>
      </footer>
    </div>
  );
}
