import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Triangle, FileCode2, PackageOpen, ExternalLink } from 'lucide-react';
import { LIBRARY_ASSETS } from '../data/studioData';
import AssetModal from '../components/AssetModal';
import SquaresGrid from '../components/motion/SquaresGrid';
import DecryptedText from '../components/motion/DecryptedText';
import RevealText from '../components/motion/RevealText';
import SpotlightCard from '../components/motion/SpotlightCard';
import RevealOnScroll from '../components/motion/RevealOnScroll';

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
    <div className="nf-fade-in min-vh-100 pt-5 nf-band-paper" style={{ borderBottom: 'none' }}>
      {/* Library Header & Live Search — Jet Black Contrast Band */}
      <header className="py-5 nf-band-ink mt-3 position-relative overflow-hidden">
        <SquaresGrid
          borderColor="rgba(246, 246, 243, 0.05)"
          hoverFillColor="rgba(246, 246, 243, 0.045)"
          accentFillColor="rgba(255, 59, 0, 0.14)"
        />
        <div className="container nf-hero-content">
          <div className="mb-3">
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="btn btn-nf-outline-paper btn-sm px-3 d-inline-flex align-items-center"
            >
              <ArrowLeft size={15} className="me-1" /> Main Studio Site
            </button>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div className="nf-eyebrow nf-muted-dark mb-2">
                <span className="nf-dot" aria-hidden="true" />
                <DecryptedText text="3D Repository // Game-Ready & Architectural PBR" />
              </div>
              <RevealText
                as="h1"
                text="Production-Ready 3D Asset Library"
                className="fw-bold display-6"
                style={{ letterSpacing: '-0.02em' }}
                staggerMs={40}
              />
              <p className="nf-muted-dark mb-0">
                Clean topology, non-overlapping UV maps, and calibrated 4K PBR textures ready for Unity, Unreal Engine, Blender, and Three.js.
              </p>
            </div>

            <div className="col-lg-5">
              <div className="input-group input-group-lg">
                <span className="input-group-text nf-input-dark border-end-0">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  className="form-control nf-input-dark border-start-0"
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
                  className={`btn btn-sm px-3 btn-nf-outline-paper ${
                    active ? 'active fw-semibold' : ''
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3D Asset Cards Grid — Paper Band */}
      <section className="py-5">
        <div className="container">
          {filteredAssets.length === 0 ? (
            <div className="text-center py-5">
              <PackageOpen size={44} className="nf-muted-light mb-3" />
              <h5 className="fw-bold">No 3D assets matched your filter</h5>
              <p className="nf-muted-light small">
                Try clearing the search bar or selecting &ldquo;All Assets&rdquo;.
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredAssets.map((asset, idx) => (
                <div className="col-md-6 col-lg-4" key={asset.id}>
                  <RevealOnScroll delayMs={idx * 50} className="h-100">
                    <SpotlightCard
                      className="card h-100 nf-swiss-card overflow-hidden"
                      spotlightColor="rgba(10, 10, 10, 0.04)"
                    >
                      <div className="nf-portfolio-img-wrap" style={{ height: '200px' }}>
                        <img src={asset.img} alt={asset.name} />
                        <span className="nf-badge-pill">{asset.category}</span>
                      </div>

                      <div className="card-body d-flex flex-column p-4">
                        <div className="nf-mono nf-muted-light small mb-1">
                          ASSET // 0{idx + 1}
                        </div>
                        <h5 className="fw-bold mb-2">{asset.name}</h5>
                        <div className="d-flex flex-wrap gap-2 mb-4">
                          <span className="nf-tag-light d-inline-flex align-items-center">
                            <Triangle size={12} className="me-1 nf-vermilion" />
                            {asset.tris}
                          </span>
                          <span className="nf-tag-light d-inline-flex align-items-center">
                            <FileCode2 size={12} className="me-1" />
                            {asset.formats}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setInspectedAsset(asset)}
                          className="btn btn-nf-ink btn-sm fw-semibold mt-auto w-100 py-2 d-inline-flex align-items-center justify-content-center"
                        >
                          Inspect Technical Specs <ExternalLink size={14} className="ms-2" />
                        </button>
                      </div>
                    </SpotlightCard>
                  </RevealOnScroll>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Asset Technical Specification Modal */}
      <AssetModal
        asset={inspectedAsset}
        onClose={() => setInspectedAsset(null)}
        onRequestLicense={handleRequestLicense}
      />
    </div>
  );
}
