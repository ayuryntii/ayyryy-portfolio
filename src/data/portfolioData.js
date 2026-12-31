/**
 * @typedef {'All' | 'Cyber Security' | 'Distributed & Backend' | 'Full-Stack & GIS' | 'AI, Mobile & Desktop'} ProjectCategory
 *
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} name
 * @property {string} tagline
 * @property {Exclude<ProjectCategory, 'All'>} category
 * @property {string} year
 * @property {string[]} stack
 * @property {string[]} highlights
 * @property {string} githubUrl
 * @property {boolean} [featured]
 *
 * @typedef {Object} WriteupItem
 * @property {string} id
 * @property {string} title
 * @property {string} domain
 * @property {string} date
 * @property {string} readTime
 * @property {string} summary
 * @property {string[]} tags
 * @property {string[]} findings
 * @property {string} codeSnippet
 */

export const PROFILE = {
  name: 'Ayu Rianti',
  role: 'Cyber Security Engineer (AppSec) & Full-Stack Developer',
  philosophy: 'Systematically engineered. Defensively hardened.',
  headline:
    'Mahasiswa Semester 7 Teknik Informatika yang menjembatani Application Security (AppSec/DevSecOps), arsitektur sistem terdistribusi, dan desain UI/UX modern.',
  subheadline:
    'Alumni SMKN 1 Cirebon jurusan Rekayasa Perangkat Lunak (RPL) dan mahasiswa S1 Teknik Informatika Universitas Muhammadiyah Cirebon (IPK 3.85/4.00). Berfokus pada Defensive Programming, IAM/RBAC, Kriptografi, Anomaly Detection, serta sistem informasi skala besar.',
  email: 'ayuryntii04@gmail.com',
  phone: '+62 895-3580-73344',
  location: 'Cirebon, Jawa Barat, Indonesia',
  github: 'https://github.com/ayuryntii',
  linkedin: 'https://www.linkedin.com/in/ayuriantii25/',
  cvFilePath: '/cv/CV-Ayu-Rianti-Informatics-CyberSecurity.pdf',
  cvFileName: 'CV-Ayu-Rianti-Informatics-CyberSecurity.pdf',
  securityTxtPath: '/.well-known/security.txt',
  gpa: '3.85 / 4.00',
  semester: 'Semester 7',
};

export const EDUCATION = [
  {
    period: '2023 – Sekarang',
    institution: 'Universitas Muhammadiyah Cirebon',
    program: 'S1 Teknik Informatika (Semester 7)',
    detail:
      'Fokus pada Cyber Security, AppSec/DevSecOps, Arsitektur Backend Terdistribusi, Machine Learning Security, dan Rekayasa Sistem Web Modern. IPK kumulatif 3.85 / 4.00.',
    badge: 'IPK 3.85 / 4.00',
  },
  {
    period: '2020 – 2023',
    institution: 'SMKN 1 Cirebon',
    program: 'Rekayasa Perangkat Lunak (RPL)',
    detail:
      'Fondasi kuat pemrograman terstruktur, OOP, perancangan basis data SQL, pengembangan web full-stack, debugging, serta uji kompetensi resmi BNSP & LSP Web Programming.',
    badge: 'Lulusan RPL',
  },
];

