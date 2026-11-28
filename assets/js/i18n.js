/**
 * i18n.js - Internationalization Engine & Translations (ID & EN)
 * Portofolio Neubrutalist - Riki Rivaldi, A.Md.Ak.
 */

const I18N_DATA = {
  id: {
    // Meta & Document
    pageTitle: "Riki Rivaldi, A.Md.Ak. - Accounting Operations & Financial Data Reconciliation",
    pageDesc: "Portofolio Riki Rivaldi, A.Md.Ak. - Lulusan D3 Akuntansi POLNES tersertifikasi BNSP Teknisi Akuntansi Madya. Spesialisasi Siklus Akuntansi (GL, AP, AR), Rekonsiliasi Bank, Pengendalian Internal Persediaan, Laporan Keuangan SAK, didukung otomatisasi Excel Macro VBA.",

    // Navbar & Mobile Menu
    navAbout: "Tentang",
    navExperience: "Pengalaman",
    navSkills: "Keahlian",
    navProjects: "Implementasi",
    navCertificates: "Sertifikat",
    navContact: "Kontak",
    navCta: "Hubungi Saya →",
    mobileCta: "Hubungi Saya",
    navRebuild: "Animasi Build",
    mobileRebuild: "Animasi Build",

    // Hero Section
    heroBadge: "Tersertifikasi BNSP · Teknisi Akuntansi Madya",
    heroGreeting: "Halo, Saya",
    heroRole: "Accounting Operations | Financial Data Reconciliation & System Control",
    heroBio: "Lulusan D3 Akuntansi <strong style=\"color:#0F1E3A;\">Politeknik Negeri Samarinda (A.Md.Ak.)</strong> tersertifikasi <strong style=\"color:#0F1E3A;\">BNSP Teknisi Akuntansi Madya</strong>. Berfokus pada siklus akuntansi penuh (General Ledger, AP, AR), rekonsiliasi perbankan, pengendalian internal persediaan, serta penyusunan laporan keuangan sesuai SAK - didukung keahlian Excel Macro VBA untuk menjaga akurasi dan efisiensi pelaporan.",
    heroContactBtn: "Hubungi Saya",
    heroJobstreetBtn: "Jobstreet Profile",
    heroStatGpaLabel: "IPK · Sangat Memuaskan",
    heroStatBnspLabel: "Teknisi Akuntansi Madya",
    heroStatProjectsLabel: "Efisiensi Rekap Bank",
    heroLocation: "📍 Samarinda, Kalimantan Timur",

    // Stats Banner
    bannerDegreeDesc: "D3 Akuntansi POLNES · IPK 3.59",
    bannerPolnesDesc: "Teknisi Akuntansi Madya · Okt 2026",
    bannerStatusDesc: "Rekonsiliasi & Kontrol Keuangan · Siap Kerja",

    // About Section
    aboutSectionMark: "★ Ringkasan Profesional",
    aboutHeading: "Akurasi <span class=\"neo-highlight-navy\">Akuntansi</span> & <span class=\"neo-highlight\">Pengendalian Internal</span>",
    aboutP1: "Lulusan Diploma Tiga (D3) Akuntansi <strong style=\"color:#0F1E3A;\">Politeknik Negeri Samarinda (POLNES)</strong> yang tersertifikasi BNSP Teknisi Akuntansi Madya. Memiliki fokus kompetensi utama pada pengelolaan siklus akuntansi penuh (General Ledger, Accounts Payable, Accounts Receivable), rekonsiliasi perbankan, pengendalian internal persediaan, serta penyusunan laporan keuangan sesuai Standar Akuntansi Keuangan (SAK).",
    aboutP2: "Sebagai keahlian pendukung di balik layar, saya mengoptimalkan Microsoft Excel tingkat lanjut (Macro VBA) dan pengolahan basis data untuk mempercepat rekapitulasi laporan bulanan, menjaga akurasi pencatatan, serta meminimalkan risiko salah saji dalam proses verifikasi dokumen.",
    aboutCareerGoalTitle: "🎯 Fokus Karier Utama",
    aboutCareerGoalDesc: "Berkontribusi sebagai <strong style=\"color:#0F1E3A;\">Staf Akuntansi (Accounting Staff)</strong>, Accounting Operations, atau Staf Keuangan & Rekonsiliasi yang menjaga ketertiban pembukuan, kepatuhan pengendalian internal, dan keandalan pelaporan keuangan perusahaan.",
    aboutGpaLabel: "IPK · Sangat Memuaskan",
    aboutProjectsLabel: "Teknisi Akuntansi Madya",
    aboutInterestsTitle: "Bidang Fokus Akuntansi",
    aboutTagAccountingStaff: "Staf Akuntansi (GL / AP / AR)",
    aboutTag2: "Pelaporan Keuangan (PSAK & SAK EMKM)",
    aboutTag3: "Rekonsiliasi Bank & Verifikasi",
    aboutTag4: "Pengendalian Internal Persediaan",
    aboutTag5: "Administrasi Perpajakan Dasar",
    aboutTag6: "Otomatisasi Rekap Excel VBA",

    // Pinned Section
    pinnedSectionMark: "📌 Profil Kompetensi Utama",
    pinnedHeading: "Fondasi Kuat di <span class=\"neo-highlight\">Akuntansi</span>, Terbukti di Lapangan",
    pinnedDesc: "Ikhtisar kompetensi inti, rekam jejak magang perbankan, implementasi sistem akuntansi, serta validasi sertifikasi resmi yang relevan bagi kebutuhan tim keuangan perusahaan.",
    pinNav1: "Kompetensi Inti Akuntansi",
    pinNav2: "Pengalaman Magang Perbankan",
    pinNav3: "Implementasi Pengendalian & SIA",
    pinNav4: "Pencapaian & Sertifikasi Resmi",
    pinStat1: "Waktu Laporan Dipangkas",
    pinStat2: "Akurasi Rekapitulasi",
    pinCard1Tag: "01 · Kompetensi Utama",
    pinCard1Title: "Operasional Akuntansi Penuh & Pelaporan Keuangan",
    pinCard1Desc: "Menguasai alur pembukuan dari bukti transaksi hingga laporan keuangan yang akuntabel, patuh standar, dan siap diverifikasi audit internal.",
    pinCard1B1: "Siklus Akuntansi Penuh: Jurnal Umum, Buku Besar (General Ledger), Accounts Payable (AP), dan Accounts Receivable (AR).",
    pinCard1B2: "Penyusunan Laporan Keuangan sesuai Standar Akuntansi Keuangan (SAK Umum / PSAK & SAK EMKM).",
    pinCard1B3: "Pengendalian Internal Persediaan (kartu mutasi stok, metode FIFO & Average, stock opname) serta administrasi perpajakan dasar.",
    pinCard1Chip4: "Perpajakan Dasar",
    pinCard2Tag: "02 · Pengalaman Magang",
    pinCard2Title: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    pinCard2Sub: "Staf Magang Departemen Financing Recovery & Operasional Syariah · Juni - Juli 2025",
    pinCard2B1: "<strong style=\"color:#0F1E3A;\">Rekonsiliasi & Verifikasi Transaksi:</strong> Verifikasi harian dokumen bukti transaksi fisik terhadap laporan sistem perbankan cabang demi akurasi jurnal & kepatuhan pengendalian internal.",
    pinCard2B2: "<strong style=\"color:#0F1E3A;\">Otomatisasi Rekapitulasi Keuangan:</strong> Mengoptimalkan formula lanjutan Excel & Macro VBA untuk rekap lintas periode, memangkas waktu pengerjaan <strong style=\"color:#0F1E3A;\">92% (2 jam → 10 menit)</strong> dengan akurasi 100%.",
    pinCard2Chip1: "Rekonsiliasi Bank",
    pinCard3Tag: "03 · Pengalaman Implementasi",
    pinCard3Title: "Perancangan Kontrol Persediaan & Pelaporan Keuangan",
    pinCard3Desc: "Menggunakan pemahaman akuntansi untuk merancang alur pencatatan, validasi transaksi, dan pelaporan keuangan otomatis pada unit usaha dan lembaga:",
    pinCard3B1: "SIA Macro VBA Toko Agen Sosis Azizah - validasi transaksi, buku besar pembantu, kontrol mutasi stok otomatis, dan laporan keuangan bulanan.",
    pinCard3B2: "SIA & Kasir Terintegrasi (Tersertifikasi HKI) - modul kas, piutang/utang dagang (AR/AP), Buku Kas, Laba Rugi, dan Kartu Persediaan real-time.",
    pinCard3B3: "Basis Data Administrasi & Pelaporan Yayasan At-Tarbiyyah Wijaya Kusuma (PKM-PM POLNES) untuk rekapitulasi operasional yang akuntabel.",
    pinCard3Chip1: "Kontrol Persediaan",
    pinCard3Chip2: "Buku Besar Pembantu",
    pinCard4Tag: "04 · Pencapaian & Lisensi",
    pinCard4Title: "Validasi Kompetensi Nasional & Prestasi Akademik",
    pinCard4B1: "<strong style=\"color:#fff;\">Sertifikasi Kompetensi BNSP - Teknisi Akuntansi Madya</strong> melalui LSP Politeknik Negeri Samarinda (Oktober 2026).",
    pinCard4B2: "<strong style=\"color:#fff;\">Pemegang Hak Cipta Program Komputer (HAKI)</strong> DJKI Kemenkum RI atas Aplikasi Sistem Pencatatan & Akuntansi 'PO-lne-S Mikro Loa Lepu' (September 2026).",
    pinCard4B3: "<strong style=\"color:#fff;\">Lulusan D3 Akuntansi POLNES (IPK 3.59 / 4.00)</strong> Predikat Sangat Memuaskan & TOEFL Prediction 410 (Agustus 2026).",
    pinCard4Cta: "Lihat Semua Bukti Sertifikat →",

    // Horizontal Scrolling Experience Section
    expSectionMark: "💼 Pengalaman & Kompetensi",
    expHeading: "Pengalaman Kerja, Magang & <span class=\"neo-highlight\">Kompetensi</span>",
    expScrollHint: "Scroll ke bawah (desktop) atau geser ke samping →",
    hCard1Badge: "Pengalaman Magang",
    hCard1Period: "Juni - Juli 2025",
    hCard1Role: "Staf Magang - Financing Recovery & Operasional Syariah",
    hCard1Org: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    hCard1RespLabel: "Tanggung Jawab & Dampak",
    hCard1B1: "Verifikasi & rekonsiliasi harian dokumen bukti transaksi fisik terhadap laporan sistem perbankan cabang untuk akurasi jurnal & pengendalian internal.",
    hCard1B2: "Otomatisasi rekapitulasi data keuangan lintas periode dengan Excel lanjutan & Macro VBA - memangkas waktu laporan <strong style=\"color:#D4FF4F;\">92% (2 jam → 10 menit)</strong>, akurasi 100%.",
    hCard1CompLabel: "Kompetensi Diperoleh",
    expInternTagRecon: "Rekonsiliasi Bank",
    expInternTagSyariah: "Perbankan Syariah",
    expInternViewCert: "Lihat Sertifikat Magang →",
    expInternDownloadPdf: "Unduh PDF",

    hCard2Badge: "Implementasi SIA · Tugas Akhir",
    hCard2Period: "2026",
    hCard2Role: "Perancang Sistem Pengendalian Persediaan & Pelaporan Keuangan",
    hCard2Org: "Toko Agen Sosis Azizah · Studi Kasus Tugas Akhir POLNES",
    hCard2B1: "Menggantikan pembukuan manual menjadi SIA berbasis Excel Macro VBA mencakup validasi transaksi pembelian/penjualan, buku besar pembantu, dan laporan keuangan bulanan.",
    hCard2B2: "Menerapkan kontrol mutasi stok otomatis (FIFO) untuk mencegah selisih fisik barang dengan catatan buku serta mempercepat stock opname periodik.",
    hCard2Tag1: "Siklus Akuntansi",
    hCard2Tag2: "Stock Opname & FIFO",
    hCard2Tag3: "Buku Besar Pembantu",
    hCard2ViewProj: "Lihat Detail Implementasi →",

    hCard3Badge: "Tersertifikasi HAKI Kemenkum RI",
    hCard3Period: "2026",
    hCard3Role: "Perancang Sistem & Logika Akuntansi",
    hCard3Org: "SIA & Kasir Terintegrasi · PO-lne-S Mikro Loa Lepu",
    hCard3B1: "Membangun sistem pencatatan transaksi ritel dan pengendalian akuntansi yang mengintegrasikan penerimaan/pengeluaran kas, piutang & utang dagang (AR/AP), serta valuasi persediaan.",
    hCard3B2: "Merancang penjurnalan otomatis yang menghasilkan Buku Kas, Laporan Laba Rugi, Arus Transaksi, dan Kartu Persediaan real-time untuk mendukung audit internal.",
    hCard3Tag1: "Laporan Laba Rugi",
    hCard3Tag2: "Audit Internal",

    hCard4Badge: "Program PKM-PM POLNES",
    hCard4Period: "2026",
    hCard4Role: "Pengembang Basis Data Sistem & Pelaporan Terpusat",
    hCard4Org: "Yayasan At-Tarbiyyah Wijaya Kusuma · Samarinda",
    hCard4B1: "Merancang arsitektur basis data terpusat menggunakan PostgreSQL (Supabase) untuk mendigitalisasi administrasi pendaftaran dan rekapitulasi data induk yayasan.",
    hCard4B2: "Menstandarisasi alur pelaporan operasional yayasan agar lebih terstruktur, tertelusur, dan akuntabel bersama tim pengabdian masyarakat.",
    hCard4Tag1: "Integrasi Data",
    hCard4Tag2: "Pelaporan Akuntabel",

    hCard5Badge: "Pendidikan & Sertifikasi BNSP",
    hCard5Period: "2023 - 2026",
    hCard5Role: "Diploma Tiga (D3) Akuntansi - Ahli Madya Akuntansi (A.Md.Ak.)",
    hCard5Org: "Politeknik Negeri Samarinda (POLNES) · LSP POLNES",
    hCard5B1: "Lulus dengan <strong>IPK 3.59 / 4.00 (Predikat Sangat Memuaskan)</strong> dengan fokus studi siklus akuntansi, kontrol kartu persediaan, dan pelaporan keuangan terintegrasi.",
    hCard5B2: "Dinyatakan <strong>Kompeten Skema Teknisi Akuntansi Madya (BNSP)</strong> pada Oktober 2026 serta tersertifikasi TOEFL Prediction skor 410.",
    eduTagGpa: "IPK 3.59",
    eduTagLsp: "BNSP Teknisi Madya",
    hCard5ViewBnsp: "Lihat Sertifikat BNSP →",

    expDocsHeading: "📸 Bukti Dokumentasi Magang & Akademik",
    expInternGalleryTitle: "🏦 Dokumentasi Magang Bankaltimtara",
    eduGalleryTitle: "🎓 Dokumentasi Pendidikan D3 Akuntansi POLNES",

    // Skills Section (Accounting-First)
    skillsSectionMark: "📒 Kompetensi & Keahlian",
    skillsHeading: "Kompetensi <span class=\"neo-highlight\">Akuntansi</span> & Instrumen Kerja",
    skillsSubheading: "Fokus utama pada operasional akuntansi dan pengendalian keuangan, diperkuat instrumen Excel lanjutan serta keahlian teknis sistem di balik layar.",
    skillCat1Title: "Akuntansi & Keuangan",
    skillCat1Badge: "Kompetensi Utama",
    skillAcc1: "Siklus Akuntansi (General Ledger, AP, AR)",
    skillAcc2: "Penyusunan Laporan Keuangan (PSAK & SAK EMKM)",
    skillAcc3: "Rekonsiliasi Bank & Verifikasi Dokumen",
    skillAcc4: "Pengendalian Internal Persediaan (Stock Opname & Mutasi)",
    skillAcc5: "Administrasi Perpajakan Dasar & Kas",
    skillCat2Title: "Instrumen Data & SIA",
    skillCat2Badge: "Instrumen Kerja",
    skillExcel1: "Microsoft Excel (Pivot Table, VLOOKUP/XLOOKUP, Index-Match)",
    skillExcel2: "Otomatisasi Rekapitulasi Excel (Macro VBA & Data Validation)",
    skillExcel3: "Perancangan Sistem Informasi Akuntansi (SIA)",
    skillExcel4: "Manajemen Basis Data Relasional (SQL / PostgreSQL)",
    skillExcel5: "Google Sheets & Google Apps Script",
    skillCat3Title: "Kompetensi Kerja Korporat",
    skillCat3Badge: "Standar Kerja",
    skillCat3Desc: "Etos kerja profesional yang mendukung keandalan audit internal, ketepatan tenggat laporan, dan koordinasi lintas divisi:",
    softSkill1: "Ketelitian Audit & Verifikasi Dokumen",
    softSkill2: "Analisis Data Keuangan",
    softSkill3: "Pemecahan Masalah Terstruktur",
    softSkill4: "Standarisasi Alur Kerja Operasional",
    softSkill5: "Pengendalian Internal (Internal Control)",
    softSkill6: "Komunikasi & Kolaborasi Tim",
    skillCat4Title: "Keahlian Pendukung Teknis",
    skillCat4Badge: "Di Balik Layar",
    skillCat4Desc: "Keahlian teknis tambahan di luar kompetensi inti akuntansi yang saya manfaatkan untuk membantu efisiensi rekapitulasi dan digitalisasi administrasi:",
    skillSup1: "Google Apps Script",
    skillSup2: "SQLite & Supabase",
    skillSup3: "Otomatisasi Alur Laporan",
    skillSup4: "Web Tools (HTML/JS)",
    skillSup5: "Draw.io & Alur SIA",
    skillSup6: "MS Word & PowerPoint",

    // Projects Section (Accounting Implementation)
    projectsSectionMark: "📁 Implementasi Akuntansi",
    projectsHeading: "Implementasi <span class=\"neo-highlight\">Sistem Akuntansi</span> & Pengendalian Internal",
    projectsSubheading: "Penerapan siklus akuntansi, pengendalian persediaan, dan pelaporan keuangan terotomatisasi pada UMKM, usaha ritel, dan yayasan.",
    docGalleryLabel: "📸 Dokumentasi",
    screenshotPending: "Screenshot Menyusul",

    // Project HKI
    projHkiBadge: "HAKI · DJKI",
    projHkiYear: "2026 · Perancang Sistem & Logika Akuntansi",
    projHkiTitle: "Sistem Pencatatan & Akuntansi 'PO-lne-S Mikro Loa Lepu'",
    projHkiDesc: "Sistem pencatatan transaksi dan pelaporan akuntansi untuk usaha mikro yang resmi tercatat sebagai Ciptaan oleh DJKI Kementerian Hukum RI (diumumkan 6 September 2026 di Kab. Kutai Kartanegara, dilindungi 50 tahun).",
    projHkiTag1: "Sistem Akuntansi",
    projHkiTag2: "Usaha Mikro",
    projHkiTag3: "Kutai Kartanegara",
    projHkiViewCert: "Lihat Sertifikat HKI →",
    projHkiDownloadPdf: "Unduh PDF",
    projHkiCoverTitle: "Hak Cipta Terdaftar",
    projHkiCoverSub: "No. Pencatatan 001542654",

    // Project 1 - SIA VBA
    proj1Badge: "Tugas Akhir",
    proj1Title: "SIA Berbasis Macro VBA - Pengendalian Persediaan",
    proj1Subtitle: "Toko Agen Sosis Azizah",
    proj1Desc: "Menggantikan pembukuan manual menjadi sistem akuntansi terotomatisasi berbasis Excel Macro VBA: validasi input pembelian/penjualan, buku besar pembantu, kontrol mutasi stok otomatis (FIFO), dan laporan keuangan bulanan sesuai SAK EMKM.",
    proj1Role: "Perancang Sistem Pengendalian Persediaan & Pelaporan Keuangan",

    // Project 2 - SIA & Kasir
    proj2Badge: "SIA & Kasir",
    proj2Title: "Sistem Informasi Akuntansi & Kasir Terintegrasi",
    proj2Subtitle: "Otomatisasi Siklus Akuntansi Ritel · Pelaporan Real-time",
    proj2Desc: "Sistem pencatatan transaksi ritel dan pengendalian akuntansi yang mengintegrasikan penerimaan/pengeluaran kas, kontrol piutang dan utang dagang (AR/AP), valuasi stok, serta penjurnalan otomatis untuk Buku Kas, Laporan Laba Rugi, Arus Transaksi, dan Kartu Persediaan siap audit internal.",
    proj2Role: "Perancang Sistem & Logika Akuntansi",

    // Project 3 - Yayasan PKM
    proj3Badge: "PKM-PM POLNES",
    proj3Title: "Sistem Basis Data Administrasi & Pelaporan Terpusat",
    proj3Subtitle: "Yayasan At-Tarbiyyah Wijaya Kusuma",
    proj3Desc: "Merancang arsitektur basis data terpusat menggunakan PostgreSQL (Supabase) untuk mendigitalisasi administrasi pendaftaran, rekapitulasi data induk, dan pelaporan operasional yayasan secara terstruktur dan akuntabel.",
    proj3Role: "Pengembang Basis Data Sistem - Program PKM-PM POLNES",
    proj3LiveDemo: "Kunjungi Website →",

    // Project 4 - Pengendalian Logistik & Kas
    proj4Badge: "Pengendalian Persediaan",
    proj4Year: "2026 · Kontrol Mutasi & Kas",
    proj4Title: "Sistem Pengendalian Logistik & Arus Kas Usaha",
    proj4Subtitle: "Manajemen Arus Barang & Penilaian Persediaan",
    proj4Desc: "Sistem pencatatan untuk mengendalikan alur masuk-keluar barang, menyusun laporan mutasi persediaan dan arus kas operasional usaha menggunakan metode penilaian rata-rata (Average Method).",
    proj4TagOffline: "Kontrol Mutasi",
    proj4TagAverage: "Metode Rata-Rata",
    proj4TagCashFlow: "Arus Kas",
    proj4Role: "Perancang Alur Persediaan & Arus Kas",

    // Certificates Section
    certSectionMark: "🏆 Sertifikat",
    certHeading: "Penghargaan & <span class=\"neo-highlight\">Sertifikasi</span>",
    certSubheading: "Klik gambar untuk memperbesar",
    certTagDegree: "Ijazah",
    certTitleDegree: "Ahli Madya Akuntansi (A.Md.Ak.)",
    certDescDegree: "Politeknik Negeri Samarinda · 17 Okt 2026",
    certTagCompetent: "Kompeten BNSP",
    certTitleLsp: "Uji Kompetensi - Teknisi Akuntansi Madya",
    certDescLsp: "LSP Politeknik Negeri Samarinda · 12 Okt 2026",
    certTagHki: "HAKI",
    certTitleHki: "Surat Pencatatan Ciptaan - Program Komputer",
    certDescHki: "DJKI Kementerian Hukum RI · 14 Okt 2026",
    certTagIntern: "Magang",
    certTitleIntern: "Sertifikat Magang / PKL - Usaha Syariah",
    certDescIntern: "PT BPD Kaltim Kaltara · 7 Agu 2025",
    certTagToefl: "Skor 410",
    certTitleToefl: "TOEFL Prediction Test",
    certDescToefl: "UPA Bahasa POLNES · 8 Agu 2026",
    certTagMarket: "Pasar Modal",
    certTitleMarket: "Sekolah Pasar Modal",
    certDescMarket: "Bursa Efek Indonesia (IDX) · 2023",
    certTagSeminar: "Seminar",
    certTitleSeminar: "Peserta Seminar - Accounting Days 2023",
    certDescSeminar: "HMJ Akuntansi POLNES · 2023",

    // Contact Section
    contactSectionMark: "✉️ Kontak",
    contactHeading: "Mari <span style=\"background:#D4FF4F; color:#0D0D0D; padding:0 8px; border-radius:8px; border:2px solid #0D0D0D; box-shadow:3px 3px 0 #0D0D0D; display:inline-block; transform:rotate(-1deg);\">Terhubung</span>",
    contactSubheading: "Apakah Anda seorang HRD, tim keuangan, atau kolaborator? Kirimkan pesan Anda.",
    contactFormTitle: "Kirim Pesan",
    contactLabelName: "Nama Lengkap",
    contactPlaceholderName: "Nama Anda",
    contactLabelEmail: "Email",
    contactPlaceholderEmail: "email@perusahaan.com",
    contactLabelSubject: "Subjek",
    contactPlaceholderSubject: "Peluang Kerja Staf Akuntansi / Wawancara / Pertanyaan",
    contactLabelMessage: "Pesan",
    contactPlaceholderMessage: "Tuliskan pesan Anda di sini...",
    contactSubmitBtn: "Kirim via Email →",
    contactSuccessMsg: "✓ Berhasil! Anda diarahkan ke aplikasi email.",
    contactInfoTitle: "Informasi Kontak",
    contactJobstreetView: "Lihat Profil Lengkap",
    contactOpenTitle: "🟢 Terbuka untuk Peluang",
    contactOpenDesc: "Sedang mencari peluang karier sebagai <strong style=\"color:#D4FF4F;\">Staf Akuntansi (Accounting Staff)</strong>, Staf Keuangan, atau Accounting Operations & Reconciliation.",

    // Footer
    footerCopyright: "© 2026 Riki Rivaldi, A.Md.Ak. · D3 Akuntansi POLNES · Samarinda, Kalimantan Timur",

    // UI Helpers
    photoUnit: "foto",
    addPrefix: "Tambahkan:",
    coverProjectPrefix: "Sampul:"
  },

  en: {
    // Meta & Document
    pageTitle: "Riki Rivaldi, A.Md.Ak. - Accounting Operations & Financial Data Reconciliation",
    pageDesc: "Portfolio of Riki Rivaldi, A.Md.Ak. - D3 Accounting Graduate from POLNES certified by BNSP as Associate Accounting Technician. Specializing in Full Accounting Cycle (GL, AP, AR), Bank Reconciliation, Inventory Internal Control, and SAK Financial Statements, supported by Excel Macro VBA automation.",

    // Navbar & Mobile Menu
    navAbout: "About",
    navExperience: "Experience",
    navSkills: "Skills",
    navProjects: "Implementation",
    navCertificates: "Certificates",
    navContact: "Contact",
    navCta: "Contact Me →",
    mobileCta: "Contact Me",
    navRebuild: "Build Animation",
    mobileRebuild: "Build Animation",

    // Hero Section
    heroBadge: "BNSP Certified · Associate Accounting Technician",
    heroGreeting: "Hello, I am",
    heroRole: "Accounting Operations | Financial Data Reconciliation & System Control",
    heroBio: "Diploma III Accounting graduate from <strong style=\"color:#0F1E3A;\">State Polytechnic of Samarinda (A.Md.Ak.)</strong>, nationally certified as a <strong style=\"color:#0F1E3A;\">BNSP Associate Accounting Technician</strong>. Focused on full-cycle accounting (General Ledger, AP, AR), bank reconciliation, internal inventory control, and SAK financial reporting - backed by Excel Macro VBA skills to maintain accuracy and reporting efficiency.",
    heroContactBtn: "Get in Touch",
    heroJobstreetBtn: "Jobstreet Profile",
    heroStatGpaLabel: "GPA · High Distinction",
    heroStatBnspLabel: "Associate Accounting Tech.",
    heroStatProjectsLabel: "Bank Reporting Efficiency",
    heroLocation: "📍 Samarinda, East Kalimantan",

    // Stats Banner
    bannerDegreeDesc: "D3 Accounting POLNES · GPA 3.59",
    bannerPolnesDesc: "BNSP Accounting Technician · Oct 2026",
    bannerStatusDesc: "Reconciliation & Financial Control · Ready to Work",

    // About Section
    aboutSectionMark: "★ Professional Summary",
    aboutHeading: "Accounting <span class=\"neo-highlight-navy\">Accuracy</span> & <span class=\"neo-highlight\">Internal Control</span>",
    aboutP1: "Diploma III Accounting graduate from <strong style=\"color:#0F1E3A;\">State Polytechnic of Samarinda (POLNES)</strong> certified by BNSP as an Associate Accounting Technician. Core competencies focus on full accounting cycle operations (General Ledger, Accounts Payable, Accounts Receivable), bank reconciliation, internal inventory controls, and financial statement preparation in accordance with Indonesian Financial Accounting Standards (SAK).",
    aboutP2: "As a behind-the-scenes supporting capability, I leverage advanced Microsoft Excel (Macro VBA) and relational databases to accelerate monthly financial recapitulations, preserve bookkeeping accuracy, and minimize misstatement risk during document verification.",
    aboutCareerGoalTitle: "🎯 Primary Career Focus",
    aboutCareerGoalDesc: "Aiming to contribute as an <strong style=\"color:#0F1E3A;\">Accounting Staff</strong>, Accounting Operations Officer, or Finance & Reconciliation Staff dedicated to disciplined bookkeeping, internal control compliance, and reliable corporate financial reporting.",
    aboutGpaLabel: "GPA · High Distinction",
    aboutProjectsLabel: "BNSP Accounting Tech.",
    aboutInterestsTitle: "Core Accounting Focus Areas",
    aboutTagAccountingStaff: "Accounting Staff (GL / AP / AR)",
    aboutTag2: "Financial Reporting (PSAK & SAK EMKM)",
    aboutTag3: "Bank Reconciliation & Verification",
    aboutTag4: "Inventory Internal Control",
    aboutTag5: "Basic Tax Administration",
    aboutTag6: "Excel VBA Reporting Automation",

    // Pinned Section
    pinnedSectionMark: "📌 Core Competency Profile",
    pinnedHeading: "Strong Foundation in <span class=\"neo-highlight\">Accounting</span>, Proven in Practice",
    pinnedDesc: "Structured overview of core accounting competencies, banking internship track record, accounting system implementations, and official certifications tailored for corporate finance teams.",
    pinNav1: "Core Accounting Competencies",
    pinNav2: "Banking Internship Experience",
    pinNav3: "Internal Control & AIS Projects",
    pinNav4: "Achievements & Official Licenses",
    pinStat1: "Reporting Time Cut",
    pinStat2: "Recap Accuracy",
    pinCard1Tag: "01 · Core Competency",
    pinCard1Title: "Full-Cycle Accounting Operations & Financial Reporting",
    pinCard1Desc: "Proficient across the end-to-end bookkeeping workflow from source vouchers to audit-ready, standards-compliant financial statements.",
    pinCard1B1: "Full Accounting Cycle: General Journal, General Ledger (GL), Accounts Payable (AP), and Accounts Receivable (AR).",
    pinCard1B2: "Financial Statement preparation aligned with Financial Accounting Standards (General SAK / PSAK & SAK EMKM).",
    pinCard1B3: "Inventory Internal Controls (stock movement cards, FIFO & Average costing, periodic stock opname) and basic tax administration.",
    pinCard1Chip4: "Basic Taxation",
    pinCard2Tag: "02 · Internship Experience",
    pinCard2Title: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    pinCard2Sub: "Intern Staff - Financing Recovery & Sharia Operations · June - July 2025",
    pinCard2B1: "<strong style=\"color:#0F1E3A;\">Reconciliation & Transaction Verification:</strong> Daily verification and reconciliation of physical transaction vouchers against branch banking system reports to safeguard journal accuracy and internal control compliance.",
    pinCard2B2: "<strong style=\"color:#0F1E3A;\">Financial Recap Automation:</strong> Applied advanced Excel formulas & Macro VBA for cross-period financial data consolidation, cutting processing time by <strong style=\"color:#0F1E3A;\">92% (2 hours → 10 minutes)</strong> at 100% accuracy.",
    pinCard2Chip1: "Bank Reconciliation",
    pinCard3Tag: "03 · Implementation Track Record",
    pinCard3Title: "Inventory Control & Financial Reporting Systems",
    pinCard3Desc: "Applying accounting governance to design structured transaction recording, input validation, and automated financial reports for real organizations:",
    pinCard3B1: "Excel Macro VBA Accounting System (Azizah Sausage Wholesale) - transaction validation, subsidiary ledgers, automated FIFO stock mutation control, and monthly financial statements.",
    pinCard3B2: "Integrated Accounting & POS System (Copyright Certified) - cash receipts/disbursements, AR/AP tracking, Cash Book, Income Statement, and real-time Stock Cards.",
    pinCard3B3: "Centralized Administration & Reporting Database for At-Tarbiyyah Wijaya Kusuma Foundation (POLNES PKM-PM) ensuring structured, accountable operational reporting.",
    pinCard3Chip1: "Inventory Control",
    pinCard3Chip2: "Subsidiary Ledgers",
    pinCard4Tag: "04 · Achievements & Licenses",
    pinCard4Title: "National Competency Certification & Academic Distinction",
    pinCard4B1: "<strong style=\"color:#fff;\">BNSP Competency Certification - Associate Accounting Technician</strong> via LSP State Polytechnic of Samarinda (October 2026).",
    pinCard4B2: "<strong style=\"color:#fff;\">Registered Copyright Holder (HAKI)</strong> from DJKI Ministry of Law RI for 'PO-lne-S Mikro Loa Lepu' Accounting Software (September 2026).",
    pinCard4B3: "<strong style=\"color:#fff;\">D3 Accounting Graduate POLNES (GPA 3.59 / 4.00)</strong> High Distinction & TOEFL Prediction Score 410 (August 2026).",
    pinCard4Cta: "View All Official Certificates →",

    // Horizontal Scrolling Experience Section
    expSectionMark: "💼 Experience & Competencies",
    expHeading: "Work Experience, Internship & <span class=\"neo-highlight\">Competencies</span>",
    expScrollHint: "Scroll down (desktop) or swipe sideways →",
    hCard1Badge: "Banking Internship",
    hCard1Period: "June - July 2025",
    hCard1Role: "Intern Staff - Financing Recovery & Sharia Operations",
    hCard1Org: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    hCard1RespLabel: "Responsibilities & Impact",
    hCard1B1: "Performed daily verification and reconciliation of physical transaction vouchers against branch core banking reports to guarantee journal accuracy and internal control compliance.",
    hCard1B2: "Automated cross-period financial data consolidation using advanced Excel formulas & Macro VBA - slashing reporting time by <strong style=\"color:#D4FF4F;\">92% (2 hours → 10 minutes)</strong> with 100% accuracy.",
    hCard1CompLabel: "Competencies Gained",
    expInternTagRecon: "Bank Reconciliation",
    expInternTagSyariah: "Islamic Banking",
    expInternViewCert: "View Internship Certificate →",
    expInternDownloadPdf: "Download PDF",

    hCard2Badge: "AIS Implementation · Thesis",
    hCard2Period: "2026",
    hCard2Role: "Inventory Control & Financial Reporting System Designer",
    hCard2Org: "Azizah Sausage Wholesale Store · POLNES Final Project",
    hCard2B1: "Replaced manual ledgers with an automated Excel Macro VBA accounting system featuring purchase/sales input validation, subsidiary ledgers, and monthly financial statements.",
    hCard2B2: "Implemented automated FIFO stock mutation control to eliminate physical-vs-book inventory discrepancies and accelerate periodic stock opname.",
    hCard2Tag1: "Accounting Cycle",
    hCard2Tag2: "Stock Opname & FIFO",
    hCard2Tag3: "Subsidiary Ledgers",
    hCard2ViewProj: "View Implementation Details →",

    hCard3Badge: "HAKI Certified · Ministry of Law",
    hCard3Period: "2026",
    hCard3Role: "Accounting System & Logic Designer",
    hCard3Org: "Integrated Accounting & POS · PO-lne-S Mikro Loa Lepu",
    hCard3B1: "Designed retail transaction recording and accounting controls integrating cash receipts/disbursements, accounts receivable/payable (AR/AP) monitoring, and stock valuation.",
    hCard3B2: "Built automated journal entries generating real-time Cash Books, Income Statements, Transaction Flows, and Stock Cards to support internal audits.",
    hCard3Tag1: "Income Statement",
    hCard3Tag2: "Internal Audit",

    hCard4Badge: "PKM-PM Program POLNES",
    hCard4Period: "2026",
    hCard4Role: "Database & Centralized Reporting Developer",
    hCard4Org: "At-Tarbiyyah Wijaya Kusuma Foundation · Samarinda",
    hCard4B1: "Architected a centralized PostgreSQL (Supabase) database to digitalize student registration administration and master data recapitulation.",
    hCard4B2: "Standardized foundation operational reporting workflows to be structured, traceable, and accountable alongside the community service team.",
    hCard4Tag1: "Data Integration",
    hCard4Tag2: "Accountable Reporting",

    hCard5Badge: "Education & BNSP Certification",
    hCard5Period: "2023 - 2026",
    hCard5Role: "Diploma III in Accounting - Associate in Accounting (A.Md.Ak.)",
    hCard5Org: "State Polytechnic of Samarinda (POLNES) · LSP POLNES",
    hCard5B1: "Graduated with <strong>GPA 3.59 / 4.00 (High Distinction)</strong> focused on accounting cycles, automated inventory stock card control, and integrated financial reporting.",
    hCard5B2: "Certified <strong>Competent as BNSP Associate Accounting Technician</strong> (October 2026) and TOEFL Prediction Score 410 (August 2026).",
    eduTagGpa: "GPA 3.59",
    eduTagLsp: "BNSP Associate Tech.",
    hCard5ViewBnsp: "View BNSP Certificate →",

    expDocsHeading: "📸 Internship & Academic Field Documentation",
    expInternGalleryTitle: "🏦 Bankaltimtara Internship Documentation",
    eduGalleryTitle: "🎓 POLNES D3 Accounting Documentation",

    // Skills Section (Accounting-First)
    skillsSectionMark: "📒 Core Competencies",
    skillsHeading: "Accounting <span class=\"neo-highlight\">Competencies</span> & Tools",
    skillsSubheading: "Primary focus on accounting operations and financial control, reinforced by advanced Excel instruments and behind-the-scenes system skills.",
    skillCat1Title: "Accounting & Finance",
    skillCat1Badge: "Core Competency",
    skillAcc1: "Accounting Cycle (General Ledger, AP, AR)",
    skillAcc2: "Financial Statement Preparation (PSAK & SAK EMKM)",
    skillAcc3: "Bank Reconciliation & Document Verification",
    skillAcc4: "Internal Inventory Control (Stock Opname & Mutation)",
    skillAcc5: "Basic Tax & Cash Administration",
    skillCat2Title: "Data & AIS Instruments",
    skillCat2Badge: "Work Tools",
    skillExcel1: "Microsoft Excel (Pivot Table, VLOOKUP/XLOOKUP, Index-Match)",
    skillExcel2: "Excel Reporting Automation (Macro VBA & Data Validation)",
    skillExcel3: "Accounting Information System (AIS) Design",
    skillExcel4: "Relational Database Management (SQL / PostgreSQL)",
    skillExcel5: "Google Sheets & Google Apps Script",
    skillCat3Title: "Corporate Work Competencies",
    skillCat3Badge: "Work Standard",
    skillCat3Desc: "Professional work ethic supporting internal audit reliability, on-time reporting, and cross-department coordination:",
    softSkill1: "Audit Rigor & Document Verification",
    softSkill2: "Financial Data Analysis",
    softSkill3: "Structured Problem Solving",
    softSkill4: "Operational Workflow Standardization",
    softSkill5: "Internal Control Compliance",
    softSkill6: "Team Communication & Collaboration",
    skillCat4Title: "Supporting Technical Skills",
    skillCat4Badge: "Behind the Scenes",
    skillCat4Desc: "Additional technical capabilities beyond core accounting used to accelerate recapitulation and administrative digitalization:",
    skillSup1: "Google Apps Script",
    skillSup2: "SQLite & Supabase",
    skillSup3: "Reporting Flow Automation",
    skillSup4: "Web Tools (HTML/JS)",
    skillSup5: "Draw.io & AIS Flowcharts",
    skillSup6: "MS Word & PowerPoint",

    // Projects Section (Accounting Implementation)
    projectsSectionMark: "📁 Accounting Implementation",
    projectsHeading: "Accounting <span class=\"neo-highlight\">System</span> & Internal Control Implementation",
    projectsSubheading: "Real-world applications of accounting cycles, inventory controls, and automated financial reporting across MSMEs, retail, and foundations.",
    docGalleryLabel: "📸 Documentation",
    screenshotPending: "Screenshot Coming Soon",

    // Project HKI
    projHkiBadge: "Copyright · DJKI",
    projHkiYear: "2026 · Accounting System & Logic Designer",
    projHkiTitle: "Accounting & Recording System 'PO-lne-S Mikro Loa Lepu'",
    projHkiDesc: "Transaction recording and accounting reporting system for micro-enterprises officially registered as Intellectual Property by DJKI, Indonesian Ministry of Law (published Sep 6, 2026 in Kutai Kartanegara, protected for 50 years).",
    projHkiTag1: "Accounting System",
    projHkiTag2: "Micro Enterprise",
    projHkiTag3: "Kutai Kartanegara",
    projHkiViewCert: "View Copyright Certificate →",
    projHkiDownloadPdf: "Download PDF",
    projHkiCoverTitle: "Registered Copyright",
    projHkiCoverSub: "Registration No. 001542654",

    // Project 1 - SIA VBA
    proj1Badge: "Final Project / Thesis",
    proj1Title: "Macro VBA Accounting System - Inventory Control",
    proj1Subtitle: "Azizah Sausage Wholesale Store",
    proj1Desc: "Replaced manual bookkeeping with an Excel Macro VBA accounting system covering purchase/sales validation, subsidiary ledgers, automated FIFO stock mutation control, and monthly SAK EMKM financial statements.",
    proj1Role: "Inventory Control & Financial Reporting System Designer",

    // Project 2 - SIA & Kasir
    proj2Badge: "AIS & Cashier",
    proj2Title: "Integrated Accounting & Cashier System",
    proj2Subtitle: "Retail Accounting Cycle Automation · Real-time Reporting",
    proj2Desc: "Retail transaction recording and accounting control system integrating cash inflows/outflows, AR/AP tracking, stock valuation, and automated journal entries for Cash Books, Income Statements, Transaction Flows, and audit-ready Stock Cards.",
    proj2Role: "Accounting System & Logic Designer",

    // Project 3 - Yayasan PKM
    proj3Badge: "PKM-PM POLNES",
    proj3Title: "Centralized Administration & Reporting Database",
    proj3Subtitle: "At-Tarbiyyah Wijaya Kusuma Foundation",
    proj3Desc: "Designed a centralized PostgreSQL (Supabase) database architecture to digitalize registration administration, master data recapitulation, and structured, accountable foundation operational reporting.",
    proj3Role: "Database System Developer - POLNES PKM-PM Program",
    proj3LiveDemo: "Visit Website →",

    // Project 4 - Pengendalian Logistik & Kas
    proj4Badge: "Inventory Control",
    proj4Year: "2026 · Stock Mutation & Cash",
    proj4Title: "Logistics & Business Cash Flow Control System",
    proj4Subtitle: "Goods Movement & Inventory Valuation Management",
    proj4Desc: "Recording system controlling incoming and outgoing inventory flow while generating stock mutation and operational cash flow reports using the Average Inventory Costing Method.",
    proj4TagOffline: "Mutation Control",
    proj4TagAverage: "Average Cost Method",
    proj4TagCashFlow: "Cash Flow",
    proj4Role: "Inventory & Cash Flow System Designer",

    // Certificates Section
    certSectionMark: "🏆 Certifications",
    certHeading: "Honors & <span class=\"neo-highlight\">Certifications</span>",
    certSubheading: "Click on any image to expand",
    certTagDegree: "Diploma",
    certTitleDegree: "Associate Degree in Accounting (A.Md.Ak.)",
    certDescDegree: "State Polytechnic of Samarinda · Oct 17, 2026",
    certTagCompetent: "BNSP Certified",
    certTitleLsp: "Competency Assessment - Associate Accounting Technician",
    certDescLsp: "LSP State Polytechnic of Samarinda · Oct 12, 2026",
    certTagHki: "Copyright",
    certTitleHki: "Official Copyright Record - Computer Program",
    certDescHki: "DJKI Ministry of Law, Republic of Indonesia · Oct 14, 2026",
    certTagIntern: "Internship",
    certTitleIntern: "Internship Certificate - Islamic Banking Division",
    certDescIntern: "PT BPD Kaltim Kaltara · Aug 7, 2025",
    certTagToefl: "Score 410",
    certTitleToefl: "TOEFL Prediction Test",
    certDescToefl: "Language Center UPA POLNES · Aug 8, 2026",
    certTagMarket: "Capital Market",
    certTitleMarket: "Capital Market School (SPM)",
    certDescMarket: "Indonesia Stock Exchange (IDX) · 2023",
    certTagSeminar: "Seminar",
    certTitleSeminar: "Participant - Accounting Days National Seminar 2023",
    certDescSeminar: "Accounting Student Association POLNES · 2023",

    // Contact Section
    contactSectionMark: "✉️ Contact",
    contactHeading: "Let's <span style=\"background:#D4FF4F; color:#0D0D0D; padding:0 8px; border-radius:8px; border:2px solid #0D0D0D; box-shadow:3px 3px 0 #0D0D0D; display:inline-block; transform:rotate(-1deg);\">Connect</span>",
    contactSubheading: "Are you a recruiter, finance team, or collaborator? Send me a message.",
    contactFormTitle: "Send a Message",
    contactLabelName: "Full Name",
    contactPlaceholderName: "Your Name",
    contactLabelEmail: "Email",
    contactPlaceholderEmail: "name@company.com",
    contactLabelSubject: "Subject",
    contactPlaceholderSubject: "Accounting Staff Opportunity / Interview / Inquiry",
    contactLabelMessage: "Message",
    contactPlaceholderMessage: "Write your message here...",
    contactSubmitBtn: "Send via Email →",
    contactSuccessMsg: "✓ Success! You are being redirected to your email client.",
    contactInfoTitle: "Contact Information",
    contactJobstreetView: "View Full Profile",
    contactOpenTitle: "🟢 Open to Opportunities",
    contactOpenDesc: "Seeking career opportunities as <strong style=\"color:#D4FF4F;\">Accounting Staff</strong>, Finance Staff, or Accounting Operations & Reconciliation Officer.",

    // Footer
    footerCopyright: "© 2026 Riki Rivaldi, A.Md.Ak. · D3 Accounting POLNES · Samarinda, East Kalimantan",

    // UI Helpers
    photoUnit: "photos",
    addPrefix: "Add:",
    coverProjectPrefix: "Cover:"
  }
};

