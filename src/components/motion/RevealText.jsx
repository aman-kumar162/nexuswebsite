import React, { useEffect, useRef, useState } from 'react';

export default function RevealText({
  text,
  as: Tag = 'h1',
  className = '',
  style = {},
  staggerMs = 45,
  delayMs = 0
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} style={style}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`nf-word-mask ${visible ? 'is-visible' : ''}`}
          style={{ '--nf-delay': `${delayMs + idx * staggerMs}ms` }}
        >
          <span className="nf-word-inner">{word}</span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
