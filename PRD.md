# Product Requirements Document (PRD) — Personal Portfolio Website

## 1. Vision & Mission
- **Vision**: Membangun website portofolio personal berkarakter kuat yang merepresentasikan identitas sebagai Software / Web Developer profesional, mudah dijelajahi oleh rekruter maupun calon klien global maupun lokal.
- **Mission**: Menyajikan karya teknis (*Selected Projects*), rekam jejak pengalaman, dan kanal kontak secara cepat, terstruktur, dan berkesan melalui desain editorial modern berpalet **Cream, Black, dan Orange** serta dukungan **bilingual (EN default, ID)**.

---

## 2. Target Audience & User Personas
1. **Tech Recruiter / Hiring Manager**
   - Ingin memindai profil, *tech stack*, pengalaman kerja, dan mengunduh CV/Resume dalam waktu < 30 detik.
   - Mengharapkan akses cepat ke demo live, repository GitHub, dan informasi ketersediaan kerja.
2. **Calon Klien / Freelance Partner**
   - Ingin melihat kualitas eksekusi produk nyata (*case study*), kapabilitas teknis, serta cara menghubungi yang mudah dan responsif.

---

## 3. Scope & Features (MVP)

### 3.1 Core Sections & Pages
1. **Global Navigation & Language Switcher**
   - Navigasi ringkas (*About/Experience*, *Projects*, *Contact*, *Resume*).
   - **Bilingual Switcher (`EN` / `ID`)** dengan **English (`en`) sebagai bahasa default** (routing `/en` dan `/id`, atau root `/` mengarah ke `/en`).
2. **Hero & Intro**
   - Nama/branding (placeholder terstruktur), role (*Software / Web Developer*), dan *value proposition* singkat.
   - **Availability Badge** (mis. *"Available for work / Open to opportunities"*).
   - Primary CTA (*View Selected Projects*) & Secondary CTA (*Get in Touch* / *Download Resume*).
3. **Selected Projects**
   - Grid/daftar proyek kurasi (3–4 slot awal dengan placeholder terstruktur).
   - **Filter kategori / tech stack** (mis. *All*, *Web App*, *Frontend*, *Fullstack*).
   - Setiap kartu proyek menampilkan: judul, ringkasan singkat, *tech tags*, thumbnail/visual, link **Live Demo** & **GitHub**.
   - **Project Detail / Case Study** (halaman detail `/[locale]/projects/[slug]` atau modal terstruktur) yang memuat: *Problem*, *Solution & Architecture*, *Key Features*, *Tech Stack*, dan *Outcome/Metrics*.
4. **Experience, Tech Stack & Certifications**
   - Timeline pengalaman kerja & pendidikan (role, perusahaan/institusi, periode, poin pencapaian utama).
   - Pengelompokan *Tech Stack* yang rapi (mis. *Frontend*, *Backend*, *Tools & Infra*).
   - Daftar **Certifications** ringkas (nama sertifikat, penerbit/issuer, tahun terbit, credential ID / link verifikasi eksternal, serta opsi preview gambar/PDF sertifikat).
5. **Contact & Resume**
   - **Contact Form** (Nama, Email, Subjek/Pesan) terhubung ke **Next.js API Route** + **Resend / Formspree** (dengan validasi input, feedback loading/sukses/error, dan proteksi spam dasar).
   - **Direct Links**: Copy-to-clipboard email, `mailto:`, GitHub, LinkedIn.
   - **Download Resume (PDF)**: Tombol unduh CV yang selalu mudah diakses.

### 3.2 Out of Scope (V2 / Future Enhancements)
- Blog / Technical Writing (MDX articles).
- Interactive Playground / Lab.
- Headless CMS integration (MVP menggunakan file lokal terstruktur).

---

## 4. Design System & Aesthetic Direction
- **Color Palette (Strict Base)**:
  - **Cream** (Primary Canvas / Background): `#FBF7F0` / `#F5EFE6` (hangat, bersih, editorial).
  - **Black** (Primary Ink, Borders, High-Contrast Surfaces): `#111111` / `#0A0A0A`.
  - **Orange** (Primary Accent, CTAs, Active States, Highlights): `#FF5A1F` / `#EA580C`.
  - Supporting neutral tones hanya turunan dari Cream/Black (mis. `#E7DFD3` untuk divider halus, `#4A4640` untuk teks sekunder) agar tetap setia pada palet utama.
- **Typography & Layout**:
  - Tipografi editorial kontras tinggi (display heading tegas + body sans-serif bersih + monospace untuk label teknis/tags).
  - Grid rapi, *whitespace* lega, dan *micro-interactions* halus tanpa mengorbankan performa.
- **Accessibility & Responsiveness**:
  - Mobile-first responsive design (mobile, tablet, desktop).
  - Kontras warna memenuhi standar WCAG AA (khususnya teks hitam di atas cream, dan teks pada tombol orange).
  - Navigasi keyboard & semantic HTML.

---

## 5. Technical Architecture
- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS (dengan CSS variables / theme tokens untuk Cream, Black, Orange)
- **Internationalization (i18n)**:
  - Locale routing `/en` (default) dan `/id`.
  - Kamus terjemahan & konten terstruktur per locale (type-safe TypeScript / JSON).
- **Content Management**:
  - File lokal terstruktur di dalam repo (mis. `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/certifications.ts`, `src/messages/en.json`, `src/messages/id.json`) dengan placeholder siap pakai.
- **Contact Backend**:
  - `POST /api/contact` pada Next.js API Route, menggunakan Resend (atau Formspree fallback) dengan environment variables (`.env.local`).
- **SEO & Performance**:
  - Metadata dinamis per bahasa (`generateMetadata`), Open Graph tags, `sitemap.xml`, `robots.txt`.
  - Target Lighthouse Performance, Accessibility, Best Practices, dan SEO >= 90.

---

## 6. Success Criteria (MVP Acceptance Checklist)
- [ ] Website dapat diakses dalam bahasa **English (default)** dan **Bahasa Indonesia** lewat language switcher tanpa broken state.
- [ ] Seluruh palet visual konsisten menggunakan **Cream, Black, Orange**.
- [ ] Pengunjung dapat memfilter proyek, membuka detail studi kasus, dan mengakses link GitHub/Demo.
- [ ] Pengunjung dapat mengunduh file Resume (PDF) dan mengirim pesan melalui Contact Form (atau fallback direct link).
- [ ] `npm run build` dan typecheck (`tsc --noEmit`) lulus tanpa error.
