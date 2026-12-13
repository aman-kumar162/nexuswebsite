import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import DecryptedText from './motion/DecryptedText';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Architecture',
    detail: 'API schemas, cloud topology, & performance budgets (<50ms SLA)'
  },
  {
    step: '02',
    title: '3D & PBR',
    detail: 'Clean quad topology, UV unwrapping, & calibrated 4K PBR textures'
  },
  {
    step: '03',
    title: 'Real-Time Build',
    detail: 'React frontends, Unity HDRP shaders, & multiplayer netcode'
  },
  {
    step: '04',
    title: 'Ship & Scale',
    detail: 'CI/CD pipelines, store certification, & cross-platform telemetry'
  }
];

export default function PipelineBlueprint() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = PIPELINE_STAGES[activeIdx];

  return (
    <div className="nf-swiss-card overflow-hidden">
      {/* Top Blueprint Header */}
      <div
        className="px-3 px-sm-4 py-2 border-bottom nf-rule-light d-flex justify-content-between align-items-center nf-mono nf-muted-light"
        style={{ fontSize: '0.72rem', backgroundColor: 'var(--nf-paper)' }}
      >
        <DecryptedText text="PIPELINE // PRODUCTION_SPEC" />
        <span className="d-inline-flex align-items-center gap-2">
          <span className="nf-dot" aria-hidden="true" />
          STAGE {activeStage.step}
        </span>
      </div>

      {/* Interactive Wireframe Viewport */}
      <div
        className="p-4 nf-wireframe-grid-dark position-relative"
        style={{ backgroundColor: 'var(--nf-ink)', color: 'var(--nf-paper)' }}
      >
        <div className="d-flex justify-content-center py-2">
          <svg
            viewBox="0 0 260 150"
            className="nf-wireframe-svg"
            style={{ width: '240px', height: '138px' }}
            fill="none"
            role="img"
            aria-label="3D Isometric Pipeline Wireframe"
          >
            <polygon
              points="130,14 216,52 216,112 130,140 44,112 44,52"
              stroke="rgba(246,246,243,0.38)"
              strokeWidth="1.2"
            />
            <polygon
              points="130,30 192,58 130,88 68,58"
              stroke="#ff3b00"
              strokeWidth="1.7"
              className="nf-wireframe-pulse"
            />
            <line x1="130" y1="14" x2="130" y2="140" stroke="rgba(246,246,243,0.22)" strokeDasharray="3 3" />
            <line x1="44" y1="52" x2="130" y2="88" stroke="rgba(246,246,243,0.48)" />
            <line x1="216" y1="52" x2="130" y2="88" stroke="rgba(246,246,243,0.48)" />
            <line x1="130" y1="88" x2="130" y2="140" stroke="#ff3b00" strokeWidth="1.7" />
            <circle cx="130" cy="88" r="4" fill="#ff3b00" />
          </svg>
        </div>

        {/* Interactive Stage Selector Tabs */}
        <div className="row g-2 mt-2">
          {PIPELINE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div className="col-6 col-sm-3" key={stage.step}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="w-100 text-start p-2 border transition-all"
                  style={{
                    backgroundColor: isActive ? 'var(--nf-paper)' : 'var(--nf-ink-surface)',
                    color: isActive ? 'var(--nf-ink)' : 'var(--nf-paper)',
                    borderColor: isActive ? 'var(--nf-paper)' : 'var(--nf-ink-rule)',
                    borderRadius: 'var(--nf-radius)'
                  }}
                >
                  <div className="nf-mono fw-bold" style={{ fontSize: '0.68rem', color: 'var(--nf-vermilion)' }}>
                    {stage.step}
                  </div>
                  <div className="fw-semibold" style={{ fontSize: '0.74rem' }}>
                    {stage.title}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Stage Output Caption */}
      <div
        className="p-3 border-top nf-rule-light d-flex align-items-center justify-content-between gap-3"
        style={{ backgroundColor: 'var(--nf-paper)' }}
      >
        <div className="d-flex align-items-center gap-2">
          <ShieldCheck size={20} className="flex-shrink-0" />
          <div>
            <div className="fw-bold small">{activeStage.step} — {activeStage.title}</div>
            <div className="nf-muted-light" style={{ fontSize: '0.76rem' }}>
              {activeStage.detail}
            </div>
          </div>
        </div>
        <span className="nf-dot" aria-hidden="true" />
      </div>
    </div>
  );
}
