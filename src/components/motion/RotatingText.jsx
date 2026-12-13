import React, { useEffect, useState } from 'react';

export default function RotatingText({
  words = [],
  intervalMs = 2800,
  className = '',
  onChange
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % words.length;
        if (onChange) onChange(next);
        return next;
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [words.length, intervalMs, onChange]);

  const handleCycle = () => {
    if (words.length <= 1) return;
    setIndex((prev) => {
      const next = (prev + 1) % words.length;
      if (onChange) onChange(next);
      return next;
    });
  };

  return (
    <span
      onClick={handleCycle}
      title="Click to cycle discipline"
      className={`nf-rotating-wrap ${className}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCycle();
        }
      }}
    >
      <span key={index} className="nf-rotating-word">
        <span className="nf-dot me-2" aria-hidden="true" />
        {words[index]}
      </span>
    </span>
  );
}
