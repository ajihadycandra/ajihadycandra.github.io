# Accessibility Test Cases

## 1. Test Information

| Item | Description |
|---|---|
| Test Category | Accessibility Testing |
| Test Type | Automated Testing |
| Automation Tool | Playwright |
| Test Script | `accessibility.spec.js` |
| Test Scope | Homepage and Project Detail Pages |
| Test Environment | Local Development Environment |

## 2. Test Objectives

Memastikan elemen-elemen utama pada website portfolio memiliki dukungan aksesibilitas dasar, sehingga dapat digunakan dengan lebih baik oleh pengguna, termasuk pengguna yang mengandalkan keyboard dan assistive technologies.

Pengujian mencakup:
- Memastikan setiap halaman memiliki heading utama.
- Memastikan gambar memiliki atribut `alt`.
- Memastikan tombol memiliki accessible name.
- Memastikan link memiliki accessible name.
- Memastikan Lightbox dapat dioperasikan menggunakan keyboard.
- Memastikan fokus keyboard kembali ke elemen pemicu setelah Lightbox ditutup.

## 3. Test Scenarios & Test Cases

### A. Basic Accessibility Checks

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| ACC-001 | Memeriksa heading utama pada setiap halaman | Setiap halaman memiliki heading level 1 yang terlihat |
| ACC-002 | Memeriksa atribut alt pada gambar | Seluruh gambar memiliki atribut `alt` |
| ACC-003 | Memeriksa accessible name pada tombol | Seluruh tombol yang terlihat memiliki accessible name |
| ACC-004 | Memeriksa accessible name pada link | Seluruh link yang terlihat memiliki accessible name |

Halaman yang diuji:
- Homepage (`/`)
- NextCluster (`/projects/nextcluster`)
- NextAPI (`/projects/nextapi`)
- Bank Jago (`/projects/bank-jago`)
- Krealogi (`/projects/krealogi`)

### B. Keyboard Navigation

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| ACC-005 | Membuka Lightbox menggunakan tombol Enter | Lightbox berhasil dibuka dan tombol Close menerima fokus |
| ACC-006 | Menutup Lightbox menggunakan tombol Escape | Lightbox tertutup dan fokus kembali ke gambar pemicu |

## 4. Test Execution

Pengujian dijalankan menggunakan Playwright dengan browser yang dikonfigurasi dalam proyek.

Command:

```bash
npx playwright test tests/accessibility.spec.js
```

Untuk menjalankan pengujian menggunakan seluruh browser yang dikonfigurasi:

```bash
npx playwright test tests/accessibility.spec.js
```

## 5. Test Results

| Test Case ID | Test Result | Status |
|---|---|---|
| ACC-001 | Heading utama tersedia pada seluruh halaman | Not Executed |
| ACC-002 | Gambar memiliki atribut alt | Not Executed |
| ACC-003 | Tombol memiliki accessible name | Not Executed |
| ACC-004 | Link memiliki accessible name | Not Executed |
| ACC-005 | Lightbox dapat dibuka menggunakan keyboard | Not Executed |
| ACC-006 | Lightbox dapat ditutup menggunakan Escape dan fokus kembali | Not Executed |

**Note:** Status pengujian akan diperbarui berdasarkan hasil eksekusi aktual Playwright.

## 6. Test Evidence

Bukti pengujian dapat berupa:
- Screenshot hasil Playwright HTML Report.
- Screenshot detail hasil Accessibility Testing.
- Screenshot interaksi keyboard pada Lightbox jika diperlukan.

## 7. Test Conclusion

Accessibility Testing digunakan untuk memeriksa dukungan aksesibilitas dasar pada website portfolio.

Pengujian ini mencakup struktur heading, atribut gambar, accessible name, serta interaksi keyboard pada fitur Lightbox.

Pengujian ini belum mencakup audit aksesibilitas menyeluruh seperti WCAG compliance, screen reader testing, maupun automated accessibility scanning.