import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "lampung-data-insight",
    title: {
      en: "Regional Data Insight Dashboard",
      id: "Dashboard Analitik Data Daerah",
    },
    summary: {
      en: "Interactive web dashboard combining Python data cleaning pipelines with a Next.js visualization frontend for public dataset exploration.",
      id: "Dashboard web interaktif yang memadukan pipeline pembersihan data Python dengan visualisasi Next.js untuk eksplorasi dataset publik.",
    },
    category: "fullstack",
    year: "2025",
    role: {
      en: "Programmer & Data Analyst",
      id: "Programmer & Data Analyst",
    },
    techStack: ["Next.js", "Python", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/mriskip",
    featured: true,
    caseStudy: {
      problem: {
        en: "Raw tabular datasets stored across spreadsheets were difficult for stakeholders to filter, compare, and summarize quickly.",
        id: "Dataset mentah yang tersebar di berbagai spreadsheet sulit difilter, dibandingkan, dan dirangkum dengan cepat oleh tim.",
      },
      solution: {
        en: "Built a Python preprocessing script to normalize CSV/Excel records into structured JSON/SQL tables served via a clean Next.js App Router interface.",
        id: "Membangun skrip preprocessing Python untuk menormalisasi data CSV/Excel menjadi struktur JSON/SQL yang ditampilkan melalui antarmuka Next.js App Router.",
      },
      features: {
        en: [
          "Automated Python data cleaning & summary metrics calculation",
          "Interactive filtering by year, category, and regional metrics",
          "Responsive Cream/Black/Orange editorial charts and tables",
        ],
        id: [
          "Pembersihan data otomatis & kalkulasi ringkasan metrik dengan Python",
          "Filter interaktif berdasarkan tahun, kategori, dan indikator daerah",
          "Tabel dan ringkasan data responsif yang mudah dibaca",
        ],
      },
      outcome: {
        en: "Placeholder project showcasing Next.js + Python Data Analysis workflow — ready to be replaced with your live repository.",
        id: "Proyek placeholder yang menampilkan alur Next.js + Python Data Analysis — siap diganti dengan repository aslimu.",
      },
    },
  },
  {
    slug: "laravel-layanan-tik",
    title: {
      en: "SIM-TIK — Service & Asset Portal",
      id: "SIM-TIK — Portal Layanan & Aset",
    },
    summary: {
      en: "Web-based internal ticketing and IT asset tracking application built with PHP, Laravel, and MySQL for streamlined service requests.",
      id: "Aplikasi web pencatatan tiket layanan dan inventaris aset TIK berbasis PHP, Laravel, dan MySQL untuk mempermudah pelaporan internal.",
    },
    category: "webapp",
    year: "2025",
    role: {
      en: "Full-Stack Web Developer",
      id: "Full-Stack Web Developer",
    },
    techStack: ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/mriskip",
    featured: true,
    caseStudy: {
      problem: {
        en: "Manual request tracking via chat and paper logs made status monitoring and monthly reporting slow and error-prone.",
        id: "Pencatatan permintaan layanan secara manual membuat pemantauan status dan rekap laporan bulanan lambat serta rawan terlewat.",
      },
      solution: {
        en: "Designed a role-based Laravel web application with ticket status workflows, asset history logs, and exportable monthly summaries.",
        id: "Merancang aplikasi web Laravel berbasis peran dengan alur status tiket, riwayat aset, dan ekspor ringkasan laporan bulanan.",
      },
      features: {
        en: [
          "Role-based access control for requesters and ICT staff",
          "Ticket lifecycle tracking (Open, In Progress, Resolved)",
          "Structured MySQL reporting ready for monthly audits",
        ],
        id: [
          "Hak akses berbasis peran untuk pemohon dan staf TIK",
          "Pelacakan status tiket (Open, Diproses, Selesai)",
          "Laporan MySQL terstruktur yang siap diekspor setiap bulan",
        ],
      },
      outcome: {
        en: "Placeholder project showcasing PHP/Laravel web engineering — ready to customize with your real project details.",
        id: "Proyek placeholder yang menampilkan keahlian PHP/Laravel — siap disesuaikan dengan detail proyek aslimu.",
      },
    },
  },
  {
    slug: "python-student-performance-eda",
    title: {
      en: "Academic Performance Exploratory Analysis",
      id: "Analisis Eksploratif Performa Akademik",
    },
    summary: {
      en: "Python exploratory data analysis (EDA) notebook and summary report uncovering study patterns and exam score correlations.",
      id: "Analisis data eksploratif (EDA) menggunakan Python untuk menemukan pola belajar dan korelasi nilai evaluasi mahasiswa.",
    },
    category: "frontend",
    year: "2024",
    role: {
      en: "Data Analyst",
      id: "Data Analyst",
    },
    techStack: ["Python", "Pandas", "Matplotlib", "Jupyter"],
    githubUrl: "https://github.com/mriskip",
    featured: true,
    caseStudy: {
      problem: {
        en: "Identifying which coursework habits correlate most strongly with exam outcomes requires structured statistical cleaning and visualization.",
        id: "Mengetahui kebiasaan belajar mana yang paling berpengaruh terhadap hasil ujian memerlukan pembersihan data dan visualisasi statistik yang terarah.",
      },
      solution: {
        en: "Applied Python Pandas pipelines for missing-value handling, outlier inspection, and correlation heatmaps to surface actionable findings.",
        id: "Menerapkan pipeline Python Pandas untuk menangani data kosong, memeriksa outlier, dan menyusun visualisasi korelasi.",
      },
      features: {
        en: [
          "Reproducible data cleaning & feature engineering in Python",
          "Distribution & correlation analysis across study variables",
          "Clear executive summary written for non-technical readers",
        ],
        id: [
          "Pipeline pembersihan data & feature engineering yang reproducible",
          "Analisis distribusi dan korelasi antar variabel belajar",
          "Ringkasan temuan yang jelas dan mudah dipahami",
        ],
      },
      outcome: {
        en: "Placeholder Data Analysis project — ready to swap with your real notebook or Kaggle/GitHub project.",
        id: "Proyek placeholder Data Analysis — siap diganti dengan notebook atau proyek GitHub/Kaggle aslimu.",
      },
    },
  },
];
