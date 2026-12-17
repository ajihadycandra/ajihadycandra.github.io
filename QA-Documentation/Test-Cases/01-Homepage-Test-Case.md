# Homepage Testing Documentation

## 1. Test Information

| Item | Description |
|---|---|
| Test ID | HP |
| Test File | `homepage.spec.js` |
| Test Category | Functional Testing |
| Test Subject | Homepage |
| Testing Tool | Playwright |
| Test Type | Automated Testing |
| Priority | High |

## 2. Test Case Documentation

### HP-001 – Homepage dapat dibuka dengan benar

| Item | Description |
|---|---|
| Test Scenario | Memastikan homepage dapat diakses dan ditampilkan dengan benar. |
| Preconditions | Aplikasi portfolio berjalan dan dapat diakses. |
| Test Steps | 1. Buka browser melalui Playwright. 2. Akses URL homepage (`/`). 3. Periksa visibilitas elemen `body`. |
| Expected Result | Homepage berhasil dimuat dan elemen `body` terlihat. |

### HP-002 – Homepage memiliki konten

| Item | Description |
|---|---|
| Test Scenario | Memastikan homepage menampilkan konten teks. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Ambil seluruh teks dari elemen `body`. 2. Periksa panjang teks setelah menghapus whitespace. |
| Expected Result | Konten teks tersedia dan tidak kosong. |

**Implementation Note:** HP-001 dan HP-002 merupakan dua pemeriksaan dalam satu automated test, yaitu `homepage dapat dibuka dengan benar`. Keduanya bukan dua test terpisah dalam laporan Playwright.

## 3. Test Execution Result

| Test ID | Actual Result | Status |
|---|---|---|
| HP-001 | Homepage berhasil dibuka dan elemen `body` terlihat. | Passed |
| HP-002 | Homepage menampilkan konten teks yang tidak kosong. | Passed |

**Execution Status:** Menyesuaikan hasil eksekusi Playwright pada baseline testing.

## 4. Testing Evidence

| Evidence ID | Description | File |
|---|---|---|
| HP-E01 | Homepage ditampilkan pada browser. | `homepage.png` |
| HP-E02 | Hasil automated test pada Playwright HTML Report. | `homepage-test-result.png` |

Evidence disimpan di folder `Test-Evidence/Homepage/`.

## 5. Test Conclusion

Homepage testing dilakukan untuk memastikan halaman utama portfolio dapat diakses dan menampilkan konten dengan benar.

Pengujian mencakup pemeriksaan visibilitas elemen utama halaman dan ketersediaan konten teks.

Kedua pemeriksaan dinyatakan berhasil apabila seluruh assertion terkait terpenuhi.