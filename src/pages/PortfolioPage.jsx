import React, { useState, useEffect, useMemo } from 'react';
import {
  Boxes,
  Globe,
  Cpu,
  Box,
  Layers,
  Gamepad2,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Star,
  Mail,
  MapPin,
  Clock,
  Send,
  Search,
  Sparkles,
  ShieldCheck,
  LayoutGrid,
  Triangle,
  FileCode2,
  X,
  Menu,
  PackageOpen,
  ExternalLink
} from 'lucide-react';
import { STUDIO_METRICS, CORE_SERVICES, PORTFOLIO_PROJECTS, TESTIMONIALS, LIBRARY_ASSETS } from '../data/studioData';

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
    <div className="nf-fade-in bg-light min-vh-100 pt-5">
      {/* Top Dynamic Case Study Spotlight */}
      <section className="py-5 bg-dark text-white border-bottom border-secondary border-opacity-25 mt-3">
        <div className="container py-2">
          <div className="mb-4">
            <button
              type="button"
              onClick={() => onNavigateHome('portfolio')}
              className="btn btn-outline-light btn-sm rounded-pill px-3 d-inline-flex align-items-center"
            >
              <ArrowLeft size={15} className="me-1" /> Back to Home
            </button>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="badge bg-primary px-3 py-2 rounded-pill">
                  {spotlightProject.fullBadge}
                </span>
                <span className="badge bg-secondary bg-opacity-25 text-light px-3 py-2 rounded-pill">
                  Client: {spotlightProject.client}
                </span>
                <span className="badge bg-secondary bg-opacity-25 text-light px-3 py-2 rounded-pill">
                  Timeline: {spotlightProject.timeline}
                </span>
              </div>

              <h1 className="fw-bold display-6 mb-3">{spotlightProject.title}</h1>
              <p className="text-light text-opacity-75 mb-4">{spotlightProject.summary}</p>

              {/* 4 Technical Specification Cards */}
              <div className="row g-2 mb-4">
                {spotlightProject.specs.map((spec) => (
                  <div className="col-sm-6" key={spec.label}>
                    <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-light border-opacity-10 h-100">
                      <small className="text-info d-block fw-medium mb-1">{spec.label}</small>
                      <strong className="small text-white">{spec.value}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigateHome('contact', {
                    service: spotlightProject.recommendedService,
                    specs: `Interested in a build similar to "${spotlightProject.title}" (${spotlightProject.fullBadge}).`
                  })
                }
                className="btn btn-primary btn-lg px-4 fw-semibold rounded-3 d-inline-flex align-items-center"
              >
                Request Similar Build <ArrowRight size={18} className="ms-2" />
              </button>
            </div>

            <div className="col-lg-6">
              <img
                src={spotlightProject.image}
                alt={spotlightProject.title}
                className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25 w-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Filterable Project Directory */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <div>
              <h3 className="fw-bold mb-1">Complete Project Directory</h3>
              <p className="text-muted small mb-0">
                Select any project below to load its full technical architecture and metrics into the spotlight above.
              </p>
            </div>

            <div className="btn-group flex-wrap" role="group">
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
                  className={`btn btn-outline-dark btn-sm ${
                    archiveFilter === tab.key ? 'active' : ''
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {directoryProjects.map((project) => {
              const isSelected = project.id === spotlightProject.id;
              return (
                <div className="col-md-6 col-lg-3" key={project.id}>
                  <div
                    className={`card h-100 rounded-4 overflow-hidden nf-card-hover bg-white shadow-sm ${
                      isSelected ? 'border-primary border-2' : 'border-0'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-img-top"
                      style={{ height: '185px', objectFit: 'cover' }}
                    />
                    <div className="card-body d-flex flex-column p-4">
                      <span className="badge bg-primary bg-opacity-10 text-primary align-self-start mb-2">
                        {project.shortBadge}
                      </span>
                      <h5 className="fw-bold">{project.title}</h5>
                      <p className="text-muted small mb-4">{project.shortDesc}</p>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProject(project.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`btn btn-sm mt-auto align-self-start rounded-pill px-3 ${
                          isSelected ? 'btn-primary' : 'btn-dark'
                        }`}
                      >
                        {isSelected ? 'Currently Inspecting' : 'Inspect Specifications'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 6. VIEW 3: SEPARATE DARK-THEMED 3D ASSET LIBRARY VIEW
// ============================================================================
