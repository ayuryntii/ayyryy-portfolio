import { CheckCircle2, FileCode2, X } from 'lucide-react';

/**
 * Modal untuk membaca technical security write-up / case study.
 * @param {{ writeup: import('../data/portfolioData').WriteupItem | null, onClose: () => void }} props
 */
export function WriteupModal({ writeup, onClose }) {
  if (!writeup) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill pill-accent">
              {writeup.domain} • {writeup.readTime}
            </span>
            <h3 className="modal-title">{writeup.title}</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup write-up">
            <X size={20} />
          </button>
        </div>

        <p className="modal-desc">{writeup.summary}</p>

        <div className="modal-section">
          <h4>Poin Teknis &amp; Mitigasi</h4>
          <ul className="highlight-list">
            {writeup.findings.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} className="accent-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>
            <FileCode2 size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            Cuplikan Implementasi Aman
          </h4>
          <pre className="writeup-code mono">{writeup.codeSnippet}</pre>
        </div>

        <div className="modal-footer">
          <div className="tag-row" style={{ margin: 0, marginRight: 'auto' }}>
            {writeup.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={onClose}>
            Selesai Membaca
          </button>
        </div>
      </div>
    </div>
  );
}
