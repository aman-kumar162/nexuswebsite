import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, duration = 1100, className = '', style = {} }) {
  const match = String(value).match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : '';
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;

  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || target === null) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    let rafId = null;

    const animate = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${current.toFixed(decimals)}${suffix}`);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, target, suffix, decimals, duration]);

  return (
    <span ref={ref} className={className} style={style}>
      {display}
    </span>
  );
}
