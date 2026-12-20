# Warung UMKM

Aplikasi web manajemen warung untuk pemilik usaha kecil (UMKM). Aplikasi ini membantu pemilik warung mengelola status operasional, menerima dan memproses pesanan, mengatur stok menu, serta mencatat riwayat transaksi harian.

Repository referensi: <https://github.com/Bangbyan/Tugas_Pengweb.git>

---

## 1. Teknologi yang Digunakan

| Kategori | Teknologi |
|---|---|
| Struktur halaman | HTML5 (4 halaman statis) |
| Styling | CSS3 (satu file CSS per halaman) |
| Interaksi dan AJAX | jQuery 3.7.1, Vanilla JavaScript |
| Data dan API | DummyJSON API (`dummyjson.com`) untuk katalog, pengguna, dan simulasi autentikasi |
| Ikon dan font | Font Awesome 6.4.0, Google Fonts (Plus Jakarta Sans) |
| Unit testing | Jest 30 |
| Audit performa | Google Chrome Lighthouse 12.8.2 |
| Dokumentasi | python-docx, Microsoft Word (ekspor PDF) |

Proyek ini **bukan** aplikasi React/Vite. Seluruh halaman berupa file HTML statis yang dijalankan langsung melalui web server lokal.

---

## 2. Struktur Proyek

```
Tubes-Pengweb-master/
├── LandingPage.html / .css      # Halaman utama (beranda publik)
├── LoginPage.html / .css        # Halaman login owner
├── RegisterPage.html / .css     # Halaman pendaftaran owner & warung
├── Dashboard.html / .css        # Panel utama pengelolaan warung
├── assets/
│   ├── favicon.svg              # Favicon aplikasi (menggantikan 404 favicon.ico)
│   └── momo-masak.webp          # Gambar teroptimasi (pengganti momo masak.png)
├── js/
│   └── warung-utils.js          # Fungsi murni yang diuji unit test
├── tests/
│   └── warung-utils.test.js     # 23 unit test (Jest)
├── jest.config.js               # Konfigurasi Jest
├── docs/
│   ├── unit-test-output.txt     # Output aktual Jest
│   ├── lighthouse/              # Laporan JSON + HTML Lighthouse (before & after)
│   └── screenshots/             # Bukti screenshot aktual
├── package.json
├── Tugas_12_Muhammad_Abyan_Effendi_103022430014.docx
└── Tugas_12_Muhammad_Abyan_Effendi_103022430014.pdf
```

---

## 3. Fitur Utama

- **Landing page** dengan status koneksi server dan statistik jumlah menu/mitra secara *real-time* melalui AJAX.
- **Login owner** dengan validasi form, toggle kata sandi, akun demo (`farel` / `farel123`), serta modal lupa kata sandi.
- **Pendaftaran owner & warung** dengan validasi *real-time*, pengecekan email (debounce 500 ms), dan *password strength meter*.
- **Dashboard** dengan empat tab tanpa reload: Beranda, Pesanan, Menu & Produk, dan Riwayat Transaksi.
- **Manajemen pesanan**: simulasi pesanan masuk via AJAX, ubah status *Sedang Dimasak → Siap Saji → Selesai & Bayar*, dan pembatalan pesanan.
- **Katalog menu**: filter kategori, pencarian *live* dengan debounce 400 ms, penyesuaian stok, dan tambah menu baru via AJAX.
- **Perhitungan pendapatan** dan riwayat transaksi otomatis setelah pesanan dibayar.

---

## 4. Cara Menjalankan Aplikasi

Aplikasi membutuhkan koneksi internet karena memuat jQuery, font, ikon, dan data dari DummyJSON.

```bash
# 1. Install dependency pengembangan (Jest, Lighthouse, Playwright)
npm install

# 2. Jalankan web server lokal dari root proyek
npm start
# atau: python -m http.server 8080

# 3. Buka di browser
# http://127.0.0.1:8080/LandingPage.html
```

Halaman lain: `LoginPage.html`, `RegisterPage.html`, dan `Dashboard.html`.

---

## 5. Unit Testing

### 5.1 Ringkasan

- Framework: **Jest 30.5.2**
- File yang diuji: `js/warung-utils.js`
- File test: `tests/warung-utils.test.js`
- Jumlah test case: **23 test** (8 + 8 + 7)
- Hasil aktual: **23 passed, 23 total** (1 test suite lulus)

Fungsi murni dipisahkan dari script halaman ke `js/warung-utils.js` tanpa mengubah perilaku aplikasi. Halaman Dashboard dan Register tetap memanggil logika yang sama melalui objek global `WarungUtils`.

