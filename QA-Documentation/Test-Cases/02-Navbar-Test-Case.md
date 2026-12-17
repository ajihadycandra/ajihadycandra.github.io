# Navbar Testing Documentation

## 1. Test Information

| Item | Description |
|---|---|
| Test ID | NAV |
| Test File | `navbar.spec.js` |
| Test Category | Functional Testing |
| Test Subject | Navigation Bar |
| Testing Tool | Playwright |
| Test Type | Automated Testing |
| Priority | High |

## 2. Test Case Documentation

### NAV-001 – Navbar menampilkan seluruh menu navigasi

| Item | Description |
|---|---|
| Test Scenario | Memastikan seluruh menu navigasi ditampilkan pada navbar. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Temukan elemen Primary Navigation. 3. Periksa visibilitas setiap menu navigasi. |
| Expected Result | Menu Home, About, Experience, Skills, Projects, Contact, dan Download CV terlihat. |

### NAV-002 – Menu aktif berubah ketika navigasi dipilih

| Item | Description |
|---|---|
| Test Scenario | Memastikan menu yang dipilih mendapatkan penanda aktif. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Temukan menu About. 2. Klik menu About. 3. Periksa atribut `aria-current`. 4. Periksa URL hash. |
| Expected Result | Menu About memiliki atribut `aria-current="location"` dan URL berakhir dengan `#about`. |

### NAV-003 – Brand mengarahkan pengguna ke Home

| Item | Description |
|---|---|
| Test Scenario | Memastikan logo atau brand navbar mengarahkan pengguna ke homepage. |
| Preconditions | Pengguna berada pada halaman detail project. |
| Test Steps | 1. Buka halaman `/projects/nextcluster`. 2. Klik brand AJI H.C. 3. Periksa URL halaman. |
| Expected Result | Pengguna diarahkan ke homepage dengan hash `#home`. |

### NAV-004 – Download CV dapat mengunduh file PDF

| Item | Description |
|---|---|
| Test Scenario | Memastikan tautan Download CV mengarah ke file PDF yang benar dan dapat diunduh. |
| Preconditions | File CV tersedia pada direktori public/documents. |
| Test Steps | 1. Buka homepage. 2. Periksa atribut `href` dan `download`. 3. Periksa respons HTTP file CV. 4. Klik Download CV dan tangkap event download. |
| Expected Result | File CV tersedia dengan respons HTTP 200, memiliki content type PDF, dan berhasil diunduh dengan nama `Aji-Hady-Candra-CV.pdf`. |

**Browser Compatibility Note:** Pengujian download sebelumnya mengalami kegagalan pada Firefox karena event download tidak terdeteksi. Setelah perbaikan, seluruh pengujian dilaporkan berhasil. Pastikan hasil akhir 219 passed sesuai dengan report baseline.

### NAV-005 – Dark/Light Mode dapat diganti

| Item | Description |
|---|---|
| Test Scenario | Memastikan pengguna dapat mengganti tema tampilan. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Periksa tombol theme toggle. 2. Klik untuk mengaktifkan Dark Mode. 3. Periksa atribut `data-theme`. |
| Expected Result | Tema berhasil berubah dan atribut `data-theme` sesuai dengan tema aktif. |

### NAV-006 – Hamburger menu dapat dibuka dan ditutup

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi mobile dapat dibuka dan ditutup menggunakan tombol hamburger dan keyboard. |
| Preconditions | Browser menggunakan viewport mobile 390 × 844 piksel. |
| Test Steps | 1. Buka homepage. 2. Klik tombol hamburger. 3. Periksa `aria-expanded` dan `aria-label`. 4. Tekan Escape. 5. Periksa kembali kondisi menu. |
| Expected Result | Menu dapat dibuka, ditampilkan, dan ditutup menggunakan tombol Escape. Atribut aksesibilitas diperbarui dengan benar. |

### NAV-007 – Memilih menu menutup hamburger navigation

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi mobile tertutup setelah pengguna memilih menu. |
| Preconditions | Homepage dibuka menggunakan viewport mobile. |
| Test Steps | 1. Buka homepage. 2. Aktifkan hamburger menu. 3. Pilih menu Projects. 4. Periksa URL dan kondisi menu. |
| Expected Result | Pengguna diarahkan ke section Projects dan hamburger navigation tertutup. |

## 3. Test Execution Result

| Test ID | Actual Result | Status |
|---|---|---|
| NAV-001 | Seluruh menu navigasi ditampilkan. | Passed |
| NAV-002 | Menu About mendapatkan penanda aktif dan URL berubah. | Passed |
| NAV-003 | Brand mengarahkan pengguna ke homepage. | Passed |
| NAV-004 | File CV berhasil diakses dan diunduh setelah perbaikan Firefox. | Passed |
| NAV-005 | Dark/Light Mode berhasil diganti. | Passed |
| NAV-006 | Hamburger menu berhasil dibuka dan ditutup. | Passed |
| NAV-007 | Memilih menu berhasil menutup hamburger navigation. | Passed |

**Execution Status:** 7 test cases passed berdasarkan hasil pengujian yang dilaporkan.

## 4. Testing Evidence

| Evidence ID | Description | File |
|---|---|---|
| NAV-E01 | Navbar dengan seluruh menu navigasi. | `navbar-desktop.png` |
| NAV-E02 | Navbar dengan menu aktif. | `navbar-active-menu.png` |
| NAV-E03 | Download CV pada proses pengujian. | `navbar-download-cv.png` |
| NAV-E04 | Tampilan Dark Mode. | `navbar-dark-mode.png` |
| NAV-E05 | Hamburger navigation pada mobile. | `navbar-mobile.png` |
| NAV-E06 | Hasil pengujian navbar pada Playwright HTML Report. | `navbar-test-result.png` |

Evidence disimpan di folder `Test-Evidence/Navbar/`.

## 5. Test Conclusion

Navbar testing dilakukan untuk memastikan seluruh fungsi navigasi portfolio berjalan dengan baik pada desktop dan mobile.

Pengujian mencakup navigasi antar-section, brand navigation, pengunduhan CV, penggantian tema, serta interaksi hamburger menu.

Pengujian juga mencakup pemeriksaan atribut aksesibilitas seperti `aria-current`, `aria-expanded`, dan `aria-label`.

Berdasarkan hasil pengujian yang dilaporkan, seluruh 7 test cases berhasil dijalankan.