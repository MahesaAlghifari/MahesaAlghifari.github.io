import type { ProjectDiscipline } from '@/types'
import { pickLang, type SiteLanguage } from '@/utils/siteLanguage'

export interface LocalizedPair {
  en: string
  id: string
}

export const SHARED_COPY = {
  nav: {
    about: { en: 'About', id: 'Tentang' },
    work: { en: 'Work', id: 'Karya' },
    service: { en: 'Service', id: 'Layanan' },
    letsTalk: { en: "Let's Talk", id: 'Hubungi' },
  },
  status: {
    available: { en: 'Available', id: 'Tersedia' },
    availableShort: { en: 'Available', id: 'Tersedia' },
    openForRoles: { en: 'Open for Full-Time & Contract', id: 'Siap Full-Time & Kontrak' },
  },
  theme: {
    toLightAria: { en: 'Switch to Light mode', id: 'Ganti ke mode Terang' },
    toDarkAria: { en: 'Switch to Dark mode', id: 'Ganti ke mode Gelap' },
    lightLabel: { en: 'Light', id: 'Terang' },
    darkLabel: { en: 'Dark', id: 'Gelap' },
  },
  langSwitch: {
    groupAria: { en: 'Language switch', id: 'Pilihan bahasa' },
    toIdAria: { en: 'Switch language to Indonesian', id: 'Ganti bahasa ke Indonesia' },
    toEnAria: { en: 'Switch language to English', id: 'Ganti bahasa ke Inggris' },
  },
  menu: {
    openMenu: { en: 'Open menu', id: 'Buka menu' },
    closeMenu: { en: 'Close menu', id: 'Tutup menu' },
  },
  footer: {
    rights: { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
  },
  partners: {
    eyebrow: { en: 'Trusted & Collaborated With', id: 'Dipercaya & Pernah Berkolaborasi Dengan' },
    ariaLabel: { en: 'Clients and partner institutions', id: 'Klien dan institusi mitra' },
  },
  projectGrid: {
    curatingEyebrow: { en: 'Projects Under Curation', id: 'Proyek Dalam Kurasi' },
    emptyDisciplineTitleLead: { en: 'Selected ', id: 'Karya Pilihan ' },
    emptyDisciplineTitleMid: { en: ' Works', id: '' },
    emptyDisciplineTitleTail: { en: ' Are In Progress', id: ' Sedang Disiapkan' },
    emptyAllTitleLead: { en: 'Case Studies Are Currently ', id: 'Studi Kasus Sedang ' },
    emptyAllTitleBold: { en: 'In Curation', id: 'Dalam Kurasi' },
    emptyBody: {
      en: 'New project breakdowns and visual previews are currently being prepared and documented. Reach out directly if you would like to preview private work samples.',
      id: 'Rincian proyek terbaru dan pratinjau visual sedang disiapkan dan didokumentasikan. Hubungi langsung jika Anda ingin melihat contoh karya privat.',
    },
    emptySwitchHint: {
      en: 'You can also switch discipline tabs above to browse other published works.',
      id: 'Anda juga dapat memilih tab disiplin lain di atas untuk melihat karya yang sudah tayang.',
    },
    emptyCtaContact: { en: "Request Samples / Let's Talk ↗", id: 'Minta Contoh Karya / Hubungi ↗' },
    emptyCtaService: { en: 'Explore Services ↗', id: 'Lihat Layanan ↗' },
    videoDemoBadge: { en: 'Video Demo', id: 'Demo Video' },
    videoDemoModalSuffix: { en: 'Video Demo', id: 'Demo Video' },
    liveView: { en: 'Live View', id: 'Lihat Live' },
    closeVideoModal: { en: 'Close video modal', id: 'Tutup modal video' },
  },
  contactSection: {
    eyebrow: { en: '05 / Contact', id: '05 / Kontak' },
    titleLight: { en: "Let's build something ", id: 'Mari wujudkan sesuatu yang ' },
    titleBold: { en: 'sharp, functional & lasting.', id: 'tajam, fungsional & berdampak.' },
    startConversation: { en: 'Start Conversation', id: 'Mulai Percakapan' },
    copied: { en: 'Copied!', id: 'Tersalin!' },
    copyEmail: { en: 'Copy Email', id: 'Salin Email' },
    emailLabel: { en: 'Email', id: 'Email' },
    locationLabel: { en: 'Location', id: 'Lokasi' },
    locationValue: { en: 'Bogor, Indonesia · GMT+7', id: 'Bogor, Indonesia · WIB' },
    availableForProjects: { en: 'Available for projects', id: 'Tersedia untuk proyek' },
    socialsLabel: { en: 'Socials', id: 'Sosial' },
  },
} as const

export function getDisciplineLabel(lang: SiteLanguage, discipline: ProjectDiscipline): string {
  if (lang === 'en') return discipline
  if (discipline === 'Design') return 'Desain'
  if (discipline === 'Web Development') return 'Web Development'
  return 'Fotografi'
}

export const HOME_COPY = {
  hero: {
    eyebrow: { en: 'Multidisciplinary Portfolio', id: 'Portofolio Multidisiplin' },
    headlineLight: { en: 'Intuitive UI.', id: 'UI Intuitif.' },
    headlineBold: { en: 'Functional Web.', id: 'Web Fungsional.' },
    mobileBio: {
      en: 'Designer & Web Developer crafting clear visual identities, UI/UX systems, and fast web products.',
      id: 'Designer & Web Developer yang merancang identitas visual, sistem UI/UX, dan produk web yang cepat.',
    },
    viewProjects: { en: 'View Projects', id: 'Lihat Proyek' },
    fullProfileCta: { en: 'Full Profile & Journey →', id: 'Profil & Perjalanan Lengkap →' },
    aboutMahesa: { en: 'About Mahesa', id: 'Tentang Mahesa' },
    metaSub: { en: 'Visual Design · UI/UX · Web Dev', id: 'Desain Visual · UI/UX · Web Dev' },
    metaSpan: { en: 'Cross-Functional', id: 'Lintas Disiplin' },
    scrollDown: { en: 'Scroll ↓', id: 'Gulir ↓' },
  },
  about: {
    eyebrow: { en: '01 / About Mahesa', id: '01 / Tentang Mahesa' },
    headlineLight: { en: 'Design. Code. ', id: 'Desain. Kode. ' },
    headlineBold: { en: 'Deliver.', id: 'Eksekusi.' },
    studioNote: {
      en: 'Detail-oriented Designer and Developer crafting visual communication, intuitive UI/UX systems, and functional web solutions, built end-to-end from concept and design to API integration and testing.',
      id: 'Designer dan Developer yang teliti dalam merancang komunikasi visual, sistem UI/UX yang intuitif, serta solusi web fungsional secara menyeluruh dari konsep dan desain hingga integrasi API dan pengujian.',
    },
    highlights: {
      'Total Experience': { label: 'Total Pengalaman', note: '2020–2026 Lintas Disiplin', value: '4+ Thn' },
      'Total Project': { label: 'Total Proyek', note: 'Aplikasi Web, UI/UX & Brand', value: '15+' },
      'Track Record': { label: 'Rekam Jejak', note: 'Kementerian, EdTech, Agensi, Properti & Pengajar', value: '5 Peran' },
      Availability: { label: 'Ketersediaan', note: 'Siap On-Site, Hybrid & Remote', value: 'Jabodetabek' },
    } as Record<string, { label: string; note: string; value: string }>,
  },
  portrait: {
    experienceLabel: { en: 'Experience', id: 'Pengalaman' },
    experienceVal: { en: '4+ Yrs', id: '4+ Thn' },
    projectsLabel: { en: 'Projects', id: 'Proyek' },
    trackLabel: { en: 'Track Record', id: 'Rekam Jejak' },
    trackValId: '5 Peran',
    availabilityLabel: { en: 'Availability', id: 'Ketersediaan' },
    toneLabel: { en: 'Tone', id: 'Nuansa' },
    toneNatural: { en: 'Natural', id: 'Alami' },
    toneMonochrome: { en: 'B&W', id: 'Hitam Putih' },
  },
  disciplines: {
    eyebrow: { en: 'Disciplines', id: 'Disiplin' },
    titleLight: { en: 'Craft & ', id: 'Keahlian & ' },
    titleBold: { en: 'Capabilities', id: 'Kapabilitas' },
    items: {
      '01': {
        title: 'Desain Grafis',
        shortTag: 'Brand & Konten Visual',
        focusNote: 'Identitas brand, konten media sosial, tata letak editorial, branding acara, dan materi pemasaran.',
        deliverables: ['Identitas Brand', 'Konten Media Sosial', 'Layout Editorial', 'Branding Acara', 'Materi Pemasaran'],
      },
      '02': {
        title: 'Desain UI/UX',
        shortTag: 'Sistem & UI Produk',
        focusNote: 'Design system, alur pengguna, wireframe, desain UI visual, prototipe interaktif, dan slicing UI.',
        deliverables: ['Design System', 'Alur Pengguna', 'Wireframe', 'Desain UI Visual', 'Prototipe Interaktif', 'UI Slicing'],
      },
      '03': {
        title: 'Web Development',
        shortTag: 'Web & Produk Digital',
        focusNote: 'Website responsif, aplikasi web interaktif, dashboard kustom, dan integrasi API yang mulus.',
        deliverables: ['Website Responsif', 'Aplikasi Web Interaktif', 'Dashboard Kustom', 'Integrasi API'],
      },
    } as Record<string, { title: string; shortTag: string; focusNote: string; deliverables: string[] }>,
  },
  workShowcase: {
    eyebrow: { en: '02 / Selected Showcase', id: '02 / Karya Pilihan' },
    titleLight: { en: 'Selected ', id: 'Karya ' },
    titleBold: { en: 'Work', id: 'Pilihan' },
    rightLabel: { en: 'Featured Case Studies', id: 'Studi Kasus Unggulan' },
    viewAll: { en: 'View All Projects →', id: 'Lihat Semua Proyek →' },
  },
  experience: {
    eyebrow: { en: '03 / Architectural Chronology', id: '03 / Kronologi Karier' },
    titleLight: { en: 'Selected ', id: 'Pengalaman ' },
    titleBold: { en: 'Experience', id: 'Pilihan' },
    hint: { en: 'Click node to expand', id: 'Klik titik untuk detail' },
    expand: { en: 'Expand', id: 'Buka' },
    collapse: { en: 'Collapse', id: 'Tutup' },
  },
  highlights: {
    eyebrow: { en: '04 / Craft Manifesto', id: '04 / Prinsip Berkarya' },
    philosophyLabel: { en: 'Core Philosophy', id: 'Filosofi Inti' },
    lines: [
      { en: 'Clarity first: every pixel earns its place.', id: 'Kejelasan utama: setiap piksel memiliki tujuan.' },
      {
        en: 'Fast by default, built for real-world performance.',
        id: 'Cepat sejak awal, dibangun untuk performa nyata.',
      },
      {
        en: 'End-to-end craft, from visual concept to tested production.',
        id: 'Eksekusi menyeluruh, dari konsep visual hingga produksi teruji.',
      },
    ],
  },
} as const

export const EXPERIENCE_ID_BY_PERIOD: Record<
  string,
  { role: string; durationLabel: string; summary: string; outcome: string }
> = {
  'Nov 2025 – Aug 2026': {
    role: 'Designer & Frontend Developer',
    durationLabel: '10 Bulan',
    summary:
      'Merancang identitas media sosial serta materi kampanye digital dan cetak tingkat kementerian hingga menumbuhkan pengikut Instagram dari 9.000 menjadi 160.000 (+1.600%), sekaligus merancang alur UI/UX dan mengembangkan frontend Learning Management System (LMS) alumni pemagangan nasional.',
    outcome: 'Instagram 9K -> 160K (+1.600%) & Desain UI/UX + Web LMS Alumni',
  },
  'Aug 2024 – Aug 2025': {
    role: 'Asisten Dosen (Multimedia & Pemrograman Web)',
    durationLabel: '1 Tahun',
    summary:
      'Membimbing sesi praktikum dan menilai tugas mahasiswa meliputi produksi multimedia, alur live streaming multiplatform OBS Studio (Instagram, YouTube, Facebook), UI/UX slicing, layout responsif Bootstrap & Tailwind CSS, aplikasi CRUD Laravel, dan dasar MERN Stack.',
    outcome: 'Live Streaming OBS Multiplatform (IG/YT/FB), UI/UX Slicing, Tailwind, Laravel & MERN',
  },
  'Oct 2021 – Jul 2022': {
    role: 'Desainer Grafis',
    durationLabel: '10 Bulan',
    summary:
      'Menyusun kalender konten bulanan dan strategi visual, merancang materi pemasaran digital dan cetak untuk menjaga konsistensi katalog perumahan dan mendukung target penjualan.',
    outcome: 'Konsistensi Promosi Brand & Dukungan Kampanye Penjualan',
  },
  'Feb 2020 – Apr 2021': {
    role: 'Desainer Grafis',
    durationLabel: '1 Tahun 3 Bulan',
    summary:
      'Merumuskan kalender konten bulanan, merancang aset visual, menulis copywriting sesuai karakter brand, serta menjadwalkan publikasi rutin untuk memperkuat komunikasi digital klien.',
    outcome: 'Konsistensi Brand, Kalender Konten & Pertumbuhan Digital Klien',
  },
  'Oct 2018 – Dec 2018': {
    role: 'Desainer Grafis',
    durationLabel: '3 Bulan',
    summary:
      'Berkolaborasi dalam proyek pembuatan konten visual di Kementerian Pendidikan dan Kebudayaan RI, menghasilkan aset grafis untuk mendukung komunikasi publik.',
    outcome: 'Aset Visual Komunikasi Publik & Dukungan Konten Editorial',
  },
}

export const WORK_PAGE_COPY = {
  metaTitle: { en: 'Work | Mahesa Alghifari', id: 'Karya | Mahesa Alghifari' },
  metaDesc: {
    en: 'Curated archive of UI/UX design systems, web engineering platforms, and editorial photography projects.',
    id: 'Arsip terkurasi sistem desain UI/UX, platform rekayasa web, dan seri fotografi editorial.',
  },
  eyebrow: { en: '01 / Project Archive', id: '01 / Arsip Proyek' },
  titleLight: { en: 'Selected ', id: 'Karya & ' },
  titleBold: { en: 'Work & Case Studies', id: 'Studi Kasus Pilihan' },
  intro: {
    en: 'Curated case studies across UI/UX systems, full-stack web engineering, and visual photography series.',
    id: 'Kumpulan studi kasus lintas sistem UI/UX, pengembangan web full-stack, dan seri fotografi visual.',
  },
  countSuffix: { en: 'Projects', id: 'Proyek' },
  countSuffixPhoto: { en: 'Photos', id: 'Foto' },
  tabListAria: { en: 'Filter projects by discipline', id: 'Filter proyek berdasarkan disiplin' },
} as const

export const ABOUT_PAGE_COPY = {
  metaTitle: { en: 'About | Mahesa Alghifari', id: 'Tentang | Mahesa Alghifari' },
  eyebrow: { en: 'About Me · Curriculum Vitae', id: 'Tentang Saya · Daftar Riwayat Hidup' },
  subRole: { en: 'Designer & Web Developer', id: 'Designer & Web Developer' },
  bio: {
    en: 'A multidisciplinary, detail-oriented Designer and Developer with experience in visual communication, UI/UX design, and web development. Skilled in creating engaging visual content, developing intuitive user interfaces, and building functional digital solutions, managing end-to-end projects from concept and design to programming, API integration, and testing.',
    id: 'Designer dan Developer multidisiplin yang berorientasi pada detail dengan pengalaman di komunikasi visual, desain UI/UX, dan pengembangan web. Terampil menciptakan konten visual yang kuat, antarmuka pengguna yang intuitif, serta solusi digital fungsional secara menyeluruh dari konsep hingga integrasi API dan pengujian.',
  },
  stats: [
    { value: '15+', enLabel: 'Project', idLabel: 'Proyek' },
    { value: '4+ Yrs', enLabel: 'Experience', idLabel: 'Pengalaman', idValue: '4+ Thn' },
    { value: '5 Sectors', enLabel: 'Industry', idLabel: 'Sektor Industri', idValue: '5 Sektor' },
    { value: 'Open', enLabel: 'Availability', idLabel: 'Ketersediaan', idValue: 'Terbuka' },
  ],
  exploreWork: { en: 'Explore Work', id: 'Jelajahi Karya' },
  contactMahesa: { en: 'Contact Mahesa', id: 'Hubungi Mahesa' },
  sec1Eyebrow: { en: '01 / Academic & Leadership', id: '01 / Pendidikan & Kepemimpinan' },
  sec1TitleLight: { en: 'Education & ', id: 'Pendidikan & ' },
  sec1TitleBold: { en: 'Organization', id: 'Organisasi' },
  education: {
    degree: { en: 'Bachelor of Information Technology', id: 'Sarjana Teknologi Informasi' },
    highlights: {
      en: [
        'Outstanding Achievement Scholarship Recipient (selected 1 of 30 from 1,400+ applicants)',
        'Active participant in PKM (Student Creativity Program) research activities',
      ],
      id: [
        'Penerima Beasiswa Prestasi Unggulan (terpilih 1 dari 30 mahasiswa di antara 1.400+ pendaftar)',
        'Peserta aktif kegiatan riset Program Kreativitas Mahasiswa (PKM)',
      ],
    },
  },
  org: {
    badge: { en: 'Leadership Role', id: 'Peran Kepemimpinan' },
    organization: { en: 'Information Technology Student Association', id: 'Himpunan Mahasiswa Teknologi Informasi' },
    role: { en: 'Head of Creative Communication Division', id: 'Kepala Divisi Komunikasi Kreatif' },
    summary: {
      en: 'Developed visual content strategies to strengthen brand awareness and led the creative communication team in producing consistent, targeted social media assets across divisions.',
      id: 'Menyusun strategi konten visual untuk memperkuat kesadaran brand dan memimpin tim komunikasi kreatif dalam memproduksi aset media sosial yang konsisten di berbagai divisi.',
    },
  },
  sec2Eyebrow: { en: '02 / Professional Roles', id: '02 / Peran Profesional' },
  sec2TitleLight: { en: 'Work ', id: 'Pengalaman ' },
  sec2TitleBold: { en: 'Experience', id: 'Kerja' },
  sec2Span: { en: '2018 – 2026 Chronology', id: 'Kronologi 2018 – 2026' },
  sec3Eyebrow: { en: '03 / Client & System Delivery', id: '03 / Proyek Klien & Sistem' },
  sec3TitleLight: { en: 'Project ', id: 'Pengalaman ' },
  sec3TitleBold: { en: 'Experience', id: 'Proyek' },
  sec3Span: { en: 'End-to-End Systems', id: 'Sistem End-to-End' },
  projectExperienceId: {
    'SUN89 Birojasa': {
      mode: 'Designer & Fullstack Developer',
      summary:
        'Mengembangkan sistem layanan digital terintegrasi untuk perusahaan biro jasa dokumen kendaraan yang mencakup sistem operasional back-office internal dan platform web pelanggan.',
      points: [
        'Perencanaan & Desain Sistem: Menganalisis kebutuhan bisnis, merumuskan alur kerja, merancang UI/UX, serta menyusun dokumentasi teknis kedua platform.',
        'Pengembangan, Integrasi & Pengujian: Membangun platform web back-office dan pelanggan, menyusun panduan pengguna, mengintegrasikan API antar sistem, serta melakukan pengujian manual & debugging.',
      ],
    },
    'Eduprima & IBI Kesatuan Bogor': {
      mode: 'UI/UX Designer & Frontend Developer',
      summary:
        'Merancang alur UI/UX dan membangun antarmuka frontend sistem informasi sekolah PAUD berbasis web dalam tim kolaboratif, mencakup dashboard administrasi, manajemen data pengguna, pemantauan aktivitas akademik, dan analitik pembelajaran.',
    },
    'Bestari Property': {
      mode: 'Desainer Grafis',
      summary:
        'Menyusun kalender konten bulanan dan strategi visual, merancang materi promosi digital maupun siap cetak untuk perumahan hingga meningkatkan impresi Instagram sebesar 163,5% (9,7K) dan keterlibatan konten sebesar 190%.',
    },
    'SLB Bogor & IBI Kesatuan Bogor': {
      mode: 'UI/UX Designer',
      summary:
        'Merancang antarmuka dan alur pengguna aplikasi terapi Augmentative and Alternative Communication (AAC) berbasis web untuk membantu anak dengan Autism Spectrum Disorder (ASD) dan ADHD melalui interaksi gambar serta text-to-speech.',
    },
  } as Record<string, { mode: string; summary: string; points?: string[] }>,
  sec4Eyebrow: { en: '04 / Recognition', id: '04 / Apresiasi' },
  sec4TitleLight: { en: 'Awards & ', id: 'Penghargaan & ' },
  sec4TitleBold: { en: 'Achievements', id: 'Prestasi' },
  sec4Span: { en: 'National & Regional Competitions', id: 'Kompetisi Nasional & Regional' },
  awardsId: {
    'UI/UX Design Competition · Smart IT Fest 2024': {
      rank: 'Juara 3',
      title: 'Kompetisi Desain UI/UX · Smart IT Fest 2024',
      summary:
        'Merumuskan konsep dan merancang UI/UX aplikasi mobile Smart Farm berpusat pada pengguna agar petani dapat memantau dan mengelola lahan pertanian secara real-time.',
    },
    'Web Design Competition · CROWD IT Competition 2023': {
      rank: 'Finalis 5 Besar',
      title: 'Kompetisi Desain Web · CROWD IT Competition 2023',
      summary:
        'Merancang antarmuka UI/UX untuk platform web pemantauan kesehatan dan aktivitas fisik interaktif Fit Lifestyle.',
    },
  } as Record<string, { rank: string; title: string; summary: string }>,
  sec5Eyebrow: { en: '05 / Credentials', id: '05 / Kredensial' },
  sec5TitleLight: { en: 'Certifications & ', id: 'Sertifikasi & ' },
  sec5TitleBold: { en: 'Training', id: 'Pelatihan' },
  sec5Hint: { en: 'Click certificate to inspect', id: 'Klik sertifikat untuk memperbesar' },
  previewBadge: { en: 'Preview ↗', id: 'Pratinjau ↗' },
  closeBtn: { en: 'Close', id: 'Tutup' },
  closeModalAria: { en: 'Close certificate preview', id: 'Tutup pratinjau sertifikat' },
  closingPrompt: {
    en: 'Ready to explore case studies or discuss a role or project?',
    id: 'Siap menelusuri studi kasus atau berdiskusi mengenai peran dan proyek?',
  },
  viewWork: { en: 'View Work', id: 'Lihat Karya' },
} as const

export const SERVICE_PAGE_COPY = {
  metaTitle: { en: 'Services | Mahesa Alghifari', id: 'Layanan | Mahesa Alghifari' },
  metaDesc: {
    en: 'Capabilities across Graphic Design, UI/UX Design, and Web Development.',
    id: 'Kapabilitas layanan meliputi Desain Grafis, Desain UI/UX, dan Web Development.',
  },
  eyebrow: { en: 'Services · Capabilities', id: 'Layanan · Kapabilitas' },
  h1Light: { en: 'End-to-End Craft Across ', id: 'Eksekusi Menyeluruh untuk ' },
  h1Bold: { en: 'Design & Web Development.', id: 'Desain & Web Development.' },
  intro: {
    en: 'From visual brand identity and scalable UI/UX systems to responsive web development, interactive web apps, and seamless API integration.',
    id: 'Dari identitas visual brand dan sistem UI/UX yang terstruktur hingga pengembangan web responsif, aplikasi web interaktif, dan integrasi API yang mulus.',
  },
  statsLabels: {
    'Core Service': { en: 'Core Service', id: 'Layanan Inti', value: 'Disiplin' },
    'Production Stack': { en: 'Production Stack', id: 'Stack Produksi', value: 'Alat' },
    'Delivery Workflow': { en: 'Delivery Workflow', id: 'Alur Kerja', value: '4 Tahap' },
    'Concept to Launch': { en: 'Concept to Launch', id: 'Konsep ke Rilis', value: 'End-to-End' },
  } as Record<string, { en: string; id: string; value: string }>,
  browseWork: { en: 'Browse Work', id: 'Lihat Karya' },
  startInquiry: { en: 'Start Inquiry', id: 'Ajukan Proyek' },
  sec1Eyebrow: { en: '01 / Service Disciplines', id: '01 / Disiplin Layanan' },
  sec1TitleLight: { en: 'Core ', id: 'Kapabilitas ' },
  sec1TitleBold: { en: 'Capabilities', id: 'Utama' },
  sec1Span: { en: 'Graphic Design · UI/UX · Web', id: 'Desain Grafis · UI/UX · Web' },
  exploreCases: { en: 'Explore Case Studies →', id: 'Lihat Studi Kasus →' },
  sec2Eyebrow: { en: '02 / Delivery Process', id: '02 / Proses Pengerjaan' },
  sec2TitleLight: { en: 'End-to-End ', id: 'Alur Kerja ' },
  sec2TitleBold: { en: 'Workflow', id: 'End-to-End' },
  sec2Span: { en: 'Concept → Testing & Launch', id: 'Konsep → Uji & Rilis' },
  phasesId: [
    {
      phaseLabel: 'Tahap 01',
      badge: 'Riset & Strategi',
      title: 'Konsep',
      summary: 'Eksplorasi kebutuhan, perumusan masalah, arsitektur konten & penentuan tujuan produk.',
    },
    {
      phaseLabel: 'Tahap 02',
      badge: 'Sistem & Prototipe',
      title: 'Desain',
      summary: 'Wireframe, sistem UI/UX editorial, design token & prototipe interaktif.',
    },
    {
      phaseLabel: 'Tahap 03',
      badge: 'Bangun & Integrasi',
      title: 'Pengembangan',
      summary: 'Website responsif, aplikasi web interaktif, dashboard kustom & integrasi API mulus.',
    },
    {
      phaseLabel: 'Tahap 04',
      badge: 'QA & Produksi',
      title: 'Pengujian & Rilis',
      summary: 'Pengujian lintas perangkat, penyetelan performa, optimasi SEO & rilis produksi.',
    },
  ],
  sec3Eyebrow: { en: '03 / Ecosystem & Stack', id: '03 / Ekosistem & Stack' },
  sec3TitleLight: { en: 'Production ', id: 'Stack & ' },
  sec3TitleBold: { en: 'Stack & Tools', id: 'Alat Produksi' },
  sec3Desc: {
    en: 'Calibrated design tools, full-stack web frameworks, databases, and developer workflow tools powering every deliverable.',
    id: 'Perangkat desain, framework web full-stack, basis data, dan alat alur kerja pengembang yang menopang setiap proyek.',
  },
  toolsSuffix: { en: 'Tools', id: 'Alat' },
  closingPrompt: {
    en: "Have a product or brand system in mind? Let's map the scope together.",
    id: 'Punya ide produk atau sistem brand? Mari petakan kebutuhannya bersama.',
  },
  startProjectInquiry: { en: 'Start Project Inquiry', id: 'Mulai Diskusi Proyek' },
} as const

export const CONTACT_PAGE_COPY = {
  metaTitle: { en: "Let's Talk | Mahesa Alghifari", id: 'Hubungi | Mahesa Alghifari' },
  metaDesc: {
    en: 'Connect directly with Mahesa Alghifari via WhatsApp, Email, or LinkedIn for design and web development.',
    id: 'Hubungi langsung Mahesa Alghifari melalui WhatsApp, Email, atau LinkedIn untuk kebutuhan desain dan pengembangan web.',
  },
  eyebrow: { en: "Let's Talk · Direct Collaboration", id: 'Mari Diskusi · Kolaborasi Langsung' },
  h1Light: { en: "Let's build something ", id: 'Mari bangun sesuatu yang ' },
  h1Bold: { en: 'sharp, functional & lasting.', id: 'tajam, fungsional & berdampak.' },
  intro: {
    en: 'Direct communication with no forms or middlemen. Reach out straight via WhatsApp, Email, or LinkedIn for projects, product roles, or collaborations.',
    id: 'Komunikasi langsung tanpa formulir panjang atau perantara. Hubungi via WhatsApp, Email, atau LinkedIn untuk diskusi proyek, peluang kerja, atau kolaborasi.',
  },
  readyLabel: { en: 'Remote & On-Site Ready', id: 'Siap Remote & On-Site' },
  waEyebrow: { en: '01 / Instant Messaging', id: '01 / Pesan Instan' },
  waDesc: {
    en: 'Fastest response for quick project discussions, scheduling intro calls, and day-to-day coordination.',
    id: 'Respons tercepat untuk diskusi proyek awal, penjadwalan panggilan singkat, dan koordinasi harian.',
  },
  waBtn: { en: 'Chat on WhatsApp', id: 'Chat WhatsApp' },
  emailEyebrow: { en: '02 / Direct Mail', id: '02 / Surat Elektronik' },
  emailDesc: {
    en: 'Best for sending design or web engineering briefs, collaboration proposals, and recruitment inquiries.',
    id: 'Ideal untuk mengirim ringkasan proyek desain atau pengembangan web, proposal kolaborasi, dan rekrutmen.',
  },
  sendEmail: { en: 'Send Email', id: 'Kirim Email' },
  copy: { en: 'Copy', id: 'Salin' },
  copied: { en: 'Copied!', id: 'Tersalin!' },
  liEyebrow: { en: '03 / Professional Network', id: '03 / Jejaring Profesional' },
  liDesc: {
    en: 'Open for full-time Designer & Web Developer roles, contract engagements, and professional networking.',
    id: 'Terbuka untuk posisi penuh waktu Designer & Web Developer, proyek kontrak, dan jejaring profesional.',
  },
  connectLi: { en: 'Connect on LinkedIn', id: 'Terhubung di LinkedIn' },
  preferExploring: { en: 'Prefer exploring first?', id: 'Ingin melihat karya terlebih dahulu?' },
  browseWork: { en: 'Browse Work', id: 'Lihat Karya' },
  services: { en: 'Services', id: 'Layanan' },
} as const

export const CASE_STUDY_COPY = {
  backToWork: { en: 'Back to Work', id: 'Kembali ke Karya' },
  conceptShowcase: { en: 'Concept Showcase', id: 'Studi Konsep' },
  visitLiveSite: { en: 'Visit Live Site', id: 'Kunjungi Situs Live' },
  viewRepository: { en: 'View Repository', id: 'Lihat Repositori' },
  info: {
    client: { en: 'Client', id: 'Klien' },
    industry: { en: 'Industry', id: 'Industri' },
    services: { en: 'Services', id: 'Layanan' },
    timeline: { en: 'Timeline', id: 'Linimasa' },
  },
  overviewTag: { en: '01 / OVERVIEW', id: '01 / RINGKASAN' },
  overviewFallbackTitle: {
    en: 'Focused execution from visual system to launch.',
    id: 'Eksekusi terfokus dari sistem visual hingga peluncuran.',
  },
  clickToEnlarge: { en: 'Click to Enlarge', id: 'Klik untuk Perbesar' },
  toolsPlatforms: { en: 'Tools & Platforms', id: 'Alat & Platform' },
  techStack: { en: 'Tech Stack', id: 'Tech Stack' },
  coreToolsSuffix: { en: 'Core Tools', id: 'Alat Utama' },
  designSystem: {
    eyebrow: { en: 'DESIGN SYSTEM & STYLE GUIDE', id: 'SISTEM DESAIN & PANDUAN GAYA' },
    title: { en: 'Color tokens & primary typography.', id: 'Token warna & tipografi utama.' },
    desc: {
      en: 'Core color tokens and a single primary typeface calibrated for clarity across light and dark product interfaces.',
      id: 'Token warna inti dan satu jenis huruf utama yang dikalibrasi untuk keterbacaan di antarmuka terang maupun gelap.',
    },
    fontSizeScaleLabel: { en: 'Type Scale', id: 'Skala Ukuran' },
    weightSpecimenLabel: { en: 'Weight Specimen', id: 'Spektrum Ketebalan' },
  },
  process: {
    eyebrow: { en: '02 / PROCESS', id: '02 / PROSES' },
    marketingTitle: { en: 'How campaigns scale clearly.', id: 'Cara kampanye bertumbuh terukur.' },
    defaultTitle: { en: 'From idea to live launch.', id: 'Dari ide hingga rilis produksi.' },
    marketingDesc: {
      en: 'Each stage connects audience strategy, matched creatives, and clear monthly reporting.',
      id: 'Setiap tahap menghubungkan strategi audiens, materi kreatif, dan pelaporan bulanan yang jernih.',
    },
    defaultDesc: {
      en: 'Structured milestones keep design, development, QA, and team handover completely transparent.',
      id: 'Tahapan terstruktur menjaga proses desain, pengembangan, QA, dan serah terima tetap transparan.',
    },
  },
  outcomes: {
    eyebrow: { en: 'MEASURED IMPACT', id: 'DAMPAK TERUKUR' },
    marketingTitle: { en: 'Campaign & Growth Impact', id: 'Dampak Kampanye & Pertumbuhan' },
    defaultTitle: { en: 'Key Outcomes', id: 'Dampak Utama' },
    sampleBadge: { en: 'Sample Benchmark', id: 'Tolok Ukur Konsep' },
    verifiedBadge: { en: 'Verified Outcomes', id: 'Hasil Terverifikasi' },
    fictionalNote: {
      en: 'Concept showcase benchmarks illustrate expected impact targets; no historical client revenue is claimed.',
      id: 'Angka benchmark studi konsep menggambarkan target dampak yang diharapkan, bukan klaim pendapatan klien.',
    },
  },
  gallery: {
    eyebrowMarketing: { en: 'CREATIVES & FUNNELS', id: 'KREATIF & FUNNEL' },
    eyebrowDefault: { en: 'VISUAL WALKTHROUGH', id: 'PRATINJAU VISUAL' },
    titleMarketing: {
      en: 'Campaign assets & conversion touchpoints.',
      id: 'Aset kampanye & titik sentuh konversi.',
    },
    titleDefault: { en: 'Interface & key product screens.', id: 'Antarmuka & layar produk utama.' },
  },
  related: {
    eyebrow: { en: 'NEXT IN PORTFOLIO', id: 'LAINNYA DI PORTOFOLIO' },
    title: { en: 'Continue Exploring', id: 'Jelajahi Lainnya' },
    browseAll: { en: 'Browse All Work', id: 'Lihat Semua Karya' },
  },
  ctaTitle: { en: 'Ready to build something measurable?', id: 'Siap membangun produk yang terukur?' },
  lightbox: {
    previous: { en: 'Previous', id: 'Sebelumnya' },
    next: { en: 'Next', id: 'Berikutnya' },
    close: { en: 'Close', id: 'Tutup' },
  },
} as const

export const NOT_FOUND_COPY = {
  metaTitle: { en: 'Page Not Found | Mahesa Alghifari', id: 'Halaman Tidak Ditemukan | Mahesa Alghifari' },
  eyebrow: { en: '404 · Not Found', id: '404 · Tidak Ditemukan' },
  h1Light: { en: 'That page ', id: 'Halaman tersebut ' },
  h1Bold: { en: "isn't here.", id: 'tidak ditemukan.' },
  desc: {
    en: 'The route you requested could not be found. Return to the main portfolio to browse selected projects.',
    id: 'Rute yang Anda minta tidak ditemukan. Kembali ke portofolio utama untuk menelusuri karya pilihan.',
  },
  backBtn: { en: 'Back to Work', id: 'Kembali ke Beranda' },
} as const

export function tPair(lang: SiteLanguage, pair: LocalizedPair): string {
  return pickLang(lang, pair)
}
