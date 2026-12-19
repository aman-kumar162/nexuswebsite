import React, { useEffect, useRef, useState } from 'react';
import { Check, Code2, Layers3, Rocket, Workflow } from 'lucide-react';
import DecryptedText from './motion/DecryptedText';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'UI & Design',
    detail: 'User flows, wireframes, responsive layouts, & polished interface design'
  },
  {
    step: '02',
    title: 'Web Development',
    detail: 'Accessible frontends and reliable backend features built for real users'
  },
  {
    step: '03',
    title: 'Integration & QA',
    detail: 'Connect APIs and data, then verify performance across devices and browsers'
  },
  {
    step: '04',
    title: 'Deploy & Scale',
    detail: 'Production release, monitoring, and continuous improvements as you grow'
  }
];

const ART = '#98ad8f';
const LINE = 'rgba(245,241,232,0.48)';
const SOFT = 'rgba(245,241,232,0.16)';
const STAGE_ICONS = [Layers3, Code2, Workflow, Rocket];

function PipelineIllustration({ stage }) {
  const common = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 800 300" className="nf-wireframe-svg nf-workflow-illustration" style={{ width: '100%', maxWidth: '520px', height: 'auto' }} fill="none" role="img" aria-label={`${stage.title} workflow illustration`}>
      {stage.step === '01' && <g {...common}>
        <rect x="88" y="35" width="624" height="230" rx="18" stroke={LINE} strokeWidth="3" />
        <path d="M88 83h624" stroke={LINE} strokeWidth="3" />
        <circle cx="119" cy="59" r="6" fill={ART} /><circle cx="143" cy="59" r="6" fill={SOFT} /><circle cx="167" cy="59" r="6" fill={SOFT} />
        <rect x="120" y="111" width="170" height="122" rx="10" stroke={ART} strokeWidth="3" />
        <path d="M142 139h90M142 160h124M142 181h105M142 207h66" stroke={LINE} strokeWidth="5" />
        <rect x="320" y="111" width="356" height="76" rx="10" stroke={LINE} strokeWidth="3" />
        <path d="M346 140h220M346 161h178" stroke={SOFT} strokeWidth="7" />
        <rect x="320" y="205" width="170" height="28" rx="14" fill={ART} />
        <rect x="510" y="205" width="166" height="28" rx="14" stroke={LINE} strokeWidth="3" />
      </g>}
      {stage.step === '02' && <g {...common}>
        <rect x="96" y="30" width="608" height="240" rx="16" stroke={LINE} strokeWidth="3" />
        <path d="M96 78h608" stroke={LINE} strokeWidth="3" />
        <circle cx="126" cy="54" r="6" fill={ART} /><circle cx="150" cy="54" r="6" fill={SOFT} />
        <path d="M132 112h118M160 142h149M160 172h120M160 202h185" stroke={ART} strokeWidth="6" />
        <path d="M139 112l12 10-12 10M326 142l-12 10 12 10" stroke={LINE} strokeWidth="4" />
        <path d="M390 108h268v132H390z" stroke={LINE} strokeWidth="3" />
        <path d="M424 141h104M424 166h170M424 191h138" stroke={SOFT} strokeWidth="8" />
        <path d="M604 221h36" stroke={ART} strokeWidth="7" />
      </g>}
      {stage.step === '03' && <g {...common}>
        <path d="M178 150h444" stroke={SOFT} strokeWidth="5" strokeDasharray="10 14" />
        <rect x="70" y="84" width="170" height="132" rx="18" stroke={ART} strokeWidth="4" />
        <rect x="315" y="84" width="170" height="132" rx="18" stroke={LINE} strokeWidth="4" />
        <rect x="560" y="84" width="170" height="132" rx="18" stroke={ART} strokeWidth="4" />
        <path d="M112 125h86M112 151h58M112 177h76M357 125h86M357 151h58M357 177h76M602 125h86M602 151h58M602 177h76" stroke={SOFT} strokeWidth="7" />
        <circle cx="240" cy="150" r="9" fill={ART} /><circle cx="485" cy="150" r="9" fill={ART} />
        <path d="m230 140 10 10-10 10M475 140l10 10-10 10" stroke={ART} strokeWidth="4" />
      </g>}
      {stage.step === '04' && <g {...common}>
        <path d="M135 150h530" stroke={LINE} strokeWidth="4" strokeDasharray="10 12" />
        {[155, 320, 485, 650].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="150" r="48" fill="#34312c" stroke={i === 3 ? ART : LINE} strokeWidth="4" />
            <path d={i === 0 ? `M${x - 18} 150h36M${x} 132v36` : i === 1 ? `M${x - 18} 150h36M${x - 9} 140l9 10 16-20` : i === 2 ? `M${x - 18} 150h36M${x} 132v36M${x - 13} 137l26 26` : `M${x - 17} 151l12 12 23-27`} stroke={i === 3 ? ART : LINE} strokeWidth="5" />
          </g>
        ))}
      </g>}
    </svg>
  );
}

export default function PipelineBlueprint() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const activeStage = PIPELINE_STAGES[activeIdx];

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % PIPELINE_STAGES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isVisible, activeIdx]);

  return (
    <div ref={cardRef} className="nf-swiss-card nf-workflow-card overflow-hidden h-100">
      {/* Top Blueprint Header */}
      <div
        className="px-3 px-sm-4 py-2 border-bottom nf-rule-light d-flex justify-content-between align-items-center nf-mono nf-muted-light"
        style={{ fontSize: '0.72rem', backgroundColor: 'var(--nf-paper)' }}
      >
        <DecryptedText text="PIPELINE // PRODUCTION_SPEC" />
        <span className="d-inline-flex align-items-center gap-2">

          STAGE {activeStage.step}
        </span>
      </div>

      {/* Interactive web delivery workflow */}
      <div className="nf-workflow-body" style={{ backgroundColor: 'var(--nf-ink)', color: 'var(--nf-paper)' }}>
        <div className="nf-workflow-content">
          

          <div className="nf-workflow-panel" aria-live="polite">
            <div key={activeStage.step} className="nf-workflow-stage-content">
              <div className="nf-workflow-stage-heading">
                <span className="nf-workflow-step-badge">{activeStage.step}</span>
                <div>
                  <div className="nf-workflow-kicker">WEB DELIVERY</div>
                  <h3>{activeStage.title}</h3>
                  <p>{activeStage.detail}</p>
                </div>
              </div>
              <PipelineIllustration stage={activeStage} />
            </div>
          </div>
          <div className="nf-workflow-cycle" aria-hidden="true">
            <span key={activeStage.step} style={{ animationDuration: '4200ms' }} />
          </div>
        </div>

        <nav className="nf-workflow-rail" aria-label="Web development process">
          <div className="nf-workflow-rail-line" />
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const isActive = idx === activeIdx;
            const isComplete = idx < activeIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`nf-workflow-rail-step ${isActive ? 'is-active' : ''} ${isComplete ? 'is-complete' : ''}`}
                aria-label={`Step ${idx + 1}: ${stage.title}`}
                aria-current={isActive ? 'step' : undefined}
                title={stage.title}
              >
                {isComplete ? <Check size={16} /> : isActive ? <Icon size={17} /> : <span className="nf-workflow-rail-dot" />}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
