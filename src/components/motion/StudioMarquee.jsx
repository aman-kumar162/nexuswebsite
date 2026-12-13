import React from 'react';

const STACK_ITEMS = [
  'REACT 19',
  'NEXT.JS',
  'NODE.JS',
  'POSTGRESQL',
  'UNITY HDRP',
  'BLENDER 4K PBR',
  'THREE.JS / WEBGL',
  'C# JOB SYSTEM',
  'PHOTON FUSION',
  'AWS ECS'
];

export default function StudioMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div className="nf-marquee-band nf-band-ink py-2 overflow-hidden" aria-label="Technology stack">
      <div className="nf-marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="nf-marquee-item nf-mono">
            <span className="nf-dot" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
