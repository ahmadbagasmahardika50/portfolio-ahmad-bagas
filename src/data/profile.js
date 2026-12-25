const PERTAMINA_MAP_DIAGRAM = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#F3F2EE"/>
      <rect x="40" y="40" width="720" height="420" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="40" y="40" width="720" height="52" rx="10" fill="#0F172A"/>
      <rect x="40" y="76" width="720" height="16" fill="#0F172A"/>
      <text x="72" y="73" font-family="monospace" font-size="16" font-weight="600" fill="#FFFFFF">OPERATIONAL WORKFLOW // PERTAMINA MAP (LPG 3 KG)</text>
      <g font-family="system-ui, sans-serif">
        <rect x="72" y="138" width="190" height="130" rx="8" fill="#FAF9F6" stroke="#0F766E" stroke-width="2"/>
        <text x="90" y="170" font-family="monospace" font-size="12" fill="#0F766E" font-weight="700">STEP 01</text>
        <text x="90" y="200" font-size="17" fill="#0F172A" font-weight="700">Verifikasi NIK</text>
        <text x="90" y="226" font-size="13" fill="#475569">Validasi identitas</text>
        <text x="90" y="246" font-size="13" fill="#475569">KTP pelanggan</text>
        <line x1="262" y1="203" x2="305" y2="203" stroke="#0F766E" stroke-width="2"/>
        <polygon points="305,197 317,203 305,209" fill="#0F766E"/>
        <rect x="317" y="138" width="190" height="130" rx="8" fill="#FAF9F6" stroke="#0F766E" stroke-width="2"/>
        <text x="335" y="170" font-family="monospace" font-size="12" fill="#0F766E" font-weight="700">STEP 02</text>
        <text x="335" y="200" font-size="17" fill="#0F172A" font-weight="700">Input Transaksi</text>
        <text x="335" y="226" font-size="13" fill="#475569">Pencatatan kuota</text>
        <text x="335" y="246" font-size="13" fill="#475569">di Merchant Apps</text>
        <line x1="507" y1="203" x2="550" y2="203" stroke="#0F766E" stroke-width="2"/>
        <polygon points="550,197 562,203 550,209" fill="#0F766E"/>
        <rect x="562" y="138" width="166" height="130" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
        <text x="580" y="170" font-family="monospace" font-size="12" fill="#0F766E" font-weight="700">STEP 03</text>
        <text x="580" y="200" font-size="17" fill="#0F172A" font-weight="700">Audit Stok</text>
        <text x="580" y="226" font-size="13" fill="#475569">Log harian &amp;</text>
        <text x="580" y="246" font-size="13" fill="#475569">rekonsiliasi</text>
      </g>
      <rect x="72" y="312" width="656" height="106" rx="8" fill="#FAF9F6" stroke="#E2E0D8" stroke-width="1.5"/>
      <text x="96" y="348" font-family="monospace" font-size="13" fill="#0F766E" font-weight="700">PANGKALAN LPG 3 KG BERSUBSIDI TRIMO SH · PONOROGO</text>
      <text x="96" y="378" font-family="system-ui, sans-serif" font-size="15" fill="#334155">Periode aktif: Jul 2026 – Sekarang · Fokus pada akurasi data dan kepatuhan regulasi subsidi.</text>
      <text x="96" y="401" font-family="monospace" font-size="12" fill="#64748B">Aktifkan "Mode Ganti Foto Lokal" untuk memasang foto dokumentasi asli.</text>
    </svg>`,
)}`;

export const PROFILE = {
  name: 'Ahmad Bagas Mahardika',
  initials: 'AB',
  headline:
    'D3 Informatics Engineering Student at UNS | AWS, Red Hat & Cisco Certified | Cloud, IoT & Web Development',
  summary:
    'Mahasiswa D3 Teknik Informatika Universitas Sebelas Maret (UNS) dengan fokus pada Cloud Computing, Internet of Things (IoT), Database Design, Administrasi Sistem Linux, dan Pengembangan Web. Tersertifikasi industri dari AWS Academy, Red Hat, Oracle, dan Cisco Networking Academy, serta teruji dalam ketelitian verifikasi data operasional, manajemen logistik acara IT, dan kewirausahaan.',
  email: 'ahmadbagasmahardika50@gmail.com',
  campusEmail: 'ahmadbagasmahardika@student.uns.ac.id',
  phone: '+62 812-1612-2626',
  phoneHref: 'tel:+6281216122626',
  location: 'Ponorogo & Surakarta, ID',
  linkedin: 'https://www.linkedin.com/in/ahmad-bagas-mahardika-010b19357/',
  github: 'https://github.com/ahmadbagasmahardika50',
  cvUrl: '/assets/cv-ahmad-bagas-mahardika.pdf',
};

