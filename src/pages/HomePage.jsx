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
    if (portfolioFilter === 'all') return PORTFOLIO_PROJECTS;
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
      {/* 1. HERO SECTION */}
      <header id="top" className="nf-hero">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <span className="badge bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2 rounded-pill mb-3 fw-medium d-inline-flex align-items-center">
                <Sparkles size={15} className="me-2" />
                Full-Cycle Digital & Interactive Engineering
              </span>
              <h1 className="display-4 fw-bold mb-3 lh-sm">
                We Build Scalable Software, 3D Worlds & Interactive Games
              </h1>
              <p className="lead text-light text-opacity-75 mb-4 pe-lg-4">
                From enterprise web applications and custom software architectures to real-time Unity experiences and production-ready 3D assets.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#portfolio"
                  className="btn btn-primary btn-lg px-4 py-3 rounded-3 fw-semibold shadow"
                >
                  Explore Portfolio
                </a>
                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className="btn btn-outline-light btn-lg px-4 py-3 rounded-3 fw-semibold d-inline-flex align-items-center"
                >
                  <Box size={20} className="me-2 text-info" />
                  Browse 3D Asset Library
                </button>
              </div>
            </div>

            {/* Studio Stats Grid */}
            <div className="col-lg-5">
              <div className="p-4 rounded-4 bg-white bg-opacity-10 border border-light border-opacity-10 shadow-lg">
                <div className="row g-3 text-center">
                  {STUDIO_METRICS.map((metric) => (
                    <div className="col-6" key={metric.label}>
                      <div className="p-3 p-sm-4 rounded-4 nf-metric-card h-100">
                        <h2 className={`fw-bold mb-1 ${metric.colorClass}`}>
                          {metric.value}
                        </h2>
                        <small className="text-light text-opacity-75 d-block">
                          {metric.label}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. ABOUT US SECTION */}
      <section id="about" className="py-5 bg-white">
        <div className="container py-4">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src="https://placehold.co/640x430/0f172a/38bdf8?text=NexusForge+Engineering+%26+3D+Pipeline"
                  alt="NexusForge Engineering and 3D Studio"
                  className="img-fluid rounded-4 shadow"
                />
                <div className="position-absolute bottom-0 start-0 m-3 p-3 rounded-3 bg-dark text-white border border-secondary border-opacity-25 d-none d-sm-block shadow">
                  <div className="d-flex align-items-center gap-2">
                    <ShieldCheck size={26} className="text-info flex-shrink-0" />
                    <div>
                      <div className="fw-bold small">Production-Tested Pipelines</div>
                      <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                        Clean code architecture & calibrated 4K PBR workflows
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 ps-lg-5">
              <span className="text-primary fw-bold text-uppercase small">About Us</span>
              <h2 className="fw-bold display-6 mt-1 mb-3">
                Bridging Enterprise Software Engineering with Real-Time 3D
              </h2>
              <p className="text-muted mb-4">
                We are a multidisciplinary technology studio combining full-stack software engineering with interactive 3D and game production. Whether you need a high-throughput cloud platform or an optimized Unity simulation, our teams deliver clean code and production-tested pipelines.
              </p>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="d-block">Agile, Milestone-Driven Development</strong>
                    <span className="text-muted small">
                      Transparent sprint demos, CI/CD delivery, and clear technical documentation at every stage.
                    </span>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="d-block">Dedicated In-House 3D Asset Library</strong>
                    <span className="text-muted small">
                      Accelerate prototyping and visual production with our modular repository of game-ready assets.
                    </span>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="d-block">Cross-Platform Deployment</strong>
                    <span className="text-muted small">
                      Seamless builds across Web, Windows, iOS, Android, XR headsets, and WebGL browsers.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE DEVELOPMENT SERVICES (5 PILLARS) */}
      <section id="services" className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-primary fw-bold text-uppercase small">What We Do</span>
            <h2 className="fw-bold display-6 mt-1">Core Development Services</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
              End-to-end engineering across web platforms, custom enterprise software, and interactive 3D & game ecosystems.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {CORE_SERVICES.map((service) => {
              const IconComponent = service.icon;
              return (
                <div className="col-md-6 col-lg-4" key={service.id}>
                  <div className="card h-100 p-4 rounded-4 nf-card-hover bg-white">
                    <div className="nf-service-icon mb-3">
                      <IconComponent size={26} />
                    </div>
                    <h5 className="fw-bold">{service.title}</h5>
                    <p className="text-muted small mb-4">{service.description}</p>
                    <div className="mt-auto d-flex flex-wrap gap-1">
                      {service.tags.map((tag) => (
                        <span key={tag} className="badge bg-light text-dark border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO SECTION */}
      <section id="portfolio" className="py-5 bg-white">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <span className="text-primary fw-bold text-uppercase small">Selected Work</span>
              <h2 className="fw-bold display-6 mt-1 mb-0">Featured Portfolio</h2>
            </div>

            <div className="btn-group flex-wrap" role="group" aria-label="Portfolio filters">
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
                  className={`btn btn-outline-primary ${
                    portfolioFilter === tab.key ? 'active' : ''
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div className="col-md-6 col-lg-3" key={project.id}>
                <div className="card h-100 rounded-4 overflow-hidden nf-card-hover bg-white">
                  <div className="nf-portfolio-img-wrap">
                    <span className="nf-badge-pill">{project.shortBadge}</span>
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="card-body d-flex flex-column p-4">
                    <h5 className="fw-bold mb-2">{project.title}</h5>
                    <p className="text-muted small mb-4">{project.shortDesc}</p>
                    <button
                      type="button"
                      onClick={() => onOpenPortfolio(project.id)}
                      className="btn btn-sm btn-outline-primary fw-semibold mt-auto align-self-start rounded-pill px-3 d-inline-flex align-items-center"
                    >
                      View Full Case Study <ArrowRight size={15} className="ms-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => onOpenPortfolio('logitrack-erp')}
              className="btn btn-dark btn-lg px-5 py-3 rounded-pill fw-semibold shadow-sm d-inline-flex align-items-center"
            >
              View All Projects & Specifications <LayoutGrid size={18} className="ms-2" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-primary fw-bold text-uppercase small">Client Feedback</span>
            <h2 className="fw-bold display-6 mt-1">Trusted by Product Leaders</h2>
          </div>

          <div className="row g-4">
            {TESTIMONIALS.map((item) => (
              <div className="col-md-4" key={item.name}>
                <div className="card h-100 p-4 rounded-4 border-0 shadow-sm bg-white">
                  <div className="text-warning mb-3 d-flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-muted fst-italic mb-4">"{item.quote}"</p>
                  <div className="mt-auto pt-3 border-top d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle bg-primary bg-opacity-10 text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{ width: '42px', height: '42px' }}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0">{item.name}</h6>
                      <small className="text-muted">{item.role}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT US SECTION */}
      <section id="contact" className="py-5 bg-white">
        <div className="container py-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <span className="text-primary fw-bold text-uppercase small">Start a Project</span>
              <h2 className="fw-bold display-6 mt-1 mb-3">Let's Discuss Your Specifications</h2>
              <p className="text-muted mb-4">
                Select the service track you need and share your project scope. Our technical leads respond within 24 hours.
              </p>

              <div className="d-flex align-items-center mb-3">
                <div className="nf-service-icon me-3 flex-shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <small className="text-muted d-block">Email Us</small>
                  <strong>hello@nexusforgestudios.com</strong>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <div className="nf-service-icon me-3 flex-shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <small className="text-muted d-block">Studio HQ</small>
                  <strong>IT City, Sector 67, Mohali, Punjab, India</strong>
                </div>
              </div>

              <div className="d-flex align-items-center">
                <div className="nf-service-icon me-3 flex-shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <small className="text-muted d-block">Response SLA</small>
                  <strong>Under 24 Hours (Mon–Sat)</strong>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <form
                onSubmit={handleContactSubmit}
                className="p-4 p-md-5 rounded-4 bg-light border shadow-sm"
              >
                {submitted && (
                  <div className="alert alert-success rounded-3 mb-4 d-flex align-items-start gap-2" role="alert">
                    <CheckCircle2 size={20} className="mt-1 flex-shrink-0" />
                    <div>
                      <strong>Specification Received!</strong> Thank you—a NexusForge technical lead will review your requirements and contact you within 24 hours.
                    </div>
                  </div>
                )}

                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contactName" className="form-label fw-semibold small">
                      Your Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      className="form-control form-control-lg fs-6"
                      placeholder="Aman Kumar"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contactEmail" className="form-label fw-semibold small">
                      Work Email
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      className="form-control form-control-lg fs-6"
                      placeholder="name@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="contactService" className="form-label fw-semibold small">
                      Service Required
                    </label>
                    <select
                      id="contactService"
                      className="form-select form-select-lg fs-6"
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
                    <label htmlFor="contactSpecs" className="form-label fw-semibold small">
                      Project Specifications & Timeline
                    </label>
                    <textarea
                      id="contactSpecs"
                      className="form-control"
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
                      className="btn btn-primary btn-lg w-100 fw-semibold rounded-3 d-inline-flex align-items-center justify-content-center"
                    >
                      Send Inquiry <Send size={18} className="ms-2" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 5. VIEW 2: DEDICATED PORTFOLIO & CASE STUDY SPECIFICATION VIEW
// ============================================================================
