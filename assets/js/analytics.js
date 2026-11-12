/**
 * analytics.js - Unique Visitor Tracking System (Anti-Fiktif & Bot Filter)
 * Portofolio Neubrutalist - Riki Rivaldi
 */
(function initAnalytics() {
  'use strict';

  // 1. Filter: Jangan jalankan jika diakses di iframe atau oleh automated tool (bot)
  if (window.self !== window.top) return;
  if (navigator.webdriver) return;

  // 2. Format tanggal acuan WITA (Samarinda / UTC+8)
  const now = new Date();
  const dateKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar' })
    .format(now)
    .replace(/-/g, '_'); // e.g. "2026_11_12"

  const STORAGE_ALLTIME = 'rr_v_alltime';
  const STORAGE_DAY = 'rr_v_day';

  const isNewAlltime = !localStorage.getItem(STORAGE_ALLTIME);
  const isNewToday = localStorage.getItem(STORAGE_DAY) !== dateKey;

  // Jika pengunjung sudah tercatat hari ini dan sudah tercatat seumur hidup, hentikan (Anti-F5 / Anti-Refresh)
  if (!isNewAlltime && !isNewToday) return;

  // 3. Human Presence Gate: Tunda 2.5 detik untuk memastikan pengunjung adalah manusia aktif
  setTimeout(async () => {
    try {
      // Rekam Pengunjung Unik Seumur Hidup (All-time Unique)
      if (isNewAlltime) {
        localStorage.setItem(STORAGE_ALLTIME, '1');
        await fetch('https://countapi.mileshilliard.com/api/v1/hit/riki_porto_unique_total', { mode: 'cors' })
          .catch(() => fetch('https://abacus.jasoncameron.dev/hit/riki_porto/unique_total', { mode: 'cors' }));
      }

      // Rekam Pengunjung Unik Hari Ini (Today's Unique)
      if (isNewToday) {
        localStorage.setItem(STORAGE_DAY, dateKey);
        await fetch(`https://countapi.mileshilliard.com/api/v1/hit/riki_porto_day_${dateKey}`, { mode: 'cors' })
          .catch(() => fetch(`https://abacus.jasoncameron.dev/hit/riki_porto/day_${dateKey}`, { mode: 'cors' }));
      }
    } catch (_) {
      // Silent error agar tidak mengganggu performa dan rendering website
    }
  }, 2500);
})();