// Gallery Captions Dictionary per Folder
const GALLERY_CAPTIONS = {
  id: {
    "assets/dokumentasi/proyek-hki-polnes-loa-lepu": [
      "Sosialisasi & Demo Aplikasi PO-lne-S Mikro di Desa Loa Lepu",
      "Foto Bersama Pengabdian Masyarakat POLNES & Pelaku UMKM",
      "Implementasi di Koperasi Merah Putih Desa Loa Lepu"
    ],
    "assets/dokumentasi/proyek-sia-vba-sosis-azizah": [
      "Database Akun & Siklus Akuntansi",
      "Form Transaksi Penjualan (Kasir VBA)",
      "Dashboard Keuangan & Grafik Tren Penjualan"
    ],
    "assets/dokumentasi/proyek-pos-android": [
      "Buka Shift Kasir & Modal Kas Awal di Laci",
      "Operasional Tablet Kasir & Tren Penjualan",
      "Implementasi Sistem POS di Meja Kasir",
      "Uji Coba Lapangan & Kepuasan Pengguna"
    ],
    "assets/dokumentasi/proyek-sia-yayasan-pkm": [
      "Tampilan Beranda Website Resmi Yayasan di Smart TV",
      "Sosialisasi & Pemaparan Sistem oleh Riki Rivaldi",
      "Foto Bersama Tim PKM POLNES & Keluarga Besar Yayasan"
    ],
    "assets/dokumentasi/proyek-sistem-informasi-logistik": [
      "Dashboard Desktop: Input Barang Masuk & Keluar",
      "Modul Pengaturan: Sinkronisasi Multi-Device & Impor CSV",
      "Tampilan Smartphone: Dashboard Mutasi Barang Risgold",
      "Tampilan Smartphone: Pengaturan Sistem & Backup JSON"
    ],
    "assets/dokumentasi/magang-bankaltimtara": [
      "Verifikasi & Rekonsiliasi Dokumen Transaksi Harian",
      "Rapat Koordinasi & Evaluasi di Ruang Meeting",
      "Pelepasan Magang Bersama Pembimbing & Rekan Kerja Unit Syariah",
      "Foto Bersama Jajaran Staf & Karyawan Bankaltimtara Syariah"
    ],
    "assets/dokumentasi/pendidikan-polnes": [
      "Kebersamaan Mahasiswa D3 Akuntansi POLNES",
      "Yudisium Jurusan Akuntansi POLNES (20 Agustus 2026)",
      "Prosesi Wisuda & Penyerahan Ijazah Ahli Madya Akuntansi (A.Md.Ak.)"
    ]
  },
  en: {
    "assets/dokumentasi/proyek-hki-polnes-loa-lepu": [
      "Socialization & Live Demo of PO-lne-S Micro App in Loa Lepu Village",
      "Group Photo: POLNES Community Service Team & MSME Entrepreneurs",
      "Field Implementation at Merah Putih Cooperative, Loa Lepu Village"
    ],
    "assets/dokumentasi/proyek-sia-vba-sosis-azizah": [
      "Chart of Accounts Database & Complete Accounting Cycle",
      "Sales Transaction Entry Form (VBA POS Cashier)",
      "Financial Dashboard & Sales Revenue Trend Charts"
    ],
    "assets/dokumentasi/proyek-pos-android": [
      "Cashier Shift Opening & Drawer Starting Cash Setup",
      "Tablet Cashier Operations & Sales Trend Analytics",
      "On-Site POS System Implementation at Cashier Counter",
      "Live Field Testing & End-User Operational Satisfaction"
    ],
    "assets/dokumentasi/proyek-sia-yayasan-pkm": [
      "Foundation Official Website Homepage Displayed on Smart TV",
      "System Walkthrough & Presentation Delivered by Riki Rivaldi",
      "Commemorative Group Photo: POLNES PKM Team & Foundation Board"
    ],
    "assets/dokumentasi/proyek-sistem-informasi-logistik": [
      "Desktop Dashboard: Real-time Inbound & Outbound Goods Entry",
      "Settings Module: Multi-Device Sync & Bulk CSV Data Import",
      "Smartphone View: Risgold Inventory Movement & Mutasi Dashboard",
      "Smartphone View: System Configurations & JSON Database Backup"
    ],
    "assets/dokumentasi/magang-bankaltimtara": [
      "Daily Physical Transaction Voucher Verification & Reconciliation",
      "Coordination & Performance Evaluation Meeting in Boardroom",
      "Internship Farewell Ceremony with Mentors & Sharia Division Colleagues",
      "Group Commemorative Photo: Bankaltimtara Sharia Officers & Staff"
    ],
    "assets/dokumentasi/pendidikan-polnes": [
      "Classroom Camraderie: POLNES Diploma in Accounting Students",
      "Accounting Department Graduation Judiciary Ceremony (Aug 20, 2026)",
      "Commencement Ceremony & Diploma Conferral (A.Md.Ak. Degree)"
    ]
  }
};