export const GITHUB_PROJECTS = [
  {
    id: 'kidocode-ai-umum',
    name: 'KidoCode AI',
    repoName: 'kidocode-ai-umum',
    type: 'live',
    badge: 'Live · Vercel',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    summary:
      'Platform belajar logika coding untuk anak SD dengan kuis 10 soal, 6 misi robot kucing berbasis blok, progres akun & lencana, serta asisten AI KidoBot (dibuat untuk M-ONE Telkomsel Coding Competition, Kategori Umum).',
    demoUrl: 'https://kidocode-ai-umum.vercel.app',
    demoLabel: 'Buka Web',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/kidocode-ai-umum',
    updated: 'Okt 2026',
  },
  {
    id: 'skd-event-sv-fullstack',
    name: 'SKD SV Event Fullstack',
    repoName: 'skd-event-sv-fullstack',
    type: 'live',
    badge: 'Live · Vercel',
    stack: ['Vue 3', 'Vite', 'Laravel 13 API', 'SQLite'],
    summary:
      'Portal event dan ticketing Sekolah Vokasi UNS fullstack (frontend Vue 3 + backend Laravel 13 Sanctum REST API) mencakup akun, sesi, pendaftaran tiket, presensi, dan panel admin.',
    demoUrl: 'https://skd-event-sv-fullstack.vercel.app',
    demoLabel: 'Buka Web',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/skd-event-sv-fullstack',
    updated: 'Des 2026',
  },
  {
    id: 'sv-event-fullstack',
    name: 'SV Event Fullstack',
    repoName: 'sv-event-fullstack',
    type: 'live',
    badge: 'Live · Vercel',
    stack: ['Vue 3', 'Bootstrap 5', 'Laravel API', 'Sanctum'],
    summary:
      'Versi terpadu aplikasi manajemen event kampus SV UNS dengan autentikasi API, manajemen peserta/panitia, serta skrip runner dev terintegrasi.',
    demoUrl: 'https://sv-event-fullstack.vercel.app',
    demoLabel: 'Buka Web',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/sv-event-fullstack',
    updated: 'Des 2026',
  },
  {
    id: 'iot-ruang-hemat-energi',
    name: 'IoT Ruang Kelas Hemat Energi',
    repoName: 'iot-ruang-hemat-energi',
    type: 'iot-python',
    badge: 'Simulasi · Wokwi',
    stack: ['ESP32', 'C++', 'MQTT', 'Node-RED'],
    summary:
      'Prototipe monitoring dan otomasi hemat energi Ruang C202 memakai sensor PIR, LDR, DHT22, kontrol lampu PWM adaptif, histeresis AC, broker MQTT HiveMQ, serta dashboard Node-RED.',
    demoUrl: 'https://wokwi.com/projects/481026545747456001',
    demoLabel: 'Buka Simulasi',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/iot-ruang-hemat-energi',
    updated: 'Nov 2026',
  },
  {
    id: 'ocr-ktp-excel-bagas',
    name: 'Scan KTP → Excel (Web App)',
    repoName: 'OCR-KTP-EXCEL-BAGAS',
    type: 'live',
    badge: 'Live · GitHub Pages',
    stack: ['HTML', 'Client-side OCR', 'Excel Export'],
    summary:
      'Aplikasi web pemindai foto KTP Indonesia ke file Excel yang berjalan langsung di browser tanpa unggah data ke server, menjaga privasi dokumen sensitif.',
    demoUrl: 'https://ahmadbagasmahardika50.github.io/OCR-KTP-EXCEL-BAGAS/',
    demoLabel: 'Buka Web',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/OCR-KTP-EXCEL-BAGAS',
    updated: 'Agt 2026',
  },
  {
    id: 'karya-aksesibilitas',
    name: 'KARYA — Ruang Aksesibilitas',
    repoName: 'KARYA-KESEMPATAN-AKSI-RUANG-YANG-AKSEBILITAS-',
    type: 'live',
    badge: 'Live · GitHub Pages',
    stack: ['HTML', 'Web Accessibility', 'Inclusive UI'],
    summary:
      'Platform web yang mempromosikan inklusivitas, kesempatan kerja, dan aksesibilitas ruang digital bagi penyandang disabilitas.',
    demoUrl:
      'https://ahmadbagasmahardika50.github.io/KARYA-KESEMPATAN-AKSI-RUANG-YANG-AKSEBILITAS-/',
    demoLabel: 'Buka Web',
    repoUrl:
      'https://github.com/ahmadbagasmahardika50/KARYA-KESEMPATAN-AKSI-RUANG-YANG-AKSEBILITAS-',
    updated: 'Jun 2026',
  },
  {
    id: 'python-ocr-scan-ktp',
    name: 'Python OCR Scan KTP',
    repoName: 'PYTHON-OCR-SCAN-KTP',
    type: 'iot-python',
    badge: 'Repository · Python',
    stack: ['Python', 'OCR', 'Automation'],
    summary:
      'Skrip Python untuk mengekstrak data teks dari gambar KTP Indonesia secara otomatis guna mempercepat input dan verifikasi data operasional.',
    demoUrl: '',
    demoLabel: '',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/PYTHON-OCR-SCAN-KTP',
    updated: 'Agt 2026',
  },
  {
    id: 'sv-event-uns',
    name: 'SV Event UNS Frontend',
    repoName: 'sv-event-uns',
    type: 'iot-python',
    badge: 'Repository · Vue 3',
    stack: ['Vue 3', 'Bootstrap 5', 'Frontend'],
    summary:
      'Frontend portal event dan ticketing Sekolah Vokasi UNS sebelum integrasi backend Laravel.',
    demoUrl: '',
    demoLabel: '',
    repoUrl: 'https://github.com/ahmadbagasmahardika50/sv-event-uns',
    updated: 'Des 2026',
  },
];

