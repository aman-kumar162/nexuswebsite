import React from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function AssetModal({ asset, onClose, onRequestLicense }) {
  if (!asset) return null;

  return (
    <div className="nf-modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog modal-lg w-100"
        style={{ maxWidth: '720px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content overflow-hidden shadow-lg"
          style={{
            backgroundColor: 'var(--nf-paper)',
            color: 'var(--nf-ink)',
            border: '1px solid var(--nf-ink)',
            borderRadius: 'var(--nf-radius)'
          }}
        >
          <div className="modal-header px-4 py-3 border-bottom nf-rule-light d-flex align-items-center justify-content-between">
            <div>
              <div className="nf-eyebrow nf-muted-light mb-1">
                <span className="nf-dot" aria-hidden="true" />
                <span>Asset Technical Spec</span>
              </div>
              <h5 className="modal-title fw-bold mb-0">{asset.name}</h5>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm btn-nf-outline-ink d-inline-flex align-items-center justify-content-center"
              style={{ width: '34px', height: '34px' }}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="modal-body p-4">
            <img
              src={asset.img}
              alt={asset.name}
              className="img-fluid mb-4 w-100 border nf-rule-light"
              style={{ maxHeight: '290px', objectFit: 'cover', borderRadius: 'var(--nf-radius)' }}
            />
            <div className="table-responsive">
              <table
                className="table table-bordered small mb-0 align-middle nf-rule-light"
                style={{ backgroundColor: 'var(--nf-surface)' }}
              >
                <tbody>
                  <tr>
                    <th className="nf-mono text-uppercase w-25 nf-muted-light" style={{ fontSize: '0.72rem' }}>
                      Polygon Count
                    </th>
                    <td className="fw-medium">{asset.tris}</td>
                  </tr>
                  <tr>
                    <th className="nf-mono text-uppercase nf-muted-light" style={{ fontSize: '0.72rem' }}>
                      Texture Maps
                    </th>
                    <td className="fw-medium">{asset.textures}</td>
                  </tr>
                  <tr>
                    <th className="nf-mono text-uppercase nf-muted-light" style={{ fontSize: '0.72rem' }}>
                      Rig / Animation
                    </th>
                    <td className="fw-medium">{asset.rigged}</td>
                  </tr>
                  <tr>
                    <th className="nf-mono text-uppercase nf-muted-light" style={{ fontSize: '0.72rem' }}>
                      Included Formats
                    </th>
                    <td className="nf-mono">{asset.formats}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="modal-footer px-4 py-3 border-top nf-rule-light d-flex justify-content-between">
            <button type="button" onClick={onClose} className="btn btn-nf-outline-ink px-4">
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestLicense(asset)}
              className="btn btn-nf-ink fw-semibold px-4 d-inline-flex align-items-center gap-2"
            >
              License / Request Custom Variation <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