/**
 * Switch and apply selected language across entire DOM
 * @param {'id'|'en'} lang
 */
function setLanguage(lang) {
  if (!I18N_DATA[lang]) lang = 'id';
  const dict = I18N_DATA[lang];

  // 1. Update Document Meta
  document.documentElement.lang = lang;
  if (dict.pageTitle) document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.pageDesc) metaDesc.setAttribute('content', dict.pageDesc);

  // 2. Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // 3. Update placeholders with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // 4. Update titles/aria-labels with data-i18n-title
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) {
      el.setAttribute('title', dict[key]);
    }
  });

  // 5. Update Gallery Captions in DOM dataset
  const captionsDict = GALLERY_CAPTIONS[lang] || GALLERY_CAPTIONS.id;
  document.querySelectorAll('.doc-gallery').forEach(gal => {
    const folder = gal.dataset.folder;
    if (folder && captionsDict[folder]) {
      gal.dataset.captions = captionsDict[folder].join('|');
      // Update slots if already rendered
      const slots = gal.querySelectorAll('.doc-slot.filled');
      slots.forEach((slot, idx) => {
        const cap = captionsDict[folder][idx];
        if (cap) {
          slot.title = cap;
          const img = slot.querySelector('img');
          if (img) img.alt = cap;
        }
      });
      // Update count badge text
      const head = gal.parentElement?.querySelector('.doc-gallery-head .doc-count');
      if (head) {
        const total = gal.dataset.count || '3';
        const filledCount = gal.querySelectorAll('.doc-slot.filled').length;
        head.textContent = `${filledCount}/${total} ${dict.photoUnit || 'foto'}`;
      }
    }
  });

  // 6. Update Active State of Language Buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === lang) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });

  // 7. Save preference to localStorage
  try {
    localStorage.setItem('portfolio_language', lang);
  } catch (e) {
    /* storage quota or private mode fallback */
  }

  // Dispatch custom event for components
  window.dispatchEvent(new CustomEvent('portfolioLanguageChanged', { detail: { lang } }));
}

/**
 * Initialize language switcher on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
  // Determine starting language: stored preference or 'id' default
  let initialLang = 'id';
  try {
    const saved = localStorage.getItem('portfolio_language');
    if (saved && (saved === 'id' || saved === 'en')) {
      initialLang = saved;
    }
  } catch (e) {}

  // Attach click listeners to all .lang-btn
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      setLanguage(targetLang);
    });
  });

  // Apply initial language
  setLanguage(initialLang);
});
