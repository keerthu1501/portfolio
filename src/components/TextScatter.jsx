import { useState } from 'react';

export default function TextScatter({
  text,
  className = '',
  style = {},
  spread = 28,
  gradient = false,
}) {
  const [offsets, setOffsets] = useState({});

  const scatterChar = (idx) => {
    const x = (Math.random() - 0.5) * 2 * spread;
    const y = (Math.random() - 0.5) * 2 * spread;
    const r = (Math.random() - 0.5) * 44;
    setOffsets((prev) => ({ ...prev, [idx]: { x, y, r } }));
  };

  const resetChar = (idx) => {
    setOffsets((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });
  };

  const chars = Array.from(text);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        ...style,
      }}
    >
      {chars.map((char, idx) => {
        const o = offsets[idx];
        const isSpace = char === ' ';
        const ratio = chars.length > 1 ? idx / (chars.length - 1) : 0;
        const hueColor = gradient
          ? `rgb(${Math.round(0 + ratio * 255)}, ${Math.round(235 - ratio * 220)}, 255)`
          : undefined;

        return (
          <span
            key={`${char}-${idx}`}
            onMouseEnter={() => !isSpace && scatterChar(idx)}
            onMouseLeave={() => !isSpace && resetChar(idx)}
            style={{
              display: 'inline-block',
              whiteSpace: isSpace ? 'pre' : 'normal',
              color: hueColor || 'inherit',
              textShadow: gradient ? `0 0 18px ${hueColor}55` : undefined,
              transform: o
                ? `translate3d(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px, 0) rotate(${o.r.toFixed(1)}deg)`
                : 'translate3d(0, 0, 0) rotate(0deg)',
              transition: o
                ? 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 1.0s cubic-bezier(0.34, 1.56, 0.64, 1)',
              cursor: isSpace ? 'default' : 'pointer',
              willChange: 'transform',
            }}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
