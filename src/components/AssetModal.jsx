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

export default function AssetModal({ asset, onClose, onRequestLicense }) {
  if (!asset) return null;

  return (
    <div className="nf-modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog modal-lg w-100"
        style={{ maxWidth: '720px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-dark text-light border border-secondary rounded-4 overflow-hidden shadow-lg">
          <div className="modal-header border-secondary px-4 py-3">
            <h5 className="modal-title fw-bold mb-0">{asset.name}</h5>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm btn-outline-secondary text-light border-0"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
          <div className="modal-body p-4">
            <img
              src={asset.img}
              alt={asset.name}
              className="img-fluid rounded-3 mb-4 w-100 border border-secondary border-opacity-25"
              style={{ maxHeight: '290px', objectFit: 'cover' }}
            />
            <div className="table-responsive">
              <table className="table table-dark table-bordered small mb-0 align-middle">
                <tbody>
                  <tr>
                    <th className="text-info w-25">Polygon Count</th>
                    <td>{asset.tris}</td>
                  </tr>
                  <tr>
                    <th className="text-info">Texture Maps</th>
                    <td>{asset.textures}</td>
                  </tr>
                  <tr>
                    <th className="text-info">Rig / Animation</th>
                    <td>{asset.rigged}</td>
                  </tr>
                  <tr>
                    <th className="text-info">Included Formats</th>
                    <td>{asset.formats}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="modal-footer border-secondary px-4 py-3">
            <button
              type="button"
              onClick={() => onRequestLicense(asset)}
              className="btn btn-info fw-semibold px-4"
            >
              License / Request Custom Variation
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. VIEW 1: SINGLE-PAGE STUDIO LANDING VIEW (HomePage)
// ============================================================================
