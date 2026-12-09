/**
 * Bilingual i18n Engine (ID / EN) & Project Data Store
 * Portfolio Riki Rivaldi, A.Md.Ak. - Liquid Glass Edition
 */
(function () {
  const STORAGE_KEY = 'portfolio_lang';

  const TRANSLATIONS = {
    id: {
      pageTitle: 'Riki Rivaldi, A.Md.Ak. - Portofolio Akuntansi & Keuangan',
      pageDesc: 'Portofolio Riki Rivaldi, A.Md.Ak. - Lulusan D3 Akuntansi POLNES (IPK 3.59), tersertifikasi BNSP Teknisi Akuntansi Madya.',

      navAbout: 'Tentang',
      navSkills: 'Keahlian',
      navProjects: 'Studi Kasus',
      navExperience: 'Pengalaman',
      navCertificates: 'Sertifikat',
      navContact: 'Kontak',
      navCta: 'Hubungi saya',
      mobileCta: 'Hubungi saya',

      heroBadge: 'Fresh Graduate · Terbuka untuk posisi Staf Akuntansi & Keuangan',
      heroTitleTop: 'Riki Rivaldi,',
      heroTitleAccent: 'Akuntansi & Keuangan.',
      heroTagLeft: 'akuntansi',
      heroTagRight: 'rekonsiliasi',
      heroSubcopy: 'Fresh graduate D3 Akuntansi (A.Md.Ak.) POLNES - IPK 3.59, tersertifikasi BNSP Teknisi Akuntansi Madya.',
      heroCtaProjects: 'Lihat studi kasus',
      heroCtaContact: 'Hubungi saya',

      aboutEyebrow: 'Tentang saya',
      aboutTitleA: 'Profil singkat &',
      aboutTitleB: 'fokus kerja',
      aboutDesc: 'Saya Riki Rivaldi, A.Md.Ak., fresh graduate D3 Akuntansi di Samarinda, Kalimantan Timur. Saya menangani pencatatan transaksi, verifikasi dokumen bukti, rekonsiliasi saldo, hingga penyusunan laporan keuangan sesuai PSAK dan SAK EMKM.',
      aboutCta: 'Lihat keahlian',

      stat1Desc: 'IPK fresh graduate D3 Akuntansi (A.Md.Ak.) Politeknik Negeri Samarinda dengan dasar jurnal, buku besar, dan laporan keuangan.',
      stat1Label: 'Pendidikan',
      stat1Meta: 'POLNES Samarinda · 2026',

      stat2Desc: 'Efisiensi waktu rekap laporan bulanan saat magang di Bankaltimtara - dari 2 jam menjadi 10 menit melalui Excel lanjutan dan Macro VBA.',
      stat2Label: 'Pengalaman Magang',
      stat2Meta: 'PT BPD Kaltim Kaltara · 2025',

      stat3Desc: 'Dinyatakan kompeten pada Skema Teknisi Akuntansi Madya oleh LSP Politeknik Negeri Samarinda beserta 1 Hak Cipta terdaftar di DJKI.',
      stat3Label: 'Sertifikasi',
      stat3Meta: 'LSP POLNES · Oktober 2026',

      skillShowcaseTitle: 'Alur Kerja Akuntansi',
      skillShowcaseBadge: 'Hard Skill & Alat',
      mockRow1: 'Bukti Transaksi vs Jurnal',
      mockRow2: 'Kartu Stok FIFO & Average',
      mockRow3: 'Neraca & Laba Rugi',
      skillSub1Title: 'Akuntansi & Pelaporan',
      skillSub1Desc: 'Jurnal harian, buku besar (GL), utang-piutang (AP/AR), rekonsiliasi bank, dan laporan SAK EMKM / PSAK.',
      skillSub2Title: 'Perangkat Kerja',
      skillSub2Desc: 'Microsoft Excel lanjutan, Macro VBA, Google Sheets, MS Word/PowerPoint, serta basis data dasar untuk rekap.',
      skillShowcaseLink: 'Lihat penerapannya di studi kasus',

      skillsEyebrow: 'Keahlian',
      skillsTitleA: 'Hard skill &',
      skillsTitleB: 'soft skill',
      pillar1Title: 'Siklus Akuntansi & Pelaporan Keuangan',
      pillar1Desc: 'Pencatatan jurnal, posting buku besar (GL), neraca saldo, hingga penyusunan laporan laba rugi dan neraca sesuai PSAK & SAK EMKM.',
      pillar2Title: 'Rekonsiliasi, AP/AR & Persediaan',
      pillar2Desc: 'Verifikasi bukti fisik terhadap laporan sistem, kontrol utang-piutang (AP/AR), kartu persediaan metode FIFO & Average, serta perpajakan dasar.',
      pillar3Title: 'Pengolahan Data Excel & Otomatisasi Rekap',
      pillar3Desc: 'Microsoft Excel (PivotTable, VLOOKUP/XLOOKUP, SUMIFS), Macro VBA, dan Google Sheets untuk membantu rekap rutin lebih cepat dan minim salah ketik.',
      pillar4Title: 'Soft Skill & Sikap Kerja',
      pillar4Desc: 'Teliti terhadap detail angka, kerja terstruktur, patuh prosedur internal, manajemen waktu sesuai jadwal tutup buku, dan terbiasa bekerja sama dalam tim.',
      skillExtra1: 'UPA Bahasa POLNES · Agu 2026',
      skillExtra2: 'No. Pencatatan 001542654 · Okt 2026',
      skillsCta: 'Lihat riwayat pengalaman',

      workEyebrow: 'Pola kerja',
      workTitleA: 'Kebiasaan kerja',
      workTitleB: 'di lapangan',
      workSwipeHint: 'Geser kartu ke samping →',
      w1Title: 'Verifikasi bukti sumber',
      w1Desc: 'Memeriksa kelengkapan nota dan dokumen sebelum dicatat ke jurnal.',
      w2Title: 'Rekonsiliasi berkala',
      w2Desc: 'Mencocokkan catatan buku dengan mutasi kas, bank, dan stok fisik.',
      w3Title: 'Mengacu standar',
      w3Desc: 'Menyusun laporan keuangan mengikuti ketentuan PSAK dan SAK EMKM.',
      w4Title: 'Arsip mudah ditelusuri',
      w4Desc: 'Menata berkas fisik dan digital secara rapi untuk kebutuhan audit.',
      w5Title: 'Rekap Excel rapi',
      w5Desc: 'Memakai rumus dan VBA untuk mengurangi risiko salah hitung manual.',
      w6Title: 'Paham alur operasional',
      w6Desc: 'Menghubungkan proses kasir, persediaan, dan pencatatan pembukuan.',
      w7Title: 'Tepat tenggat',
      w7Desc: 'Menyelesaikan rekap harian dan laporan berkala sesuai jadwal.',
      w8Title: 'Komunikasi jelas',
      w8Desc: 'Koordinasi terbuka dengan tim operasional, cabang, maupun pimpinan.',

      projectsEyebrow: 'Studi kasus',
      projectsTitleA: 'Proyek &',
      projectsTitleB: 'implementasi',
      filterAll: 'Semua (8)',
      filterFinance: 'Akuntansi & Keuangan',
      filterPos: 'POS & Persediaan',
      filterAdmin: 'Administrasi & Web',

      pKaskuTitle: 'KASKU - Aplikasi Keuangan Pribadi',
      pKaskuShort: 'Analisa arus kas, hutang-piutang jatuh tempo, dan pertumbuhan aset pribadi secara offline di Android.',
      pAngkringanTitle: 'POS & Laba Rugi - Angkringan Jogja',
      pAngkringanShort: 'Kasir offline dengan manajemen menu, supplier, utang-piutang, absensi, buku kas, dan laporan laba rugi.',
      pHkiTitle: 'PO-lne-S Mikro Loa Lepu',
      pHkiShort: 'Aplikasi pencatatan usaha mikro bersama tim pengabdian POLNES di Kutai Kartanegara, terdaftar resmi di DJKI Kemenkum RI.',
      pVbaTitle: 'Pembukuan & Stok Excel VBA - Sosis Azizah',
      pVbaShort: 'Sistem buku besar, kartu persediaan FIFO, dan laporan keuangan SAK EMKM di Microsoft Excel VBA.',
      pTkTitle: 'Website & Administrasi TK Abadi Pertiwi',
      pTkShort: 'Website sekolah, PPDB online 4 tahap, portal siswa Dapodik, dan panel TU dengan ekspor Excel serta backup JSON.',
      pPosRitelTitle: 'Kasir Ritel & Laporan Keuangan',
      pPosRitelShort: 'Transaksi kasir harian yang terhubung ke buku kas, catatan utang-piutang (AR/AP), dan laporan laba rugi.',
      pYayasanTitle: 'Basis Data Yayasan At-Tarbiyyah',
      pYayasanShort: 'Penyimpanan data pendaftaran dan rekap administrasi terpusat berbasis PostgreSQL (Supabase).',
      pLogistikTitle: 'Pencatatan Arus Barang & Kas',
      pLogistikShort: 'Pemantauan mutasi barang masuk-keluar dan arus kas operasional dengan metode persediaan rata-rata (Average).',

      btnDownloadApp: 'Unduh Aplikasi',
      btnVisitWeb: 'Kunjungi Website',
      btnViewHki: 'Sertifikat HKI',
      btnDetail: 'Detail & Galeri',
      btnDetailShort: 'Detail',
      modalGalleryLabel: 'Dokumentasi (klik untuk perbesar)',

      expEyebrow: 'Pengalaman',
      expTitleA: 'Pengalaman &',
      expTitleB: 'pendidikan',
      expBarTitle: 'Rekam jejak',
      expBarPdf: 'Sertifikat Magang (PDF)',
      exp1Role: 'Staf Magang - Financing Recovery & Operasional Syariah',
      exp1Org: 'PT BPD Kaltim Kaltara (Bankaltimtara) · Jun - Jul 2025',
      exp1B1: 'Verifikasi dan rekonsiliasi harian bukti transaksi fisik terhadap laporan sistem perbankan cabang.',
      exp1B2: 'Otomatisasi rekapitulasi data bulanan dengan Excel lanjutan & Macro VBA - memangkas waktu dari 2 jam menjadi 10 menit.',
      exp1B3: 'Pengarsipan dan pengecekan kelengkapan dokumen pembiayaan pada Divisi Usaha Syariah.',
      btnViewCert: 'Lihat Sertifikat',

      exp2Role: 'Perancang Sistem Pencatatan & Pembukuan',
      exp2Org: 'Tugas Akhir, Pengabdian POLNES & Mandiri · 2025 - 2026',
      exp2B1: 'Merancang sistem pembukuan Excel VBA, kartu stok FIFO, dan laporan SAK EMKM untuk usaha dagang.',
      exp2B2: 'Menyusun pencatatan kasir, HPP, buku kas, utang-piutang, serta laporan laba rugi untuk usaha mikro dan kuliner.',
      exp2B3: 'Mengembangkan aplikasi keuangan pribadi offline (KASKU) dan sistem administrasi berbasis data untuk yayasan & sekolah.',

      exp3Role: 'D3 Akuntansi (A.Md.Ak.)',
      exp3Org: 'Politeknik Negeri Samarinda · Lulus 2026',
      exp3B1: 'Fresh graduate D3 Akuntansi (A.Md.Ak.) Politeknik Negeri Samarinda dengan IPK 3.59.',
      exp3B2: 'Lulus Uji Kompetensi BNSP Skema Teknisi Akuntansi Madya di LSP POLNES (Oktober 2026).',
      exp3B3: 'TOEFL Prediction skor 410 (UPA Bahasa POLNES) dan peserta Sekolah Pasar Modal BEI.',
      btnViewBnsp: 'Lihat SK BNSP',

      expCtaText: 'Memerlukan CV lengkap atau berkas pendukung untuk proses rekrutmen?',
      expCtaContact: 'Hubungi saya',

      certEyebrow: 'Sertifikasi & Kredensial',
      certTitleA: 'Dokumen',
      certTitleB: 'resmi',
      certHint: 'Klik kartu untuk memperbesar dokumen.',
      c1Tag: 'Ijazah',
      c1Title: 'Ahli Madya Akuntansi (A.Md.Ak.)',
      c1Meta: 'Politeknik Negeri Samarinda · 17 Okt 2026',
      c2Tag: 'Kompeten · BNSP',
      c2Title: 'Teknisi Akuntansi Madya',
      c2Meta: 'LSP Politeknik Negeri Samarinda · 12 Okt 2026',
      c3Tag: 'Hak Cipta · DJKI',
      c3Title: 'Surat Pencatatan Ciptaan - Program Komputer',
      c3Meta: 'Kementerian Hukum RI · 14 Okt 2026',
      c4Tag: 'Magang Perbankan',
      c4Title: 'Sertifikat PKL - Divisi Usaha Syariah',
      c4Meta: 'PT BPD Kaltim Kaltara · 7 Agu 2025',
      c5Tag: 'Skor 410',
      c5Title: 'TOEFL Prediction Test',
      c5Meta: 'UPA Bahasa POLNES · 8 Agu 2026',
      c6Tag: 'Pasar Modal',
      c6Title: 'Sekolah Pasar Modal',
      c6Meta: 'Bursa Efek Indonesia (IDX) · 2023',
      c7Tag: 'Seminar',
      c7Title: 'Accounting Days 2023',
      c7Meta: 'HMJ Akuntansi POLNES · 2023',

      contactEyebrow: 'Kontak',
      contactTitleA: 'Mari',
      contactTitleB: 'terhubung',
      contactSub: 'Terbuka untuk peluang kerja di bidang Staf Akuntansi, Staf Keuangan, atau Administrasi & Rekonsiliasi.',
      contactEmailNote: 'Email utama',
      contactLocNote: 'Indonesia (WITA)',
      formName: 'Nama',
      formNamePh: 'Nama Anda',
      formEmail: 'Email',
      formEmailPh: 'nama@perusahaan.com',
      formSubject: 'Subjek',
      formSubjectPh: 'Peluang Kerja / Pertanyaan',
      formMessage: 'Pesan',
      formMessagePh: 'Tuliskan pesan Anda...',
      formSubmit: 'Kirim via Email',
      formNote: 'Membuka aplikasi email dengan isi pesan terisi otomatis.',

      footerBio: 'Riki Rivaldi, A.Md.Ak. - Fresh graduate D3 Akuntansi Politeknik Negeri Samarinda. Fokus pada pembukuan, rekonsiliasi, dan pelaporan keuangan.',
      footerNavTitle: 'Navigasi',
      footerContactTitle: 'Tautan',
      footerCopy: '© 2026 Riki Rivaldi, A.Md.Ak. · Samarinda, Kalimantan Timur',
    },

    en: {
      pageTitle: 'Riki Rivaldi, A.Md.Ak. - Accounting & Finance Portfolio',
      pageDesc: 'Portfolio of Riki Rivaldi, A.Md.Ak. - D3 Accounting graduate from POLNES (GPA 3.59), BNSP certified Intermediate Accounting Technician.',

      navAbout: 'About',
      navSkills: 'Skills',
      navProjects: 'Case Studies',
      navExperience: 'Experience',
      navCertificates: 'Certificates',
      navContact: 'Contact',
      navCta: 'Contact me',
      mobileCta: 'Contact me',

      heroBadge: 'Fresh Graduate · Open for Accounting & Finance Staff roles',
      heroTitleTop: 'Riki Rivaldi,',
      heroTitleAccent: 'Accounting & Finance.',
      heroTagLeft: 'accounting',
      heroTagRight: 'reconciliation',
      heroSubcopy: 'Fresh graduate in D3 Accounting (A.Md.Ak.) from POLNES - GPA 3.59, BNSP certified Intermediate Accounting Technician.',
      heroCtaProjects: 'View case studies',
      heroCtaContact: 'Contact me',

      aboutEyebrow: 'About me',
      aboutTitleA: 'Profile &',
      aboutTitleB: 'core focus',
      aboutDesc: 'I am Riki Rivaldi, A.Md.Ak., a D3 Accounting fresh graduate in Samarinda, East Kalimantan. I handle transaction recording, source document verification, balance reconciliation, and financial reporting under PSAK and SAK EMKM.',
      aboutCta: 'View skills',

      stat1Desc: 'GPA as a D3 Accounting (A.Md.Ak.) fresh graduate from Politeknik Negeri Samarinda covering journals, general ledger, and financial reporting.',
      stat1Label: 'Education',
      stat1Meta: 'POLNES Samarinda · 2026',

      stat2Desc: 'Monthly reporting time saved during my Bankaltimtara internship - cut from 2 hours to 10 minutes via advanced Excel and Macro VBA.',
      stat2Label: 'Internship',
      stat2Meta: 'PT BPD Kaltim Kaltara · 2025',

      stat3Desc: 'Certified Competent as Intermediate Accounting Technician by LSP Politeknik Negeri Samarinda, plus 1 registered Copyright at DJKI.',
      stat3Label: 'Certification',
      stat3Meta: 'LSP POLNES · October 2026',

      skillShowcaseTitle: 'Accounting Workflow',
      skillShowcaseBadge: 'Hard Skills & Tools',
      mockRow1: 'Source Receipts vs Journal',
      mockRow2: 'FIFO & Average Inventory Card',
      mockRow3: 'Balance Sheet & Income Statement',
      skillSub1Title: 'Accounting & Reporting',
      skillSub1Desc: 'Daily journals, general ledger (GL), payables & receivables (AP/AR), bank reconciliation, and SAK EMKM / PSAK statements.',
      skillSub2Title: 'Working Tools',
      skillSub2Desc: 'Advanced Microsoft Excel, Macro VBA, Google Sheets, MS Word/PowerPoint, plus basic databases for structured recaps.',
      skillShowcaseLink: 'See applications in case studies',

      skillsEyebrow: 'Skills',
      skillsTitleA: 'Hard skills &',
      skillsTitleB: 'soft skills',
      pillar1Title: 'Accounting Cycle & Financial Reporting',
      pillar1Desc: 'Journal entries, general ledger posting (GL), trial balance, and preparing income statements and balance sheets under PSAK & SAK EMKM.',
      pillar2Title: 'Reconciliation, AP/AR & Inventory',
      pillar2Desc: 'Matching physical documents against system reports, AP/AR tracking, FIFO & Average stock cards, and basic tax administration.',
      pillar3Title: 'Excel Data Processing & Recap Automation',
      pillar3Desc: 'Microsoft Excel (PivotTable, VLOOKUP/XLOOKUP, SUMIFS), Macro VBA, and Google Sheets to keep recurring recaps fast and accurate.',
      pillar4Title: 'Soft Skills & Work Ethic',
      pillar4Desc: 'Detail-oriented with figures, structured workflow, compliance with internal procedures, meeting closing deadlines, and team collaboration.',
      skillExtra1: 'UPA Bahasa POLNES · Aug 2026',
      skillExtra2: 'Reg. No. 001542654 · Oct 2026',
      skillsCta: 'View experience history',

      workEyebrow: 'Work habits',
      workTitleA: 'Day-to-day',
      workTitleB: 'work habits',
      workSwipeHint: 'Swipe cards sideways →',
      w1Title: 'Verify source documents',
      w1Desc: 'Checking receipts and supporting vouchers before posting to journals.',
      w2Title: 'Regular reconciliation',
      w2Desc: 'Cross-checking ledger balances against cash, bank statements, and physical stock.',
      w3Title: 'Standard compliance',
      w3Desc: 'Preparing financial reports in line with PSAK and SAK EMKM guidelines.',
      w4Title: 'Traceable filing',
      w4Desc: 'Organizing physical and digital records cleanly for internal review.',
      w5Title: 'Structured Excel recaps',
      w5Desc: 'Using formulas and VBA to reduce manual calculation errors.',
      w6Title: 'Operational awareness',
      w6Desc: 'Connecting cashier transactions, inventory movement, and daily bookkeeping.',
      w7Title: 'On-time closing',
      w7Desc: 'Completing daily recaps and periodic reports on schedule.',
      w8Title: 'Clear communication',
      w8Desc: 'Coordinating openly with branch staff, operations, and management.',

      projectsEyebrow: 'Case studies',
      projectsTitleA: 'Projects &',
      projectsTitleB: 'implementations',
      filterAll: 'All (8)',
      filterFinance: 'Accounting & Finance',
      filterPos: 'POS & Inventory',
      filterAdmin: 'Admin & Web',

      pKaskuTitle: 'KASKU - Personal Finance App',
      pKaskuShort: 'Offline Android app for personal cash-flow analysis, debt/receivable due dates, and asset growth tracking.',
      pAngkringanTitle: 'POS & Income Statement - Angkringan Jogja',
      pAngkringanShort: 'Offline culinary POS with menu, supplier, payables/receivables, attendance, cash book, and profit & loss reports.',
      pHkiTitle: 'PO-lne-S Mikro Loa Lepu',
      pHkiShort: 'Micro-business transaction recording app built with POLNES community team in Kutai Kartanegara, registered at DJKI.',
      pVbaTitle: 'Excel VBA Bookkeeping & Stock - Sosis Azizah',
      pVbaShort: 'General ledger, FIFO inventory cards, and SAK EMKM financial reporting system built in Microsoft Excel VBA.',
      pTkTitle: 'Website & Admin Portal - TK Abadi Pertiwi',
      pTkShort: 'School website, 4-step online admissions, Dapodik student portal, and admin panel with Excel export & JSON backup.',
      pPosRitelTitle: 'Retail POS & Financial Reports',
      pPosRitelShort: 'Daily cashier recording integrated with cash book, accounts payable/receivable (AP/AR), and profit & loss.',
      pYayasanTitle: 'At-Tarbiyyah Foundation Database',
      pYayasanShort: 'Centralized admissions and administrative record storage powered by PostgreSQL (Supabase).',
      pLogistikTitle: 'Inventory Flow & Cash Recording',
      pLogistikShort: 'Tracking incoming/outgoing goods and operational cash flow with Average Method inventory valuation.',

      btnDownloadApp: 'Download App',
      btnVisitWeb: 'Visit Website',
      btnViewHki: 'HKI Certificate',
      btnDetail: 'Details & Gallery',
      btnDetailShort: 'Details',
      modalGalleryLabel: 'Documentation (click to zoom)',

      expEyebrow: 'Experience',
      expTitleA: 'Experience &',
      expTitleB: 'education',
      expBarTitle: 'Track record',
      expBarPdf: 'Internship Certificate (PDF)',
      exp1Role: 'Intern - Financing Recovery & Sharia Operations',
      exp1Org: 'PT BPD Kaltim Kaltara (Bankaltimtara) · Jun - Jul 2025',
      exp1B1: 'Daily verification and reconciliation of physical transaction vouchers against branch banking reports.',
      exp1B2: 'Automated monthly data recap using advanced Excel & Macro VBA - cutting prep time from 2 hours to 10 minutes.',
      exp1B3: 'Document filing and completeness checks for Sharia Business Division financing records.',
      btnViewCert: 'View Certificate',

      exp2Role: 'Bookkeeping & Recording System Designer',
      exp2Org: 'Final Project, POLNES Outreach & Independent · 2025 - 2026',
      exp2B1: 'Built Excel VBA bookkeeping, FIFO stock cards, and SAK EMKM reports for retail trade.',
      exp2B2: 'Designed cashier, COGS, cash book, AP/AR, and income statement workflows for micro and culinary businesses.',
      exp2B3: 'Developed KASKU offline personal finance app and structured school/foundation administrative portals.',

      exp3Role: 'D3 Accounting (A.Md.Ak.)',
      exp3Org: 'Politeknik Negeri Samarinda · Graduated 2026',
      exp3B1: 'Fresh graduate in D3 Accounting (A.Md.Ak.) at Politeknik Negeri Samarinda with a 3.59 GPA.',
      exp3B2: 'Passed BNSP Competency Assessment for Intermediate Accounting Technician at LSP POLNES (Oct 2026).',
      exp3B3: 'TOEFL Prediction score 410 (UPA Bahasa POLNES) and IDX Capital Market School participant.',
      btnViewBnsp: 'View BNSP Letter',

      expCtaText: 'Need a full CV or supporting credentials for recruitment?',
      expCtaContact: 'Contact me',

      certEyebrow: 'Certifications & Credentials',
      certTitleA: 'Official',
      certTitleB: 'documents',
      certHint: 'Click any card to view full size.',
      c1Tag: 'Diploma',
      c1Title: 'Associate Degree in Accounting (A.Md.Ak.)',
      c1Meta: 'Politeknik Negeri Samarinda · Oct 17, 2026',
      c2Tag: 'Competent · BNSP',
      c2Title: 'Intermediate Accounting Technician',
      c2Meta: 'LSP Politeknik Negeri Samarinda · Oct 12, 2026',
      c3Tag: 'Copyright · DJKI',
      c3Title: 'Copyright Registration - Computer Program',
      c3Meta: 'Ministry of Law RI · Oct 14, 2026',
      c4Tag: 'Banking Internship',
      c4Title: 'Internship Certificate - Sharia Division',
      c4Meta: 'PT BPD Kaltim Kaltara · Aug 7, 2025',
      c5Tag: 'Score 410',
      c5Title: 'TOEFL Prediction Test',
      c5Meta: 'UPA Bahasa POLNES · Aug 8, 2026',
      c6Tag: 'Capital Market',
      c6Title: 'Capital Market School',
      c6Meta: 'Indonesia Stock Exchange (IDX) · 2023',
      c7Tag: 'Seminar',
      c7Title: 'Accounting Days 2023',
      c7Meta: 'Accounting Student Assoc. POLNES · 2023',

      contactEyebrow: 'Contact',
      contactTitleA: 'Get in',
      contactTitleB: 'touch',
      contactSub: 'Open for opportunities in Accounting Staff, Finance Staff, or Accounting Operations & Reconciliation.',
      contactEmailNote: 'Primary email',
      contactLocNote: 'Indonesia (WITA)',
      formName: 'Name',
      formNamePh: 'Your name',
      formEmail: 'Email',
      formEmailPh: 'name@company.com',
      formSubject: 'Subject',
      formSubjectPh: 'Job Opportunity / Inquiry',
      formMessage: 'Message',
      formMessagePh: 'Write your message...',
      formSubmit: 'Send via Email',
      formNote: 'Opens your default email client with the message pre-filled.',

      footerBio: 'Riki Rivaldi, A.Md.Ak. - D3 Accounting fresh graduate, Politeknik Negeri Samarinda. Focused on bookkeeping, reconciliation, and financial reporting.',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Links',
      footerCopy: '© 2026 Riki Rivaldi, A.Md.Ak. · Samarinda, East Kalimantan',
    }
  };

  /* Detailed Project Data for Modal & Lightbox */
  window.PORTFOLIO_PROJECTS = {
    kasku: {
      video: 'assets/dokumentasi/proyek-kasku/preview.mp4',
      poster: 'assets/dokumentasi/proyek-kasku/cover.webp',
      id: {
        badge: '2026 · Proyek Mandiri · Offline Android',
        title: 'KASKU - Aplikasi Manajemen Keuangan Pribadi',
        desc: 'Aplikasi keuangan pribadi gratis yang berjalan 100% offline tanpa server sehingga seluruh data tersimpan lokal di perangkat pengguna. Mencakup pencatatan pemasukan, pengeluaran, transfer antar-akun, monitoring kewajiban hutang-piutang beserta tanggal jatuh tempo, komposisi arus kas keluar, konverter valuta, dan pemantauan pertumbuhan aset.',
        role: 'Peran: Perancang Konsep Keuangan & Pengembang Mandiri',
        tags: ['Offline SQLite', 'Arus Kas Pribadi', 'Hutang & Piutang', 'Pelacak Aset', 'Multi-Valas']
      },
      en: {
        badge: '2026 · Independent Project · Offline Android',
        title: 'KASKU - Personal Finance & Asset App',
        desc: 'Free personal finance app running 100% offline with local on-device storage and no cloud dependency. Covers income, expenses, paired transfers, debt/receivable tracking with due dates, spending breakdown, currency converter, and net-worth growth monitoring.',
        role: 'Role: Financial Structure Designer & Solo Builder',
        tags: ['Offline SQLite', 'Personal Cash Flow', 'Debts & Receivables', 'Net Worth', 'Multi-Currency']
      },
      links: [
        { href: 'https://kasku-offline.vercel.app/', id: 'Halaman Unduh Aplikasi', en: 'App Download Page', primary: true }
      ],
      gallery: [
        { src: 'assets/dokumentasi/proyek-kasku/cover.webp', id: 'Beranda Kekayaan Bersih, Arus Kas & Kartu Aset', en: 'Net Worth Home, Cash Flow & Wallet Cards' },
        { src: 'assets/dokumentasi/proyek-kasku/foto-1.webp', id: 'Modul Kewajiban - Hutang, Piutang & Tanggal Jatuh Tempo', en: 'Obligations - Debts, Receivables & Due Dates' },
        { src: 'assets/dokumentasi/proyek-kasku/foto-2.webp', id: 'Analitik Kalender Jatuh Tempo & Tren Kekayaan Bersih', en: 'Due-Date Calendar & Net Worth Trend' },
        { src: 'assets/dokumentasi/proyek-kasku/foto-3.webp', id: 'Proporsi Kategori Pengeluaran & Alokasi Aset', en: 'Expense Breakdown & Asset Allocation' },
        { src: 'assets/dokumentasi/proyek-kasku/foto-4.webp', id: 'Kurs & Konverter 8 Mata Uang', en: '8-Currency Exchange Rate Converter' }
      ]
    },

    angkringan: {
      id: {
        badge: '2026 · Sistem Kasir & Pembukuan Kuliner',
        title: 'Aplikasi POS Angkringan Jogja (Metode Kuliner)',
        desc: 'Sistem informasi kasir offline untuk operasional kuliner berbasis pesanan meja dan lesehan. Mendukung pencatatan transaksi penjualan, manajemen menu, transaksi supplier, pengingat utang-piutang, absensi karyawan digital, buku kas, serta penyusunan Laporan Laba Rugi (omset, HPP bahan baku, beban operasional, dan laba bersih).',
        role: 'Peran: Perancang Alur Kasir, HPP & Laporan Laba Rugi',
        tags: ['POS Offline', 'Laporan Laba Rugi', 'HPP & Buku Kas', 'Supplier & AP/AR', 'Absensi Digital']
      },
      en: {
        badge: '2026 · Culinary POS & Bookkeeping',
        title: 'Angkringan Jogja Culinary POS System',
        desc: 'Offline point-of-sale system tailored for table and dine-in culinary operations. Handles sales orders, menu management, supplier purchases, payables/receivables reminders, digital staff attendance, cash book, and Profit & Loss reporting (revenue, COGS, operating expenses, net profit).',
        role: 'Role: POS Workflow, COGS & Profit/Loss Designer',
        tags: ['Offline POS', 'Income Statement', 'COGS & Cash Book', 'Suppliers & AP/AR', 'Attendance']
      },
      links: [],
      gallery: [
        { src: 'assets/dokumentasi/proyek-pos-angkringan/cover.jpg', id: 'Implementasi Lapangan: Keuangan, Buku Kas & Laporan Laba Rugi', en: 'Field Use: Cash Book & Profit and Loss Statement' },
        { src: 'assets/dokumentasi/proyek-pos-angkringan/foto-1.jpg', id: 'Implementasi Lapangan: Terminal Kasir & Pesanan Meja', en: 'Field Use: Cashier Terminal & Table Orders' },
        { src: 'assets/dokumentasi/proyek-pos-angkringan/foto-2.png', id: 'Dashboard Operasional: Penjualan, Beban Kas & Absensi', en: 'Operations Dashboard: Sales, Expenses & Attendance' },
        { src: 'assets/dokumentasi/proyek-pos-angkringan/foto-3.png', id: 'Antarmuka Pesanan Meja & Tagihan Kasir', en: 'Table Order & Billing Interface' }
      ]
    },

    hki: {
      id: {
        badge: '2026 · Hak Cipta DJKI Kemenkum RI · EC002026199600',
        title: 'Aplikasi Pencatatan PO-lne-S Mikro Loa Lepu',
        desc: 'Aplikasi pencatatan transaksi usaha mikro yang dirancang bersama tim pengabdian masyarakat Politeknik Negeri Samarinda untuk pelaku UMKM dan koperasi di Desa Loa Lepu, Kutai Kartanegara. Tercatat resmi sebagai Hak Cipta Program Komputer di DJKI Kementerian Hukum RI (No. Pencatatan 001542654).',
        role: 'Peran: Tim Pencipta & Perancang Alur Pencatatan Usaha Mikro',
        tags: ['Hak Cipta DJKI', 'EC002026199600', 'Pencatatan UMKM', 'Pengabdian POLNES']
      },
      en: {
        badge: '2026 · Registered Copyright DJKI · EC002026199600',
        title: 'PO-lne-S Mikro Loa Lepu Recording App',
        desc: 'Micro-business transaction recording app built with the POLNES community outreach team for UMKM and cooperatives in Loa Lepu Village, Kutai Kartanegara. Officially registered as Computer Program Copyright at DJKI Ministry of Law RI (No. 001542654).',
        role: 'Role: Co-Creator & Micro-Business Recording Designer',
        tags: ['DJKI Copyright', 'EC002026199600', 'MSME Bookkeeping', 'POLNES Outreach']
      },
      links: [
        { href: 'assets/docs/HKI-SuratCiptaan-EC002026199600.pdf', id: 'Unduh Sertifikat HKI (PDF)', en: 'Download HKI Certificate (PDF)', primary: true }
      ],
      gallery: [
        { src: 'assets/dokumentasi/proyek-hki-polnes-loa-lepu/foto-1.jpg', id: 'Sosialisasi & Demo Aplikasi PO-lne-S Mikro di Desa Loa Lepu', en: 'Socialization & App Demo in Loa Lepu Village' },
        { src: 'assets/dokumentasi/proyek-hki-polnes-loa-lepu/foto-2.jpg', id: 'Foto Bersama Tim Pengabdian POLNES & Pelaku UMKM', en: 'Group Photo with POLNES Team & MSME Owners' },
        { src: 'assets/dokumentasi/proyek-hki-polnes-loa-lepu/foto-3.jpg', id: 'Implementasi di Koperasi Merah Putih Desa Loa Lepu', en: 'Implementation at Merah Putih Cooperative Loa Lepu' }
      ]
    },

    vba: {
      id: {
        badge: '2026 · Tugas Akhir D3 Akuntansi POLNES',
        title: 'Pembukuan & Kontrol Stok Excel VBA - Toko Agen Sosis Azizah',
        desc: 'Menggantikan pencatatan manual menjadi sistem akuntansi berbasis Microsoft Excel Macro VBA mencakup input pembelian dan penjualan, buku besar, kartu persediaan metode FIFO, serta laporan keuangan bulanan sesuai SAK EMKM agar selisih barang lebih cepat terdeteksi saat stock opname.',
        role: 'Peran: Perancang Sistem Pencatatan & Laporan Keuangan',
        tags: ['Microsoft Excel VBA', 'SAK EMKM', 'Kartu Stok FIFO', 'Buku Besar']
      },
      en: {
        badge: '2026 · D3 Accounting Final Project POLNES',
        title: 'Excel VBA Bookkeeping & Stock Control - Toko Agen Sosis Azizah',
        desc: 'Replaced manual books with a Microsoft Excel Macro VBA accounting system covering purchase/sales forms, general ledger, FIFO stock cards, and monthly SAK EMKM financial statements to speed up stocktaking checks.',
        role: 'Role: Bookkeeping & Financial Reporting Designer',
        tags: ['Microsoft Excel VBA', 'SAK EMKM', 'FIFO Stock Card', 'General Ledger']
      },
      links: [],
      gallery: [
        { src: 'assets/dokumentasi/proyek-sia-vba-sosis-azizah/foto-1.jpg', id: 'Database Akun & Siklus Akuntansi', en: 'Chart of Accounts & Accounting Cycle' },
        { src: 'assets/dokumentasi/proyek-sia-vba-sosis-azizah/foto-2.jpg', id: 'Form Transaksi Penjualan (Kasir VBA)', en: 'Sales Transaction Form (Excel VBA)' },
        { src: 'assets/dokumentasi/proyek-sia-vba-sosis-azizah/foto-3.jpg', id: 'Dashboard Keuangan & Grafik Tren Penjualan', en: 'Financial Summary & Sales Trend Chart' }
      ]
    },

    tk: {
      id: {
        badge: '2026 · Sistem Informasi & Administrasi Sekolah',
        title: 'Website & Portal Administrasi TK Abadi Pertiwi',
        desc: 'Sistem website resmi TK Abadi Pertiwi (Marang Kayu, Kutai Kartanegara) yang terdiri dari Website Publik sekolah, Portal PPDB Online 4 tahap, Portal Siswa untuk biodata Dapodik F-PD, serta Portal Administrasi TU dengan validasi berkas, ekspor Excel Dapodik (.xlsx), backup JSON, dan log aktivitas.',
        role: 'Peran: Pengembang Website, Alur Administrasi & Ekspor Data Excel',
        tags: ['Portal Administrasi TU', 'Ekspor Excel Dapodik', 'PPDB Online', 'Backup JSON & Audit Log']
      },
      en: {
        badge: '2026 · School Information & Admin Portal',
        title: 'TK Abadi Pertiwi Website & Admin System',
        desc: 'Official school system for TK Abadi Pertiwi (Marang Kayu, Kutai Kartanegara) combining a public school site, 4-step online admissions (PPDB), Dapodik student portal, and admin workspace with file validation, Dapodik Excel export (.xlsx), JSON backup, and activity audit logs.',
        role: 'Role: Web Builder, Admin Workflow & Excel Export',
        tags: ['School Admin Portal', 'Dapodik Excel Export', 'Online Admissions', 'JSON Backup & Audit Log']
      },
      links: [
        { href: 'https://yayasanap.web.id/', id: 'Kunjungi Website', en: 'Visit Website', primary: true }
      ],
      gallery: [
        { src: 'assets/dokumentasi/proyek-tk-abadi-pertiwi/cover.png', id: 'Beranda Website Publik TK Abadi Pertiwi', en: 'TK Abadi Pertiwi Public Homepage' },
        { src: 'assets/dokumentasi/proyek-tk-abadi-pertiwi/foto-1.png', id: 'Portal PPDB Online - Jenjang TK 0A/0B & Alur Pendaftaran', en: 'Online Admissions Portal - Classes & Registration Flow' },
        { src: 'assets/dokumentasi/proyek-tk-abadi-pertiwi/foto-2.png', id: 'Portal Login Administrasi & Tata Usaha Sekolah', en: 'School Administration & Staff Portal Login' }
      ]
    },

    posritel: {
      id: {
        badge: '2026 · Kasir Ritel & Akuntansi',
        title: 'Kasir Ritel & Laporan Keuangan Otomatis (POS Android)',
        desc: 'Menyatukan pencatatan kasir harian dan modal shift dengan buku kas, pencatatan utang-piutang (AR/AP), dan kartu persediaan sehingga laporan laba rugi dapat dipantau langsung setiap tutup shift.',
        role: 'Peran: Perancang Alur & Logika Akuntansi',
        tags: ['Kasir Ritel', 'AR / AP', 'Buku Kas', 'Laporan Laba Rugi']
      },
      en: {
        badge: '2026 · Retail POS & Accounting',
        title: 'Retail POS & Automated Financial Reports (Android)',
        desc: 'Connects daily cashier shifts and opening cash drawers directly to the cash book, accounts receivable/payable (AR/AP), and inventory cards so profit & loss can be reviewed at shift close.',
        role: 'Role: Accounting Flow & Logic Designer',
        tags: ['Retail POS', 'AR / AP', 'Cash Book', 'Profit & Loss']
      },
      links: [],
      gallery: [
        { src: 'assets/dokumentasi/proyek-pos-android/foto-1.jpg', id: 'Buka Shift Kasir & Modal Kas Awal', en: 'Cashier Shift Opening & Initial Cash' },
        { src: 'assets/dokumentasi/proyek-pos-android/foto-2.jpg', id: 'Operasional Tablet Kasir & Tren Penjualan', en: 'POS Tablet Operations & Sales Trend' },
        { src: 'assets/dokumentasi/proyek-pos-android/foto-3.jpg', id: 'Implementasi Sistem POS di Meja Kasir', en: 'POS Deployment at Cashier Counter' },
        { src: 'assets/dokumentasi/proyek-pos-android/foto-4.jpg', id: 'Uji Coba Lapangan bersama Pengguna', en: 'Field Testing with Store Staff' }
      ]
    },

    yayasan: {
      id: {
        badge: '2026 · Program PKM-PM POLNES',
        title: 'Administrasi & Basis Data Yayasan At-Tarbiyyah Wijaya Kusuma',
        desc: 'Menyusun penyimpanan data pendaftaran dan rekap administrasi terpusat berbasis PostgreSQL (Supabase) bersama tim PKM-PM POLNES agar arsip dan laporan operasional yayasan lebih tertata.',
        role: 'Peran: Pengelola Basis Data - Program PKM-PM POLNES',
        tags: ['PostgreSQL / Supabase', 'Rekap Administrasi', 'PKM-PM POLNES']
      },
      en: {
        badge: '2026 · POLNES Community Outreach (PKM-PM)',
        title: 'At-Tarbiyyah Wijaya Kusuma Foundation Database',
        desc: 'Structured centralized admissions and administrative records using PostgreSQL (Supabase) with the POLNES PKM-PM team so foundation archives and reports stay organized.',
        role: 'Role: Database Manager - POLNES PKM-PM Program',
        tags: ['PostgreSQL / Supabase', 'Admin Recap', 'POLNES PKM-PM']
      },
      links: [
        { href: 'https://attarbiyyah.com/', id: 'Kunjungi Website', en: 'Visit Website', primary: true }
      ],
      gallery: [
        { src: 'assets/dokumentasi/proyek-sia-yayasan-pkm/foto-1.jpg', id: 'Tampilan Beranda Website Resmi Yayasan', en: 'Official Foundation Website Homepage' },
        { src: 'assets/dokumentasi/proyek-sia-yayasan-pkm/foto-2.jpg', id: 'Sosialisasi & Pemaparan Sistem oleh Riki Rivaldi', en: 'System Presentation by Riki Rivaldi' },
        { src: 'assets/dokumentasi/proyek-sia-yayasan-pkm/foto-3.jpg', id: 'Foto Bersama Tim PKM POLNES & Yayasan', en: 'Group Photo with POLNES Team & Foundation' }
      ]
    },

    logistik: {
      id: {
        badge: '2026 · Kontrol Persediaan & Arus Kas',
        title: 'Pencatatan Arus Barang & Kas Usaha (Logistik)',
        desc: 'Alat pencatatan mutasi barang masuk-keluar dan arus kas operasional untuk memudahkan pemantauan nilai persediaan menggunakan metode rata-rata (Average Method) serta ekspor/backup data.',
        role: 'Peran: Perancang Alur Persediaan & Arus Kas',
        tags: ['Metode Rata-Rata', 'Mutasi Barang', 'Arus Kas', 'Impor CSV & Backup']
      },
      en: {
        badge: '2026 · Inventory & Cash Flow Control',
        title: 'Inventory Flow & Operational Cash Recording',
        desc: 'Tracks incoming and outgoing stock movements alongside operational cash flow, calculating inventory value via the Average Method with CSV import and backup support.',
        role: 'Role: Inventory & Cash Flow Designer',
        tags: ['Average Method', 'Stock Movement', 'Cash Flow', 'CSV & Backup']
      },
      links: [],
      gallery: [
        { src: 'assets/dokumentasi/proyek-sistem-informasi-logistik/foto-1.jpg', id: 'Dashboard Desktop: Input Barang Masuk & Keluar', en: 'Desktop Dashboard: Goods In & Out' },
        { src: 'assets/dokumentasi/proyek-sistem-informasi-logistik/foto-2.jpg', id: 'Pengaturan Sinkronisasi & Impor CSV', en: 'Sync Settings & CSV Import' },
        { src: 'assets/dokumentasi/proyek-sistem-informasi-logistik/foto-3.jpg', id: 'Tampilan Smartphone: Mutasi Barang', en: 'Mobile View: Goods Movement' },
        { src: 'assets/dokumentasi/proyek-sistem-informasi-logistik/foto-4.jpg', id: 'Tampilan Smartphone: Backup JSON', en: 'Mobile View: JSON Backup' }
      ]
    }
  };

  /* Experience Documentation Galleries */
  window.PORTFOLIO_DOC_GALLERIES = {
    bankaltimtara: [
      { src: 'assets/dokumentasi/magang-bankaltimtara/foto-1.jpg', id: 'Hari Pertama Magang - Divisi Usaha Syariah Bankaltimtara', en: 'First Day of Internship - Bankaltimtara Sharia Division' },
      { src: 'assets/dokumentasi/magang-bankaltimtara/foto-2.jpg', id: 'Suasana Ruang Kerja - Pengolahan Data Excel & Rekonsiliasi', en: 'Workspace - Excel Data Processing & Reconciliation' },
      { src: 'assets/dokumentasi/magang-bankaltimtara/foto-3.jpg', id: 'Tim Financing Recovery - Kantor Pusat Bankaltimtara Samarinda', en: 'Financing Recovery Team - Bankaltimtara HQ Samarinda' },
      { src: 'assets/dokumentasi/magang-bankaltimtara/foto-4.jpg', id: 'Penutupan Magang & Foto Bersama Staf Bankaltimtara', en: 'Internship Closing & Group Photo with Bankaltimtara Staff' }
    ],
    polnes: [
      { src: 'assets/dokumentasi/pendidikan-polnes/foto-1.jpg', id: 'Dokumentasi Pendidikan - Jurusan Akuntansi POLNES', en: 'Education Documentation - Accounting Dept POLNES' },
      { src: 'assets/dokumentasi/pendidikan-polnes/foto-2.jpg', id: 'Uji Kompetensi & Kegiatan Akademik POLNES', en: 'Competency Assessment & Academic Activities at POLNES' },
      { src: 'assets/dokumentasi/pendidikan-polnes/foto-3.jpg', id: 'Kelulusan D3 Akuntansi Politeknik Negeri Samarinda', en: 'D3 Accounting Graduation - Politeknik Negeri Samarinda' }
    ]
  };

  let currentLang = 'id';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) {}

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = 'id';
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    if (dict.pageTitle) document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.pageDesc) metaDesc.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('portfolioLanguageChanged', { detail: { lang } }));
  }

  window.PortfolioI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang)
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
    applyLanguage(currentLang);
  });
})();
