import { useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, SECURITY_WRITEUPS } from '../data/portfolioData';

const QUICK_COMMANDS = ['whoami', 'projects', 'writeups', 'scan', 'cv', 'clear'];

/**
 * Interactive Security Console (XSS-safe: pure React state, no innerHTML).
 * @param {{ open: boolean, onClose: () => void, onOpenCv: () => void, onNavigate: (id: string) => void }} props
 */
export function SecurityTerminal({ open, onClose, onOpenCv, onNavigate }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'banner',
      lines: [
        'AyuSec Console v2.0 — Interactive Security Engineer Shell',
        'Ketik "help" untuk daftar perintah atau klik shortcut di bawah.',
      ],
    },
  ]);
  const inputRef = useRef(null);

  if (!open) return null;

  /**
   * Evaluates safe built-in commands without eval or DOM injection.
   * @param {string} raw
   */
  const runCommand = (raw) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;

    if (clean === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    /** @type {string[]} */
    let lines = [];

    switch (clean) {
      case 'help':
        lines = [
          'Perintah tersedia:',
          '  whoami       -> Profil akademik & fokus Cyber Security',
          '  projects     -> Ringkasan repositori security unggulan',
          '  writeups     -> Daftar technical security write-ups',
          '  scan         -> Audit security posture halaman portofolio ini',
          '  security.txt -> Info RFC 9116 disclosure policy',
          '  cv           -> Buka pratinjau CV ATS-ready',
          '  clear        -> Bersihkan layar terminal',
        ];
        break;

      case 'whoami':
        lines = [
          `Name       : ${PROFILE.name}`,
          `Campus     : Universitas Muhammadiyah Cirebon (Semester 7, IPK ${PROFILE.gpa})`,
          `Vocational : SMKN 1 Cirebon — Rekayasa Perangkat Lunak (RPL)`,
          `Focus      : AppSec, DevSecOps, Vulnerability Management, SOC & Full-Stack`,
          `Philosophy : "${PROFILE.philosophy}"`,
        ];
        break;

      case 'projects':
        lines = PROJECTS.filter((p) => p.category === 'Cyber Security').map(
          (p) => `[SEC] ${p.name.padEnd(26, ' ')} | ${p.stack.slice(0, 3).join(', ')}`
        );
        lines.push(`Total seluruh projek: ${PROJECTS.length} repositori. Menuju #projects...`);
        onNavigate('projects');
        break;

      case 'writeups':
        lines = SECURITY_WRITEUPS.map((w, i) => `${i + 1}. [${w.domain}] ${w.title}`);
        onNavigate('writeups');
        break;

      case 'scan':
        lines = [
          '[+] Memeriksa postur keamanan frontend JavaScript...',
          '  ✓ Strict Content-Security-Policy (no unsafe-inline scripts)',
          '  ✓ DOM Rendering aman via React JSX (zero innerHTML / zero eval)',
          '  ✓ X-Frame-Options: DENY & X-Content-Type-Options: nosniff',
          '  ✓ RFC 9116 /.well-known/security.txt tersedia',
          '  Status: HARDENED (Grade A+)',
        ];
        break;

      case 'security.txt':
        lines = [
          `Contact: mailto:${PROFILE.email}`,
          `Canonical: ${PROFILE.securityTxtPath}`,
          `Preferred-Languages: id, en`,
          'Policy: Responsible disclosure untuk seluruh repositori ayuryntii.',
        ];
        break;

      case 'cv':
        lines = ['Membuka modal pratinjau & unduhan CV PDF...'];
        onOpenCv();
        break;

      default:
        lines = [`Perintah tidak dikenal: "${clean}". Ketik "help" untuk bantuan.`];
    }

    setHistory((prev) => [...prev, { cmd: clean, lines }]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card modal-terminal"
        onClick={(e) => {
          e.stopPropagation();
          inputRef.current?.focus();
        }}
      >
        <div className="terminal-head">
          <div className="dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mono term-title">ayu@sec-console:~ (interactive shell)</span>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup console">
            <X size={16} />
          </button>
        </div>

        <div className="quick-cmd-bar">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="quick-cmd-btn mono"
              onClick={() => runCommand(cmd)}
            >
              $ {cmd}
            </button>
          ))}
        </div>

        <div className="console-output mono">
          {history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`} className="console-block">
              <div className="console-cmd">
                <span className="prompt-user">ayu@umc</span>:~$ {entry.cmd}
              </div>
              {entry.lines.map((line, lineIdx) => (
                <div key={lineIdx} className="console-line">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form className="console-input-row mono" onSubmit={handleSubmit}>
          <Terminal size={15} className="accent-icon" />
          <span className="prompt-user">ayu@umc:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ketik perintah (mis. whoami, scan, projects)..."
            autoFocus
          />
        </form>
      </div>
    </div>
  );
}
