import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import skills from '../data/skill';

const ACCENTS = [
  '#22d3ee',
  '#38bdf8',
  '#818cf8',
  '#a855f7',
  '#ec4899',
  '#f472b6',
  '#2dd4bf',
  '#60a5fa',
];

export default function ArcListSkills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = skills[activeIndex];
  const accent = ACCENTS[activeIndex % ACCENTS.length];

  return (
    <section
      className="home-section"
      style={{
        position: 'relative',
        maxWidth: 1120,
        margin: '0 auto',
        padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(1rem, 4vw, 3rem)',
      }}
    >
      <div className="section-header" style={{ marginBottom: 42 }}>
        <div className="premium-badge" style={{ margin: '0 auto 14px' }}>
          <span className="badge-icon">⚡</span>
          <span className="badge-text">SKILLS</span>
        </div>
        <p className="section-description">
          Hover or tap any skill along the arc to explore my experience and tools
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1.5rem, 4vw, 3.5rem)',
          alignItems: 'center',
        }}
      >
        {/* Curved Arc List */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: '12px 0',
          }}
        >
          {skills.map((item, idx) => {
            const dist = Math.abs(idx - activeIndex);
            const isActive = idx === activeIndex;
            const shiftX = Math.max(0, 42 - dist * 13);
            const itemAccent = ACCENTS[idx % ACCENTS.length];

            return (
              <button
                key={item.name}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: '6px 12px',
                  transform: `translate3d(${shiftX}px, 0, 0) scale(${isActive ? 1.06 : 0.96})`,
                  opacity: isActive ? 1 : Math.max(0.38, 0.85 - dist * 0.14),
                  transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease',
                }}
              >
                <span
                  style={{
                    width: isActive ? 10 : 6,
                    height: isActive ? 10 : 6,
                    borderRadius: '50%',
                    background: isActive ? itemAccent : 'rgba(255,255,255,0.35)',
                    boxShadow: isActive ? `0 0 14px ${itemAccent}` : 'none',
                    flexShrink: 0,
                    transition: 'all 0.25s ease',
                  }}
                />
                <span
                  style={{
                    fontSize: isActive ? 'clamp(1.35rem, 2.6vw, 1.85rem)' : 'clamp(1.05rem, 1.8vw, 1.3rem)',
                    fontWeight: isActive ? 800 : 500,
                    color: isActive ? itemAccent : 'rgba(255,255,255,0.85)',
                    letterSpacing: '0.01em',
                    transition: 'color 0.25s ease, font-size 0.25s ease',
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.45)',
                    fontWeight: 500,
                  }}
                >
                  {item.exp}
                </span>
              </button>
            );
          })}
        </div>

        {/* Glowing Preview Card */}
        <div
          style={{
            position: 'relative',
            borderRadius: 20,
            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
            background: 'rgba(15, 15, 24, 0.88)',
            border: `1px solid ${accent}55`,
            boxShadow: `0 20px 50px rgba(0,0,0,0.45), inset 0 0 40px ${accent}14`,
            minHeight: 260,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 180,
              height: 180,
              borderRadius: '50%',
              background: accent,
              opacity: 0.16,
              filter: 'blur(48px)',
              pointerEvents: 'none',
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: accent,
                  background: `${accent}18`,
                  border: `1px solid ${accent}44`,
                  marginBottom: 14,
                }}
              >
                {active.exp} Experience
              </span>

              <h3
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  marginBottom: 12,
                }}
              >
                {active.name}
              </h3>

              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.78)',
                  marginBottom: 20,
                }}
              >
                {active.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {active.tools.split(',').map((tool) => (
                  <span
                    key={tool.trim()}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 8,
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.9)',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    {tool.trim()}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
