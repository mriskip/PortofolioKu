# AGENTS.md — Personal Portfolio Project Guidelines

Dokumen ini adalah panduan utama bagi seluruh AI agent dan kontributor yang bekerja di repository ini. Sebelum melakukan perubahan kode atau desain, pastikan selaras dengan [PRD.md](./PRD.md).

## 1. Project Identity & Goals
- **Product**: Personal Portfolio Website untuk Software / Web Developer.
- **Target Audience**: Tech recruiters, hiring managers, dan calon klien.
- **Languages**: Bilingual **English (`en`, default)** dan **Bahasa Indonesia (`id`)**.
- **Source of Truth**: Selalu rujuk [PRD.md](./PRD.md) untuk cakupan fitur MVP dan kriteria penerimaan.

## 2. Tech Stack & Architecture Rules
- **Framework**: Next.js (App Router) + TypeScript (`strict: true`).
- **Styling**: Tailwind CSS dengan CSS variables untuk token warna utama.
- **Data Layer**: File lokal terstruktur (`src/data/*` & `src/messages/*`) yang *type-safe*. Jangan menambahkan database atau CMS eksternal untuk MVP.
- **Contact Endpoint**: Next.js API Route (`POST /api/contact`) terintegrasi dengan Resend / Formspree melalui environment variables (`.env.local`). Jangan pernah meng-hardcode API key.

## 3. Design System Constraints (Strict Palette)
Website ini menggunakan identitas visual berbasis **Cream, Black, dan Orange**:
- **Cream** (Canvas/Background): `#FBF7F0` / `#F5EFE6`
- **Black** (Primary Text, Borders, High-Contrast Blocks): `#111111` / `#0A0A0A`
- **Orange** (Accent, Primary CTAs, Active Filters, Highlights): `#FF5A1F` / `#EA580C`
- **Rules**:
  - Jangan memperkenalkan warna aksen lain di luar spektrum Cream/Black/Orange (kecuali status semantik minimal seperti error form jika benar-benar diperlukan).
  - Jaga rasio kontras minimal WCAG AA.
  - Prioritaskan tipografi yang tegas, *whitespace* lega, dan *responsive mobile-first*.

## 4. Internationalization (i18n) Rules
- Default locale adalah **`en`**.
- Setiap teks UI, metadata SEO, dan data proyek/pengalaman harus mendukung `en` dan `id`.
- Jangan menaruh *hardcoded UI strings* langsung di komponen JSX; gunakan dictionary/translation helper yang terpusat.

## 5. Code Quality & Workflow
- Jaga komponen tetap kecil, modular, dan *single-responsibility*.
- Gunakan semantic HTML (`header`, `main`, `section`, `article`, `footer`) dan atribut aksesibilitas (`aria-label`, `alt`, keyboard focus states).
- Setiap perubahan signifikan harus diverifikasi dengan:
  1. Typecheck (`npx tsc --noEmit` atau `npm run lint`)
  2. Production build (`npm run build`)
  3. Pengecekan visual responsif & switcher `EN`/`ID`.

## 6. Role-Based Subagents
Definisi spesifikasi agent spesialis tersedia di `.agents/agents/`:
- **Frontend & UI Architect** (`.agents/agents/frontend-ui.md`): Implementasi Next.js App Router, Tailwind CSS, sistem desain Cream/Black/Orange, animasi, dan aksesibilitas.
- **Content & i18n Specialist** (`.agents/agents/content-i18n.md`): Struktur data placeholder (proyek, pengalaman, profil), routing bilingual `en`/`id`, copywriting, dan SEO metadata.
- **QA & Security Reviewer** (`.agents/agents/qa-reviewer.md`): Review kode, validasi form kontak & API route, typecheck, build verification, dan audit kepatuhan terhadap PRD.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
