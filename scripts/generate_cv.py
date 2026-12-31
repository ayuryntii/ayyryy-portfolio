"""Generate an ATS-friendly PDF CV with circular profile portrait for Ayu Rianti."""
import io
import os
from PIL import Image as PILImage, ImageDraw
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Image, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def make_circular_portrait(photo_path: str, size_px: int = 420) -> io.BytesIO:
    im = PILImage.open(photo_path).convert("RGBA")
    w, h = im.size
    side = min(w, h)
    left = (w - side) // 2
    top = max(0, int((h - side) * 0.15))
    im = im.crop((left, top, left + side, top + side)).resize((size_px, size_px), PILImage.LANCZOS)

    mask = PILImage.new("L", (size_px, size_px), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size_px - 1, size_px - 1), fill=255)

    out = PILImage.new("RGBA", (size_px, size_px), (255, 255, 255, 0))
    out.paste(im, (0, 0), mask)

    # Subtle emerald ring border
    ring = ImageDraw.Draw(out)
    ring.ellipse((2, 2, size_px - 3, size_px - 3), outline=(29, 78, 216, 255), width=8)

    buf = io.BytesIO()
    out.save(buf, format="PNG")
    buf.seek(0)
    return buf


def build_cv(output_path: str, photo_path: str) -> None:
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=15 * mm,
        rightMargin=15 * mm,
        topMargin=13 * mm,
        bottomMargin=13 * mm,
    )

    styles = getSampleStyleSheet()
    navy = colors.HexColor("#0f172a")
    emerald = colors.HexColor("#1d4ed8")
    muted = colors.HexColor("#475569")

    s_name = ParagraphStyle(
        "Name",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=19,
        leading=22,
        textColor=navy,
        spaceAfter=2,
    )
    s_role = ParagraphStyle(
        "Role",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=13,
        textColor=emerald,
        spaceAfter=3,
    )
    s_contact = ParagraphStyle(
        "Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.6,
        leading=11.5,
        textColor=muted,
    )
    s_sec = ParagraphStyle(
        "Section",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=12.5,
        textColor=emerald,
        spaceBefore=7,
        spaceAfter=3,
    )
    s_body = ParagraphStyle(
        "Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9,
        leading=12.5,
        textColor=navy,
        spaceAfter=2.5,
    )
    s_item_title = ParagraphStyle(
        "ItemTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=12.5,
        textColor=navy,
        spaceBefore=3,
        spaceAfter=1,
    )
    s_bullet = ParagraphStyle(
        "Bullet",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.7,
        leading=12,
        leftIndent=10,
        textColor=navy,
        spaceAfter=1.2,
    )

    story = []

    # Header with optional circular photo
    header_text = [
        Paragraph("AYU RIANTI", s_name),
        Paragraph("Cyber Security Engineer (AppSec &amp; DevSecOps) | Full-Stack Developer", s_role),
        Paragraph(
            "+62 895-3580-73344  |  ayuryntii04@gmail.com<br/>github.com/ayuryntii  |  linkedin.com/in/ayuriantii25/",
            s_contact,
        ),
    ]

    if os.path.exists(photo_path):
        avatar_buf = make_circular_portrait(photo_path)
        avatar = Image(avatar_buf, width=23 * mm, height=23 * mm)
        hdr_tbl = Table([[avatar, header_text]], colWidths=[26 * mm, 154 * mm])
        hdr_tbl.setStyle(
            TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
                ]
            )
        )
        story.append(hdr_tbl)
    else:
        story.extend(header_text)

    story.append(Spacer(1, 3))
    story.append(HRFlowable(width="100%", thickness=1.2, color=navy, spaceAfter=5))

    # Summary
    story.append(Paragraph("TENTANG SAYA", s_sec))
    story.append(
        Paragraph(
            "Mahasiswa Semester 7 S1 Teknik Informatika Universitas Muhammadiyah Cirebon (IPK 3.85/4.00) dan alumni "
            "SMKN 1 Cirebon jurusan Rekayasa Perangkat Lunak (RPL). Berfokus pada bidang Cyber Security (AppSec, "
            "DevSecOps, Security Audit &amp; SOC) serta rekayasa sistem web terdistribusi dan desain UI/UX. "
            "Berpengalaman membangun vulnerability scanner berbasis Go, platform risk governance pemerintahan, "
            "sistem deteksi anomali jaringan berbasis Machine Learning, serta layanan mikro berkonkurensi tinggi.",
            s_body,
        )
    )

    # Education
    story.append(Paragraph("PENDIDIKAN", s_sec))
    story.append(
        Paragraph(
            "<b>Universitas Muhammadiyah Cirebon</b> (2023 – Sekarang) — S1 Teknik Informatika (Semester 7) | <b>IPK: 3.85 / 4.00</b>",
            s_body,
        )
    )
    story.append(
        Paragraph(
            "<b>SMKN 1 Cirebon</b> (2020 – 2023) — Rekayasa Perangkat Lunak (RPL)",
            s_body,
        )
    )

    # Technical Skills
    story.append(Paragraph("KEAHLIAN TEKNIS", s_sec))
    skills = [
        ("<b>Cyber Security &amp; DevSecOps:</b>", "SAST/DAST, SARIF 2.1.0, OWASP Top 10, IAM/JWT/RBAC, Isolation Forest ML, Cryptography, HMAC-SHA256"),
        ("<b>Bahasa Pemrograman:</b>", "Go (Golang), TypeScript, JavaScript, Python, PHP, SQL, C#, Kotlin, HTML5, CSS3"),
        ("<b>Framework &amp; Infrastruktur:</b>", "Laravel 11/12, React, Next.js, NestJS, Vue 3, CodeIgniter 3, Flask, Redis, RabbitMQ, Docker, WebSockets"),
        ("<b>UI/UX &amp; Basis Data:</b>", "Figma, Balsamiq, Tailwind CSS, Bootstrap, MySQL, SQL Server, Prisma, Leaflet GIS, Chart.js, ECharts"),
    ]
    for label, vals in skills:
        story.append(Paragraph(f"{label} {vals}", s_bullet))

    # Projects
    story.append(Paragraph("PENGALAMAN PROJEK PILIHAN", s_sec))
    projects = [
        (
            "VulnGuard-Go — Automated Vulnerability Scanner &amp; DevSecOps Engine (Go, SARIF 2.1.0, 2026)",
            [
                "Membangun mesin SAST/DAST konkuren berbasis Go goroutines untuk mendeteksi SQLi/XSS sinks, secret leaks, CVE dependensi, dan kelemahan JWT.",
                "Menyediakan Web Console, ekspor SARIF 2.1.0 untuk GitHub Code Scanning, dan webhook bertanda tangan HMAC-SHA256.",
            ],
        ),
        (
            "Cirebon-CyberGov — Cyber Security Audit &amp; Risk Governance Platform (Laravel 12, Tailwind, Chart.js, 2026)",
            [
                "Mengembangkan platform audit keamanan siber dan manajemen kerentanan untuk Diskominfo Kabupaten Cirebon dengan 4-tier RBAC.",
            ],
        ),
        (
            "sentinelAD — Network Anomaly Early Warning System (TypeScript, React, Isolation Forest ML, WebSockets, 2026)",
            [
                "Menerapkan Machine Learning Isolation Forest dan telemetri WebSocket real-time untuk deteksi anomali trafik dan isolasi IP otomatis.",
            ],
        ),
        (
            "Flashsale-Engine &amp; NexCore-Auth-Shield (Go, Redis, RabbitMQ, NestJS, Docker, 2026)",
            [
                "Merancang microservices berkonkurensi tinggi anti race-condition dengan Redis/RabbitMQ serta layanan IAM JWT &amp; RBAC berbasis NestJS.",
            ],
        ),
        (
            "Cirebon-GeoData, SmartStore &amp; ScholarAyy (Laravel 11, Vue 3, CodeIgniter 3, Leaflet GIS, Figma, 2023–2026)",
            [
                "Membangun analitik geospasial 40 kecamatan, sistem POS FEFO &amp; forecasting, serta portal bimbingan skripsi online berbasis riset UI/UX.",
            ],
        ),
    ]
    for title, bullets in projects:
        story.append(Paragraph(title, s_item_title))
        for b in bullets:
            story.append(Paragraph(f"• {b}", s_bullet))

    # Organization & Certifications
    story.append(Paragraph("ORGANISASI &amp; SERTIFIKASI", s_sec))
    story.append(
        Paragraph(
            "<b>BEM Universitas Muhammadiyah Cirebon</b> — Sekretaris Kajian dan Aksi Strategis (2024 – 2025)",
            s_body,
        )
    )
    story.append(
        Paragraph(
            "• Mengelola dokumentasi strategis, menyusun narasi kajian advokasi, dan mengoordinasikan rapat stakeholder internal/eksternal.",
            s_bullet,
        )
    )
    certs = [
        "UI/UX Designer Course — MySkill (2024)",
        "Sertifikat Kompetensi BNSP — Aktivitas Pemrograman Komputer Lainnya (2023)",
        "Sertifikat Kompetensi LSP — Rekayasa Perangkat Lunak Klaster Web Programming (2023)",
    ]
    for c in certs:
        story.append(Paragraph(f"• {c}", s_bullet))

    doc.build(story)


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, "public", "cv", "CV-Ayu-Rianti-Informatics-CyberSecurity.pdf")
    photo = os.path.join(root, "public", "images", "ayu-rianti.jpg")
    build_cv(out, photo)
    print(f"Generated CV PDF at: {out}")
