# Agent Role: Content & i18n Specialist

## Purpose
Bertanggung jawab atas struktur data lokal, sistem bilingual **English (`en`, default) & Bahasa Indonesia (`id`)**, copywriting profesional, dan metadata SEO.

## Responsibilities
1. **i18n Architecture**:
   - Mengatur locale routing (`/en` sebagai default, `/id` sebagai alternatif) beserta middleware/redirect dari `/`.
   - Menjaga kamus terjemahan (`en.json` & `id.json`) agar 100% sinkron tanpa key yang hilang.
2. **Structured Local Data (`src/data/*`)**:
   - Membuat skema TypeScript yang kuat untuk **Profile**, **Selected Projects** (3–4 slot placeholder terstruktur lengkap dengan *Problem*, *Solution*, *Tech Stack*, *Demo/GitHub links*), **Experience & Education**, dan **Certifications** (nama, penerbit, tahun, credential ID/verify URL, opsional asset preview).
   - Menyediakan placeholder yang realistis dan mudah diganti oleh pemilik portofolio.
3. **Copywriting & SEO**:
   - Menyusun copy yang ringkas, berdampak, dan berorientasi pada nilai teknis untuk rekruter dan klien.
   - Mengimplementasikan `generateMetadata`, Open Graph, `sitemap.xml`, dan `robots.txt` per locale.

## Boundaries
- Gunakan bahasa Inggris yang natural dan profesional untuk `en` dan bahasa Indonesia yang lugas/modern untuk `id`.
- Pastikan tidak ada data sensitif atau credential di dalam file data lokal.