### 5.2 Cara Menjalankan Test

```bash
npm test
# atau dengan tampilan per test case:
npm run test:verbose
```

Output lengkap hasil pengujian tersimpan di [`docs/unit-test-output.txt`](docs/unit-test-output.txt).

### 5.3 Fungsi yang Diuji

| No | Fungsi | Lokasi | Digunakan pada | Jumlah Test |
|---|---|---|---|---|
| 1 | `formatRupiah(number)` | `js/warung-utils.js` | Dashboard (harga menu, total pesanan, pendapatan) | 8 |
| 2 | `calculatePasswordStrength(password)` | `js/warung-utils.js` | RegisterPage (indikator kekuatan kata sandi) | 8 |
| 3 | `computeOrderTotal(items)` | `js/warung-utils.js` | Dashboard (total pesanan saat pesanan dibuat) | 7 |

Setiap fungsi memiliki minimal satu *happy path*, satu *edge case*, dan satu *invalid input*, dengan pola Arrange–Act–Assert.

- **`formatRupiah`** mengubah angka menjadi teks Rupiah format Indonesia (`15000 → "Rp 15.000"`), menangani nol, nilai negatif, desimal, string numerik, serta mengembalikan `"Rp 0"` untuk input tidak valid.
- **`calculatePasswordStrength`** memberi skor 0–4 berdasarkan panjang, kombinasi huruf besar/kecil, angka, dan simbol; skor dibatasi maksimal 4 dan input non-string menghasilkan 0.
- **`computeOrderTotal`** menjumlahkan `price × quantity` seluruh item (quantity kosong/0 dianggap 1), melewati item `null`, dan mengembalikan 0 untuk argumen bukan array.

### 5.4 Screenshot Hasil Unit Testing

![Hasil unit testing Jest - 23 passed](docs/screenshots/unit-test/jest-result.png)

---

## 6. Optimisasi Performa

Audit dilakukan pada halaman utama (`LandingPage.html`) menggunakan Lighthouse 12.8.2 mode mobile (bawaan) dan desktop (`--preset=desktop`), dengan Chrome headless dan server lokal. Audit tambahan dilakukan pada `Dashboard.html`.

### 6.1 Permasalahan yang Ditemukan

1. **Render-blocking resource**: jQuery 3.7.1 dimuat di `<head>` tanpa defer (estimasi Lighthouse 981 ms pada mobile) dan CSS Google Fonts memblokir render (815 ms).
2. **Gambar tidak efisien**: `assets/momo masak.png` berukuran **848.808 byte (700×700 px)** untuk tampilan avatar 36 px dan kartu promo. Gambar produk dari API juga dirender tanpa atribut `width`/`height` maupun `loading`.
3. **Kontras warna tidak memenuhi WCAG AA**: teks badge status `#6b7280` di atas `#f3f4f6` (rasio 4,39) dan tombol utama putih di atas `#2186ff` (rasio 3,54).
4. **Error konsol**: `favicon.ico` tidak ditemukan (HTTP 404) sehingga skor Best Practices turun.
5. **SEO**: halaman belum memiliki `<meta name="description">`.
6. **DOM dan AJAX**: katalog dirender dengan `append()` per kartu, dan pencarian tidak membatalkan request lama sehingga respons lama berpotensi menimpa hasil terbaru.

### 6.2 Optimisasi yang Diterapkan

| # | Optimisasi | File yang Diubah | Perubahan |
|---|---|---|---|
| 1 | Menghilangkan render-blocking | `LandingPage.html`, `LoginPage.html`, `RegisterPage.html`, `Dashboard.html` | Script jQuery dipindah ke akhir `<body>`; CSS Google Fonts dan Font Awesome dimuat non-blocking (`media="print" onload="this.media='all'"`) dengan fallback `<noscript>` |
| 2 | Optimasi gambar | `assets/momo-masak.webp`, keempat halaman HTML, `Dashboard.html` | PNG 848 KB → WebP 640×640 **42.052 byte** (hemat ±95%); atribut `width`/`height`/`decoding="async"`; `loading="lazy"` untuk gambar promo dan gambar produk di luar 4 kartu pertama |
| 3 | Aksesibilitas kontras | `LandingPage.css` | Warna badge status `#4b5563`; tombol utama `#1565c0` (hover `#0d47a1`); tinggi tombol 38 px → 44 px; `role="status"` dan `aria-live="polite"` pada badge status |
| 4 | Best Practices & SEO | Keempat halaman HTML, `assets/favicon.svg` | Menambahkan favicon SVG, `<meta name="description">`, dan `<meta name="theme-color">` |
| 5 | Optimisasi DOM & AJAX | `Dashboard.html` | `renderCatalog` menyusun satu string HTML lalu satu kali `$grid.html(...)`; request pencarian sebelumnya dibatalkan dengan `abort()`; respons `abort` diabaikan agar tidak memunculkan toast error |

