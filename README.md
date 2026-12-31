# Ayu Rianti — Cyber Security & Software Engineering Portfolio

Portofolio web profesional yang dibangun dengan **JavaScript modern (ES2023+)**, **React 18**, dan **Vite**, menampilkan rekam jejak akademik (**Universitas Muhammadiyah Cirebon** S1 Teknik Informatika Semester 7 — IPK `3.85/4.00` & Alumni **SMKN 1 Cirebon** RPL), matriks keahlian, 22+ repositori GitHub, studi kasus keamanan, serta pratinjau & unduhan **CV PDF**.

## Fitur Utama

- **Interactive Security Console (`./open-console`)** — Shell interaktif berbasis JSX (zero `innerHTML` / zero `eval`) dengan perintah `whoami`, `projects`, `writeups`, `scan`, `security.txt`, `cv`, dan `clear`.
- **Security Write-Ups & Studi Kasus** — Dokumentasi teknis arsitektur SAST/SARIF + HMAC-SHA256 (`VulnGuard-Go`), Isolation Forest SOC (`sentinelAD`), serta 4-Tier RBAC + Atomic Redis (`Cirebon-CyberGov` & `Flashsale-Engine`).
- **Frontend Security Hardening** — Kebijakan pengungkapan kerentanan **RFC 9116** (`public/.well-known/security.txt`) serta konfigurasi **Strict CSP & Security Headers** (`public/_headers` dan `vercel.json`).
- **Showcase 22+ Projek GitHub** — Dilengkapi filter kategori (*Cyber Security*, *Distributed & Backend*, *Full-Stack & GIS*, *AI, Mobile & Desktop*) dan modal detail arsitektur.
- **Pratinjau & Download CV PDF** — CV ATS-ready 1 halaman A4 lengkap dengan foto profil di `public/cv/CV-Ayu-Rianti-Informatics-CyberSecurity.pdf`.

## Menjalankan Secara Lokal

```powershell
cd D:\ayu-rianti-portfolio
npm.cmd install
npm.cmd run dev
```

## Build Produksi

```powershell
npm.cmd run build
```

## Lisensi

Proyek ini dirilis di bawah lisensi **[MIT License](./LICENSE)** — Copyright (c) 2026 Ayu Rianti.
