import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer({ onNavigateHome, onOpenPortfolio, onOpenLibrary }) {
  return (
    <footer className="nf-band-ink pt-5 pb-4" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="row g-4 pb-4 border-bottom nf-rule-dark">
          <div className="col-lg-4">
            <div className="fw-bold mb-3 d-flex align-items-center gap-2">
              <span
                className="d-inline-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: '26px',
                  height: '26px',
                  backgroundColor: 'var(--nf-paper)',
                  color: 'var(--nf-ink)',
                  borderRadius: '2px',
                  fontSize: '0.8rem'
                }}
              >
                N
              </span>
              <span style={{ letterSpacing: '-0.02em', fontSize: '1.05rem', color: 'var(--nf-paper)' }}>
                NEXUSFORGE
              </span>
              <span className="nf-dot" aria-hidden="true" />
            </div>
            <p className="nf-muted-dark small pe-lg-4 mb-0">
              Engineering scalable web applications, custom enterprise software, real-time Unity experiences, and production-grade 3D assets.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="nf-mono text-uppercase small mb-3 nf-muted-dark">Studio</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  About Us
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  Services
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('testimonials')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  Testimonials
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="nf-mono text-uppercase small mb-3 nf-muted-dark">Showcases</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onOpenPortfolio('krisaw-india')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  Full Portfolio Archive
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className="btn btn-link p-0 text-decoration-none fw-medium small d-inline-flex align-items-center gap-1"
                  style={{ color: 'var(--nf-paper)' }}
                >
                  <span className="nf-dot" aria-hidden="true" />
                  3D Asset Library <ArrowUpRight size={14} />
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onOpenPortfolio('vr-factory-sim')}
                  className="btn btn-link p-0 text-decoration-none nf-muted-dark small"
                >
                  Unity & Game Demos
                </button>
              </li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="nf-mono text-uppercase small mb-3 nf-muted-dark">Tracks</h6>
            <div className="d-flex flex-wrap gap-2">
              <span className="nf-tag-dark">Web & SaaS</span>
              <span className="nf-tag-dark">Enterprise Software</span>
              <span className="nf-tag-dark">3D PBR Pipelines</span>
              <span className="nf-tag-dark">Unity XR & Games</span>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 nf-muted-dark small pt-3 nf-mono">
          <span>&copy; {new Date().getFullYear()} NEXUSFORGE STUDIOS</span>
          <span>SWISS PAPER & INK EDITION</span>
        </div>
      </div>
    </footer>
  );
}
