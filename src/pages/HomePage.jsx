import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Star,
  Mail,
  MapPin,
  Clock,
  Send,
  LayoutGrid
} from 'lucide-react';
import { STUDIO_METRICS, CORE_SERVICES, PORTFOLIO_PROJECTS, TESTIMONIALS } from '../data/studioData';
import SquaresGrid from '../components/motion/SquaresGrid';
import DecryptedText from '../components/motion/DecryptedText';
import RevealText from '../components/motion/RevealText';
import CountUp from '../components/motion/CountUp';
import SpotlightCard from '../components/motion/SpotlightCard';
import RevealOnScroll from '../components/motion/RevealOnScroll';
import StudioMarquee from '../components/motion/StudioMarquee';
import RotatingText from '../components/motion/RotatingText';
import HeroViewport from '../components/HeroViewport';
import PipelineBlueprint from '../components/PipelineBlueprint';

export default function HomePage({
  onOpenPortfolio,
  onOpenLibrary,
  prefillInquiry,
  clearPrefillInquiry
}) {
  const [portfolioFilter, setPortfolioFilter] = useState('all');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: 'Web Development',
    specs: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Apply prefilled service or 3D asset inquiry when redirected from Portfolio or 3D Library
  useEffect(() => {
    if (prefillInquiry) {
      setFormState((prev) => ({
        ...prev,
        service: prefillInquiry.service || prev.service,
        specs: prefillInquiry.specs !== undefined ? prefillInquiry.specs : prev.specs
      }));
      setSubmitted(false);
      clearPrefillInquiry();
    }
  }, [prefillInquiry, clearPrefillInquiry]);

  const filteredProjects = useMemo(() => {
    if (portfolioFilter === 'all') return PORTFOLIO_PROJECTS.filter((p) => p.featured);
    return PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);
  }, [portfolioFilter]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({
      name: '',
      email: '',
      service: 'Web Development',
      specs: ''
    });
  };

  return (
    <div className="nf-fade-in">
      {/* 1. HERO SECTION — SWISS PAPER BAND WITH KINETIC TYPE & LIVE 3D VIEWPORT */}
      <header id="top" className="nf-hero">
        <SquaresGrid />
        <div className="container nf-hero-content">
          <div className="row align-items-center gy-5 mb-5">
            <div className="col-lg-7">
              <div className="nf-eyebrow nf-muted-light mb-3">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Index 01 — Full-Cycle Digital & 3D Engineering" />
              </div>

              <h1 className="display-4 fw-bold lh-sm mb-3" style={{ letterSpacing: '-0.03em' }}>
                <RevealText
                  as="span"
                  text="We Engineer & Ship"
                  className="d-block"
                  staggerMs={45}
                />
                <RotatingText
                  words={[
                    'Scalable Software',
                    'Real-Time 3D Worlds',
                    'Unity XR Systems',
                    'Multiplayer Games'
                  ]}
                  intervalMs={2600}
                />
              </h1>

              <p className="nf-muted-light mb-4 pe-lg-4" style={{ fontSize: '0.98rem', maxWidth: '540px' }}>
                From enterprise cloud platforms and custom ERP architectures to calibrated 4K PBR pipelines, Unity simulations, and cross-platform games.
              </p>

              <div className="d-flex flex-wrap gap-2">
                <a href="#portfolio" className="btn btn-nf-ink px-4 py-2 fw-semibold">
                  Explore Portfolio
                </a>
                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className="btn btn-nf-outline-ink px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <Box size={16} />
                  Browse 3D Library <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="col-lg-5">
              <HeroViewport onOpenLibrary={onOpenLibrary} />
            </div>
          </div>

          {/* Architectural Telemetry Strip */}
          <div className="nf-metric-panel nf-wireframe-grid overflow-hidden">
            <div
              className="d-flex justify-content-between align-items-center px-3 px-sm-4 py-2 border-bottom nf-rule-light nf-mono nf-muted-light"
              style={{ fontSize: '0.72rem', backgroundColor: 'var(--nf-surface)' }}
            >
              <DecryptedText text="VIEWPORT // STUDIO_PIPELINE_METRICS" />
              <span className="d-inline-flex align-items-center gap-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="LIVE PRODUCTION" />
              </span>
            </div>

            <div className="row g-0">
              {STUDIO_METRICS.map((metric, idx) => (
                <div className="col-6 col-md-3 nf-metric-cell p-3 p-sm-4" key={metric.label}>
                  <div className="nf-mono nf-muted-light mb-2" style={{ fontSize: '0.7rem' }}>
                    0{idx + 1}
                  </div>
                  <div className="display-6 fw-bold mb-1" style={{ letterSpacing: '-0.02em' }}>
                    <CountUp value={metric.value} />
                  </div>
                  <div className="small nf-muted-light">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* STUDIO STACK MARQUEE TICKER */}
      <StudioMarquee />

      {/* 2. ABOUT US SECTION — CRISP WHITE BAND WITH INTERACTIVE PIPELINE BLUEPRINT */}
      <section id="about" className="py-5 nf-band-white">
        <div className="container py-4">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <RevealOnScroll>
                <PipelineBlueprint />
              </RevealOnScroll>
            </div>

            <div className="col-lg-6 ps-lg-5">
              <div className="nf-eyebrow nf-muted-light mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="About Studio" />
              </div>
              <RevealText
                as="h2"
                text="Bridging Enterprise Software Engineering with Real-Time 3D"
                className="fw-bold display-6 mt-1 mb-3"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={35}
              />
              <p className="nf-muted-light mb-4">
                We are a multidisciplinary technology studio combining full-stack software engineering with interactive 3D and game production. Whether you need a high-throughput cloud platform or an optimized Unity simulation, our teams deliver clean code and production-tested pipelines.
              </p>

              <div className="border-top nf-rule-light">
                {[
                  {
                    num: '01',
                    title: 'Agile, Milestone-Driven Development',
                    desc: 'Transparent sprint demos, CI/CD delivery, and clear technical documentation at every stage.'
                  },
                  {
                    num: '02',
                    title: 'Dedicated In-House 3D Asset Library',
                    desc: 'Accelerate prototyping and visual production with our modular repository of game-ready assets.'
                  },
                  {
                    num: '03',
                    title: 'Cross-Platform Deployment',
                    desc: 'Seamless builds across Web, Windows, iOS, Android, XR headsets, and WebGL browsers.'
                  }
                ].map((item, idx) => (
                  <RevealOnScroll key={item.num} delayMs={idx * 70}>
                    <div className="py-3 border-bottom nf-rule-light d-flex align-items-start gap-3">
                      <span className="nf-mono fw-bold nf-vermilion small pt-1">{item.num}</span>
                      <div>
                        <strong className="d-block">{item.title}</strong>
                        <span className="nf-muted-light small">{item.desc}</span>
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE DEVELOPMENT SERVICES — JET BLACK EDITORIAL ROWS BAND */}
      <section id="services" className="py-5 nf-band-ink">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-5">
            <div>
              <div className="nf-eyebrow nf-muted-dark mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Capabilities // 05 Disciplines" />
              </div>
              <RevealText
                as="h2"
                text="Core Development Services"
                className="fw-bold display-6 mb-0"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={45}
              />
            </div>
            <p className="nf-muted-dark mb-0 small" style={{ maxWidth: '420px' }}>
              End-to-end engineering across web platforms, custom enterprise software, and interactive 3D &amp; game ecosystems.
            </p>
          </div>

          <div>
            {CORE_SERVICES.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <RevealOnScroll key={service.id} delayMs={idx * 55}>
                  <div className="nf-editorial-row py-4 px-2 px-sm-3">
                    <div className="row align-items-center gy-3">
                      <div className="col-lg-4 d-flex align-items-center gap-3">
                        <span className="nf-mono nf-vermilion fw-bold small">0{idx + 1}</span>
                        <span
                          className="d-inline-flex align-items-center justify-content-center flex-shrink-0 border nf-rule-dark"
                          style={{ width: '38px', height: '38px', borderRadius: 'var(--nf-radius)' }}
                        >
                          <IconComponent size={18} />
                        </span>
                        <h5 className="fw-bold mb-0">{service.title}</h5>
                      </div>

                      <div className="col-lg-5">
                        <p className="nf-muted-dark small mb-0">{service.description}</p>
                      </div>

                      <div className="col-lg-3 d-flex flex-wrap gap-1 justify-content-lg-end">
                        {service.tags.map((tag) => (
                          <span key={tag} className="nf-tag-dark">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO SECTION — PAPER BAND */}
      <section id="portfolio" className="py-5 nf-band-paper">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <div className="nf-eyebrow nf-muted-light mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Selected Work" />
              </div>
              <RevealText
                as="h2"
                text="Featured Portfolio"
                className="fw-bold display-6 mt-1 mb-0"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={45}
              />
            </div>

            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Portfolio filters">
              {[
                { key: 'all', label: 'All' },
                { key: 'web', label: 'Web & Software' },
                { key: '3d', label: '3D & Unity' },
                { key: 'game', label: 'Games' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPortfolioFilter(tab.key)}
                  className={`btn btn-sm px-3 py-1 fw-medium btn-nf-outline-ink ${
                    portfolioFilter === tab.key ? 'active' : ''
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredProjects.map((project, idx) => (
              <div className="col-md-6 col-lg-3" key={project.id}>
                <RevealOnScroll delayMs={idx * 65} className="h-100">
                  <SpotlightCard
                    className="card h-100 nf-swiss-card overflow-hidden"
                    spotlightColor="rgba(10, 10, 10, 0.045)"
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
                    <div className="nf-portfolio-img-wrap">
                      <span className="nf-badge-pill">{project.shortBadge}</span>
                      <img
                        src={project.image}
                        alt={project.title}
                        className={project.domain ? 'nf-screenshot-img' : ''}
                      />
                    </div>
                    <div className="card-body d-flex flex-column p-4">
                      <div className="nf-mono nf-muted-light small mb-2">
                        0{idx + 1} // {project.client}
                      </div>
                      <h5 className="fw-bold mb-2">{project.title}</h5>
                      <p className="nf-muted-light small mb-4">{project.shortDesc}</p>
                      <div className="mt-auto d-flex align-items-center justify-content-between gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => onOpenPortfolio(project.id)}
                          className="btn btn-sm btn-nf-outline-ink fw-semibold px-3 d-inline-flex align-items-center"
                        >
                          Case Study <ArrowRight size={14} className="ms-1" />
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
            ))}
          </div>

          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => onOpenPortfolio('krisaw-india')}
              className="btn btn-nf-ink btn-lg px-5 py-3 fw-semibold d-inline-flex align-items-center"
            >
              View All {PORTFOLIO_PROJECTS.length} Projects &amp; Specifications <LayoutGrid size={18} className="ms-2" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION — JET BLACK CONTRAST BAND */}
      <section id="testimonials" className="py-5 nf-band-ink">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-2">
            <div>
              <div className="nf-eyebrow nf-muted-dark mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Client Feedback" />
              </div>
              <RevealText
                as="h2"
                text="Trusted by Product Leaders"
                className="fw-bold display-6 mb-0"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={45}
              />
            </div>
            <span className="nf-mono nf-muted-dark small">VERIFIED PRODUCTION PARTNERS</span>
          </div>

          <div className="row g-4">
            {TESTIMONIALS.map((item, idx) => (
              <div className="col-md-4" key={item.name}>
                <RevealOnScroll delayMs={idx * 70} className="h-100">
                  <SpotlightCard
                    className="h-100 p-4 nf-swiss-card-dark d-flex flex-column"
                    spotlightColor="rgba(255, 59, 0, 0.14)"
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div className="d-flex gap-1 nf-vermilion">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <span className="nf-mono nf-muted-dark" style={{ fontSize: '0.72rem' }}>
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="nf-muted-dark mb-4" style={{ fontSize: '0.94rem' }}>
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="mt-auto pt-3 border-top nf-rule-dark d-flex align-items-center gap-3">
                      <div
                        className="nf-mono fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                          width: '40px',
                          height: '40px',
                          backgroundColor: 'var(--nf-paper)',
                          color: 'var(--nf-ink)',
                          borderRadius: 'var(--nf-radius)',
                          fontSize: '0.8rem'
                        }}
                      >
                        {item.initials}
                      </div>
                      <div>
                        <h6 className="fw-bold mb-0">{item.name}</h6>
                        <small className="nf-muted-dark">{item.role}</small>
                      </div>
                    </div>
                  </SpotlightCard>
                </RevealOnScroll>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT US SECTION — PAPER BAND */}
      <section id="contact" className="py-5 nf-band-paper" style={{ borderBottom: 'none' }}>
        <div className="container py-4">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <div className="nf-eyebrow nf-muted-light mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="Start a Project" />
              </div>
              <RevealText
                as="h2"
                text="Let's Discuss Your Specifications"
                className="fw-bold display-6 mt-1 mb-3"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={40}
              />
              <p className="nf-muted-light mb-4">
                Select the service track you need and share your project scope. Our technical leads respond within 24 hours.
              </p>

              <div className="border-top nf-rule-light">
                <div className="py-3 border-bottom nf-rule-light d-flex align-items-center gap-3">
                  <Mail size={18} className="flex-shrink-0" />
                  <div>
                    <small className="nf-mono nf-muted-light d-block text-uppercase" style={{ fontSize: '0.7rem' }}>
                      Email Us
                    </small>
                    <strong>hello@nexusforgestudios.com</strong>
                  </div>
                </div>

                <div className="py-3 border-bottom nf-rule-light d-flex align-items-center gap-3">
                  <MapPin size={18} className="flex-shrink-0" />
                  <div>
                    <small className="nf-mono nf-muted-light d-block text-uppercase" style={{ fontSize: '0.7rem' }}>
                      Studio HQ
                    </small>
                    <strong>IT City, Sector 67, Mohali, Punjab, India</strong>
                  </div>
                </div>

                <div className="py-3 border-bottom nf-rule-light d-flex align-items-center gap-3">
                  <Clock size={18} className="flex-shrink-0" />
                  <div>
                    <small className="nf-mono nf-muted-light d-block text-uppercase" style={{ fontSize: '0.7rem' }}>
                      Response SLA
                    </small>
                    <strong>Under 24 Hours (Mon–Sat)</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <RevealOnScroll>
                <form
                  onSubmit={handleContactSubmit}
                  className="p-4 p-md-5 nf-swiss-card"
                >
                  {submitted && (
                    <div
                      className="p-3 mb-4 d-flex align-items-start gap-2 border"
                      style={{
                        backgroundColor: 'var(--nf-ink)',
                        color: 'var(--nf-paper)',
                        borderColor: 'var(--nf-ink)',
                        borderRadius: 'var(--nf-radius)'
                      }}
                      role="alert"
                    >
                      <CheckCircle2 size={20} className="mt-1 flex-shrink-0 nf-vermilion" />
                      <div>
                        <strong>Specification Received!</strong> Thank you—a NexusForge technical lead will review your requirements and contact you within 24 hours.
                      </div>
                    </div>
                  )}

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contactName" className="form-label nf-mono text-uppercase fw-semibold" style={{ fontSize: '0.72rem' }}>
                        Your Name
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        className="form-control form-control-lg fs-6 nf-input"
                        placeholder="Aman Kumar"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="contactEmail" className="form-label nf-mono text-uppercase fw-semibold" style={{ fontSize: '0.72rem' }}>
                        Work Email
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        className="form-control form-control-lg fs-6 nf-input"
                        placeholder="name@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="contactService" className="form-label nf-mono text-uppercase fw-semibold" style={{ fontSize: '0.72rem' }}>
                        Service Required
                      </label>
                      <select
                        id="contactService"
                        className="form-select form-select-lg fs-6 nf-input"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      >
                        <option value="Web Development">Web Development</option>
                        <option value="Software Development">Software Development</option>
                        <option value="3D Development">3D Development</option>
                        <option value="Unity Development">Unity Development</option>
                        <option value="Game Development">Game Development</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="contactSpecs" className="form-label nf-mono text-uppercase fw-semibold" style={{ fontSize: '0.72rem' }}>
                        Project Specifications &amp; Timeline
                      </label>
                      <textarea
                        id="contactSpecs"
                        className="form-control nf-input"
                        rows={4}
                        placeholder="Describe target platforms, technical features, polycount budgets, or timeline..."
                        value={formState.specs}
                        onChange={(e) => setFormState({ ...formState, specs: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        className="btn btn-nf-ink btn-lg w-100 fw-semibold d-inline-flex align-items-center justify-content-center"
                      >
                        Send Inquiry <Send size={17} className="ms-2" />
                      </button>
                    </div>
                  </div>
                </form>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