export const ORGANIZATION = {
  period: '2024 – 2025',
  organization: 'BEM Universitas Muhammadiyah Cirebon',
  role: 'Sekretaris Kajian dan Aksi Strategis',
  highlights: [
    'Mengelola dokumentasi riset kebijakan dan materi komunikasi strategis organisasi.',
    'Menyusun narasi kajian advokasi dan mengoordinasikan rapat stakeholder internal maupun eksternal.',
    'Mengasah kepemimpinan, komunikasi strategis, dan manajemen proyek tim lintas divisi.',
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'security',
    title: 'Cyber Security & DevSecOps',
    subtitle: 'AppSec, Governance, IAM & Network Defense',
    items: [
      { name: 'SAST / DAST & SARIF 2.1.0', level: 'Engine Builder' },
      { name: 'OWASP Top 10 & Risk Audit', level: 'Advanced' },
      { name: 'IAM, JWT, Bcrypt & 4-Tier RBAC', level: 'Advanced' },
      { name: 'Isolation Forest (ML Anomaly)', level: 'Applied' },
      { name: 'Applied Cryptography (XOR/Batch)', level: 'Intermediate' },
      { name: 'HMAC-SHA256 & Webhook Security', level: 'Applied' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems, Backend, Web, Desktop & Mobile',
    items: [
      { name: 'Go (Golang)', level: 'Security & Microservices' },
      { name: 'JavaScript (ES2023+) & TypeScript', level: 'Full-Stack' },
      { name: 'PHP (Laravel 11/12 & CodeIgniter)', level: 'Production' },
      { name: 'Python', level: 'Security, ML & Sockets' },
      { name: 'SQL (MySQL & SQL Server)', level: 'Triggers & Procedures' },
      { name: 'C# (.NET) & Kotlin (Android)', level: 'Desktop & Mobile' },
    ],
  },
  {
    id: 'backend',
    title: 'Frameworks & Distributed Infra',
    subtitle: 'Scalable APIs, Concurrency & Messaging',
    items: [
      { name: 'Laravel 11 / 12 & NestJS', level: 'Enterprise Web' },
      { name: 'React, Next.js & Vue 3', level: 'Modern Frontend' },
      { name: 'Redis & RabbitMQ (Mutual Exclusion)', level: 'Atomic & Queue' },
      { name: 'WebSockets / Socket.IO', level: 'Real-time Telemetry' },
      { name: 'Docker & GitHub Actions', level: 'CI/CD' },
      { name: 'Flask & Express.js', level: 'Web Services' },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design & Data Visualization',
    subtitle: 'Human-Centered Engineering',
    items: [
      { name: 'Figma & Balsamiq Wireframes', level: 'Prototyping' },
      { name: 'Tailwind CSS & Bootstrap', level: 'Design Systems' },
      { name: 'User Research & Usability Testing', level: 'UX Process' },
      { name: 'Leaflet GIS (GeoJSON)', level: 'Geospatial' },
      { name: 'Chart.js, ECharts & Matplotlib', level: 'Analytics' },
      { name: 'Prisma ORM & IndexedDB', level: 'Data Layer' },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    year: '2024',
    title: 'UI/UX Designer Course',
    issuer: 'MySkill',
    topics: 'UI/UX Design, UX Research & Writing, Figma Prototyping, High-Fidelity Mock-up',
  },
  {
    year: '2023',
    title: 'Sertifikat Kompetensi BNSP — Aktivitas Pemrograman Komputer Lainnya',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    topics: 'Struktur Data, OOP, SQL, Algoritma, Debugging, Unit Testing, Software Logging',
  },
  {
    year: '2023',
    title: 'Sertifikat Kompetensi LSP — RPL Klaster Web Programming',
    issuer: 'Lembaga Sertifikasi Profesi (SMKN 1 Cirebon)',
    topics: 'Pemrograman Terstruktur, Entity Design, Program Specifications, SQL & UI',
  },
];

/** @type {WriteupItem[]} */
export const SECURITY_WRITEUPS = [
  {
    id: 'vulnguard-sarif-hmac',
    title: 'Merancang SAST/DAST Engine Konkuren di Go & Integrasi Webhook HMAC-SHA256',
    domain: 'AppSec & DevSecOps',
    date: 'Desember 2026',
    readTime: '5 min read',
    summary:
      'Studi arsitektur VulnGuard-Go: bagaimana memindai codebase Laravel/JS/Go secara paralel menggunakan goroutine worker pool, mengekspor hasil standar SARIF 2.1.0 ke GitHub Code Scanning, dan memverifikasi integritas payload webhook menggunakan HMAC-SHA256.',
    tags: ['Go', 'SARIF 2.1.0', 'HMAC-SHA256', 'OWASP Top 10'],
    findings: [
      'Redaction otomatis pada evidence secret key agar token sensitif tidak ikut bocor ke log CI/CD.',
      'Quality Gate (--fail-on high) menghentikan merge PR secara otomatis jika ditemukan sink SQLi atau CVE kritis.',
      'Verifikasi timing-safe (hmac.Equal / hash_equals) di sisi receiver Cirebon-CyberGov untuk mencegah spoofing alert.',
    ],
    codeSnippet: `// Verifikasi Webhook HMAC-SHA256 pada endpoint penerima
$signature = $request->header('X-NexCore-Signature');
$expected  = 'sha256=' . hash_hmac('sha256', $request->getContent(), config('services.secscan.secret'));
if (!hash_equals($expected, (string) $signature)) {
    return response()->json(['error' => 'Invalid signature'], 401);
}`,
  },
  {
    id: 'sentinelad-isolation-forest',
    title: 'Deteksi Anomali Trafik Jaringan Real-Time dengan Isolation Forest & WebSocket',
    domain: 'Blue Team & SOC',
    date: 'November 2026',
    readTime: '4 min read',
    summary:
      'Pendekatan unsupervised Machine Learning (Isolation Forest) pada sentinelAD untuk mengenali lonjakan port scan, brute-force, dan pola paket abnormal tanpa bergantung sepenuhnya pada signature statis.',
    tags: ['Isolation Forest', 'WebSockets', 'SOC Telemetry', 'Auto-Containment'],
    findings: [
      'Ekstraksi fitur statistik koneksi (packet rate, byte entropy, unique destination ports) pada jendela waktu geser.',
      'Streaming skor anomali real-time ke dashboard SOC melalui WebSocket untuk mempercepat Mean Time to Detect (MTTD).',
      'Playbook isolasi IP otomatis dengan safeguard allowlist agar layanan inti tidak ikut terblokir.',
    ],
    codeSnippet: `# Pipeline skoring anomali trafik (konseptual sentinelAD)
score = model.decision_function([packet_rate, unique_ports, syn_ratio])[0]
if score < THRESHOLD and src_ip not in TRUSTED_ALLOWLIST:
    emit_websocket_alert(src_ip, severity="HIGH", score=float(score))
    trigger_firewall_isolation(src_ip)`,
  },
  {
    id: 'cirebon-cybergov-rbac',
    title: 'Pencegahan Broken Access Control (A01:2021) dengan 4-Tier RBAC & Mutual Exclusion',
    domain: 'Security Architecture',
    date: 'Oktober 2026',
    readTime: '4 min read',
    summary:
      'Pelajaran dari pengembangan Cirebon-CyberGov & Flashsale-Engine: mengeliminasi celah privilege escalation (IDOR/BOLA) dengan kebijakan 4-tier RBAC serta mencegah race condition menggunakan operasi atomik Redis & RabbitMQ.',
    tags: ['OWASP A01', '4-Tier RBAC', 'Race Condition', 'Redis/RabbitMQ'],
    findings: [
      'Pemisahan ketat hak akses Auditor, Operator OPD, Verifikator, dan Pimpinan di layer middleware & policy.',
      'Pengujian race condition pada endpoint transaksi simultan dengan mengganti check-then-act menjadi atomic decrement Redis.',
      'Pencatatan audit trail tidak dapat diubah (append-only activity log) untuk akuntabilitas tata kelola risiko.',
    ],
    codeSnippet: `// Atomic stock reservation di Go + Redis untuk mencegah Race Condition
remain, err := rdb.Decr(ctx, "flashsale:stock:"+itemID).Result()
if err != nil || remain < 0 {
    _, _ = rdb.Incr(ctx, "flashsale:stock:"+itemID).Result()
    return ErrOutOfStock
}`,
  },
];

export const SITE_HARDENING_CHECKS = [
  { label: 'Strict Content-Security-Policy (No inline script)', status: 'ENFORCED' },
  { label: 'XSS-Safe DOM Rendering (Zero innerHTML)', status: 'VERIFIED' },
  { label: 'RFC 9116 /.well-known/security.txt', status: 'PUBLISHED' },
  { label: 'Clickjacking Guard (X-Frame-Options: DENY)', status: 'ENFORCED' },
];

/** @type {ProjectItem[]} */
export const PROJECTS = [
  {
    id: 'vulnguard-go',
    name: 'VulnGuard-Go',
    tagline:
      'Automated Vulnerability Scanner & DevSecOps Engine dibangun dengan Go — mendukung SAST konkuren, deteksi secret, audit CVE dependensi, DAST postur web, inspeksi JWT, dan ekspor SARIF 2.1.0.',
    category: 'Cyber Security',
    year: '2026',
    featured: true,
    stack: ['Go (Golang)', 'SAST/DAST', 'SARIF 2.1.0', 'HMAC-SHA256', 'DevSecOps'],
    highlights: [
      'Worker pool berbasis goroutine untuk pemindaian kode sumber PHP/Laravel, TypeScript, Python, dan Go.',
      'Deteksi SQLi/XSS sinks, secret exposure, JWT alg:none/weak-secret, serta audit HTTP headers, TLS, dan CORS.',
      'Integrasi webhook bertanda tangan HMAC-SHA256 langsung ke Cirebon-CyberGov & NexCore-SOC.',
    ],
    githubUrl: 'https://github.com/ayuryntii/VulnGuard-Go',
  },
  {
    id: 'cirebon-cybergov',
    name: 'Cirebon-CyberGov',
    tagline:
      'Platform Cyber Security Audit, Vulnerability Management & Risk Governance untuk Diskominfo Kabupaten Cirebon dengan 4-tier RBAC dan pelaporan eksekutif.',
    category: 'Cyber Security',
    year: '2026',
    featured: true,
    stack: ['Laravel 12', 'Tailwind CSS', 'Chart.js', '4-Tier RBAC', 'Smart Gov'],
    highlights: [
      'Manajemen siklus hidup kerentanan, audit kepatuhan keamanan siber pemerintahan, dan skor risiko aset.',
      'Arsitektur 4-tier Role-Based Access Control (RBAC) untuk pemisahan hak akses auditor, operator, dan pimpinan.',
      'Visualisasi tren kerentanan interaktif menggunakan Chart.js.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Cirebon-CyberGov',
  },
  {
    id: 'sentinel-ad',
    name: 'sentinelAD',
    tagline:
      'Tactical Cyber Defense & Network Anomaly Early Warning System berbasis Machine Learning (Isolation Forest) dengan telemetri WebSocket real-time dan isolasi IP otomatis.',
    category: 'Cyber Security',
    year: '2026',
    featured: true,
    stack: ['TypeScript', 'React', 'Isolation Forest ML', 'WebSockets', 'Cyber Defense'],
    highlights: [
      'Deteksi anomali trafik jaringan secara real-time menggunakan algoritma unsupervised Isolation Forest.',
      'Mekanisme isolasi IP firewall otomatis dan dasbor telemetri forensik berbasis WebSocket.',
    ],
    githubUrl: 'https://github.com/ayuryntii/sentinelAD',
  },
  {
    id: 'nexcore-soc',
    name: 'NexCore-SOC-Intelligence',
    tagline:
      'Platform Security Operations Center (SOC) untuk pemantauan ancaman siber, korelasi insiden, dan command dashboard dengan estetika Matrix digital rain.',
    category: 'Cyber Security',
    year: '2026',
    stack: ['Laravel', 'Blade', 'SecOps', 'Threat Monitoring'],
    highlights: [
      'Command center terpusat untuk memantau indikator ancaman dan status respons insiden.',
      'Antarmuka dark-mode responsif dengan pemetaan tingkat keparahan insiden.',
    ],
    githubUrl: 'https://github.com/ayuryntii/NexCore-SOC-Intelligence',
  },
  {
    id: 'auth-shield',
    name: 'NexCore-Auth-Shield',
    tagline:
      'Sistem Identity & Access Management (IAM) modular menggunakan NestJS dan TypeScript dengan autentikasi JWT dan arsitektur otorisasi RBAC.',
    category: 'Cyber Security',
    year: '2026',
    stack: ['NestJS', 'TypeScript', 'JWT', 'RBAC', 'REST API'],
    highlights: [
      'Implementasi manajemen identitas terpusat, token lifecycle, dan guard otorisasi granular.',
      'Dirancang untuk mengamankan layanan mikro dan API backend modern.',
    ],
    githubUrl: 'https://github.com/ayuryntii/NexCore-Auth-Shield',
  },
  {
    id: 'cyber-encryptor',
    name: 'CyberEncryptor',
    tagline:
      'Sistem utilitas kriptografi dan Security Intelligence berbasis Python dengan pemrosesan batch, enkripsi file (Caesar, Vigenere, XOR), dan visualisasi Matplotlib.',
    category: 'Cyber Security',
    year: '2026',
    stack: ['Python', 'Cryptography', 'Matplotlib', 'File Encryption'],
    highlights: [
      'Mendukung enkripsi teks dan file secara batch dengan pelaporan statistik karakter via Matplotlib.',
      'Antarmuka dashboard Cyber HUD untuk eksperimen dan edukasi algoritma kriptografi.',
    ],
    githubUrl: 'https://github.com/ayuryntii/CyberEncryptor',
  },
  {
    id: 'flashsale-engine',
    name: 'Flashsale-Engine',
    tagline:
      'Microservices Flash Sale berkonkurensi tinggi dengan Go, Redis & RabbitMQ untuk mencegah Race Condition melalui operasi atomik dan dashboard React.',
    category: 'Distributed & Backend',
    year: '2026',
    featured: true,
    stack: ['Go (Golang)', 'Redis', 'RabbitMQ', 'Docker', 'React'],
    highlights: [
      'Menyelesaikan race condition inventori menggunakan operasi atomik Redis dan antrean pesan RabbitMQ.',
      'Dikemas dalam kontainer Docker lengkap dengan admin dashboard pemantauan trafik real-time.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Flashsale-Engine',
  },
  {
    id: 'rabbitmq-raceguard',
    name: 'RabbitMQ-RaceGuard-Ticketing',
    tagline:
      'Simulator pemesanan tiket yang menerapkan RabbitMQ sebagai mekanisme Mutual Exclusion untuk mencegah database Race Condition dengan antarmuka React & Express/Laravel.',
    category: 'Distributed & Backend',
    year: '2026',
    stack: ['RabbitMQ', 'Laravel', 'Express.js', 'React', 'Concurrency'],
    highlights: [
      'Demonstrasi penanganan konkurensi dan mutual exclusion pada transaksi database bervolume tinggi.',
      'Dilengkapi monitor antrean real-time untuk menguji skenario tabrakan request simultan.',
    ],
    githubUrl: 'https://github.com/ayuryntii/RabbitMQ-RaceGuard-Ticketing',
  },
  {
    id: 'p2p-indexing',
    name: 'P2P-Distributed-Indexing',
    tagline:
      'Sistem Peer-to-Peer Distributed File Indexing berbasis Python dengan protokol socket kustom untuk registrasi file terdesentralisasi dan node discovery.',
    category: 'Distributed & Backend',
    year: '2026',
    stack: ['Python', 'Socket Programming', 'Distributed Systems', 'P2P'],
    highlights: [
      'Komunikasi antar-node langsung menggunakan TCP socket protocol kustom tanpa ketergantungan framework eksternal.',
      'Mendukung pencarian indeks file terdistribusi dan deteksi status node aktif.',
    ],
    githubUrl: 'https://github.com/ayuryntii/P2P-Distributed-Indexing',
  },
  {
    id: 'cyber-task-force',
    name: 'Cyber-Task-Force',
    tagline:
      'Real-Time Collaboration Dashboard (Trello clone) berbasis monorepo TypeScript menggunakan Next.js, NestJS, dan Socket.IO untuk sinkronisasi data langsung.',
    category: 'Distributed & Backend',
    year: '2026',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'Socket.IO', 'Monorepo'],
    highlights: [
      'Sinkronisasi status board dan kartu tugas secara real-time antar-pengguna melalui WebSockets.',
      'Arsitektur monorepo terstruktur dengan pemisahan frontend Next.js dan backend NestJS.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Cyber-Task-Force',
  },
  {
    id: 'smartstore',
    name: 'SmartStore',
    tagline:
      'Sistem Retail Point of Sale (POS) & Multi-Batch Inventory Management dengan pelacakan FEFO real-time, kredit pelanggan, RBAC, dan peramalan penjualan Moving Average.',
    category: 'Full-Stack & GIS',
    year: '2026',
    featured: true,
    stack: ['Laravel 11', 'Tailwind CSS', 'FEFO Tracking', 'Moving Average', 'RBAC'],
    highlights: [
      'Otomatisasi rotasi stok First-Expired-First-Out (FEFO) dan analitik prediksi permintaan Moving Average.',
      'Kontrol akses berbasis peran (RBAC) dan audit log transaksi kasir.',
    ],
    githubUrl: 'https://github.com/ayuryntii/SmartStore',
  },
  {
    id: 'cirebon-geodata',
    name: 'Cirebon-GeoData',
    tagline:
      'Platform analitik data geospasial dan sektoral untuk 40 kecamatan di Kabupaten Cirebon menggunakan Laravel 11, Vue 3, Leaflet GIS, dan Apache ECharts.',
    category: 'Full-Stack & GIS',
    year: '2026',
    stack: ['Laravel 11', 'Vue 3', 'Leaflet GIS', 'GeoJSON', 'Apache ECharts'],
    highlights: [
      'Pemetaan interaktif batas wilayah 40 kecamatan berbasis GeoJSON dan overlay statistik sektoral.',
      'Integrasi backend Laravel 11 API dengan frontend reaktif Vue 3.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Cirebon-GeoData',
  },
  {
    id: 'agromukti',
    name: 'agromukti (KKM Group 45 UMC)',
    tagline:
      'Sistem Informasi Desa Terintegrasi untuk Desa Argamukti — menghubungkan Bank Sampah, Produksi Kompos Organik, dan Manajemen Data Pertanian.',
    category: 'Full-Stack & GIS',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL/MySQL'],
    highlights: [
      'Dikembangkan untuk program KKM Kelompok 45 Universitas Muhammadiyah Cirebon 2026.',
      'Integrasi manajemen data bank sampah, kompos organik, dan hasil pertanian dalam satu platform.',
    ],
    githubUrl: 'https://github.com/ayuryntii/agromukti',
  },
  {
    id: 'finance-manager',
    name: 'Finance-manager',
    tagline:
      'Sistem Manajemen Keuangan Pribadi berbasis Python Flask dan MySQL dengan logika basis data lanjutan (Triggers, Stored Procedures) dan keamanan RBAC.',
    category: 'Full-Stack & GIS',
    year: '2026',
    stack: ['Python', 'Flask', 'MySQL', 'Triggers & Procedures', 'RBAC'],
    highlights: [
      'Penerapan Stored Procedures dan Database Triggers untuk menjaga integritas saldo dan riwayat transaksi.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Finance-manager',
  },
  {
    id: 'qr-attendance-umc',
    name: 'QR-Attendance-UMC',
    tagline:
      'Sistem presensi mahasiswa otomatis berbasis QR Code dengan akses multi-role (Admin, Dosen, Mahasiswa) dan pelaporan kehadiran real-time.',
    category: 'Full-Stack & GIS',
    year: '2026',
    stack: ['PHP', 'Laravel', 'MySQL', 'QR Code'],
    highlights: [
      'Pemindaian QR Code cepat untuk presensi kelas dan rekapitulasi laporan kehadiran otomatis.',
    ],
    githubUrl: 'https://github.com/ayuryntii/QR-Attendance-UMC',
  },
  {
    id: 'scholarayy',
    name: 'ScholarAyy — Academic Guidance',
    tagline:
      'Portal pendaftaran dan bimbingan skripsi online (CodeIgniter 3) untuk mendigitalkan alur kerja mahasiswa, dosen pembimbing, dan koordinator.',
    category: 'Full-Stack & GIS',
    year: '2025',
    stack: ['CodeIgniter 3', 'PHP', 'MySQL', 'Bootstrap', 'Bcrypt'],
    highlights: [
      'Dirancang dari riset pain points pengguna, user flow terstruktur, hingga implementasi autentikasi Bcrypt.',
    ],
    githubUrl: 'https://github.com/ayuryntii/ScholarAyy-academic-guidance',
  },
  {
    id: 'skillpath-ai',
    name: 'SkillPath-AI',
    tagline:
      'Mesin rekomendasi karier IT cerdas menggunakan Python scikit-learn untuk memetakan kompetensi teknis ke jalur karier industri.',
    category: 'AI, Mobile & Desktop',
    year: '2026',
    stack: ['Python', 'scikit-learn', 'Machine Learning', 'PHP'],
    highlights: [
      'Analisis kecocokan profil keahlian teknis menggunakan model klasifikasi scikit-learn dan generator roadmap.',
    ],
    githubUrl: 'https://github.com/ayuryntii/SkillPath-AI',
  },
  {
    id: 'nexcore-mobile',
    name: 'NexCore-Mobile-Intelligence',
    tagline:
      'Aplikasi Android Native (Kotlin) untuk pemantauan telemetri perangkat real-time (RAM, Storage, Battery) dan log terminal asinkron.',
    category: 'AI, Mobile & Desktop',
    year: '2026',
    stack: ['Kotlin', 'Android SDK', 'BroadcastReceiver', 'Telemetry'],
    highlights: [
      'Memantau metrik perangkat keras secara langsung melalui Android BroadcastReceiver dan asynchronous terminal logs.',
    ],
    githubUrl: 'https://github.com/ayuryntii/NexCore-Mobile-Intelligence',
  },
  {
    id: 'nexcore-analytics',
    name: 'NexCore-Analytics',
    tagline:
      'Dashboard analitik real-time berbasis React, TypeScript, dan Vite yang mengintegrasikan data pasar CoinGecko API serta visualisasi Chart.js.',
    category: 'AI, Mobile & Desktop',
    year: '2026',
    stack: ['React', 'TypeScript', 'Vite', 'Chart.js'],
    highlights: [
      'Visualisasi data dinamis type-safe dengan pembaruan grafik real-time.',
    ],
    githubUrl: 'https://github.com/ayuryntii/NexCore-Analytics',
  },
  {
    id: 'studayy-coresystem',
    name: 'StudAyy-CoreSystem',
    tagline:
      'Sistem manajemen tugas dan pembelajaran pribadi dengan antarmuka Cyber HUD menggunakan Vanilla JS dan IndexedDB untuk akses lokal yang cepat.',
    category: 'AI, Mobile & Desktop',
    year: '2026',
    stack: ['JavaScript', 'IndexedDB', 'PHP', 'CodeIgniter'],
    highlights: [
      'Penyimpanan lokal responsif di browser menggunakan IndexedDB tanpa latensi server.',
    ],
    githubUrl: 'https://github.com/ayuryntii/StudAyy-CoreSystem',
  },
  {
    id: 'winpos-desktop',
    name: 'WinPOS-Inventory-Desktop',
    tagline:
      'Aplikasi Point of Sale & Manajemen Inventori berbasis Windows Desktop dengan C# WinForms dan SQL Server.',
    category: 'AI, Mobile & Desktop',
    year: '2026',
    stack: ['C#', '.NET WinForms', 'SQL Server', 'Desktop App'],
    highlights: [
      'Operasi CRUD basis data relasional lengkap dan sinkronisasi stok transaksi secara real-time.',
    ],
    githubUrl: 'https://github.com/ayuryntii/WinPOS-Inventory-Desktop',
  },
  {
    id: 'hotel-reservation',
    name: 'Hotel-reservation-system',
    tagline:
      'Sistem manajemen & reservasi hotel dengan antarmuka booking yang user-centered, responsif, dan teruji melalui usability testing.',
    category: 'Full-Stack & GIS',
    year: '2023',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'Figma'],
    highlights: [
      'Perancangan wireframe & high-fidelity UI di Figma dilanjutkan dengan implementasi CRUD penuh.',
    ],
    githubUrl: 'https://github.com/ayuryntii/Hotel-reservation-system',
  },
];
