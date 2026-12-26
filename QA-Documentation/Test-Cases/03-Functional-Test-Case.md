# Functional Testing Documentation

## 1. Test Information

| Item | Description |
|---|---|
| Test ID | FUNC |
| Test File | `functional.spec.js` |
| Test Category | Functional Testing |
| Test Subject | Portfolio Website |
| Testing Tool | Playwright |
| Test Type | Automated Testing |
| Priority | High |

## 2. Test Case Documentation

### A. Navigation & Project Testing

### FUNC-001 – Logo mengarahkan pengguna ke homepage

| Item | Description |
|---|---|
| Test Scenario | Memastikan logo navbar mengarahkan pengguna ke homepage. |
| Preconditions | Halaman detail project dapat diakses. |
| Test Steps | 1. Buka `/projects/nextcluster`. 2. Temukan logo pada navbar. 3. Klik logo. 4. Periksa URL. |
| Expected Result | Pengguna diarahkan ke homepage dengan hash `#home`. |

### FUNC-002 – Navigasi Projects mengarah ke section Projects

| Item | Description |
|---|---|
| Test Scenario | Memastikan menu Work mengarahkan pengguna ke section Projects. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Temukan menu Work pada navbar. 3. Klik menu Work. 4. Periksa URL. |
| Expected Result | URL berubah dengan hash `#projects`. |

### FUNC-003 – Project Card membuka halaman detail yang benar

| Item | Description |
|---|---|
| Test Scenario | Memastikan project card mengarahkan pengguna ke halaman detail project yang sesuai. |
| Preconditions | Homepage menampilkan daftar project. |
| Test Steps | 1. Buka homepage. 2. Temukan project card NextCluster. 3. Klik project card. 4. Periksa URL dan judul halaman. |
| Expected Result | Pengguna diarahkan ke `/projects/nextcluster` dan judul halaman menampilkan NextCluster. |

### FUNC-004 – Previous Project berfungsi

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi Previous Project berfungsi. |
| Preconditions | Halaman detail NextCluster dapat diakses. |
| Test Steps | 1. Buka `/projects/nextcluster`. 2. Temukan tombol Previous Project. 3. Klik tombol tersebut. 4. Periksa URL. |
| Expected Result | Pengguna diarahkan ke halaman project sebelumnya, yaitu `/projects/krealogi`. |

### FUNC-005 – Next Project berfungsi

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi Next Project berfungsi. |
| Preconditions | Halaman detail NextCluster dapat diakses. |
| Test Steps | 1. Buka `/projects/nextcluster`. 2. Temukan tombol Next Project. 3. Klik tombol tersebut. 4. Periksa URL. |
| Expected Result | Pengguna diarahkan ke halaman project berikutnya, yaitu `/projects/nextapi`. |

### FUNC-006 – Back to Projects mengarah ke homepage

| Item | Description |
|---|---|
| Test Scenario | Memastikan tombol Back to Projects mengarahkan pengguna kembali ke daftar project. |
| Preconditions | Halaman detail project dapat diakses. |
| Test Steps | 1. Buka `/projects/nextcluster`. 2. Klik Back to Projects. 3. Periksa URL. |
| Expected Result | Pengguna diarahkan ke homepage dengan hash `#projects`. |

### FUNC-007 – CV memiliki file PDF yang dapat diakses

| Item | Description |
|---|---|
| Test Scenario | Memastikan file CV tersedia dan dapat diakses melalui HTTP request. |
| Preconditions | File CV tersedia pada direktori public/documents. |
| Test Steps | 1. Buka homepage. 2. Temukan tautan CV. 3. Kirim HTTP GET request ke `/documents/Aji-Hady-Candra-CV.pdf`. 4. Periksa status respons dan content type. |
| Expected Result | File CV tersedia dengan HTTP status 200 dan content type `application/pdf`. |

### B. Theme & Contact Testing

### FUNC-008 – Dark Mode dapat diaktifkan dan dinonaktifkan

| Item | Description |
|---|---|
| Test Scenario | Memastikan pengguna dapat mengaktifkan dan menonaktifkan Dark Mode. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Klik tombol Switch to dark mode. 3. Periksa atribut `data-theme`. 4. Klik Switch to light mode. 5. Periksa kembali atribut `data-theme`. |
| Expected Result | Tema berhasil berubah dari light ke dark dan kembali ke light. |

### FUNC-009 – Navigasi Contact mengarah ke section Contact

