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

export default function Navbar({ activeRoute, onNavigateHome, onOpenPortfolio, onOpenLibrary }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleHomeLink = (sectionId) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark nf-navbar fixed-top py-3">
      <div className="container">
        <button
          type="button"
          onClick={() => handleHomeLink('top')}
          className="navbar-brand fw-bold fs-4 bg-transparent border-0 d-flex align-items-center p-0 text-white"
        >
          <Boxes size={26} className="text-primary me-2" />
          Nexus<span className="text-primary">Forge</span>
        </button>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`collapse navbar-collapse ${mobileOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('about')}
                className="nav-link btn btn-link text-decoration-none px-2"
              >
                About Us
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('services')}
                className="nav-link btn btn-link text-decoration-none px-2"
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
                    onOpenPortfolio('logitrack-erp');
                  }
                }}
                className={`nav-link btn btn-link text-decoration-none px-2 ${
                  activeRoute === 'portfolio' ? 'active text-white fw-semibold' : ''
                }`}
              >
                Portfolio
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleHomeLink('testimonials')}
                className="nav-link btn btn-link text-decoration-none px-2"
              >
                Testimonials
              </button>
            </li>

            {/* Highlighted Separate 3D Library Button */}
            <li className="nav-item my-2 my-lg-0 ms-lg-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLibrary();
                }}
                className={`btn btn-sm px-3 py-2 rounded-pill fw-semibold d-inline-flex align-items-center ${
                  activeRoute === 'library'
                    ? 'btn-info text-dark'
                    : 'btn-outline-info'
                }`}
              >
                <Box size={16} className="me-2" />
                3D Library
                <ArrowUpRight size={15} className="ms-1" />
              </button>
            </li>

            {/* Primary Contact Us CTA */}
            <li className="nav-item ms-lg-2">
              <button
                type="button"
                onClick={() => handleHomeLink('contact')}
                className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
