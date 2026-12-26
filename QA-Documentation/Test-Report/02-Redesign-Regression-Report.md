# QA Regression Report – Hybrid Bento Redesign

## 1. Informasi Pengujian

| Item | Detail |
|---|---|
| Project | Portfolio-Aji-V2 |
| Branch | feature/hybrid-bento-redesign |
| Testing Tool | Playwright |
| Execution Date | 26 December 2026 |
| Browser | Chromium, Firefox, WebKit |
| Total Test | 219 |
| Passed | 219 |
| Failed | 0 |
| Overall Result | PASS |

## 2. Hasil Retest per File

| File | Total | Passed | Failed |
|---|---:|---:|---:|
| accessibility.spec.js | 66 | 66 | 0 |
| case-study.spec.js | 27 | 27 | 0 |
| functional.spec.js | 54 | 54 | 0 |
| homepage.spec.js | 3 | 3 | 0 |
| navbar.spec.js | 21 | 21 | 0 |
| performance.spec.js | 15 | 15 | 0 |
| projects.spec.js | 12 | 12 | 0 |
| responsive.spec.js | 21 | 21 | 0 |

Sama dengan baseline 17 December 2026: 219 passed, 0 failed.

## 3. Kegagalan pada Run Awal (198 passed, 21 failed)

Tujuh test gagal di ketiga browser (7 × 3 = 21).

| No | Test | Penyebab |
|---|---|---|
| 1 | NAV-001 Menu navbar | Daftar menu berubah menjadi About, Skills, Work, Contact |
| 2 | NAV-006 Hamburger dibuka dan ditutup | Class `.menu-toggle` tidak ada |
| 3 | NAV-007 Pilih menu menutup hamburger | Menu mobile memakai Mobile Navigation dan link Work |
| 4 | Responsive: hamburger tampil pada mobile | Class `.menu-toggle` tidak ada |
| 5 | Responsive: hamburger dibuka dan ditutup | Class `.menu-toggle` tidak ada |
| 6 | Responsive: navigasi lewat menu mobile | Class `.menu-toggle` tidak ada |
| 7 | FUNC-010 Contact Me | Tautan email tidak lagi berteks Contact Me |

## 4. Temuan Tambahan

Pada run awal, test "hamburger menu tidak tampil pada desktop" lulus secara keliru karena `.menu-toggle` tidak ada di halaman.

## 5. Tindakan Perbaikan

Delapan blok test diperbarui (7 test gagal dan 1 false positive). Retest: 219 passed dalam 5,1 menit dengan 4 workers.

## 6. Evidence

Output terminal dan Playwright HTML Report tanggal 26 December 2026.
