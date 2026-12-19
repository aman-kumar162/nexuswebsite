import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import DecryptedText from './motion/DecryptedText';

const MODES = [
  { id: 'web', label: '01 WEB APP', meta: 'WEB PLATFORM // RESPONSIVE', scope: 'RESPONSIVE WEB', stat: '50+ WEB APPS' },
  { id: 'system', label: '02 SYSTEMS', meta: 'CLOUD SYSTEMS // <45MS SLA', scope: 'CLOUD INFRASTRUCTURE', stat: '99.9% UPTIME' },
  { id: 'engine', label: '03 UNITY XR', meta: 'UNITY XR // HDRP 90 FPS', scope: 'REAL-TIME XR', stat: '15+ TITLES' }
];

// Geometry definitions (vertices + edge pairs)
const GEOMETRIES = {
  web: {
    verts: [
      [-1.2, 0.78, 0.42], [1.2, 0.78, 0.42], [1.2, -0.78, 0.42], [-1.2, -0.78, 0.42],
      [-1.2, 0.78, -0.42], [1.2, 0.78, -0.42], [1.2, -0.78, -0.42], [-1.2, -0.78, -0.42],
      [-1.2, 0.42, 0.44], [1.2, 0.42, 0.44], [-0.58, 0.42, 0.44], [-0.58, -0.78, 0.44],
      [-1.0, 0.18, 0.44], [-0.72, 0.18, 0.44], [-1.0, -0.05, 0.44], [-0.72, -0.05, 0.44],
      [-1.0, -0.28, 0.44], [-0.72, -0.28, 0.44],
      [-0.42, 0.15, 0.44], [0.35, 0.15, 0.44], [0.35, -0.2, 0.44], [-0.42, -0.2, 0.44],
      [0.5, 0.15, 0.44], [1.0, 0.15, 0.44], [1.0, -0.2, 0.44], [0.5, -0.2, 0.44],
      [-0.42, -0.36, 0.44], [1.0, -0.36, 0.44],
      [-1.48, 0.5, -0.05], [1.48, 0.35, -0.05], [0, -1.12, -0.1], [0, 1.1, -0.1],
      [-0.32, 0, -1.1], [0.32, 0, -1.1]
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [10, 11], [12, 13], [14, 15], [16, 17],
      [18, 19], [19, 20], [20, 21], [21, 18], [22, 23], [23, 24], [24, 25], [25, 22],
      [26, 27],
      [0, 28], [28, 31], [1, 29], [29, 31], [2, 30], [30, 33],
      [4, 32], [5, 33], [32, 33], [31, 8]
    ],
    nodes: [0, 1, 2, 3, 28, 29, 30, 31, 32, 33],
    accentNodes: [28, 30, 33]
  },
  system: {
    verts: [
      [-0.85, -0.85, -0.85], [0.85, -0.85, -0.85], [0.85, 0.85, -0.85], [-0.85, 0.85, -0.85],
      [-0.85, -0.85, 0.85], [0.85, -0.85, 0.85], [0.85, 0.85, 0.85], [-0.85, 0.85, 0.85],
      [-0.42, -0.42, -0.42], [0.42, -0.42, -0.42], [0.42, 0.42, -0.42], [-0.42, 0.42, -0.42],
      [-0.42, -0.42, 0.42], [0.42, -0.42, 0.42], [0.42, 0.42, 0.42], [-0.42, 0.42, 0.42]
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8],
      [12, 13], [13, 14], [14, 15], [15, 12],
      [8, 12], [9, 13], [10, 14], [11, 15],
      [0, 8], [2, 10], [5, 13], [7, 15]
    ]
  },
  engine: {
    verts: [
      [-1.15, 0.42, 0.48], [0, 0.5, 0.56], [1.15, 0.42, 0.48],
      [1.22, -0.3, 0.42], [0, -0.38, 0.56], [-1.22, -0.3, 0.42],
      [-0.9, 0.2, 0.59], [-0.12, 0.22, 0.65], [-0.12, -0.18, 0.65], [-0.88, -0.16, 0.59],
      [0.12, 0.22, 0.65], [0.9, 0.2, 0.59], [0.88, -0.16, 0.59], [0.12, -0.18, 0.65],
      [-1.15, 0.3, -0.82], [-1.22, -0.22, -0.82], [1.15, 0.3, -0.82], [1.22, -0.22, -0.82],
      [0, 0.62, -1.08], [0, -0.48, -1.08]
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 5], [1, 4],
      [6, 7], [7, 8], [8, 9], [9, 6],
      [10, 11], [11, 12], [12, 13], [13, 10], [7, 10], [8, 13],
      [0, 14], [5, 15], [2, 16], [3, 17], [14, 16], [15, 17], [16, 18], [18, 17]
    ],
    nodes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    accentNodes: [1, 4, 7, 10]
  }
};

