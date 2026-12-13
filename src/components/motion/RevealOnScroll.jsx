import React, { useEffect, useRef, useState } from 'react';

export default function RevealOnScroll({
  children,
  delayMs = 0,
  className = '',
  style = {}
}) {
  const [shown, setShown] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`nf-reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ '--nf-reveal-delay': `${delayMs}ms`, ...style }}
    >
      {children}
    </div>
  );
}