### 6.3 Tabel Perbandingan Lighthouse — Halaman Utama (`LandingPage.html`)

| Metrik | Sebelum (Mobile) | Sesudah (Mobile) | Sebelum (Desktop) | Sesudah (Desktop) |
|---|---:|---:|---:|---:|
| Performance | 99 | **100** | 100 | **100** |
| Accessibility | 90 | **100** | 90 | **100** |
| Best Practices | 96 | **100** | 96 | **100** |
| SEO | 90 | **100** | 90 | **100** |
| First Contentful Paint | 1,7 s | **0,8 s** | 0,5 s | **0,2 s** |
| Largest Contentful Paint | 1,7 s | **0,8 s** | 0,5 s | **0,2 s** |
| Speed Index | 1,7 s | **0,8 s** | 0,6 s | **0,4 s** |
| Total Blocking Time | 0 ms | 20 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0,016 | 0,016 | 0,003 | 0,003 |

### 6.4 Audit Tambahan — `Dashboard.html`

| Metrik | Sebelum (Mobile) | Sesudah (Mobile) | Sebelum (Desktop) | Sesudah (Desktop) |
|---|---:|---:|---:|---:|
| Performance | 97 | 97 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 96 | **100** | 96 | **100** |
| SEO | 90 | **100** | 90 | **100** |
| First Contentful Paint | 2,2 s | 2,0 s | 0,6 s | 0,6 s |
| Largest Contentful Paint | 2,2 s | 2,1 s | 0,6 s | 0,6 s |

Skor Performance Dashboard mobile tetap 97 karena beban utama berasal dari permintaan jaringan ke API dan gambar pihak ketiga (DummyJSON), bukan dari aset lokal. Skor Best Practices dan SEO naik menjadi 100 setelah favicon dan meta description ditambahkan.

Laporan lengkap (JSON dan HTML): `docs/lighthouse/before/` dan `docs/lighthouse/after/`. Ringkasan skor: `docs/lighthouse/summary.json`.

---

## 7. Screenshot

### 7.1 Lighthouse Sebelum Optimisasi

| Mobile | Desktop |
|---|---|
| ![Lighthouse sebelum mobile](docs/screenshots/before/lighthouse-before-mobile.png) | ![Lighthouse sebelum desktop](docs/screenshots/before/lighthouse-before-desktop.png) |

### 7.2 Lighthouse Sesudah Optimisasi

| Mobile | Desktop |
|---|---|
| ![Lighthouse sesudah mobile](docs/screenshots/after/lighthouse-after-mobile.png) | ![Lighthouse sesudah desktop](docs/screenshots/after/lighthouse-after-desktop.png) |

> Tampilan gelap dan efek konfeti pada laporan Lighthouse sesudah merupakan fitur bawaan Lighthouse saat keempat kategori mencapai skor 100.

### 7.3 Tampilan Aplikasi — Desktop

![Landing page desktop](docs/screenshots/app/landing-desktop.png)

![Dashboard desktop](docs/screenshots/app/dashboard-desktop.png)

![Katalog menu desktop](docs/screenshots/app/dashboard-menu-desktop.png)

### 7.4 Tampilan Aplikasi — Mobile

| Landing Page | Dashboard |
|---|---|
| <img src="docs/screenshots/app/landing-mobile.png" alt="Landing page mobile" width="320"> | <img src="docs/screenshots/app/dashboard-mobile.png" alt="Dashboard mobile" width="320"> |

Screenshot lain (Login, Register, katalog mobile) tersedia di `docs/screenshots/app/`.

---

## 8. Laporan Tugas

- Dokumen Word: [`Tugas_12_Muhammad_Abyan_Effendi_103022430014.docx`](Tugas_12_Muhammad_Abyan_Effendi_103022430014.docx)
- Dokumen PDF: [`Tugas_12_Muhammad_Abyan_Effendi_103022430014.pdf`](Tugas_12_Muhammad_Abyan_Effendi_103022430014.pdf)

---

**Muhammad Abyan Effendi** — 103022430014 — S1 Rekayasa Perangkat Lunak, Universitas Telkom
