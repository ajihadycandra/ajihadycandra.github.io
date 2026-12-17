# Case Study Test Cases

## 1. Test Information

| Item | Description |
|---|---|
| Test Category | Case Study Testing |
| Test Type | Functional Testing |
| Automation Tool | Playwright |
| Test Script | `case-study.spec.js` |
| Test Scope | Project Detail Pages |
| Test Environment | Local Development Environment |

## 2. Test Objectives

Memastikan seluruh halaman project detail pada website portfolio berfungsi dengan benar, khususnya navigasi antarhalaman, navigasi section, serta fitur Lightbox.

Pengujian mencakup:
- Memastikan seluruh halaman project dapat dibuka.
- Memastikan navigasi section tersedia dan berfungsi.
- Memastikan tombol Back to Projects berfungsi.
- Memastikan navigasi Previous Project dan Next Project tersedia.
- Memastikan halaman project yang tidak ditemukan menampilkan pesan yang sesuai.
- Memastikan gambar dapat ditampilkan melalui Lightbox.
- Memastikan Lightbox dapat ditutup menggunakan keyboard.
- Memastikan navigasi gambar dan pengembalian fokus berjalan dengan benar.

## 3. Test Scenarios & Test Cases

### A. Case Study Navigation

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| CS-001 | Membuka seluruh halaman project | Seluruh halaman project berhasil dibuka dan menampilkan judul yang sesuai |
| CS-002 | Memeriksa navigasi section pada halaman project | Navigasi section ditampilkan dan memiliki link |
| CS-003 | Menggunakan navigasi section | Pengguna diarahkan ke section yang sesuai dan URL hash berubah |
| CS-004 | Menggunakan tombol Back to Projects | Pengguna diarahkan kembali ke section Projects pada homepage |
| CS-005 | Memeriksa navigasi antarproject pada footer | Link Previous Project dan Next Project tersedia |
| CS-006 | Membuka slug project yang tidak dikenal | Halaman menampilkan pesan Project Not Found dan link kembali ke portfolio |

Halaman project yang diuji:
- NextCluster (`/projects/nextcluster`)
- NextAPI (`/projects/nextapi`)
- Bank Jago (`/projects/bank-jago`)
- Krealogi (`/projects/krealogi`)

### B. Case Study Lightbox

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| CS-007 | Membuka gambar menggunakan Lightbox | Lightbox berhasil ditampilkan sebagai dialog |
| CS-008 | Menutup Lightbox menggunakan tombol Escape | Lightbox berhasil ditutup |
| CS-009 | Menggunakan tombol Next dan Previous | Gambar dapat berpindah sesuai navigasi |
| CS-010 | Menutup Lightbox dan memeriksa fokus | Fokus keyboard kembali ke gambar pemicu |

## 4. Test Execution

Pengujian dilakukan menggunakan Playwright dengan menjalankan script berikut:

```bash
npx playwright test tests/case-study.spec.js
```

Untuk menjalankan pengujian menggunakan seluruh browser yang dikonfigurasi:

```bash
npx playwright test tests/case-study.spec.js
```

## 5. Test Results

| Test Case ID | Test Result | Status |
|---|---|---|
| CS-001 | Seluruh halaman project dapat dibuka | Not Executed |
| CS-002 | Navigasi section ditampilkan | Not Executed |
| CS-003 | Navigasi section mengubah URL hash | Not Executed |
| CS-004 | Back to Projects berfungsi | Not Executed |
| CS-005 | Navigasi Previous dan Next tersedia | Not Executed |
| CS-006 | Halaman Project Not Found ditampilkan | Not Executed |
| CS-007 | Lightbox dapat dibuka | Not Executed |
| CS-008 | Lightbox dapat ditutup menggunakan Escape | Not Executed |
| CS-009 | Navigasi gambar Next dan Previous berfungsi | Not Executed |
| CS-010 | Fokus kembali ke gambar setelah Lightbox ditutup | Not Executed |

**Note:** Status pengujian diperbarui berdasarkan hasil eksekusi aktual Playwright.

## 6. Test Evidence

Bukti pengujian dapat berupa:
- Screenshot Playwright HTML Report.
- Screenshot hasil pengujian navigasi halaman project.
- Screenshot halaman Project Not Found.
- Screenshot Lightbox ketika terbuka.
- Screenshot detail hasil pengujian pada HTML Report.

## 7. Test Conclusion

Case Study Testing dilakukan untuk memastikan halaman detail project, navigasi antarproject, navigasi section, dan fitur Lightbox berjalan sesuai dengan fungsinya.

Pengujian ini membantu mengidentifikasi kesalahan navigasi, kegagalan pemuatan halaman project, serta masalah interaksi pada fitur Lightbox.

Hasil akhir pengujian dicatat berdasarkan eksekusi aktual Playwright.