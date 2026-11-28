/**
 * i18n.js - Internationalization Engine & Translations (ID & EN)
 * Portofolio Neubrutalist - Riki Rivaldi, A.Md.Ak.
 */

const I18N_DATA = {
  id: {
    // Meta & Document
    pageTitle: "Riki Rivaldi, A.Md.Ak. - Staf Akuntansi & Rekonsiliasi Keuangan",
    pageDesc: "Portofolio Riki Rivaldi, A.Md.Ak. - Lulusan D3 Akuntansi POLNES tersertifikasi BNSP Teknisi Akuntansi Madya. Berfokus pada siklus akuntansi (GL, AP, AR), rekonsiliasi bank, kontrol persediaan, dan laporan keuangan sesuai SAK.",

    // Navbar & Mobile Menu
    navAbout: "Tentang",
    navExperience: "Pengalaman",
    navSkills: "Keahlian",
    navProjects: "Studi Kasus",
    navCertificates: "Sertifikat",
    navContact: "Kontak",
    navCta: "Hubungi Saya →",
    mobileCta: "Hubungi Saya",
    navRebuild: "Animasi Build",
    mobileRebuild: "Animasi Build",

    // Hero Section
    heroBadge: "Terbuka untuk Peluang Karier",
    heroGreeting: "Halo, Saya",
    heroRole: "Staf Akuntansi & Rekonsiliasi Keuangan",
    heroBio: "Lulusan D3 Akuntansi <strong style=\"color:#0F1E3A;\">Politeknik Negeri Samarinda (A.Md.Ak.)</strong>. Terbiasa menangani pencatatan transaksi harian, rekonsiliasi data keuangan, kontrol persediaan, hingga penyusunan laporan keuangan sesuai SAK.",
    heroContactBtn: "Hubungi Saya",
    heroJobstreetBtn: "Jobstreet Profile",
    heroStatGpaLabel: "IPK D3 Akuntansi",
    heroStatBnspLabel: "Teknisi Akuntansi Madya",
    heroStatProjectsLabel: "Samarinda · 2026",
    heroLocation: "📍 Samarinda, Kalimantan Timur",

    // Focus Banner
    bannerTitle1: "Siklus Akuntansi",
    bannerDegreeDesc: "Buku Besar · Utang & Piutang (GL / AP / AR)",
    bannerTitle2: "Rekonsiliasi & Kontrol",
    bannerPolnesDesc: "Verifikasi Transaksi & Kartu Persediaan",
    bannerTitle3: "Pelaporan Keuangan",
    bannerStatusDesc: "Standar PSAK & SAK EMKM",

    // Pinned Section: Tentang Saya
    aboutSectionMark: "★ Tentang Saya",
    aboutHeading: "Kerja <span class=\"neo-highlight\">Akuntansi</span> yang Rapi & Akurat",
    aboutP1: "Saya Riki Rivaldi, lulusan D3 Akuntansi Politeknik Negeri Samarinda. Saya menyukai pekerjaan yang teratur - mulai dari memeriksa bukti transaksi, mencocokkan saldo, sampai menyusun laporan keuangan yang siap dipakai manajemen.",
    pinNav1: "Cara Kerja & Fokus Utama",
    pinNav2: "Ruang Lingkup Pekerjaan",
    pinNav3: "Peran Excel & Data di Balik Layar",
    aboutCareerGoalTitle: "🎯 Posisi yang Dicari",
    aboutCareerGoalDesc: "Staf Akuntansi, Staf Keuangan, atau Administrasi & Rekonsiliasi Keuangan.",
    pinCard1Tag: "01 · Cara Kerja",
    pinCard1Title: "Tertib dari Bukti Transaksi hingga Laporan",
    pinCard1Desc: "Bagi saya, laporan keuangan yang baik dimulai dari kerapian pencatatan harian. Setiap angka harus bisa ditelusuri balik ke bukti fisiknya agar minim selisih saat pemeriksaan.",
    pinCard1B1: "Memeriksa kelengkapan dokumen sumber sebelum masuk ke jurnal harian.",
    pinCard1B2: "Mencocokkan catatan buku dengan rekening koran dan stok fisik secara berkala.",
    pinCard1B3: "Menyusun laporan keuangan sesuai kaidah PSAK dan SAK EMKM.",
    pinCard2Tag: "02 · Ruang Lingkup",
    pinCard2Title: "Pekerjaan Akuntansi yang Siap Saya Tangani",
    pinCard2Desc: "Area operasional keuangan yang sudah saya pelajari di bangku kuliah, uji kompetensi, dan praktik langsung:",
    aboutTagAccountingStaff: "Jurnal & Buku Besar (GL)",
    aboutTag2: "Utang & Piutang (AP / AR)",
    aboutTag3: "Rekonsiliasi Bank & Kas",
    aboutTag4: "Kartu Persediaan & Stock Opname",
    aboutTag5: "Laporan Laba Rugi & Neraca",
    aboutTag6: "Administrasi Perpajakan Dasar",
    pinCard3Tag: "03 · Di Balik Layar",
    pinCard3Title: "Excel & Pengolahan Data sebagai Alat Bantu",
    pinCard3Desc: "Keahlian utama saya tetap di akuntansi. Kemampuan Excel lanjutan (Pivot Table, formula, Macro VBA) dan basis data saya gunakan di balik layar untuk mengurangi pekerjaan manual yang berulang, sehingga rekap bulanan lebih cepat dan risiko salah ketik berkurang.",
    pinCard3Chip1: "Validasi Data",

    // Horizontal Scrolling Experience Section (3 Focused Cards)
    expSectionMark: "💼 Pengalaman",
    expHeading: "Pengalaman Magang, Praktik & <span class=\"neo-highlight\">Pendidikan</span>",
    expScrollHint: "Scroll ke bawah atau geser ke samping →",
    hCard1Badge: "Magang Perbankan",
    hCard1Period: "Juni - Juli 2025",
    hCard1Role: "Staf Magang - Financing Recovery & Operasional Syariah",
    hCard1Org: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    hCard1RespLabel: "Yang Dikerjakan",
    hCard1B1: "Memeriksa dan mencocokkan bukti transaksi fisik harian dengan laporan sistem bank cabang agar pencatatan jurnal sesuai prosedur.",
    hCard1B2: "Membuat rekap data keuangan lintas periode dengan Excel dan Macro VBA, mempercepat proses dari <strong style=\"color:#D4FF4F;\">2 jam menjadi 10 menit (92%)</strong>.",
    hCard1CompLabel: "Kompetensi Diperoleh",
    expInternTagRecon: "Rekonsiliasi Bank",
    expInternTagSyariah: "Operasional Syariah",
    expInternViewCert: "Lihat Sertifikat Magang →",
    expInternDownloadPdf: "Unduh PDF",

    hCard2Badge: "Praktik & Pengabdian",
    hCard2Period: "2025 - 2026",
    hCard2Role: "Perancangan Pencatatan & Pembukuan Unit Usaha",
    hCard2Org: "UMKM, Toko Agen & Yayasan Mitra · Samarinda & Kukar",
    hCard2B1: "Membantu mitra usaha dan yayasan merapikan pembukuan dari catatan manual ke pencatatan teratur yang mudah dicek setiap bulan.",
    hCard2B2: "Menyusun format validasi transaksi, kontrol mutasi stok (FIFO & Average), buku kas, hingga laporan laba rugi sederhana.",
    hCard2Tag1: "Pembukuan UMKM",
    hCard2Tag2: "Kontrol Stok",
    hCard2Tag3: "Pendampingan",
    hCard2ViewProj: "Lihat Studi Kasus →",

    hCard5Badge: "Pendidikan & Sertifikasi",
    hCard5Period: "2023 - 2026",
    hCard5Role: "D3 Akuntansi (A.Md.Ak.) & Uji Kompetensi BNSP",
    hCard5Org: "Politeknik Negeri Samarinda (POLNES) · LSP POLNES",
    hCard5SubLabel: "Capaian Akademik",
    hCard5B1: "Lulus dengan <strong>IPK 3.59 / 4.00</strong> (Sangat Memuaskan). Tugas Akhir membahas SIA pencatatan transaksi, kartu persediaan, dan laporan keuangan berbasis Excel VBA.",
    hCard5B2: "Tersertifikasi <strong>BNSP Skema Teknisi Akuntansi Madya</strong> (Okt 2026) serta TOEFL Prediction skor 410 (Agu 2026).",
    eduTagGpa: "IPK 3.59",
    eduTagLsp: "BNSP Teknisi Madya",
    hCard5ViewBnsp: "Lihat Sertifikat BNSP →",

    expDocsHeading: "📸 Bukti Dokumentasi Magang & Akademik",
    expInternGalleryTitle: "🏦 Dokumentasi Magang Bankaltimtara",
    eduGalleryTitle: "🎓 Dokumentasi Pendidikan D3 Akuntansi POLNES",

    // Skills Section
    skillsSectionMark: "📒 Keahlian",
    skillsHeading: "Keahlian & <span class=\"neo-highlight\">Alat Kerja</span>",
    skillsSubheading: "Ringkasan kemampuan akuntansi utama beserta perangkat pengolahan data yang biasa saya gunakan.",
    skillCat1Title: "Akuntansi & Keuangan",
    skillCat1Badge: "Utama",
    skillAcc1: "Siklus Akuntansi (GL, AP, AR)",
    skillAcc2: "Laporan Keuangan (PSAK & SAK EMKM)",
    skillAcc3: "Rekonsiliasi Bank & Verifikasi",
    skillAcc4: "Kontrol Persediaan & Stock Opname",
    skillAcc5: "Perpajakan Dasar & Administrasi Kas",
    skillCat2Title: "Alat Pengolahan Data",
    skillCat2Badge: "Alat Kerja",
    skillExcel1: "Microsoft Excel (Pivot, Lookup, Validasi)",
    skillExcel2: "Excel Macro VBA & UserForm",
    skillExcel3: "Sistem Informasi Akuntansi (SIA)",
    skillExcel4: "Basis Data (SQL / PostgreSQL)",
    skillExcel5: "Google Sheets & Apps Script",
    skillCat3Title: "Pola Kerja",
    skillCat3Badge: "Sikap Kerja",
    skillCat3Desc: "Kebiasaan kerja yang saya jaga saat menangani dokumen dan laporan keuangan:",
    softSkill1: "Teliti & Rapi",
    softSkill2: "Analisis Data Keuangan",
    softSkill3: "Kerja Terstruktur",
    softSkill4: "Kepatuhan Prosedur",
    softSkill5: "Tepat Tenggat",
    softSkill6: "Kerja Tim",
    skillCat4Title: "Teknis Tambahan",
    skillCat4Badge: "Di Balik Layar",
    skillCat4Desc: "Dipakai seperlunya untuk membantu rekap data dan membuat alat bantu kerja internal:",
    skillSup1: "Google Apps Script",
    skillSup2: "SQLite & Supabase",
    skillSup3: "Otomatisasi Rekap",
    skillSup4: "HTML & JavaScript",
    skillSup5: "Draw.io",
    skillSup6: "MS Word & PowerPoint",

    // Projects Section (Case Studies)
    projectsSectionMark: "📁 Studi Kasus",
    projectsHeading: "Studi Kasus & <span class=\"neo-highlight\">Implementasi</span>",
    projectsSubheading: "Beberapa penerapan pencatatan akuntansi, kontrol stok, dan rekap data yang pernah saya kerjakan.",
    docGalleryLabel: "📸 Dokumentasi",
    screenshotPending: "Screenshot Menyusul",

    // Project HKI
    projHkiBadge: "HAKI · DJKI",
    projHkiYear: "2026 · Hak Cipta Kemenkum RI",
    projHkiTitle: "Aplikasi Pencatatan 'PO-lne-S Mikro Loa Lepu'",
    projHkiDesc: "Aplikasi pencatatan transaksi usaha mikro yang dirancang bersama tim pengabdian POLNES untuk membantu pelaku usaha di Desa Loa Lepu, Kutai Kartanegara, dan tercatat resmi di DJKI Kemenkum RI.",
    projHkiTag1: "Pencatatan Usaha",
    projHkiTag2: "Usaha Mikro",
    projHkiTag3: "Kutai Kartanegara",
    projHkiViewCert: "Lihat Sertifikat HKI →",
    projHkiDownloadPdf: "Unduh PDF",
    projHkiCoverTitle: "Hak Cipta Terdaftar",
    projHkiCoverSub: "No. Pencatatan 001542654",

    // Project 1 - SIA VBA
    proj1Badge: "Tugas Akhir",
    proj1Title: "Pembukuan & Kontrol Stok Excel VBA",
    proj1Subtitle: "Toko Agen Sosis Azizah",
    proj1Desc: "Mengganti pencatatan manual menjadi buku besar, kartu stok FIFO, dan laporan keuangan bulanan sesuai SAK EMKM di Microsoft Excel agar selisih barang lebih cepat terdeteksi saat stock opname.",
    proj1Role: "Perancang Sistem Pencatatan & Laporan Keuangan",

    // Project 2 - Kasir & Akuntansi
    proj2Badge: "Kasir & Akuntansi",
    proj2Title: "Kasir Ritel & Laporan Keuangan Otomatis",
    proj2Subtitle: "Pencatatan Kas, Utang/Piutang & Stok",
    proj2Desc: "Menyatukan pencatatan kasir harian dengan buku kas, catatan utang-piutang (AR/AP), dan kartu persediaan sehingga laporan laba rugi bisa langsung dilihat setiap tutup shift.",
    proj2Role: "Perancang Alur & Logika Akuntansi",

    // Project 3 - Yayasan PKM
    proj3Badge: "PKM-PM POLNES",
    proj3Title: "Administrasi & Basis Data Yayasan",
    proj3Subtitle: "Yayasan At-Tarbiyyah Wijaya Kusuma",
    proj3Desc: "Menyusun penyimpanan data pendaftaran dan rekap administrasi terpusat berbasis PostgreSQL (Supabase) agar arsip dan laporan operasional yayasan lebih tertata.",
    proj3Role: "Pengelola Basis Data - Program PKM-PM POLNES",
    proj3LiveDemo: "Kunjungi Website →",

    // Project 4 - Mutasi Barang & Kas
    proj4Badge: "Kontrol Persediaan",
    proj4Year: "2026 · Mutasi Barang & Kas",
    proj4Title: "Pencatatan Arus Barang & Kas Usaha",
    proj4Subtitle: "Penilaian Persediaan Metode Rata-Rata",
    proj4Desc: "Alat pencatatan keluar-masuk barang dan arus kas operasional untuk memudahkan pemantauan nilai stok menggunakan metode rata-rata (Average Method).",
    proj4TagOffline: "Mutasi Barang",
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
    pageTitle: "Riki Rivaldi, A.Md.Ak. - Accounting & Financial Reconciliation",
    pageDesc: "Portfolio of Riki Rivaldi, A.Md.Ak. - D3 Accounting Graduate from POLNES certified by BNSP as Associate Accounting Technician. Focused on accounting cycles (GL, AP, AR), bank reconciliation, inventory control, and SAK financial reporting.",

    // Navbar & Mobile Menu
    navAbout: "About",
    navExperience: "Experience",
    navSkills: "Skills",
    navProjects: "Case Studies",
    navCertificates: "Certificates",
    navContact: "Contact",
    navCta: "Contact Me →",
    mobileCta: "Contact Me",
    navRebuild: "Build Animation",
    mobileRebuild: "Build Animation",

    // Hero Section
    heroBadge: "Open to Career Opportunities",
    heroGreeting: "Hello, I am",
    heroRole: "Accounting & Financial Reconciliation",
    heroBio: "Diploma III Accounting graduate from <strong style=\"color:#0F1E3A;\">State Polytechnic of Samarinda (A.Md.Ak.)</strong>. Experienced in daily bookkeeping, financial reconciliation, inventory control, and SAK-compliant financial statements.",
    heroContactBtn: "Get in Touch",
    heroJobstreetBtn: "Jobstreet Profile",
    heroStatGpaLabel: "D3 Accounting GPA",
    heroStatBnspLabel: "Associate Accounting Tech.",
    heroStatProjectsLabel: "Samarinda · 2026",
    heroLocation: "📍 Samarinda, East Kalimantan",

    // Focus Banner
    bannerTitle1: "Accounting Cycle",
    bannerDegreeDesc: "General Ledger · Accounts Payable & Receivable",
    bannerTitle2: "Reconciliation & Control",
    bannerPolnesDesc: "Voucher Verification & Inventory Cards",
    bannerTitle3: "Financial Reporting",
    bannerStatusDesc: "PSAK & SAK EMKM Standards",

    // Pinned Section: About Me
    aboutSectionMark: "★ About Me",
    aboutHeading: "Neat & Accurate <span class=\"neo-highlight\">Accounting</span> Work",
    aboutP1: "I am Riki Rivaldi, a D3 Accounting graduate from State Polytechnic of Samarinda. I enjoy structured work - from checking source vouchers and matching balances to preparing clear financial statements management can rely on.",
    pinNav1: "How I Work & Core Focus",
    pinNav2: "Accounting Scope",
    pinNav3: "Excel & Data Behind the Scenes",
    aboutCareerGoalTitle: "🎯 Target Roles",
    aboutCareerGoalDesc: "Accounting Staff, Finance Staff, or Financial Administration & Reconciliation.",
    pinCard1Tag: "01 · Work Approach",
    pinCard1Title: "Disciplined from Source Vouchers to Statements",
    pinCard1Desc: "Reliable financial statements start with clean daily recording. Every figure should trace back clearly to physical proof to prevent discrepancies during reviews.",
    pinCard1B1: "Checking source document completeness before posting daily journal entries.",
    pinCard1B2: "Matching ledger records against bank statements and physical stock periodically.",
    pinCard1B3: "Preparing financial statements in line with PSAK and SAK EMKM.",
    pinCard2Tag: "02 · Work Scope",
    pinCard2Title: "Accounting Tasks I Am Ready to Handle",
    pinCard2Desc: "Day-to-day financial operations covered through my coursework, competency assessment, and field practice:",
    aboutTagAccountingStaff: "Journals & General Ledger (GL)",
    aboutTag2: "Payables & Receivables (AP / AR)",
    aboutTag3: "Bank & Cash Reconciliation",
    aboutTag4: "Inventory Cards & Stock Opname",
    aboutTag5: "Income Statement & Balance Sheet",
    aboutTag6: "Basic Tax Administration",
    pinCard3Tag: "03 · Behind the Scenes",
    pinCard3Title: "Excel & Data Processing as Supporting Tools",
    pinCard3Desc: "My main focus remains accounting. I use advanced Excel (Pivot Tables, formulas, Macro VBA) and databases behind the scenes to cut repetitive manual recap work, making monthly reporting faster with fewer entry errors.",
    pinCard3Chip1: "Data Validation",

    // Horizontal Scrolling Experience Section (3 Focused Cards)
    expSectionMark: "💼 Experience",
    expHeading: "Internship, Field Practice & <span class=\"neo-highlight\">Education</span>",
    expScrollHint: "Scroll down or swipe sideways →",
    hCard1Badge: "Banking Internship",
    hCard1Period: "June - July 2025",
    hCard1Role: "Intern Staff - Financing Recovery & Sharia Operations",
    hCard1Org: "PT BPD Kaltim Kaltara (Bankaltimtara) · Samarinda",
    hCard1RespLabel: "What I Did",
    hCard1B1: "Checked and matched daily physical transaction vouchers against branch banking system reports to keep journal records accurate.",
    hCard1B2: "Built an automated cross-period Excel & Macro VBA recap template, cutting report prep from <strong style=\"color:#D4FF4F;\">2 hours to 10 minutes (92%)</strong>.",
    hCard1CompLabel: "Skills Gained",
    expInternTagRecon: "Bank Reconciliation",
    expInternTagSyariah: "Sharia Operations",
    expInternViewCert: "View Internship Certificate →",
    expInternDownloadPdf: "Download PDF",

    hCard2Badge: "Field Practice & Service",
    hCard2Period: "2025 - 2026",
    hCard2Role: "Bookkeeping & AIS Design for Local Entities",
    hCard2Org: "MSMEs, Wholesale Store & Foundation · Samarinda & Kukar",
    hCard2B1: "Helped partner businesses and a foundation move from paper logs to orderly monthly bookkeeping that is easy to review.",
    hCard2B2: "Set up transaction validation formats, stock mutation tracking (FIFO & Average), cash books, and straightforward income statements.",
    hCard2Tag1: "MSME Bookkeeping",
    hCard2Tag2: "Stock Control",
    hCard2Tag3: "User Onboarding",
    hCard2ViewProj: "View Case Studies →",

    hCard5Badge: "Education & Certification",
    hCard5Period: "2023 - 2026",
    hCard5Role: "D3 Accounting (A.Md.Ak.) & BNSP Assessment",
    hCard5Org: "State Polytechnic of Samarinda (POLNES) · LSP POLNES",
    hCard5SubLabel: "Academic Milestones",
    hCard5B1: "Graduated with <strong>GPA 3.59 / 4.00</strong> (High Distinction). Final project focused on an Excel VBA system for transaction recording, stock cards, and financial statements.",
    hCard5B2: "Certified <strong>BNSP Associate Accounting Technician</strong> (Oct 2026) and TOEFL Prediction score 410 (Aug 2026).",
    eduTagGpa: "GPA 3.59",
    eduTagLsp: "BNSP Associate Tech.",
    hCard5ViewBnsp: "View BNSP Certificate →",

    expDocsHeading: "📸 Internship & Academic Documentation",
    expInternGalleryTitle: "🏦 Bankaltimtara Internship Documentation",
    eduGalleryTitle: "🎓 POLNES D3 Accounting Documentation",

    // Skills Section
    skillsSectionMark: "📒 Skills",
    skillsHeading: "Skills & <span class=\"neo-highlight\">Work Tools</span>",
    skillsSubheading: "Overview of my core accounting abilities alongside the data tools I regularly use.",
    skillCat1Title: "Accounting & Finance",
    skillCat1Badge: "Primary",
    skillAcc1: "Accounting Cycle (GL, AP, AR)",
    skillAcc2: "Financial Statements (PSAK & SAK EMKM)",
    skillAcc3: "Bank Reconciliation & Verification",
    skillAcc4: "Inventory Control & Stock Opname",
    skillAcc5: "Basic Tax & Cash Administration",
    skillCat2Title: "Data Processing Tools",
    skillCat2Badge: "Work Tools",
    skillExcel1: "Microsoft Excel (Pivot, Lookup, Validation)",
    skillExcel2: "Excel Macro VBA & UserForms",
    skillExcel3: "Accounting Information Systems (AIS)",
    skillExcel4: "Databases (SQL / PostgreSQL)",
    skillExcel5: "Google Sheets & Apps Script",
    skillCat3Title: "Work Habits",
    skillCat3Badge: "Work Style",
    skillCat3Desc: "Habits I uphold when handling financial documents and reports:",
    softSkill1: "Detail-Oriented & Neat",
    softSkill2: "Financial Data Analysis",
    softSkill3: "Structured Workflow",
    softSkill4: "Procedure Compliance",
    softSkill5: "Deadline Discipline",
    softSkill6: "Teamwork",
    skillCat4Title: "Additional Tech Skills",
    skillCat4Badge: "Behind the Scenes",
    skillCat4Desc: "Used as needed to speed up data recaps and build internal work helpers:",
    skillSup1: "Google Apps Script",
    skillSup2: "SQLite & Supabase",
    skillSup3: "Recap Automation",
    skillSup4: "HTML & JavaScript",
    skillSup5: "Draw.io",
    skillSup6: "MS Word & PowerPoint",

    // Projects Section (Case Studies)
    projectsSectionMark: "📁 Case Studies",
    projectsHeading: "Case Studies & <span class=\"neo-highlight\">Implementation</span>",
    projectsSubheading: "Selected applications of accounting recording, stock control, and data recaps I have built.",
    docGalleryLabel: "📸 Documentation",
    screenshotPending: "Screenshot Coming Soon",

    // Project HKI
    projHkiBadge: "Copyright · DJKI",
    projHkiYear: "2026 · Ministry of Law Copyright",
    projHkiTitle: "'PO-lne-S Mikro Loa Lepu' Recording App",
    projHkiDesc: "Micro-business transaction recording app built with the POLNES community service team for local entrepreneurs in Loa Lepu Village, Kutai Kartanegara, officially registered with DJKI.",
    projHkiTag1: "Business Recording",
    projHkiTag2: "Micro Enterprise",
    projHkiTag3: "Kutai Kartanegara",
    projHkiViewCert: "View Copyright Certificate →",
    projHkiDownloadPdf: "Download PDF",
    projHkiCoverTitle: "Registered Copyright",
    projHkiCoverSub: "Registration No. 001542654",

    // Project 1 - SIA VBA
    proj1Badge: "Final Project",
    proj1Title: "Excel VBA Bookkeeping & Stock Control",
    proj1Subtitle: "Azizah Sausage Wholesale Store",
    proj1Desc: "Replaced manual books with ledgers, FIFO stock cards, and monthly SAK EMKM financial statements in Microsoft Excel so inventory variances are spotted faster during stock opname.",
    proj1Role: "Accounting & Reporting System Designer",

    // Project 2 - Cashier & Accounting
    proj2Badge: "Cashier & Accounting",
    proj2Title: "Retail Cashier & Automated Financial Reports",
    proj2Subtitle: "Cash, Payables/Receivables & Stock Tracking",
    proj2Desc: "Connected daily cashier sales with cash books, AR/AP tracking, and stock cards so income statements are ready immediately after closing a shift.",
    proj2Role: "Accounting Flow & Logic Designer",

    // Project 3 - Yayasan PKM
    proj3Badge: "PKM-PM POLNES",
    proj3Title: "Foundation Administration & Database",
    proj3Subtitle: "At-Tarbiyyah Wijaya Kusuma Foundation",
    proj3Desc: "Structured a centralized PostgreSQL (Supabase) database for student admissions and administrative records to keep operational reporting orderly.",
    proj3Role: "Database Organizer - POLNES PKM-PM Program",
    proj3LiveDemo: "Visit Website →",

    // Project 4 - Goods & Cash Flow
    proj4Badge: "Inventory Control",
    proj4Year: "2026 · Goods & Cash Movement",
    proj4Title: "Goods Movement & Business Cash Flow Log",
    proj4Subtitle: "Average Inventory Costing Method",
    proj4Desc: "Recording tool for inbound-outbound stock and operational cash flow to track inventory value cleanly using the Average Costing Method.",
    proj4TagOffline: "Stock Mutation",
    proj4TagAverage: "Average Cost Method",
    proj4TagCashFlow: "Cash Flow",
    proj4Role: "Inventory & Cash Flow Designer",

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