export const PROJECTS = [
  {
    id: 'vr-eeg',
    category: 'Riset & AI',
    year: '2026',
    title: 'Riset Kenyamanan Kelas VR Multi-User Berbasis EEG',
    summary:
      'Partisipasi riset analisis kenyamanan pengguna dalam kelas Virtual Reality multi-user berbasis sinyal EEG dengan pendekatan deep learning.',
    problem:
      'Menilai kenyamanan kognitif dan ergonomi pengalaman belajar Virtual Reality multi-user membutuhkan data objektif, bukan sekadar kuesioner subjektif.',
    solution:
      'Mengikuti protokol pengujian eksperimental di Laboratorium TEFA Sekolah Vokasi UNS dengan perekaman sinyal EEG selama sesi kelas VR multi-user (31 Juli – 6 Agustus 2026).',
    tags: ['VR Research', 'EEG Signal', 'Deep Learning', 'TEFA UNS'],
    image: '/assets/gallery-vr-eeg.webp',
    alt: 'Sertifikat Partisipasi Penelitian VR EEG dan Deep Learning di Laboratorium TEFA UNS',
  },
  {
    id: 'dac-2026',
    category: 'Data & Visualisasi',
    year: '2026',
    title: 'Dashboard Analytics Competition 2026',
    summary:
      'Kompetisi perancangan dashboard visualisasi edukatif yang inklusif, adaptif, dan solutif untuk topik pengembangan SDM.',
    problem:
      'Data mentah pendidikan dan demografi sering sulit dibaca oleh pengambil keputusan maupun masyarakat umum tanpa struktur visual yang tepat.',
    solution:
      'Berpartisipasi menyusun alur analisis dan perancangan dashboard pada kompetisi tingkat nasional yang diselenggarakan Telkom University Purwokerto (HMSD & Pojok Statistik).',
    tags: ['Data Analytics', 'Dashboard', 'Visualization', 'BPS Data'],
    image: '/assets/gallery-dac-2026.webp',
    alt: 'Sertifikat Peserta Dashboard Analytics Competition 2026 Telkom University Purwokerto',
  },
  {
    id: 'mone-2026',
    category: 'Software Engineering',
    year: '2026',
    title: 'M-ONE Telkomsel Coding Competition 2026 (KidoCode AI)',
    summary:
      'Kompetisi pemrograman kategori umum (M-ONE Solution & Telkomsel) dengan karya KidoCode AI — platform belajar logika coding untuk anak SD berbasis Next.js & Gemini API.',
    problem:
      'Menyelesaikan tantangan pemrograman dan menghadirkan media belajar coding yang ramah anak dalam batas waktu kompetisi.',
    solution:
      'Membangun KidoCode AI (kuis 10 soal, 6 misi robot kucing, lencana progres, dan asisten AI KidoBot) yang di-deploy live di Vercel.',
    tags: ['Next.js', 'TypeScript', 'Gemini API', 'Vercel'],
    image: '/assets/gallery-mone-2026.webp',
    alt: 'Sertifikat Peserta M-ONE Telkomsel Coding Competition 2026',
    link: {
      label: 'Buka KidoCode AI (Live)',
      url: 'https://kidocode-ai-umum.vercel.app',
    },
  },
  {
    id: 'pertamina-map',
    category: 'Operasional & Data',
    year: '2026',
    title: 'Sistem Operasional MAP Pertamina LPG 3 Kg',
    summary:
      'Pengelolaan entri, validasi identitas (NIK/KTP), pencatatan transaksi harian, dan audit stok subsidi LPG 3 Kg.',
    problem:
      'Distribusi subsidi LPG 3 Kg menuntut pencatatan identitas penerima yang presisi dan rekonsiliasi stok harian tanpa selisih.',
    solution:
      'Mengoperasikan aplikasi Merchant Apps (MAP) Pertamina secara disiplin, memvalidasi data konsumen di lapangan, serta menjaga arsip transaksi patuh regulasi.',
    tags: ['Data Verification', 'Pertamina MAP', 'Audit Stok', 'Compliance'],
    image: PERTAMINA_MAP_DIAGRAM,
    alt: 'Diagram alur kerja operasional MAP Pertamina LPG 3 Kg',
  },
  {
    id: 'cloud-linux',
    category: 'Cloud & SysAdmin',
    year: '2025–2026',
    title: 'Cloud, Linux & Database Lab (AWS, Red Hat, Oracle)',
    summary:
      'Rangkaian sertifikasi dan praktik terstruktur pada AWS Cloud Foundations, Red Hat RH124, Oracle Database Design, dan Cisco IoT.',
    problem:
      'Membangun fondasi infrastruktur TI modern membutuhkan pemahaman lintas lapisan: cloud, sistem operasi Linux, basis data relasional, dan jaringan/IoT.',
    solution:
      'Menyelesaikan 12 kredensial teknis termasuk 20 jam lab AWS Academy, 40 jam Red Hat System Administration I (RH124), Database Design Oracle, serta rangkaian Cisco NetAcad.',
    tags: ['AWS Cloud', 'Red Hat RH124', 'Oracle DB', 'Cisco IoT'],
    image: '/assets/gallery-aws-cloud.webp',
    alt: 'Sertifikat AWS Academy Graduate Cloud Foundations Training Badge',
    link: {
      label: 'Verifikasi di Credly',
      url: 'https://www.credly.com/go/OCRTq7nF',
    },
  },
  {
    id: 'smart-it-fest',
    category: 'Kepanitiaan IT',
    year: '2026',
    title: 'Logistik & Infrastruktur Smart IT Festival 2026 & PKKMB',
    summary:
      'Koordinasi peralatan teknis, kesiapan panggung, dan infrastruktur acara berskala universitas di Balai Kota Surakarta & UNS.',
    problem:
      'Acara seminar nasional dan orientasi mahasiswa baru membutuhkan manajemen logistik ketat agar seluruh perangkat teknis berjalan tepat waktu.',
    solution:
      'Menjadi panitia Smart IT Festival 2026 (19–20 September 2026) serta Koordinator Perlengkapan PKKMB D4 TI & AI UNS 2026 (13 Agustus 2026).',
    tags: ['Event Logistics', 'Infrastructure', 'Leadership', 'SV UNS'],
    image: '/assets/gallery-smart-it-fest.webp',
    alt: 'Sertifikat Panitia Smart IT Festival 2026 D3 Teknik Informatika SV UNS',
  },
];