export default function HeroViewport({ onOpenLibrary }) {
  const [modeIdx, setModeIdx] = useState(0);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const angleRef = useRef({ rx: 0.45, ry: 0.6 });
  const modeRef = useRef('web');

  const activeMode = MODES[modeIdx];
  modeRef.current = activeMode.id;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue('--nf-accent')
      .trim() || '#7c9077';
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

    const renderFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        const targetSpeedY = pointerRef.current.active ? pointerRef.current.x * 0.018 : 0.0065;
        const targetSpeedX = pointerRef.current.active ? pointerRef.current.y * 0.014 : 0.0025;
        angleRef.current.ry += targetSpeedY;
        angleRef.current.rx += targetSpeedX;
      }

      const { rx, ry } = angleRef.current;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const geom = GEOMETRIES[modeRef.current] || GEOMETRIES.web;
      // Let the wide browser mesh use the viewport width while keeping all
      // three rotating models safely inside the same frame.
      const scale = modeRef.current === 'web'
        ? Math.min(w * 0.38, h * 0.42)
        : Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2;

      // Subtle dashed orbital ring
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 241, 232, 0.14)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.48, scale * 0.48, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const projected = geom.verts.map(([vx, vy, vz]) => {
        // Rotate Y then X
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const perspective = 3.6 / (3.6 - z2);
        return {
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
          z: z2
        };
      });

      // Draw edges
      geom.edges.forEach(([a, b], idx) => {
        const p1 = projected[a];
        const p2 = projected[b];
        const isAccent = idx % 6 === 0;
        ctx.strokeStyle = isAccent ? accent : 'rgba(245, 241, 232, 0.62)';
        ctx.lineWidth = isAccent ? 1.7 : 1.1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw vertex nodes
      const visibleNodes = geom.nodes || projected.map((_, idx) => idx);
      projected.forEach((p, idx) => {
        if (!visibleNodes.includes(idx)) return;
        ctx.fillStyle = geom.accentNodes?.includes(idx) ? accent : '#f5f1e8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx === 0 ? 3.5 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerRef.current = { x: nx, y: ny, active: true };
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      className="nf-swiss-card-dark overflow-hidden"
      style={{ backgroundColor: 'var(--nf-ink-surface)', color: 'var(--nf-paper)' }}
    >
      {/* Top Viewport Header */}
      <div
        className="px-3 py-2 border-bottom nf-rule-dark d-flex justify-content-between align-items-center nf-mono"
        style={{ fontSize: '0.7rem', backgroundColor: 'var(--nf-ink-surface)' }}
      >
        <DecryptedText key={activeMode.id} text={activeMode.meta} />
        <span className="d-inline-flex align-items-center gap-2">
          <span>{activeMode.scope}</span>
        </span>
      </div>

      {/* Mode Switcher Bar */}
      <div className="px-3 pt-3 d-flex flex-wrap gap-1">
        {MODES.map((m, idx) => {
          const active = idx === modeIdx;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeIdx(idx)}
              className="nf-mono border px-2 py-1"
              style={{
                fontSize: '0.68rem',
                borderRadius: '999px',
                backgroundColor: active ? 'var(--nf-paper)' : 'transparent',
                color: active ? 'var(--nf-ink)' : 'var(--nf-muted-dark)',
                borderColor: active ? 'var(--nf-paper)' : 'var(--nf-ink-rule)',
                fontWeight: active ? 700 : 500
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* Real-Time 3D Projected Wireframe Stage */}
      <div className="nf-viewport-stage position-relative" style={{ height: 'clamp(230px, 28vw, 340px)' }}>
        <canvas ref={canvasRef} className="w-100 h-100 d-block" style={{ cursor: 'crosshair' }} />
        <div
          className="position-absolute bottom-0 start-0 end-0 px-3 pb-2 d-flex justify-content-between nf-mono nf-muted-dark"
          style={{ fontSize: '0.66rem', pointerEvents: 'none' }}
        >
          <span>MOVE CURSOR TO TILT</span>
          <span className="nf-accent">{activeMode.stat}</span>
        </div>
      </div>

      {/* Footer Strip */}
      <div
        className="px-3 py-2 border-top nf-rule-dark d-flex justify-content-between align-items-center"
        style={{ backgroundColor: 'var(--nf-ink-surface)' }}
      >
        <span className="nf-mono nf-muted-dark" style={{ fontSize: '0.7rem' }}>
          NXF_VIEWPORT // WEB • 3D • XR
        </span>
        <button
          type="button"
          onClick={onOpenLibrary}
          className="btn btn-link p-0 text-decoration-none nf-mono d-inline-flex align-items-center gap-1"
          style={{ fontSize: '0.72rem', color: 'var(--nf-paper)' }}
        >
          OPEN 3D LIBRARY <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
}