| Item | Description |
|---|---|
| Test Scenario | Memastikan menu Contact mengarahkan pengguna ke section Contact. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Klik menu Contact. 3. Periksa URL. |
| Expected Result | URL berubah dengan hash `#contact`. |

### FUNC-010 – Contact Me memiliki tautan email yang benar

| Item | Description |
|---|---|
| Test Scenario | Memastikan Contact Me mengarah ke section Contact dan tautan email benar. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Periksa `href` Contact Me pada hero. 3. Periksa `href` tautan email pada section Contact. |
| Expected Result | Contact Me mengarah ke `#contact` dan tautan email mengarah ke `mailto:ajihadycandra@gmail.com`. |

### FUNC-011 – LinkedIn Profile memiliki URL yang benar

| Item | Description |
|---|---|
| Test Scenario | Memastikan tautan LinkedIn Profile mengarah ke profil LinkedIn yang benar. |
| Preconditions | Homepage berhasil diakses. |
| Test Steps | 1. Buka homepage. 2. Temukan tautan LinkedIn Profile. 3. Periksa atribut `href`. |
| Expected Result | Tautan mengarah ke `https://www.linkedin.com/in/ajihadycandra/`. |

### C. Lightbox Testing

### FUNC-012 – Lightbox dapat dibuka dan ditutup melalui tombol Close

| Item | Description |
|---|---|
| Test Scenario | Memastikan gambar dapat dibuka dalam Lightbox dan ditutup melalui tombol Close. |
| Preconditions | Halaman detail NextCluster memiliki gambar Lightbox. |
| Test Steps | 1. Buka halaman NextCluster. 2. Klik gambar pertama. 3. Periksa dialog Lightbox. 4. Klik tombol Close image viewer. 5. Periksa dialog dan fokus keyboard. |
| Expected Result | Lightbox berhasil dibuka dan ditutup. Fokus kembali ke gambar yang sebelumnya dipilih. |

### FUNC-013 – Lightbox dapat ditutup menggunakan tombol Escape

| Item | Description |
|---|---|
| Test Scenario | Memastikan Lightbox dapat ditutup menggunakan keyboard Escape. |
| Preconditions | Halaman detail NextCluster memiliki gambar Lightbox. |
| Test Steps | 1. Buka halaman NextCluster. 2. Klik gambar pertama. 3. Tekan tombol Escape. 4. Periksa keberadaan dialog. |
| Expected Result | Dialog Lightbox tertutup setelah tombol Escape ditekan. |

### FUNC-014 – Tombol Previous dan Next dapat berpindah gambar

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi gambar pada Lightbox berfungsi. |
| Preconditions | Halaman NextCluster memiliki lebih dari satu gambar. |
| Test Steps | 1. Buka halaman NextCluster. 2. Klik gambar pertama. 3. Klik Next image. 4. Periksa nomor gambar. 5. Klik Previous image. 6. Periksa kembali nomor gambar. |
| Expected Result | Tombol Next berpindah ke gambar kedua dan Previous kembali ke gambar pertama. |

### FUNC-015 – Keyboard Arrow Left dan Arrow Right dapat berpindah gambar

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi gambar Lightbox dapat dilakukan menggunakan tombol panah keyboard. |
| Preconditions | Lightbox terbuka dan memiliki lebih dari satu gambar. |
| Test Steps | 1. Buka halaman NextCluster. 2. Klik gambar pertama. 3. Tekan ArrowRight. 4. Periksa nomor gambar. 5. Tekan ArrowLeft. 6. Periksa kembali nomor gambar. |
| Expected Result | ArrowRight berpindah ke gambar berikutnya dan ArrowLeft kembali ke gambar sebelumnya. |

### D. Case Study Navigation Testing

### FUNC-016 – Navigasi section case study ditampilkan

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi section pada halaman case study ditampilkan. |
| Preconditions | Halaman detail NextCluster dapat diakses. |
| Test Steps | 1. Buka halaman NextCluster. 2. Temukan navigasi Case Study Sections. 3. Periksa visibilitas navigasi dan jumlah link. |
| Expected Result | Navigasi section terlihat dan memiliki setidaknya satu link. |

### FUNC-017 – Klik navigasi section mengubah URL hash

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi section mengarahkan pengguna ke section yang dipilih. |
| Preconditions | Halaman detail NextCluster memiliki navigasi section. |
| Test Steps | 1. Buka halaman NextCluster. 2. Pilih link section kedua. 3. Klik link. 4. Periksa URL hash. |
| Expected Result | URL berubah sesuai dengan hash tujuan navigasi. |

