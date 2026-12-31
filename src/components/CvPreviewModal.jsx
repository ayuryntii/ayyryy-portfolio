import { Download, ExternalLink, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  ORGANIZATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

/**
 * Modal pratinjau CV ATS-ready beserta tombol Print & Download PDF.
 * @param {{ open: boolean, onClose: () => void }} props
 */
export function CvPreviewModal({ open, onClose }) {
  if (!open) return null;

  const featuredProjects = PROJECTS.slice(0, 6);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-cv" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill pill-accent">Curriculum Vitae • ATS Ready</span>
            <h3 className="modal-title">Pratinjau CV — {PROFILE.name}</h3>
          </div>
          <div className="cv-actions">
            <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print
            </button>
            <a
              className="btn btn-primary btn-sm"
              href={PROFILE.cvFilePath}
              download={PROFILE.cvFileName}
            >
              <Download size={15} /> Download PDF
            </a>
            <button className="icon-btn" onClick={onClose} aria-label="Tutup pratinjau CV">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="cv-paper">
          <header className="cv-paper-head">
            <div className="cv-head-identity">
              <img src="/images/ayu-rianti.jpg" alt={PROFILE.name} className="cv-paper-photo" />
              <div>
                <h2>{PROFILE.name}</h2>
                <p className="cv-role">{PROFILE.role}</p>
              </div>
            </div>
            <div className="cv-contact-meta">
              <span>{PROFILE.email}</span>
              <span>{PROFILE.phone}</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                github.com/ayuryntii <ExternalLink size={12} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/ayuriantii25 <ExternalLink size={12} />
              </a>
            </div>
          </header>

          <section className="cv-sec">
            <h4>Ringkasan Profil</h4>
            <p>{PROFILE.subheadline}</p>
          </section>

          <section className="cv-sec">
            <h4>Pendidikan</h4>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="cv-row">
                <div>
                  <strong>{edu.institution}</strong> — {edu.program}
                </div>
                <span className="cv-muted">{edu.period}</span>
              </div>
            ))}
          </section>

          <section className="cv-sec">
            <h4>Keahlian Teknis</h4>
            <div className="cv-skills-list">
              {SKILL_GROUPS.map((g) => (
                <div key={g.id}>
                  <strong>{g.title}:</strong>{' '}
                  <span>{g.items.map((i) => i.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-sec">
            <h4>Projek Unggulan</h4>
            {featuredProjects.map((p) => (
              <div key={p.id} className="cv-proj-item">
                <div className="cv-row">
                  <strong>{p.name}</strong>
                  <span className="cv-muted">{p.stack.slice(0, 4).join(' • ')}</span>
                </div>
                <p>{p.tagline}</p>
              </div>
            ))}
          </section>

          <section className="cv-sec">
            <h4>Organisasi &amp; Sertifikasi</h4>
            <div className="cv-row">
              <strong>
                {ORGANIZATION.organization} — {ORGANIZATION.role}
              </strong>
              <span className="cv-muted">{ORGANIZATION.period}</span>
            </div>
            <ul className="cv-cert-ul">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong> ({c.issuer}, {c.year})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