export const EXPERIENCES = [
  {
    role: 'MAP System Operator (Pertamina Merchant Apps)',
    company: 'Pangkalan LPG 3 Kg Bersubsidi TRIMO SH',
    location: 'Ponorogo, Jawa Timur',
    period: 'Jul 2026 – Saat ini',
    track: 'ops',
    trackLabel: 'Operasional',
    bullets: [
      'Mengelola entri data, validasi, dan verifikasi identitas (NIK/KTP) pelanggan melalui Pertamina Merchant Apps (MAP) untuk distribusi LPG 3 kg tepat sasaran.',
      'Memelihara catatan transaksi harian serta mengaudit alokasi stok agar patuh terhadap regulasi dan pencatatan tetap akurat.',
    ],
  },
  {
    role: 'Committee Member – Logistics & Infrastructure',
    company: 'Smart IT Festival 2026 (D3 TI SV UNS)',
    location: 'Surakarta, Jawa Tengah',
    period: 'Sep 2026',
    track: 'tech',
    trackLabel: 'Tech & Kepanitiaan',
    bullets: [
      'Mengelola alokasi perangkat teknis, penataan panggung, dan kesiapan infrastruktur venue pada Seminar Nasional Smart IT Festival 2026 di Balai Kota Surakarta (19–20 September 2026).',
    ],
  },
  {
    role: 'Equipment Coordinator – PKKMB D4 TI & AI',
    company: 'E-Mailkomp SV UNS',
    location: 'Surakarta, Jawa Tengah',
    period: 'Agt 2026',
    track: 'tech',
    trackLabel: 'Tech & Kepanitiaan',
    bullets: [
      'Mengoordinasikan logistik perlengkapan dan kesiapan operasional untuk kegiatan PKKMB D4 Teknologi Informasi dan Kecerdasan Artifisial UNS 2026 (13 Agustus 2026).',
    ],
  },
  {
    role: 'Barista',
    company: 'LOOPER CAFE (RSUD Dr. Harjono)',
    location: 'Ponorogo, Jawa Timur',
    period: 'Des 2025 – Feb 2026',
    track: 'ops',
    trackLabel: 'Operasional',
    bullets: [
      'Melakukan ekstraksi espresso dan kalibrasi grinder secara presisi untuk menjaga konsistensi kualitas minuman.',
      'Mengelola inventaris bahan baku serta kebersihan area kerja agar alur operasional harian berjalan lancar.',
    ],
  },
  {
    role: 'Cashier',
    company: 'HARJONO MART (RSUD Dr. Harjono)',
    location: 'Ponorogo, Jawa Timur',
    period: 'Des 2025 – Feb 2026',
    track: 'ops',
    trackLabel: 'Operasional',
    bullets: [
      'Memproses transaksi pembayaran pelanggan secara akurat dan efisien menggunakan sistem Point of Sale (POS).',
      'Memantau ketersediaan produk dan menangani pengisian ulang stok secara berkala.',
    ],
  },
  {
    role: 'Staff, HR (Personalia) Division – Jejak Juang Magangers',
    company: 'E-Mailkomp SV UNS',
    location: 'Surakarta, Jawa Tengah',
    period: 'Okt 2025 – Nov 2025',
    track: 'tech',
    trackLabel: 'Tech & Kepanitiaan',
    bullets: [
      'Mendukung koordinasi anggota dan operasional program magang organisasi selama "Jejak Juang Magangers E-Mailkomp" (25 Oktober – 8 November 2025).',
    ],
  },
  {
    role: 'Founder & Pastry Chef',
    company: 'Pastry BagasAice',
    location: 'Ponorogo, Jawa Timur',
    period: 'Jan 2024 – Feb 2025',
    track: 'ops',
    trackLabel: 'Wirausaha',
    bullets: [
      'Menjalankan produksi menyeluruh, kontrol kualitas, serta pemasaran penjualan untuk produk kue kustom dan pastry.',
      'Mengelola anggaran bahan baku guna mengoptimalkan profitabilitas dan efisiensi operasional.',
    ],
  },
];

