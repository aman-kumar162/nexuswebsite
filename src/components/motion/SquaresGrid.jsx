import React, { useEffect, useRef } from 'react';

export default function SquaresGrid({
  squareSize = 36,
  borderColor = 'rgba(40, 38, 34, 0.07)',
  hoverFillColor = 'rgba(40, 38, 34, 0.05)',
  accentFillColor = 'rgba(124, 144, 119, 0.12)',
  speed = 0.25,
  className = ''
}) {
  const canvasRef = useRef(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const ox = offsetRef.current.x;
      const oy = offsetRef.current.y;
      const startX = Math.floor(ox / squareSize) * squareSize;
      const startY = Math.floor(oy / squareSize) * squareSize;

      ctx.lineWidth = 1;
      ctx.strokeStyle = borderColor;

      for (let x = startX; x < w + squareSize; x += squareSize) {
        for (let y = startY; y < h + squareSize; y += squareSize) {
          const drawX = x - (ox % squareSize);
          const drawY = y - (oy % squareSize);
          const col = Math.floor((x - startX) / squareSize);
          const row = Math.floor((y - startY) / squareSize);

          if (
            hoveredRef.current &&
            hoveredRef.current.col === col &&
            hoveredRef.current.row === row
          ) {
            ctx.fillStyle = (col + row) % 5 === 0 ? accentFillColor : hoverFillColor;
            ctx.fillRect(drawX, drawY, squareSize, squareSize);
          }
          ctx.strokeRect(drawX, drawY, squareSize, squareSize);
        }
      }
    };

    const tick = () => {
      if (!prefersReduced) {
        offsetRef.current.x = (offsetRef.current.x + speed) % squareSize;
        offsetRef.current.y = (offsetRef.current.y + speed * 0.6) % squareSize;
      }
      draw();
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const ox = offsetRef.current.x % squareSize;
      const oy = offsetRef.current.y % squareSize;
      hoveredRef.current = {
        col: Math.floor((mx + ox) / squareSize),
        row: Math.floor((my + oy) / squareSize)
      };
      if (prefersReduced) draw();
    };

    const handleMouseLeave = () => {
      hoveredRef.current = null;
      if (prefersReduced) draw();
    };

    const host = canvas.parentElement;
    host?.addEventListener('mousemove', handleMouseMove);
    host?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      host?.removeEventListener('mousemove', handleMouseMove);
      host?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [squareSize, borderColor, hoverFillColor, accentFillColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`nf-squares-canvas ${className}`}
    />
  );
}
