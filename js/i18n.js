(function () {
  "use strict";

  const translations = {
    "Home": "Beranda",
    "About": "Tentang",
    "Experience": "Pengalaman",
    "Skills": "Keahlian",
    "Projects": "Proyek",
    "Contact": "Kontak",
    "Back to Projects": "Kembali ke Proyek",
    "Back to All Projects": "Kembali ke Semua Proyek",
    "Previous Project": "Proyek Sebelumnya",
    "Next Project": "Proyek Berikutnya",
    "Next Step": "Langkah Berikutnya",
    "Professional Project": "Proyek Profesional",
    "Portfolio Plus Challenge": "Tantangan Portfolio Plus",
    "Digital Talent Scholarship": "Beasiswa Talenta Digital",
    "UI/UX Design": "Desain UI/UX",
    "Personal Portfolio": "Portofolio Pribadi",
    "View My Work": "Lihat Karya Saya",
    "Download CV": "Unduh CV",
    "Professional Experience": "Pengalaman Profesional",
    "My professional journey and work experience.": "Perjalanan profesional dan pengalaman kerja saya.",
    "Skills & Expertise": "Keahlian & Kompetensi",
    "A combination of administrative expertise, digital tools, and design capabilities.": "Gabungan keahlian administrasi, alat digital, dan kemampuan desain.",
    "Selected Projects": "Proyek Pilihan",
    "A selection of my professional UI/UX design work, product improvements, and design case studies.": "Pilihan karya desain UI/UX profesional, peningkatan produk, dan studi kasus desain saya.",
    "About Me": "Tentang Saya",
    "Profile": "Profil",
    "Professional Background": "Latar Belakang Profesional",
    "Education": "Pendidikan",
    "Administrative Skills": "Keahlian Administrasi",
    "Digital & Office Tools": "Alat Digital & Perkantoran",
    "UI/UX & Technical Skills": "Keahlian UI/UX & Teknologi",
    "Professional design skills": "Keahlian desain profesional",
    "Currently learning": "Sedang dipelajari",
    "Administrative Assistance": "Bantuan Administrasi",
    "Data Entry": "Entri Data",
    "Information Management": "Manajemen Informasi",
    "Operational Administration": "Administrasi Operasional",
    "Inventory Management": "Manajemen Inventaris",
    "Maintenance Administration": "Administrasi Pemeliharaan",
    "Information Systems Administration": "Administrasi Sistem Informasi",
    "Management Information Systems Administration": "Administrasi Sistem Informasi Manajemen",
    "Microsoft Excel": "Microsoft Excel",
    "Microsoft Word": "Microsoft Word",
    "Google Sheets": "Google Sheets",
    "Learning Management System (LMS)": "Learning Management System (LMS)",
    "Figma": "Figma",
    "Adobe XD": "Adobe XD",
    "User Research": "Riset Pengguna",
    "Wireframing": "Wireframe",
    "Prototyping": "Pembuatan Prototipe",
    "UI Design": "Desain UI",
    "Thank you for visiting my portfolio.": "Terima kasih telah mengunjungi portofolio saya.",
    "I look forward to connecting with you.": "Saya berharap dapat terhubung dengan Anda.",
    "GET IN TOUCH": "HUBUNGI SAYA",
    "Let's Connect": "Mari Terhubung",
    "I'm open to new opportunities and professional connections.": "Saya terbuka untuk peluang baru dan hubungan profesional.",
    "Whether you have a job opportunity, a project, or simply want to connect, feel free to reach out.": "Baik untuk peluang kerja, proyek, maupun sekadar terhubung, jangan ragu untuk menghubungi saya.",
    "Areas of Interest": "Bidang Minat",
    "Administrative Operations": "Operasional Administrasi",
    "Warehouse & Inventory Administration": "Administrasi Gudang & Inventaris",
    "Send me an email": "Kirim email kepada saya",
    "Get in touch": "Hubungi saya",
    "Connect professionally": "Terhubung secara profesional",
    "View profile": "Lihat profil",
    "Email": "Email",
    "LinkedIn": "LinkedIn",
    "Project Overview": "Ikhtisar Proyek",
    "Problem Background": "Latar Belakang Masalah",
    "Role & Responsibilities": "Peran & Tanggung Jawab",
    "My Role & Responsibilities": "Peran & Tanggung Jawab Saya",
    "Design Thinking": "Berpikir Desain",
    "Design Process": "Proses Desain",
    "Proposed Solution": "Solusi yang Diusulkan",
    "Design Solutions": "Solusi Desain",
    "Final UI Design": "Desain UI Akhir",
    "Interactive Prototype": "Prototipe Interaktif",
    "Prototype": "Prototipe",
    "User Profile": "Profil Pengguna",
    "Empathy Map": "Peta Empati",
    "Competitive Analysis": "Analisis Kompetitif",
    "UI Styleguide": "Panduan Gaya UI",
    "UI Style Guide": "Panduan Gaya UI",
    "Testing": "Pengujian",
    "Stage 05 — Testing": "Tahap 05 — Pengujian",
    "Results & Learning": "Hasil & Pembelajaran",
    "Attachments & Files": "Lampiran & Berkas",
    "Explore Interactive Prototype": "Jelajahi Prototipe Interaktif",
    "Opening Screen": "Layar Pembuka",
    "Product Description & Benefits": "Deskripsi Produk & Manfaat",
    "Premium Selection": "Pemilihan Premi",
    "Premium Calculation & Terms": "Perhitungan Premi & Ketentuan",
    "Registration": "Pendaftaran",
    "Personal Information": "Informasi Pribadi",
    "Message of Hope": "Pesan Harapan",
    "Purchase Details & Payment": "Rincian Pembelian & Pembayaran",
    "Jago Last Wish Management": "Pengelolaan Jago Last Wish",
    "Catat Pesanan": "Catat Pesanan",
    "Nota Pesanan": "Nota Pesanan",
    "Order Recording": "Pencatatan Pesanan",
    "Order Notes": "Nota Pesanan",
    "Pain Points": "Titik Masalah",
    "How-Might-We": "How-Might-We",
    "Affinity Diagram": "Diagram Afinitas",
    "Solution Ideas": "Ide Solusi",
    "Prioritization Diagram": "Diagram Prioritas",
    "User Flow": "Alur Pengguna",
    "Wireframe": "Wireframe",
    "Thanks for exploring my work.": "Terima kasih telah menjelajahi karya saya.",
    "Explore my other projects or get in touch to discuss potential opportunities and collaboration.": "Jelajahi proyek lainnya atau hubungi saya untuk membahas peluang dan kolaborasi.",
    "Let's Connect": "Mari Terhubung",
    "Contact Me": "Hubungi Saya",
    "NextCluster – Design Process": "NextCluster – Proses Desain",
    "NextAPI – Feature Enhancement": "NextAPI – Peningkatan Fitur",
    "Bank Jago – Last Wish": "Bank Jago – Last Wish",
    "Krealogi – Simple CRM": "Krealogi – Simple CRM",

    "NextCluster &ndash; Design Process": "NextCluster &ndash; Proses Desain",
    "NextAPI &ndash; Feature Enhancement": "NextAPI &ndash; Peningkatan Fitur",
    "Bank Jago &ndash; Last Wish": "Bank Jago &ndash; Last Wish",
    "Krealogi &ndash; Simple CRM": "Krealogi &ndash; Simple CRM",

    "Administrative Operations": "Operasional Administrasi",
    "Information Systems": "Sistem Informasi",
    "Informatics Engineering graduate with experience in information systems, program administration, operational coordination, maintenance administration, and UI/UX design.": "Lulusan Teknik Informatika dengan pengalaman di bidang sistem informasi, administrasi program, koordinasi operasional, administrasi pemeliharaan, dan desain UI/UX.",
    "I am an": "Saya adalah lulusan",
    "graduate from Pasundan University with professional experience in": "lulusan Universitas Pasundan dengan pengalaman profesional di bidang",
    "operational administration": "administrasi operasional",
    "My professional background includes": "Latar belakang profesional saya mencakup",
    "managing administrative processes": "pengelolaan proses administrasi",
    "processing data": "pengolahan data",
    "supporting": "dukung",
    "operational activities": "aktivitas operasional",
    "I am interested in combining administrative expertise with technology to improve": "Saya tertarik menggabungkan keahlian administrasi dengan teknologi untuk meningkatkan",
    "Program administration, data management, and LMS administration.": "Administrasi program, pengelolaan data, dan administrasi LMS.",
    "Inventory management, spare-parts monitoring, and maintenance coordination.": "Pengelolaan inventaris, pemantauan suku cadang, dan koordinasi pemeliharaan.",
    "User research, wireframing, prototyping, and interface design.": "Riset pengguna, wireframe, prototyping, dan desain antarmuka.",
    "Bachelor's Degree in Informatics Engineering": "Sarjana Teknik Informatika",
    "Pasundan University – Bandung": "Universitas Pasundan – Bandung",
    "Graduation": "Kelulusan",
    "GPA": "IPK",

    "UI/UX Designer Intern": "Magang Desainer UI/UX",
    "MIS Administrator": "Administrator MIS",
    "Admin Maintenance": "Administrator Pemeliharaan",
    "March 2023": "Maret 2023",
    "September 2023": "September 2023",
    "December 2018": "Desember 2018",
    "June 2022": "Juni 2022",
    "January 2018": "Januari 2018",
    "June 2018": "Juni 2018",
    "Conducted user research and analyzed business requirements.": "Melakukan riset pengguna dan menganalisis kebutuhan bisnis.",
    "Developed user flows, wireframes, prototypes, and high-fidelity designs.": "Mengembangkan alur pengguna, wireframe, prototipe, dan desain fidelity tinggi.",
    "Conducted usability testing and design iterations.": "Melakukan pengujian kegunaan dan iterasi desain.",
    "Collaborated with developers and product stakeholders.": "Berkolaborasi dengan pengembang dan pemangku kepentingan produk.",
    "Managed administrative processes for education programs, including PKB, CKS, PKS, and PSP.": "Mengelola proses administrasi program pendidikan, termasuk PKB, CKS, PKS, dan PSP.",
    "Processed participant data, program reports, BAST, and LPJ.": "Memproses data peserta, laporan program, BAST, dan LPJ.",
    "Managed LMS class information, schedules, and learning activities.": "Mengelola informasi kelas LMS, jadwal, dan aktivitas pembelajaran.",
    "Supported financial administration, billing, and fund return processes.": "Mendukung administrasi keuangan, penagihan, dan proses pengembalian dana.",
    "Managed equipment and spare-part inventory.": "Mengelola inventaris peralatan dan suku cadang.",
    "Monitored stock availability, procurement requirements, and stock opname.": "Memantau ketersediaan stok, kebutuhan pengadaan, dan opname stok.",
    "Coordinated technician schedules and maintenance activities.": "Mengoordinasikan jadwal teknisi dan aktivitas pemeliharaan.",
    "Prepared maintenance administration records and reports.": "Menyiapkan catatan dan laporan administrasi pemeliharaan.",

    "Contributed to the redesign of NextCluster, an IT administration platform, including interface improvements, feature development, design guidelines, and interactive prototyping.": "Berkontribusi pada desain ulang NextCluster, platform administrasi TI, termasuk peningkatan antarmuka, pengembangan fitur, panduan desain, dan prototyping interaktif.",
    "Worked on improving the NextAPI interface, focusing on Endpoint feature redesign, user research, competitor analysis, wireframing, and high-fidelity prototyping.": "Mengerjakan peningkatan antarmuka NextAPI dengan fokus pada desain ulang fitur Endpoint, riset pengguna, analisis kompetitor, wireframing, dan prototyping fidelity tinggi.",
    "A digital banking design challenge exploring a life insurance experience through user research, empathy mapping, competitive analysis, interface design, and interaction design.": "Tantangan desain perbankan digital yang mengeksplorasi pengalaman asuransi jiwa melalui riset pengguna, pemetaan empati, analisis kompetitif, desain antarmuka, dan desain interaksi.",
    "A team-based CRM application design project using Design Thinking to develop a more user-friendly experience for vendors, producers, and sellers.": "Proyek desain aplikasi CRM berbasis tim dengan metode Design Thinking untuk menciptakan pengalaman yang lebih mudah digunakan bagi vendor, produsen, dan penjual.",

    "Aji Hady Candra — Portfolio": "Aji Hady Candra — Portofolio",
    "Bank Jago — Last Wish | Aji Hady Candra": "Bank Jago — Last Wish | Aji Hady Candra",
    "NextCluster — Design Process | Aji Hady Candra": "NextCluster — Proses Desain | Aji Hady Candra",
    "NextAPI — Feature Enhancement | Aji Hady Candra": "NextAPI — Peningkatan Fitur | Aji Hady Candra",
    "Krealogi — Simple CRM | Aji Hady Candra": "Krealogi — Simple CRM | Aji Hady Candra",
    "Contact | Aji Hady Candra": "Kontak | Aji Hady Candra",

    "Project Background": "Latar Belakang Proyek",
    "Role &amp; Responsibilities": "Peran & Tanggung Jawab",
    "A data-connection component in NextPlatform": "Komponen koneksi data dalam NextPlatform",
    "Clarify the Endpoint experience": "Memperjelas pengalaman Endpoint",
    "From research to high-fidelity mockups": "Dari riset hingga mockup fidelity tinggi",
    "NextAPI Endpoint and pipeline interfaces": "Antarmuka Endpoint dan pipeline NextAPI",
    "A user-centered redesign direction": "Arah desain ulang berpusat pada pengguna",
    "Explore early design ideas with users": "Jelajahi ide desain awal bersama pengguna",
    "Understand needs through existing-user interviews": "Memahami kebutuhan melalui wawancara pengguna yang sudah ada",
    "Existing-user interviews": "Wawancara pengguna yang sudah ada",
    "Endpoint feature": "Fitur Endpoint",
    "Pipeline workflows": "Alur kerja Pipeline",
    "Endpoint overview": "Ikhtisar Endpoint",
    "Endpoint action menu": "Menu aksi Endpoint",
    "Create new Endpoint": "Buat Endpoint baru",
    "Advanced edit & copy": "Edit lanjutan & salin",
    "Client gateway configuration": "Konfigurasi client gateway",
    "Pipeline overview": "Ikhtisar pipeline",
    "Add pipeline element": "Tambah elemen pipeline",
    "Pipeline workflow": "Alur kerja pipeline",
    "Color palette": "Palet warna",
    "Typography": "Tipografi",
    "Landing Page": "Halaman Landing",
    "Dashboard": "Dasbor",
    "Nodes": "Node",
    "Add Nodes": "Tambah Node",
    "Cordon & Drain Node": "Cordon & Drain Node",
    "Events": "Peristiwa",
    "Namespaces": "Namespace",
    "Persistent Volume & Storage Classes": "Persistent Volume & Storage Class",
    "Create Volume & Add Storage Classes": "Buat Volume & Tambah Storage Class",
    "Product understanding": "Pemahaman produk",
    "Competitor interface reference": "Referensi antarmuka kompetitor",
    "AWS Cloud reference": "Referensi AWS Cloud",
    "Microsoft Azure AD reference": "Referensi Microsoft Azure AD",

    "A high-fidelity digital insurance concept": "Konsep asuransi digital dengan desain fidelity tinggi",
    "Present life insurance as future planning": "Menyajikan asuransi jiwa sebagai perencanaan masa depan",
    "Portfolio Plus program participant": "Peserta program Portfolio Plus",
    "A documented target-user profile": "Profil pengguna target yang didokumentasikan",
    "Understand the hesitation around life insurance": "Memahami keraguan terhadap asuransi jiwa",
    "Compare three life-insurance experiences": "Membandingkan tiga pengalaman asuransi jiwa",
    "A positive, approachable Last Wish concept": "Konsep Jago Last Wish yang positif dan mudah dipahami",
    "Original typography and color guidance": "Panduan tipografi dan warna asli",
    "Jago Last Wish interface journey": "Alur antarmuka Jago Last Wish",
    "Opening Screen": "Layar Pembuka",
    "Premium details and Message of Hope": "Detail premi dan Pesan Harapan",
    "Premium calculator and terms": "Kalkulator premi dan ketentuan",
    "Registration introduction": "Pendahuluan pendaftaran",
    "Premium and personal information": "Informasi premi dan data pribadi",
    "Write a Message of Hope": "Tulis Pesan Harapan",
    "Purchase details and payment": "Rincian pembelian dan pembayaran",
    "Purchase and plan management": "Rincian pembelian dan pengelolaan paket",
    "Design deliverables": "Hasil desain",
    "Design considerations addressed": "Pertimbangan desain yang ditangani",
    "UI/UX experience gained": "Pengalaman UI/UX yang diperoleh",
    "Key learning": "Pembelajaran utama",
    "Research and learning": "Riset dan pembelajaran",
    "UI & visual design": "Desain UI & visual",
    "Interaction design": "Desain interaksi",

    "A CRM concept for day-to-day business operations": "Konsep CRM untuk operasional bisnis sehari-hari",
    "Connect customer information with order management": "Menghubungkan informasi pelanggan dengan pengelolaan pesanan",
    "UI/UX Design Team Member": "Anggota Tim Desain UI/UX",
    "The complete research-to-testing process": "Proses lengkap dari riset hingga pengujian",
    "Empathize": "Empati",
    "Define": "Definisi",
    "Ideate": "Ideasi",
    "Evaluate usability through guided feedback": "Mengevaluasi kegunaan melalui umpan balik terarah",
    "One respondent": "Satu responden",
    "In-depth Interview": "Wawancara Mendalam",
    "Usability Testing": "Pengujian Kegunaan",
    "Documented improvement suggestion": "Saran peningkatan yang didokumentasikan",
    "Design deliverables and key learnings": "Hasil desain dan pembelajaran utama",
    "Original project references": "Referensi proyek asli",
    "Catat Pesanan & Nota Pesanan — UI screen set": "Catat Pesanan & Nota Pesanan — Set layar UI",
    "Design presentation — Catat Pesanan & Nota Pesanan": "Presentasi desain — Catat Pesanan & Nota Pesanan"
  };

  const originalText = new WeakMap();

  function replaceTextNodes(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const trimmed = node.textContent.trim();
      if (!trimmed) return;
      if (!originalText.has(node)) originalText.set(node, node.textContent);
      const source = originalText.get(node);
      const lead = source.match(/^(\s*)/)[1];
      const trail = source.match(/(\s*)$/)[1];
      const key = source.trim();
      let translated = translations[key];
      if (!translated) {
        translated = key;
        const entries = Object.entries(translations)
          .filter(([phrase]) => phrase.length >= 4)
          .sort((a, b) => b[0].length - a[0].length);
        entries.forEach(([phrase, replacement]) => {
          translated = translated.split(phrase).join(replacement);
        });
      }
      node.textContent = lead + translated + trail;
      return;
    }
    Array.from(node.childNodes).forEach(replaceTextNodes);
  }

  function restoreTextNodes(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (originalText.has(node)) node.textContent = originalText.get(node);
      return;
    }
    Array.from(node.childNodes).forEach(restoreTextNodes);
  }

  function setDocumentLanguage(language) {
    document.documentElement.lang = language === "id" ? "id" : "en";
  }

  function applyLanguage(language) {
    if (language === "id") {
      replaceTextNodes(document.body);
    } else {
      restoreTextNodes(document.body);
    }

    document.querySelectorAll("[alt], [aria-label], [title]").forEach((element) => {
      ["alt", "aria-label", "title"].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        const originalDataAttribute = "data-i18n-original-" + attribute;
        if (!element.hasAttribute(originalDataAttribute)) {
          element.setAttribute(originalDataAttribute, element.getAttribute(attribute));
        }
        const source = element.getAttribute(originalDataAttribute);
        element.setAttribute(attribute, language === "id"
          ? (translations[source.trim()] || source)
          : source);
      });
    });

    document.querySelectorAll(".language-switcher button").forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const title = document.querySelector("title");
    if (title) {
      if (!originalText.has(title)) originalText.set(title, title.textContent);
      title.textContent = language === "id"
        ? (translations[originalText.get(title).trim()] || originalText.get(title))
        : originalText.get(title);
    }
    setDocumentLanguage(language);
  }

  function createSwitcher() {
    document.querySelectorAll(".language-switcher").forEach((item) => item.remove());
    const navMenu = document.getElementById("nav-menu");
    if (!navMenu) return;

    const item = document.createElement("li");
    item.className = "language-switcher";
    item.innerHTML =
      '<button type="button" data-lang="en" aria-label="Switch to English">EN</button>' +
      '<span aria-hidden="true">|</span>' +
      '<button type="button" data-lang="id" aria-label="Beralih ke Bahasa Indonesia">ID</button>';

    item.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const language = button.dataset.lang;
        localStorage.setItem("portfolio-language", language);
        applyLanguage(language);
      });
    });

    navMenu.querySelector("ul.nav-links")?.appendChild(item);
  }

  createSwitcher();
  const savedLanguage = localStorage.getItem("portfolio-language");
  applyLanguage(savedLanguage === "id" ? "id" : "en");
})();
