import { useEffect, useRef } from 'react';

export default function PrismaticSlats({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x.toFixed(1)}%`);
      el.style.setProperty('--my', `${y.toFixed(1)}%`);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const slats = Array.from({ length: 28 });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 0,
        background: '#05050b',
        pointerEvents: 'none',
        '--mx': '50%',
        '--my': '50%',
      }}
    >
      {/* Colored liquid light blobs behind the fluted glass */}
      <div
        style={{
          position: 'absolute',
          inset: '-20%',
          background: `
            radial-gradient(42% 46% at var(--mx) var(--my), rgba(0, 240, 255, 0.55), transparent 68%),
            radial-gradient(38% 44% at 24% 38%, rgba(0, 175, 255, 0.65), transparent 70%),
            radial-gradient(40% 48% at 76% 52%, rgba(255, 0, 200, 0.62), transparent 72%),
            radial-gradient(34% 40% at 52% 78%, rgba(98, 65, 255, 0.55), transparent 70%)
          `,
          filter: 'blur(42px)',
          animation: 'prismaticLiquidDrift 12s ease-in-out infinite alternate',
          transform: 'translateZ(0)',
        }}
      />

      {/* Fluted glass vertical slats refracting the liquid light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(28, 1fr)',
          backdropFilter: 'blur(14px) saturate(145%)',
          WebkitBackdropFilter: 'blur(14px) saturate(145%)',
        }}
      >
        {slats.map((_, idx) => (
          <div
            key={idx}
            style={{
              height: '100%',
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 32%, rgba(0,0,0,0.28) 65%, rgba(0,240,255,0.06) 86%, rgba(255,0,200,0.07) 100%)',
              borderRight: '1px solid rgba(255,255,255,0.06)',
              boxShadow: 'inset 1px 0 0 rgba(255,255,255,0.05)',
            }}
          />
        ))}
      </div>

      {/* Soft dark vignette so hero typography stays razor-sharp */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(5,5,11,0.12) 0%, rgba(5,5,11,0.68) 78%, rgba(5,5,11,0.92) 100%)',
        }}
      />

      <style>{`
        @keyframes prismaticLiquidDrift {
          0% { transform: scale(1.06) translate3d(-3%, -2%, 0); }
          50% { transform: scale(1.12) translate3d(3%, 2%, 0); }
          100% { transform: scale(1.08) translate3d(-1%, 3%, 0); }
        }
      `}</style>
    </div>
  );
}
