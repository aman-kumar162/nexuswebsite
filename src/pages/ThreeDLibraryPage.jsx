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

export default function ThreeDLibraryPage({ onNavigateHome }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [inspectedAsset, setInspectedAsset] = useState(null);

  const filteredAssets = useMemo(() => {
    return LIBRARY_ASSETS.filter((asset) => {
      const matchesCat = selectedCategory === 'all' || asset.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !q ||
        asset.name.toLowerCase().includes(q) ||
        asset.formats.toLowerCase().includes(q) ||
        asset.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchTerm]);

  const handleRequestLicense = (asset) => {
    setInspectedAsset(null);
    onNavigateHome('contact', {
      service: '3D Development',
      specs: `Inquiry regarding 3D Asset: "${asset.name}" (${asset.formats}, ${asset.tris}). Please share licensing terms or custom variation availability.`
    });
  };

  return (
    <div className="nf-fade-in nf-library-bg pt-5">
      {/* Library Header & Live Search */}
      <header className="py-5 border-bottom border-secondary border-opacity-25 mt-3">
        <div className="container">
          <div className="mb-3">
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="btn btn-outline-light btn-sm rounded-pill px-3 d-inline-flex align-items-center"
            >
              <ArrowLeft size={15} className="me-1" /> Main Studio Site
            </button>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge bg-info bg-opacity-10 text-info border border-info border-opacity-25 px-3 py-2 rounded-pill mb-2">
                Game-Ready & Architectural 3D Assets
              </span>
              <h1 className="fw-bold display-6">Production-Ready 3D Asset Repository</h1>
              <p className="text-secondary mb-0">
                Clean topology, non-overlapping UV maps, and calibrated 4K PBR textures ready for Unity, Unreal Engine, Blender, and Three.js.
              </p>
            </div>

            <div className="col-lg-5">
              <div className="input-group input-group-lg">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <Search size={19} />
                </span>
                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="Search assets (e.g., Mech, Warehouse, .GLB)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="d-flex flex-wrap gap-2 mt-4">
            {[
              { key: 'all', label: 'All Assets' },
              { key: 'environment', label: 'Environments' },
              { key: 'character', label: 'Characters & Rigs' },
              { key: 'props', label: 'Industrial & Props' },
              { key: 'vehicles', label: 'Vehicles' }
            ].map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`btn btn-sm px-3 rounded-pill ${
                    active
                      ? 'btn-info text-dark fw-semibold'
                      : 'btn-outline-secondary text-light'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3D Asset Cards Grid */}
      <main className="py-5">
        <div className="container">
          {filteredAssets.length === 0 ? (
            <div className="text-center py-5">
              <PackageOpen size={44} className="text-secondary mb-3" />
              <h5 className="text-light">No 3D assets matched your filter</h5>
              <p className="text-secondary small">
                Try clearing the search bar or selecting "All Assets".
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredAssets.map((asset) => (
                <div className="col-md-6 col-lg-4" key={asset.id}>
                  <div className="card h-100 rounded-4 overflow-hidden nf-asset-card">
                    <div className="position-relative">
                      <img
                        src={asset.img}
                        alt={asset.name}
                        className="card-img-top"
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      <span
                        className="badge bg-dark bg-opacity-75 text-info border border-info border-opacity-25 position-absolute top-0 end-0 m-3 text-uppercase"
                        style={{ fontSize: '0.7rem' }}
                      >
                        {asset.category}
                      </span>
                    </div>

                    <div className="card-body d-flex flex-column p-4">
                      <h5 className="fw-bold text-white mb-2">{asset.name}</h5>
                      <div className="d-flex flex-wrap gap-2 mb-4">
                        <span className="nf-spec-pill d-inline-flex align-items-center">
                          <Triangle size={12} className="me-1 text-info" />
                          {asset.tris}
                        </span>
                        <span className="nf-spec-pill d-inline-flex align-items-center">
                          <FileCode2 size={12} className="me-1 text-info" />
                          {asset.formats}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setInspectedAsset(asset)}
                        className="btn btn-outline-info btn-sm fw-semibold mt-auto w-100 py-2 rounded-3 d-inline-flex align-items-center justify-content-center"
                      >
                        Inspect Technical Specs <ExternalLink size={14} className="ms-2" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Asset Technical Specification Modal */}
      <AssetModal
        asset={inspectedAsset}
        onClose={() => setInspectedAsset(null)}
        onRequestLicense={handleRequestLicense}
      />
    </div>
  );
}

// ============================================================================
// 7. MAIN ROOT APP COMPONENT
// ============================================================================
