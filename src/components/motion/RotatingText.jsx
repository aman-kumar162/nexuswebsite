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
        return next;
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [words.length, intervalMs]);

  useEffect(() => {
    if (onChange) onChange(index);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCycle = () => {
    if (words.length <= 1) return;
    setIndex((prev) => {
      const next = (prev + 1) % words.length;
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

        {words[index]}
      </span>
    </span>
  );
}
