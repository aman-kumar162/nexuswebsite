import React, { useState } from 'react';
import { Box, ArrowUpRight, X, Menu } from 'lucide-react';

export default function Navbar({ activeRoute, onNavigateHome, onOpenPortfolio, onOpenLibrary }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleHomeLink = (sectionId) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light nf-navbar fixed-top py-3">
      <div className="container">
        <button
          type="button"
          onClick={() => handleHomeLink('top')}
          className="navbar-brand fw-bold bg-transparent border-0 d-flex align-items-center p-0 gap-2"
          style={{ color: 'var(--nf-ink)' }}
        >
          <span
            className="d-inline-flex align-items-center justify-content-center fw-bold"
            style={{
              width: '28px',
              height: '28px',
              backgroundColor: 'var(--nf-ink)',
              color: 'var(--nf-paper)',
              borderRadius: '2px',
              fontSize: '0.85rem'
            }}
          >
            N
          </span>
          <span className="tracking-tight" style={{ letterSpacing: '-0.02em', fontSize: '1.05rem' }}>
            NEXUSFORGE
          </span>
          <span className="nf-dot" aria-hidden="true" />
          <span className="nf-mono d-none d-sm-inline nf-muted-light" style={{ fontSize: '0.72rem' }}>
            // STUDIOS
          </span>
        </button>

        <button
          className="navbar-toggler border-0 shadow-none"
          style={{ color: 'var(--nf-ink)' }}
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`collapse navbar-collapse ${mobileOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('about')}
                className="nav-link nf-nav-link btn btn-link text-decoration-none px-2"
              >
                About
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('services')}
                className="nav-link nf-nav-link btn btn-link text-decoration-none px-2"
              >
                Services
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (activeRoute === 'home') {
                    onNavigateHome('portfolio');
                  } else {
                    onOpenPortfolio('krisaw-india');
                  }
                }}
                className={`nav-link nf-nav-link btn btn-link text-decoration-none px-2 ${
                  activeRoute === 'portfolio' ? 'active fw-semibold' : ''
                }`}
              >
                Portfolio
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('testimonials')}
                className="nav-link nf-nav-link btn btn-link text-decoration-none px-2"
              >
                Clients
              </button>
            </li>

            <li className="nav-item my-2 my-lg-0 ms-lg-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLibrary();
                }}
                className={`btn btn-sm px-3 py-2 fw-semibold d-inline-flex align-items-center btn-nf-outline-ink ${
                  activeRoute === 'library' ? 'active' : ''
                }`}
              >
                <Box size={15} className="me-2" />
                3D Library
                <ArrowUpRight size={14} className="ms-1" />
              </button>
            </li>

            <li className="nav-item ms-lg-1">
              <button
                type="button"
                onClick={() => handleHomeLink('contact')}
                className="btn btn-sm px-4 py-2 fw-semibold btn-nf-ink"
              >
                Start Project
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
