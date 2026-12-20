/**
 * Unit Test - Warung UMKM
 * File yang diuji : js/warung-utils.js
 * Framework       : Jest
 *
 * Pola setiap test case: Arrange - Act - Assert.
 * Tiga fungsi murni yang diuji:
 *   1. formatRupiah
 *   2. calculatePasswordStrength
 *   3. computeOrderTotal
 */
const {
  formatRupiah,
  calculatePasswordStrength,
  computeOrderTotal
} = require('../js/warung-utils.js');

// ============================================================
// 1. formatRupiah(number)
// ============================================================
describe('formatRupiah', () => {
  test('happy path: memformat angka ribuan menjadi Rupiah dengan pemisah titik', () => {
    // Arrange
    const harga = 15000;
    // Act
    const hasil = formatRupiah(harga);
    // Assert
    expect(hasil).toBe('Rp 15.000');
  });

  test('happy path: memformat angka jutaan dengan dua pemisah ribuan', () => {
    // Arrange
    const pendapatan = 1250000;
    // Act
    const hasil = formatRupiah(pendapatan);
    // Assert
    expect(hasil).toBe('Rp 1.250.000');
  });

  test('happy path: menerima angka dalam bentuk string numerik', () => {
    // Arrange
    const hargaDariInput = '25000';
    // Act
    const hasil = formatRupiah(hargaDariInput);
    // Assert
    expect(hasil).toBe('Rp 25.000');
  });

  test('edge case: angka nol tetap menghasilkan Rp 0', () => {
    // Arrange
    const nilai = 0;
    // Act
    const hasil = formatRupiah(nilai);
    // Assert
    expect(hasil).toBe('Rp 0');
  });

  test('edge case: nilai di bawah seribu tidak diberi pemisah', () => {
    // Arrange
    const nilai = 999;
    // Act
    const hasil = formatRupiah(nilai);
    // Assert
    expect(hasil).toBe('Rp 999');
  });

  test('edge case: angka negatif tetap diformat dengan tanda minus', () => {
    // Arrange
    const nilai = -5000;
    // Act
    const hasil = formatRupiah(nilai);
    // Assert
    expect(hasil).toBe('Rp -5.000');
  });

  test('edge case: angka desimal memakai koma sesuai locale Indonesia', () => {
    // Arrange
    const nilai = 1500.5;
    // Act
    const hasil = formatRupiah(nilai);
    // Assert
    expect(hasil).toBe('Rp 1.500,5');
  });

  test('invalid input: NaN, undefined, teks, dan Infinity dikembalikan menjadi Rp 0', () => {
    // Arrange
    const inputTidakValid = [NaN, undefined, Infinity, 'abc'];

    // Act & Assert
    inputTidakValid.forEach((input) => {
      expect(formatRupiah(input)).toBe('Rp 0');
    });
  });
});

// ============================================================
// 2. calculatePasswordStrength(password)
// ============================================================
describe('calculatePasswordStrength', () => {
  test('happy path: kata sandi panjang dengan huruf besar, kecil, angka, dan simbol memperoleh skor maksimal 4', () => {
    // Arrange
    const password = 'P@ssw0rd1234';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(4);
  });

  test('happy path: kata sandi 8 karakter huruf kecil dan angka memperoleh skor 2', () => {
    // Arrange
    const password = 'abcdefgh1';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(2);
  });

  test('happy path: kata sandi dengan huruf besar, kecil, dan angka memperoleh skor 3', () => {
    // Arrange
    const password = 'Abcdefg1';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(3);
  });

  test('edge case: kata sandi kosong memperoleh skor 0', () => {
    // Arrange
    const password = '';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(0);
  });

  test('edge case: kata sandi 8 karakter huruf kecil semua hanya memperoleh skor 1', () => {
    // Arrange
    const password = 'abcdefgh';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(1);
  });

  test('edge case: kata sandi 12 karakter tanpa angka dan simbol memperoleh skor 3', () => {
    // Arrange
    const password = 'Abcdefghijkl';
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(3);
  });

  test('edge case: skor dibatasi maksimal 4 walau semua aturan terpenuhi', () => {
    // Arrange
    const password = 'Abcdefghij1!'; // 5 aturan terpenuhi
    // Act
    const skor = calculatePasswordStrength(password);
    // Assert
    expect(skor).toBe(4);
  });

  test('invalid input: null, undefined, angka, dan objek menghasilkan skor 0', () => {
    // Arrange
    const inputTidakValid = [null, undefined, 12345678, {}];

    // Act & Assert
    inputTidakValid.forEach((input) => {
      expect(calculatePasswordStrength(input)).toBe(0);
    });
  });
});

// ============================================================
// 3. computeOrderTotal(items)
// ============================================================
describe('computeOrderTotal', () => {
  test('happy path: menghitung total satu item dengan kuantitas lebih dari satu', () => {
    // Arrange
    const items = [{ price: 15000, quantity: 2 }];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(30000);
  });

  test('happy path: menjumlahkan beberapa item dan memakai kuantitas default 1 bila tidak diisi', () => {
    // Arrange
    const items = [
      { price: 10000, quantity: 2 },
      { price: 25000 }
    ];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(45000);
  });

  test('happy path: mendukung harga desimal', () => {
    // Arrange
    const items = [{ price: 2500.5, quantity: 2 }];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(5001);
  });

  test('edge case: daftar kosong menghasilkan total 0', () => {
    // Arrange
    const items = [];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(0);
  });

  test('edge case: kuantitas 0 dianggap 1 sehingga harga item tetap dihitung', () => {
    // Arrange
    const items = [{ price: 5000, quantity: 0 }];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(5000);
  });

  test('edge case: item null di dalam array dilewati tanpa error', () => {
    // Arrange
    const items = [{ price: 1000, quantity: 2 }, null];
    // Act
    const total = computeOrderTotal(items);
    // Assert
    expect(total).toBe(2000);
  });

  test('invalid input: argumen yang bukan array menghasilkan total 0', () => {
    // Arrange
    const inputTidakValid = [null, undefined, 'abc', 123, { price: 1000 }];

    // Act & Assert
    inputTidakValid.forEach((input) => {
      expect(computeOrderTotal(input)).toBe(0);
    });
  });
});