### FUNC-018 – Navigasi section memiliki penanda section aktif

| Item | Description |
|---|---|
| Test Scenario | Memastikan navigasi section menampilkan indikator section aktif. |
| Preconditions | Halaman detail NextCluster dapat diakses. |
| Test Steps | 1. Buka halaman NextCluster. 2. Temukan navigasi Case Study Sections. 3. Periksa link dengan atribut `aria-current="location"`. |
| Expected Result | Setidaknya satu link memiliki penanda section aktif dan terlihat. |

## 3. Test Execution Result

| Test ID | Test Scenario | Actual Result | Status |
|---|---|---|---|
| FUNC-001 | Logo navigation | Logo mengarahkan pengguna ke homepage. | Passed |
| FUNC-002 | Projects navigation | Menu Projects mengarah ke section Projects. | Passed |
| FUNC-003 | Project Card navigation | Project Card membuka halaman NextCluster. | Passed |
| FUNC-004 | Previous Project | Navigasi membuka project Krealogi. | Passed |
| FUNC-005 | Next Project | Navigasi membuka project NextAPI. | Passed |
| FUNC-006 | Back to Projects | Pengguna kembali ke section Projects. | Passed |
| FUNC-007 | CV accessibility | File PDF dapat diakses dengan respons yang sesuai. | Passed |
| FUNC-008 | Dark Mode toggle | Dark Mode dan Light Mode berhasil diganti. | Passed |
| FUNC-009 | Contact navigation | Menu Contact mengarah ke section Contact. | Passed |
| FUNC-010 | Contact Me link | Contact Me dan tautan email mengarah ke tujuan yang benar. | Passed |
| FUNC-011 | LinkedIn Profile link | URL LinkedIn sesuai dengan profil tujuan. | Passed |
| FUNC-012 | Lightbox Close button | Lightbox dapat dibuka dan ditutup melalui tombol Close. | Passed |
| FUNC-013 | Lightbox Escape | Lightbox dapat ditutup menggunakan Escape. | Passed |
| FUNC-014 | Lightbox Previous/Next | Navigasi gambar melalui tombol berhasil. | Passed |
| FUNC-015 | Lightbox Keyboard Navigation | Navigasi gambar melalui Arrow Left dan Arrow Right berhasil. | Passed |
| FUNC-016 | Case Study Section Navigation | Navigasi section ditampilkan. | Passed |
| FUNC-017 | Case Study Hash Navigation | URL hash berubah sesuai section yang dipilih. | Passed |
| FUNC-018 | Active Section Indicator | Penanda section aktif ditampilkan. | Passed |

**Total Test Cases:** 18

**Execution Status (26 December 2026):** 18 passed di Chromium, Firefox, dan WebKit.

## 4. Testing Evidence

| Evidence ID | Description | File |
|---|---|---|
| FUNC-E01 | Logo dan navigasi homepage. | `functional-navigation.png` |
| FUNC-E02 | Project Card dan halaman detail project. | `functional-project-card.png` |
| FUNC-E03 | Navigasi Previous dan Next Project. | `functional-project-navigation.png` |
| FUNC-E04 | Pengujian akses file CV. | `functional-cv-access.png` |
| FUNC-E05 | Pengujian Dark/Light Mode. | `functional-theme-toggle.png` |
| FUNC-E06 | Pengujian Contact dan LinkedIn. | `functional-contact-links.png` |
| FUNC-E07 | Pengujian Lightbox dan navigasi gambar. | `functional-lightbox.png` |
| FUNC-E08 | Navigasi section dan indikator aktif case study. | `functional-case-study-navigation.png` |
| FUNC-E09 | Hasil pengujian pada Playwright HTML Report. | `functional-test-result.png` |

Evidence disimpan di folder `Test-Evidence/Functional/`.

## 5. Test Conclusion

Functional testing dilakukan untuk memastikan fitur-fitur utama portfolio website berjalan sesuai dengan fungsinya.

Pengujian mencakup navigasi halaman dan project, akses file CV, pengaturan tema, tautan kontak, interaksi Lightbox, serta navigasi section pada halaman case study.

Pengujian ini bertujuan memastikan setiap interaksi pengguna menghasilkan perilaku yang sesuai dengan hasil yang diharapkan.