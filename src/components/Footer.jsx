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

export default function Footer({ onNavigateHome, onOpenPortfolio, onOpenLibrary }) {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 border-top border-secondary border-opacity-25">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-4">
            <div className="fw-bold fs-5 mb-3 d-flex align-items-center">
              <Boxes size={24} className="text-primary me-2" />
              Nexus<span className="text-primary">Forge</span>
            </div>
            <p className="text-secondary small pe-lg-4">
              Engineering scalable web applications, custom enterprise software, real-time Unity experiences, and production-grade 3D assets.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3 text-white">Company</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  About Us
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  Services
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('testimonials')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  Testimonials
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3 text-white">Showcases</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onOpenPortfolio('logitrack-erp')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  Full Portfolio Archive
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className="btn btn-link p-0 text-decoration-none text-info fw-medium small d-inline-flex align-items-center"
                >
                  3D Asset Library (Separate) <ArrowUpRight size={14} className="ms-1" />
                </button>
              </li>
              <li className="mb-2">
                <button
                  type="button"
                  onClick={() => onOpenPortfolio('vr-factory-sim')}
                  className="btn btn-link p-0 text-decoration-none text-secondary small"
                >
                  Unity & Game Demos
                </button>
              </li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="fw-bold mb-3 text-white">Studio Tracks</h6>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge bg-secondary bg-opacity-25 text-light fw-normal">Web & SaaS</span>
              <span className="badge bg-secondary bg-opacity-25 text-light fw-normal">Enterprise Software</span>
              <span className="badge bg-secondary bg-opacity-25 text-light fw-normal">3D PBR Pipelines</span>
              <span className="badge bg-secondary bg-opacity-25 text-light fw-normal">Unity XR & Games</span>
            </div>
          </div>
        </div>

        <div className="text-center text-secondary small pt-3">
          &copy; {new Date().getFullYear()} NexusForge Studios. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
