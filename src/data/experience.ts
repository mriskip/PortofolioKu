import type { ExperienceItem, TechGroup } from "./types";

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    type: "work",
    role: {
      en: "IT Intern (Kerja Praktik) — ICT Division",
      id: "Peserta Kerja Praktik — Bidang TIK",
    },
    organization: "DISKOMINFOTIK Provinsi Lampung",
    period: {
      en: "2025 — 2026",
      id: "2025 — 2026",
    },
    location: {
      en: "Bandar Lampung",
      id: "Bandar Lampung",
    },
    highlights: {
      en: [
        "Supported ICT infrastructure, internal web system development, and public-sector digital data workflows.",
      ],
      id: [
        "Mendukung pengelolaan infrastruktur TIK, pengembangan sistem web internal, dan alur data digital di Bidang TIK.",
      ],
    },
  },
  {
    id: "exp-2",
    type: "work",
    role: {
      en: "Linear Algebra Course Assistant",
      id: "Asisten Mata Kuliah Aljabar Linear",
    },
    organization: "Ilmu Komputer, FMIPA Universitas Lampung",
    period: {
      en: "2026",
      id: "2026",
    },
    location: {
      en: "Bandar Lampung",
      id: "Bandar Lampung",
    },
    highlights: {
      en: [
        "Guided undergraduate students through vector spaces, matrices, and computational linear algebra applications.",
      ],
      id: [
        "Membimbing mahasiswa dalam pemahaman ruang vektor, matriks, serta penerapan komputasi aljabar linear.",
      ],
    },
  },
  {
    id: "exp-3",
    type: "work",
    role: {
      en: "Discrete Mathematics Course Assistant",
      id: "Asisten Mata Kuliah Matematika Diskrit",
    },
    organization: "Ilmu Komputer, FMIPA Universitas Lampung",
    period: {
      en: "2025",
      id: "2025",
    },
    location: {
      en: "Bandar Lampung",
      id: "Bandar Lampung",
    },
    highlights: {
      en: [
        "Facilitated lab sessions on logic, combinatorics, graph theory, and algorithmic reasoning.",
      ],
      id: [
        "Memfasilitasi praktikum dan diskusi logika, kombinatorika, teori graf, serta penalaran algoritmik.",
      ],
    },
  },
  {
    id: "exp-4",
    type: "work",
    role: {
      en: "Mathematics Course Assistant",
      id: "Asisten Mata Kuliah Matematika",
    },
    organization: "Ilmu Komputer, FMIPA Universitas Lampung",
    period: {
      en: "2024",
      id: "2024",
    },
    location: {
      en: "Bandar Lampung",
      id: "Bandar Lampung",
    },
    highlights: {
      en: [
        "Assisted first-year Computer Science students with foundational calculus and problem-solving exercises.",
      ],
      id: [
        "Mendampingi mahasiswa baru Ilmu Komputer dalam memahami kalkulus dasar dan latihan pemecahan masalah.",
      ],
    },
  },
  {
    id: "edu-1",
    type: "education",
    role: {
      en: "B.Sc. in Computer Science (Active Student)",
      id: "S1 Ilmu Komputer (Mahasiswa Aktif)",
    },
    organization: "FMIPA Universitas Lampung",
    period: {
      en: "2023 — Present",
      id: "2023 — Sekarang",
    },
    location: {
      en: "Bandar Lampung, Indonesia",
      id: "Bandar Lampung, Indonesia",
    },
    highlights: {
      en: [
        "Focusing on Software Engineering, Web Development (Next.js & Laravel), and Data Analysis with Python.",
      ],
      id: [
        "Berfokus pada Rekayasa Perangkat Lunak, Pengembangan Web (Next.js & Laravel), serta Analisis Data dengan Python.",
      ],
    },
  },
];

export const techStack: TechGroup[] = [
  {
    id: "web",
    label: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    items: ["Next.js", "TypeScript", "React.js", "PHP", "Laravel", "Tailwind CSS"],
  },
  {
    id: "data",
    label: {
      en: "Data & Scripting",
      id: "Data & Scripting",
    },
    items: ["Python", "Pandas", "SQL / MySQL", "Data Visualization"],
  },
  {
    id: "tools",
    label: {
      en: "Tools",
      id: "Tools",
    },
    items: ["Git & GitHub", "VS Code", "Vercel", "Postman"],
  },
];
