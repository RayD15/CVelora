# CVelora — CV yang dibaca sampai habis.

CVelora membantu pelajar, mahasiswa dan fresh graduate membuat CV profesional dalam 10 menit. Tulis sekali, jadi 9 rupa. ATS-friendly, A4, text bisa di-copy.

![CVelora](assets/logo/cvelora-logo-icon.png)

**Live:** buka `index.html` — static site, tanpa build, tanpa server.

## Fitur MVP

- Landing editorial (manifesto, proses 4 langkah, FAQ)
- Builder 3 langkah cepat: Data Diri → Pendidikan & Skill → Karya & Selesai
- Live preview real-time (tidak perlu refresh)
- 9 template: Modern, Minimal ATS, Creative, Executive, Swiss, Professional, Compact (1 halaman), Elegant, Tech
- Kustom: warna, font (Geist/Inter/Roboto/Poppins/Open Sans/Montserrat), layout (Modern), foto
- Skill bars opsional (matikan untuk ATS)
- Mode Student / No Work Experience — tonjolkan Project & Sertifikat
- Auto-save di localStorage, tidak ke server
- PDF A4 via html2pdf.js — 1 klik `Nama_CV.pdf`
- Responsive & print-friendly

## Cara Pakai

1. Buka `index.html` di browser
2. Klik **Buat CV — Gratis** → `builder.html`
3. Isi **01 Data Diri** (nama + tentang kamu) → preview kanan langsung berubah
4. Isi **02 Pendidikan & Skill**
5. Isi **03 Karya & Project**
6. (Opsional) buka **Tambahan** untuk Pengalaman / Sertifikat / Bahasa
7. Ganti template di panel kanan atas — data tidak hilang
8. Klik **Unduh PDF**

> Tips: `Minimal` & `Compact` paling aman untuk portal kerja. Matikan `Bar %` kalau kirim via ATS. `Creative`/`Tech` boros tinta.

## Struktur

```
.
├── index.html          # landing
├── builder.html        # builder 3 langkah
├── kebijakan.html      # kebijakan & privasi (data lokal)
├── kontak.html         # kontak + form mailto
├── assets/
│   ├── css/app.css     # editorial system (paper #FDFCF8, ink #0A0A0B)
│   ├── js/app.js       # state, 9 template, live preview, pdf
│   └── logo/cvelora-logo-icon.png
└── README.md
```

## Teknologi

- HTML + Tailwind CDN + CSS editorial
- Vanilla JS (state di localStorage `cvelora_v1`)
- html2pdf.js (html2canvas + jsPDF) untuk PDF A4

Tidak perlu `npm install`. Cukup double-click `index.html` atau serve:

```bash
npx serve .
# atau
python -m http.server
```

## Template

| # | Nama | Karakter |
|---|------|----------|
| 01 | Modern | Dua kolom, sidebar gelap — favorit RPL |
| 02 | Minimal | Center, paling ATS |
| 03 | Creative | Header warna |
| 04 | Executive | Korporat premium |
| 05 | Swiss | Grid bold, strip vertikal |
| 06 | Professional | Sidebar terang |
| 07 | Compact | Padat 1 halaman |
| 08 | Elegant | Serif tengah, mewah |
| 09 | Tech | Dark mono untuk developer |

Semua template support ganti warna & font. Konten ikut tinggi kertas (tidak kosong setengah halaman).

## Kebijakan

Data tetap di browser (`localStorage`). Tidak dikirim ke server. Hapus via **RESET** di builder. Lihat `kebijakan.html`. Kontak: `erhaye1510@gmail.com` — `kontak.html`.

## Roadmap

- MVP: landing, builder, 9 template, live preview, PDF, responsive — **selesai**
- Next: auth, dashboard multi-CV, public URL `cvelora.com/nama`, ATS scanner, AI rapikan kalimat

## Lisensi

MIT — bebas pakai untuk belajar. Logo di `assets/logo/` milik CVelora.

---

Dibuat di Jakarta untuk pelajar & fresh graduate.
