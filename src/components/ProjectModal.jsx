import { ExternalLink, X, CheckCircle2 } from 'lucide-react';

/**
 * Modal untuk menampilkan detail arsitektur & highlight projek.
 * @param {{ project: import('../data/portfolioData').ProjectItem | null, onClose: () => void }} props
 */
export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill pill-accent">
              {project.category} • {project.year}
            </span>
            <h3 className="modal-title">{project.name}</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup detail projek">
            <X size={20} />
          </button>
        </div>

        <p className="modal-desc">{project.tagline}</p>

        <div className="modal-section">
          <h4>Sorotan Arsitektur &amp; Implementasi</h4>
          <ul className="highlight-list">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} className="accent-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Teknologi yang Digunakan</h4>
          <div className="tag-row">
            {project.stack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>
            Tutup
          </button>
          <a className="btn btn-primary" href={project.githubUrl} target="_blank" rel="noreferrer">
            Buka Repository GitHub <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
