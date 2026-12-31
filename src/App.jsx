import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  ORGANIZATION,
  PROFILE,
  PROJECTS,
  SECURITY_WRITEUPS,
  SITE_HARDENING_CHECKS,
  SKILL_GROUPS,
} from './data/portfolioData';
import { ProjectModal } from './components/ProjectModal';
import { CvPreviewModal } from './components/CvPreviewModal';
import { WriteupModal } from './components/WriteupModal';
import { SecurityTerminal } from './components/SecurityTerminal';
import { CyberNetworkBg } from './components/CyberNetworkBg';

/** @type {import('./data/portfolioData').ProjectCategory[]} */
const CATEGORIES = [
  'All',
  'Cyber Security',
  'Distributed & Backend',
  'Full-Stack & GIS',
  'AI, Mobile & Desktop',
];

const ROLE_TITLES = [
  'Cyber Security & AppSec Engineer',
  'DevSecOps & Vulnerability Scanner Builder',
  'SOC & ML Anomaly Detection Enthusiast',
  'Full-Stack Software Engineer',
];

export function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [activeWriteup, setActiveWriteup] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Typewriter cycling role subtitle
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState(ROLE_TITLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLE_TITLES[roleIdx];
    let delay = isDeleting ? 34 : 58;

    if (!isDeleting && typedText === current) {
      delay = 2200;
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % ROLE_TITLES.length);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === current) {
        setIsDeleting(true);
      } else if (isDeleting) {
        setTypedText(current.slice(0, typedText.length - 1));
      } else {
        setTypedText(current.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  // Smooth IntersectionObserver scroll reveal
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [selectedCategory]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-shell">
      <CyberNetworkBg />
      <div className="bg-grid" aria-hidden="true" />

      {/* Top Navigation */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <img src="/images/ayu-rianti.jpg" alt={PROFILE.name} className="brand-avatar" />
            <span className="brand-text">
              Ayu Rianti<span className="brand-dot">.sec</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#about">Pendidikan</a>
            <a href="#skills">Keahlian</a>
            <a href="#projects">Projek ({PROJECTS.length})</a>
            <a href="#writeups">Write-Ups</a>
            <a href="#certifications">Sertifikasi</a>
            <a href="#contact">Kontak</a>
          </nav>

          <div className="nav-actions">
            <button
              className="btn btn-ghost btn-sm mono"
              onClick={() => setTerminalOpen(true)}
              title="Buka Interactive Security Console"
            >
              <Terminal size={15} /> Console
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setCvOpen(true)}>
              <Eye size={15} /> Pratinjau CV
            </button>
            <a
              className="btn btn-primary btn-sm"
              href={PROFILE.cvFilePath}
              download={PROFILE.cvFileName}
            >
              <Download size={15} /> Download CV
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="container main-wrap">
        {/* Hero */}
        <section className="hero">
          <div className="hero-left animate-fade-in">
            <div className="status-badge">
              <span className="live-dot" />
              <span>{PROFILE.semester} • Teknik Informatika UMC • Cyber Security Focus</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-name-line">{PROFILE.name}</span>
              <span className="hero-role-sub">
                {typedText}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </h1>

            <p className="hero-desc">{PROFILE.headline}</p>
            <p className="hero-subdesc">{PROFILE.subheadline}</p>

            <div className="hero-cta">
              <a
                className="btn btn-primary btn-glow"
                href={PROFILE.cvFilePath}
                download={PROFILE.cvFileName}
              >
                <Download size={17} /> Download CV (PDF)
              </a>
              <button className="btn btn-outline" onClick={() => setCvOpen(true)}>
                <Eye size={17} /> Lihat CV Lengkap
              </button>
              <button className="btn btn-cyber mono" onClick={() => setTerminalOpen(true)}>
                <Terminal size={17} /> ./open-console
              </button>
              <a className="btn btn-ghost" href="#projects">
                <FolderGit2 size={17} /> Jelajahi Projek
              </a>
            </div>

            <div className="social-strip">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-link">
                <Code2 size={16} /> github.com/ayuryntii
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-link">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={PROFILE.securityTxtPath}
                target="_blank"
                rel="noreferrer"
                className="social-link mono"
              >
                <Lock size={15} /> security.txt
              </a>
              <button type="button" onClick={handleCopyEmail} className="social-link">
                {copiedEmail ? <Check size={16} /> : <Mail size={16} />}
                {copiedEmail ? 'Email tersalin!' : PROFILE.email}
              </button>
            </div>
          </div>

          <aside className="hero-card hud-frame animate-float-in" aria-label="Kartu profil Ayu Rianti">
            <div className="hud-topbar mono">
              <span className="hud-id">
                <Activity size={13} className="accent-icon" /> NODE::UMC-TI-SEM07
              </span>
              <span className="hud-status">
                <span className="live-dot" /> POSTURE: HARDENED
              </span>
            </div>

            <div className="profile-banner">
              <div className="scan-beam" aria-hidden="true" />
              <div className="portrait-ring">
                <img
                  src="/images/ayu-rianti.jpg"
                  alt="Foto Profil Ayu Rianti"
                  className="portrait-img"
                />
              </div>
              <div className="profile-identity">
                <div className="profile-name">{PROFILE.name}</div>
                <div className="profile-title">{PROFILE.role}</div>
                <div className="profile-loc">
                  <MapPin size={13} /> {PROFILE.location}
                </div>
              </div>
            </div>

            <div className="profile-meta-list">
              <div className="meta-row">
                <span className="meta-label">Kampus</span>
                <span className="meta-value">Universitas Muhammadiyah Cirebon (Sem 7)</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">IPK</span>
                <span className="meta-value accent-text mono">{PROFILE.gpa}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Sekolah Asal</span>
                <span className="meta-value">SMKN 1 Cirebon — Rekayasa Perangkat Lunak</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Fokus Utama</span>
                <span className="meta-value">AppSec, DevSecOps, SOC &amp; Full-Stack</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Stack Web</span>
                <span className="meta-value mono">JavaScript (ES2023+), React, Strict CSP</span>
              </div>
            </div>

            <div className="stat-grid">
              <div className="stat-box">
                <div className="stat-num">{PROJECTS.length}</div>
                <div className="stat-label">Projek GitHub</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">3.85</div>
                <div className="stat-label">IPK Kumulatif</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">A+</div>
                <div className="stat-label">Security Posture</div>
              </div>
            </div>
          </aside>
        </section>

        {/* Security Posture Bar */}
        <section className="hardening-strip" data-reveal aria-label="Postur Keamanan Website">
          {SITE_HARDENING_CHECKS.map((chk) => (
            <div key={chk.label} className="hardening-item">
              <div className="hardening-left">
                <ShieldCheck size={15} className="accent-icon" />
                <span>{chk.label}</span>
              </div>
              <span className="pill pill-accent mono">{chk.status}</span>
            </div>
          ))}
        </section>

        {/* Education & Organization */}
        <section id="about" className="section" data-reveal>
          <div className="section-head">
            <span className="section-kicker">// 01. ACADEMIC_AND_LEADERSHIP</span>
            <h2>Pendidikan &amp; Kepemimpinan</h2>
          </div>

          <div className="edu-grid">
            {EDUCATION.map((edu) => (
              <article key={edu.institution} className="glass-card interactive-card">
                <div className="card-top-row">
                  <div className="icon-badge">
                    <GraduationCap size={20} />
                  </div>
                  <span className="pill pill-accent mono">{edu.badge}</span>
                </div>
                <div className="card-meta mono">{edu.period}</div>
                <h3>{edu.institution}</h3>
                <p className="card-subtitle">{edu.program}</p>
                <p className="card-body">{edu.detail}</p>
              </article>
            ))}

            <article className="glass-card interactive-card">
              <div className="card-top-row">
                <div className="icon-badge">
                  <Users size={20} />
                </div>
                <span className="pill">Organisasi</span>
              </div>
              <div className="card-meta mono">{ORGANIZATION.period}</div>
              <h3>{ORGANIZATION.organization}</h3>
              <p className="card-subtitle">{ORGANIZATION.role}</p>
              <ul className="compact-list">
                {ORGANIZATION.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="section" data-reveal>
          <div className="section-head">
            <span className="section-kicker">// 02. TECHNICAL_CAPABILITY_MATRIX</span>
            <h2>Kompetensi Teknis &amp; Bahasa Pemrograman</h2>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <article key={group.id} className="glass-card interactive-card">
                <h3>{group.title}</h3>
                <p className="card-subtitle">{group.subtitle}</p>
                <div className="skill-list">
                  {group.items.map((item) => (
                    <div key={item.name} className="skill-row">
                      <span>{item.name}</span>
                      <span className="skill-badge mono">{item.level}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="projects" className="section" data-reveal>
          <div className="section-head row-between">
            <div>
              <span className="section-kicker">// 03. SECURITY_AND_ENGINEERING_ARSENAL</span>
              <h2>Projek Pilihan &amp; Repositori GitHub</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter kategori projek">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`project-card ${project.featured ? 'featured hud-frame' : ''}`}
                style={{ animationDelay: `${Math.min(idx * 45, 360)}ms` }}
                onClick={() => setActiveProject(project)}
              >
                <div className="project-top">
                  <span className={`pill ${project.featured ? 'pill-accent' : ''}`}>
                    {project.category}
                  </span>
                  <span className="mono year-label">{project.year}</span>
                </div>

                <h3>{project.name}</h3>
                <p className="project-desc">{project.tagline}</p>

                <div className="tag-row">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="link-btn" onClick={() => setActiveProject(project)}>
                    Detail Arsitektur
                  </button>
                  <a
                    className="link-btn accent"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Security Write-Ups */}
        <section id="writeups" className="section" data-reveal>
          <div className="section-head">
            <span className="section-kicker">// 04. RESEARCH_AND_SECURITY_WRITEUPS</span>
            <h2>Security Write-Ups &amp; Studi Kasus</h2>
          </div>

          <div className="edu-grid">
            {SECURITY_WRITEUPS.map((w) => (
              <article
                key={w.id}
                className="project-card featured hud-frame"
                onClick={() => setActiveWriteup(w)}
              >
                <div className="project-top">
                  <span className="pill pill-accent">{w.domain}</span>
                  <span className="mono year-label">{w.readTime}</span>
                </div>
                <h3>{w.title}</h3>
                <p className="project-desc">{w.summary}</p>
                <div className="tag-row">
                  {w.tags.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <span className="link-btn accent">
                    <BookOpen size={14} /> Baca Write-Up
                  </span>
                  <span className="mono year-label">{w.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="section" data-reveal>
          <div className="section-head">
            <span className="section-kicker">// 05. VERIFIED_CREDENTIALS</span>
            <h2>Pelatihan &amp; Sertifikasi</h2>
          </div>

          <div className="cert-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.title} className="glass-card interactive-card">
                <div className="card-top-row">
                  <div className="icon-badge">
                    <Award size={20} />
                  </div>
                  <span className="pill mono">{cert.year}</span>
                </div>
                <h3>{cert.title}</h3>
                <p className="card-subtitle">{cert.issuer}</p>
                <p className="card-body">{cert.topics}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact & Download CV Banner */}
        <section id="contact" className="section" data-reveal>
          <div className="cta-banner hud-frame">
            <div>
              <span className="section-kicker">// 06. SECURE_COMMUNICATION_CHANNEL</span>
              <h2>Tertarik berdiskusi atau merekrut saya?</h2>
              <p>
                Unduh CV terbaru saya dalam format PDF, tinjau file standar{' '}
                <code className="mono">security.txt</code>, atau hubungi langsung melalui email dan
                LinkedIn.
              </p>
              <div className="contact-chips">
                <a href={`mailto:${PROFILE.email}`} className="chip">
                  <Mail size={15} /> {PROFILE.email}
                </a>
                <a href="tel:+62895358073344" className="chip">
                  <Phone size={15} /> {PROFILE.phone}
                </a>
                <a href={PROFILE.securityTxtPath} target="_blank" rel="noreferrer" className="chip mono">
                  <FileText size={15} /> /.well-known/security.txt
                </a>
                <button type="button" onClick={handleCopyEmail} className="chip">
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  {copiedEmail ? 'Disalin' : 'Salin Email'}
                </button>
              </div>
            </div>

            <div className="cta-buttons">
              <a
                className="btn btn-primary btn-glow"
                href={PROFILE.cvFilePath}
                download={PROFILE.cvFileName}
              >
                <Download size={17} /> Download CV PDF
              </a>
              <button className="btn btn-outline" onClick={() => setCvOpen(true)}>
                <Eye size={17} /> Pratinjau CV
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} — Teknik Informatika UMC &amp; Alumni SMKN 1
            Cirebon.
          </span>
          <span className="mono">{PROFILE.philosophy}</span>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <WriteupModal writeup={activeWriteup} onClose={() => setActiveWriteup(null)} />
      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <SecurityTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenCv={() => {
          setTerminalOpen(false);
          setCvOpen(true);
        }}
        onNavigate={(sectionId) => {
          setTerminalOpen(false);
          scrollToSection(sectionId);
        }}
      />
    </div>
  );
}

export default App;
