# QA Baseline Report – Portfolio-Aji-V2

## 1. Informasi Pengujian

| Item | Detail |
|---|---|
| Project | Portfolio-Aji-V2 |
| Testing Tool | Playwright |
| Testing Type | Automated Functional & UI Testing |
| Execution Date | 17 December 2026 |
| Total Test Cases | 219 |
| Passed | 219 |
| Failed | 0 |
| Overall Result | PASS |

## 2. Testing Scope

Pengujian dilakukan menggunakan 8 file test specification:

1. accessibility.spec.js
2. case-study.spec.js
3. functional.spec.js
4. homepage.spec.js
5. navbar.spec.js
6. performance.spec.js
7. projects.spec.js
8. responsive.spec.js

## 3. Browser Coverage

Browser yang digunakan dalam pengujian:
- Chromium
- Firefox
- WebKit

## 4. Test Execution Summary

| Result | Total |
|---|---:|
| Passed | 219 |
| Failed | 0 |
| Total | 219 |

Test execution berhasil diselesaikan tanpa test yang gagal.

## 5. Issue Resolution

Ditemukan kendala pada test Download CV di Firefox. Pengujian awal mengalami timeout saat menunggu download event.

Setelah dilakukan penyesuaian dan pengujian ulang, seluruh test berhasil dijalankan dengan hasil 219 passed dan 0 failed.

## 6. Conclusion

Berdasarkan hasil automated testing, seluruh 219 test berhasil dilewati.

Hasil ini ditetapkan sebagai baseline QA untuk project Portfolio-Aji-V2. Hasil pengujian berikutnya akan dibandingkan dengan baseline ini untuk mengidentifikasi potensi regresi setelah perubahan kode.

## 7. Evidence

- baseline-summary.png
- baseline-test-results.png
- baseline-browser-results.png
- Playwright HTML Report
