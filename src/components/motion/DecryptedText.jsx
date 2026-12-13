import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/._';

export default function DecryptedText({
  text,
  speed = 28,
  animateOn = 'view',
  className = ''
}) {
  const [display, setDisplay] = useState(text);
  const hasPlayedRef = useRef(false);
  const elRef = useRef(null);
  const timerRef = useRef(null);

  const runScramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.65;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOn !== 'view') return;
    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text, animateOn]);

  return (
    <span
      ref={elRef}
      onMouseEnter={runScramble}
      className={className}
    >
      {display}
    </span>
  );
}