export const FEATURED_CERTS = [
  {
    issuer: 'Amazon Web Services',
    name: 'AWS Academy Graduate - Cloud Foundations - Training Badge',
    date: 'Jun 2026',
    image: '/assets/gallery-aws-cloud.webp',
    alt: 'Sertifikat AWS Academy Cloud Foundations',
    url: 'https://www.credly.com/go/OCRTq7nF',
  },
  {
    issuer: 'Red Hat',
    name: 'Red Hat System Administration I (RH124 - RHA) - Ver. 9.3',
    date: 'Nov 2025',
    image: '/assets/gallery-redhat-rh124.webp',
    alt: 'Sertifikat Red Hat System Administration I RH124',
    url: 'https://www.credly.com/badges/636425bd-da03-4a96-8973-1658bc914b17',
  },
  {
    issuer: 'Oracle Academy',
    name: 'Database Design – English (Award of Completion)',
    date: 'Jul 2026',
    image: '/assets/cert-oracle-db.webp',
    alt: 'Sertifikat Oracle Academy Database Design',
    url: '',
  },
  {
    issuer: 'Cisco Networking Academy',
    name: 'Industrial IoT and Control Systems in Energy',
    date: 'Nov 2026',
    image: '/assets/cert-cisco-iiot.webp',
    alt: 'Sertifikat Cisco Industrial IoT and Control Systems in Energy',
    url: '',
  },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    name: 'AWS Academy Graduate - Cloud Foundations - Training Badge',
    issuer: 'Amazon Web Services (AWS)',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Jun 2026',
    credId: '',
    url: 'https://www.credly.com/go/OCRTq7nF',
  },
  {
    id: 2,
    name: 'Database Design – English (Award of Completion)',
    issuer: 'Oracle Academy (Oracle)',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Jul 2026',
    credId: '',
    url: '',
  },
  {
    id: 3,
    name: 'Red Hat System Administration I (RH124 - RHA) - Ver. 9.3',
    issuer: 'Red Hat',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Nov 2025',
    credId: '',
    url: 'https://www.credly.com/badges/636425bd-da03-4a96-8973-1658bc914b17',
  },
  {
    id: 4,
    name: 'Industrial IoT and Control Systems in Energy',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Nov 2026',
    credId: 'a1ede741-af26-42d5-b1be-85332bc58165',
    url: '',
  },
  {
    id: 5,
    name: 'Industrial IoT and Control Systems in Manufacturing',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Okt 2026',
    credId: '59cf8aef-8183-4d56-b788-9b1bee277276',
    url: '',
  },
  {
    id: 6,
    name: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Sep 2026',
    credId: 'f294870f-c538-452e-a80c-25a11cbf29c1',
    url: '',
  },
  {
    id: 7,
    name: 'IT Essentials',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Des 2025',
    credId: '',
    url: '',
  },
  {
    id: 8,
    name: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Des 2025',
    credId: '',
    url: '',
  },
  {
    id: 9,
    name: 'Computer Hardware Basics',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Okt 2025',
    credId: '',
    url: '',
  },
  {
    id: 10,
    name: 'Operating Systems Basics',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Okt 2025',
    credId: '',
    url: '',
  },
  {
    id: 11,
    name: 'Digital Awareness',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Okt 2025',
    credId: '',
    url: '',
  },
  {
    id: 12,
    name: 'Using Computer and Mobile Devices',
    issuer: 'Cisco Networking Academy',
    cat: 'cloud-it',
    catLabel: 'Cloud & IT',
    date: 'Okt 2025',
    credId: '',
    url: '',
  },
  {
    id: 13,
    name: 'Dashboard Analytics Competition 2026 – Participant',
    issuer: 'Telkom University Purwokerto (HMSD & Pojok Statistik)',
    cat: 'competition',
    catLabel: 'Kompetisi & Riset',
    date: 'Des 2026',
    credId: '3779/KMH08/MHS-000/XII/2026',
    url: '',
  },
  {
    id: 14,
    name: 'M-ONE Telkomsel Coding Competition 2026 – Participant (General Category)',
    issuer: 'M-ONE Solution & Telkomsel',
    cat: 'competition',
    catLabel: 'Kompetisi & Riset',
    date: 'Des 2026',
    credId: '007/MOS/MCC/XII/2026',
    url: '',
  },
  {
    id: 15,
    name: 'Webinar: The Great Tech Reset (Participant)',
    issuer: 'Universitas Sebelas Maret (UNS Kampus Kab. Madiun)',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Sep 2026',
    credId: '174/UN27.21.3.23/KM.07/2026',
    url: '',
  },
  {
    id: 16,
    name: 'Smart IT Festival 2026 – Committee Member',
    issuer: 'Entitas Mahasiswa D3 Teknik Informatika SV UNS',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Sep 2026',
    credId: '',
    url: '',
  },
  {
    id: 17,
    name: 'PKKMB D4 TI & AI UNS 2026 – Equipment Coordinator',
    issuer: 'E-Mailkomp SV UNS',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Agt 2026',
    credId: '182/UNS27.21/V21.MW01.VIII/2026',
    url: '',
  },
  {
    id: 18,
    name: 'Multi-User VR Classroom Comfort Research (EEG & Deep Learning) – Participant',
    issuer: 'Laboratorium TEFA, Sekolah Vokasi UNS',
    cat: 'competition',
    catLabel: 'Kompetisi & Riset',
    date: 'Agt 2026',
    credId: '',
    url: '',
  },
  {
    id: 19,
    name: 'Jejak Juang Magangers E-Mailkomp 2025 – Staff, HR (Personalia) Division',
    issuer: 'E-Mailkomp SV UNS',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Nov 2025',
    credId: '',
    url: '',
  },
  {
    id: 20,
    name: 'National Seminar with NVIDIA (Participant)',
    issuer: 'D3 Teknik Informatika, Sekolah Vokasi UNS',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Okt 2025',
    credId: '',
    url: '',
  },
  {
    id: 21,
    name: 'Vocazens Leadership Caderization School (VLCS) 2025',
    issuer: 'BEM Sekolah Vokasi UNS',
    cat: 'org-seminar',
    catLabel: 'Organisasi & Seminar',
    date: 'Okt 2025',
    credId: '1288/UN27.21/V02/POS/2025',
    url: '',
  },
  {
    id: 22,
    name: 'National TOEIC Olympic 2025 (Score: 840 – Finalist)',
    issuer: 'The Olympus Champion Bali',
    cat: 'language',
    catLabel: 'Bahasa & Prestasi',
    date: 'Feb 2025',
    credId: 'OLYM/TT/NAS/03/03/2025-007-ORIC:151-26',
    url: '',
  },
  {
    id: 23,
    name: 'National TOEFL Olympic 2025 (Score: 543 – Nominee)',
    issuer: 'The Olympus Champion Bali',
    cat: 'language',
    catLabel: 'Bahasa & Prestasi',
    date: 'Feb 2025',
    credId: 'OLYM/TT/NAS/03/03/2025-007-ORFL:151-26',
    url: '',
  },
  {
    id: 24,
    name: 'East Java High School Scouting Training (Penegak Level) 2024',
    issuer: 'Dinas Pendidikan Provinsi Jawa Timur',
    cat: 'language',
    catLabel: 'Bahasa & Prestasi',
    date: 'Agt 2024',
    credId: '002.6/8997/101.2/2024',
    url: '',
  },
  {
    id: 25,
    name: 'Festival Nasional Reog Ponorogo XXVII (Participant – Penari Warok)',
    issuer: 'Kementerian Pariwisata dan Ekonomi Kreatif',
    cat: 'language',
    catLabel: 'Bahasa & Prestasi',
    date: 'Jul 2022',
    credId: 'PP/1/PP.02.00/MK/2022',
    url: '',
  },
];

export const EDUCATION = [
  {
    period: 'AGU 2025 – SEKARANG',
    school: 'Universitas Sebelas Maret (UNS)',
    degree: 'Diploma III (A.Md.) — Informatics Engineering (Teknik Informatika)',
  },
  {
    period: '2022 – 2025',
    school: 'SMA Negeri 1 Ponorogo',
    degree: 'High School Diploma — Science and Technology (SAINTEK)',
  },
];

export const SKILL_CLUSTERS = [
  {
    title: 'Cloud & Infrastructure',
    items: [
      'Komputasi Cloud',
      'Amazon Web Services (AWS)',
      'Red Hat Linux',
      'Internet of Things (IoT)',
      'IT Infrastructure Management',
      'Point of Sale (POS) Systems',
    ],
  },
  {
    title: 'Programming & Data',
    items: ['Database Design', 'Oracle SQL', 'Python', 'Pengembangan Web', 'User Interface Design'],
  },
  {
    title: 'Operations & Leadership',
    items: [
      'Data Verification',
      'Inventory Management',
      'Event Management',
      'Layanan Pelanggan',
      'Barista Skills',
    ],
  },
];
