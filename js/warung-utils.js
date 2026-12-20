/* ============================================================
   warung-utils.js - Kumpulan fungsi murni (pure functions)
   Warung UMKM
   ------------------------------------------------------------
   File ini menampung logika murni yang sebelumnya tertanam di
   dalam script halaman (LoginPage, RegisterPage, Dashboard).
   Fungsinya tidak menyentuh DOM sehingga perilaku aplikasi tetap
   sama, tetapi logikanya menjadi mudah diuji secara terisolasi.

   Dimuat sebagai <script> biasa (global: window.WarungUtils) dan
   dapat di-require oleh Jest melalui module.exports.
   ============================================================ */
(function (root, factory) {
  var api = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }

  if (root) {
    root.WarungUtils = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /**
   * Mengubah angka menjadi teks Rupiah dengan pemisah ribuan Indonesia.
   * Contoh: 15000 -> "Rp 15.000"
   *
   * @param {number|string} number - Nilai numerik yang akan diformat.
   * @returns {string} Teks Rupiah; "Rp 0" bila nilai bukan angka valid.
   */
  function formatRupiah(number) {
    var value = Number(number);
    if (!isFinite(value)) {
      return 'Rp 0';
    }
    return 'Rp ' + value.toLocaleString('id-ID');
  }

  /**
   * Menghitung skor kekuatan kata sandi pada rentang 0 sampai 4.
   * Aturan penilaian:
   *  +1 panjang >= 8 karakter
   *  +1 panjang >= 12 karakter
   *  +1 mengandung huruf besar dan huruf kecil
   *  +1 mengandung angka
   *  +1 mengandung simbol (selain huruf dan angka)
   * Skor akhir dibatasi maksimal 4.
   *
   * @param {string} password - Kata sandi yang akan dinilai.
   * @returns {number} Skor kekuatan 0-4.
   */
  function calculatePasswordStrength(password) {
    if (typeof password !== 'string') {
      return 0;
    }

    var score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return Math.min(score, 4);
  }

  /**
   * Menghitung total harga seluruh item pada sebuah pesanan.
   * Setiap item wajib memiliki price; quantity yang kosong/0 dianggap 1.
   *
   * @param {Array<{price: number, quantity?: number}>} items - Daftar item pesanan.
   * @returns {number} Total harga pesanan; 0 bila items bukan array.
   */
  function computeOrderTotal(items) {
    if (!Array.isArray(items)) {
      return 0;
    }

    return items.reduce(function (total, item) {
      if (!item) {
        return total;
      }
      var qty = item.quantity || 1;
      return total + item.price * qty;
    }, 0);
  }

  return {
    formatRupiah: formatRupiah,
    calculatePasswordStrength: calculatePasswordStrength,
    computeOrderTotal: computeOrderTotal
  };
});
