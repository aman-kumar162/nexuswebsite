import React, { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import SquaresGrid from '../components/motion/SquaresGrid';
import DecryptedText from '../components/motion/DecryptedText';
import RevealText from '../components/motion/RevealText';
import SpotlightCard from '../components/motion/SpotlightCard';
import RevealOnScroll from '../components/motion/RevealOnScroll';

export default function PortfolioPage({ selectedProjectId, onSelectProject, onNavigateHome }) {
  const [archiveFilter, setArchiveFilter] = useState('all');

  const spotlightProject = useMemo(() => {
    return (
      PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) || PORTFOLIO_PROJECTS[0]
    );
  }, [selectedProjectId]);

  const directoryProjects = useMemo(() => {
    if (archiveFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === archiveFilter);
  }, [archiveFilter]);

  return (
    <div className="nf-fade-in min-vh-100 pt-5">
      {/* Top Dynamic Case Study Spotlight — Jet Black Band */}
      <section className="py-5 nf-band-ink mt-3 position-relative overflow-hidden">
        <SquaresGrid
          borderColor="rgba(246, 246, 243, 0.05)"
          hoverFillColor="rgba(246, 246, 243, 0.045)"
          accentFillColor="rgba(255, 59, 0, 0.14)"
        />
        <div className="container py-2 nf-hero-content">
          <div className="mb-4">
            <button
              type="button"
              onClick={() => onNavigateHome('portfolio')}
              className="btn btn-nf-outline-paper btn-sm px-3 d-inline-flex align-items-center"
            >
              <ArrowLeft size={15} className="me-1" /> Back to Home
            </button>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="nf-tag-dark d-inline-flex align-items-center gap-2">
                  <span className="nf-dot" aria-hidden="true" />
                  <DecryptedText text={spotlightProject.fullBadge} />
                </span>
                <span className="nf-tag-dark nf-muted-dark">
                  CLIENT: {spotlightProject.client}
                </span>
                <span className="nf-tag-dark nf-muted-dark">
                  TIMELINE: {spotlightProject.timeline}
                </span>
              </div>

              <RevealText
                key={spotlightProject.id}
                as="h1"
                text={spotlightProject.title}
                className="fw-bold display-6 mb-3"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={38}
              />
              <p className="nf-muted-dark mb-4">{spotlightProject.summary}</p>

              {/* 4 Technical Specification Cells */}
              <div className="row g-2 mb-4">
                {spotlightProject.specs.map((spec) => (
                  <div className="col-sm-6" key={spec.label}>
                    <SpotlightCard
                      className="p-3 nf-swiss-card-dark h-100"
                      spotlightColor="rgba(255, 59, 0, 0.14)"
                    >
                      <small className="nf-mono nf-vermilion d-block text-uppercase mb-1" style={{ fontSize: '0.7rem' }}>
                        {spec.label}
                      </small>
                      <strong className="small">{spec.value}</strong>
                    </SpotlightCard>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateHome('contact', {
                      service: spotlightProject.recommendedService,
                      specs: `Interested in a build similar to "${spotlightProject.title}" (${spotlightProject.fullBadge}).`
                    })
                  }
                  className="btn btn-nf-paper btn-lg px-4 fw-semibold d-inline-flex align-items-center"
                >
                  Request Similar Build <ArrowRight size={18} className="ms-2" />
                </button>
                {spotlightProject.liveUrl && (
                  <a
                    href={spotlightProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-nf-outline-paper btn-lg px-4 fw-semibold d-inline-flex align-items-center gap-2"
                  >
                    Visit Live Site <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="nf-swiss-card-dark overflow-hidden">
                {spotlightProject.domain && (
                  <div className="nf-browser-bar-dark">
                    <span className="nf-browser-dots" aria-hidden="true">
                      <span /><span /><span />
                    </span>
                    <span className="text-truncate px-2">{spotlightProject.domain}</span>
                    <span className="nf-dot" aria-hidden="true" />
                  </div>
                )}
                <img
                  src={spotlightProject.image}
                  alt={spotlightProject.title}
                  className="img-fluid w-100 d-block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Filterable Project Directory — Paper Band */}
      <section className="py-5 nf-band-paper" style={{ borderBottom: 'none' }}>
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <div>
              <div className="nf-eyebrow nf-muted-light mb-1">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Archive Index" />
              </div>
              <h3 className="fw-bold mb-1">Complete Project Directory</h3>
              <p className="nf-muted-light small mb-0">
                Select any project below to load its full technical architecture and metrics into the spotlight above.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2" role="group">
              {[
                { key: 'all', label: 'All' },
                { key: 'web', label: 'Web & Software' },
                { key: '3d', label: '3D & Unity' },
                { key: 'game', label: 'Games' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setArchiveFilter(tab.key)}
                  className={`btn btn-sm px-3 btn-nf-outline-ink ${
                    archiveFilter === tab.key ? 'active' : ''
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {directoryProjects.map((project, idx) => {
              const isSelected = project.id === spotlightProject.id;
              return (
                <div className="col-md-6 col-lg-3" key={project.id}>
                  <RevealOnScroll delayMs={idx * 55} className="h-100">
                    <SpotlightCard
                      className="card h-100 nf-swiss-card overflow-hidden"
                      spotlightColor="rgba(10, 10, 10, 0.045)"
                      style={
                        isSelected
                          ? { borderColor: 'var(--nf-ink)', boxShadow: '0 0 0 1px var(--nf-ink)' }
                          : undefined
                      }
                    >
                      {project.domain && (
                        <div className="nf-browser-bar">
                          <span className="nf-browser-dots" aria-hidden="true">
                            <span /><span /><span />
                          </span>
                          <span className="text-truncate px-2">{project.domain}</span>
                          <span className="nf-dot" aria-hidden="true" />
                        </div>
                      )}
                      <div className="nf-portfolio-img-wrap" style={{ height: '185px' }}>
                        <span className="nf-badge-pill">{project.shortBadge}</span>
                        <img
                          src={project.image}
                          alt={project.title}
                          className={project.domain ? 'nf-screenshot-img' : ''}
                        />
                      </div>
                      <div className="card-body d-flex flex-column p-4">
                        <div className="nf-mono nf-muted-light small mb-1">
                          0{idx + 1} // {project.timeline}
                        </div>
                        <h5 className="fw-bold">{project.title}</h5>
                        <p className="nf-muted-light small mb-4">{project.shortDesc}</p>
                        <div className="mt-auto d-flex align-items-center justify-content-between gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProject(project.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`btn btn-sm px-3 ${
                              isSelected ? 'btn-nf-ink' : 'btn-nf-outline-ink'
                            }`}
                          >
                            {isSelected ? 'Inspecting' : 'Inspect Specs'}
                          </button>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="nf-mono small text-decoration-none d-inline-flex align-items-center gap-1"
                              style={{ color: 'var(--nf-ink)', fontSize: '0.72rem' }}
                            >
                              Live <ArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </RevealOnScroll>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
