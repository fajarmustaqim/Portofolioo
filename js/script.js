document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const navCollapse = document.getElementById('collapsibleNavbar');
  const themeBtns = document.querySelectorAll('.theme-btn');

  // 0. 3-Mode Theme Switcher (Terang / Senja / Gelap)
  const applyTheme = (theme) => {
    const valid = theme === 'dusk' || theme === 'dark' ? theme : 'light';
    document.documentElement.setAttribute('data-theme', valid);
    localStorage.setItem('fm_theme', valid);
    themeBtns.forEach((btn) => {
      const isActive = btn.dataset.themeValue === valid;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  };

  if (themeBtns.length) {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    themeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeValue);
      });
    });
  }

  // 1. Navbar scroll state + progress bar + active link spy
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }

    if (scrollTop > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = 'home';
    const scrollPos = scrollTop + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Close mobile navbar after clicking link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 2. Luxury GSAP + ScrollTrigger choreography (with graceful fallback)
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero entrance choreography
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.navbar-brand, .navbar .nav-item', {
        y: -14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        clearProps: 'transform,opacity',
      })
      .from(
        '.home_intro .reveal-item',
        {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      )
      .from(
        '.home_photo_wrapper',
        {
          scale: 0.92,
          y: 24,
          opacity: 0,
          duration: 0.95,
          clearProps: 'transform,opacity',
        },
        '-=0.65'
      )
      .from(
        '.floating-badge',
        {
          scale: 0.85,
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          clearProps: 'transform,opacity',
        },
        '-=0.45'
      )
      .from(
        '.hero-highlights',
        {
          y: 24,
          opacity: 0,
          duration: 0.75,
          clearProps: 'transform,opacity',
        },
        '-=0.45'
      )
      .from(
        '.hrd-value-item',
        {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        '-=0.4'
      );

    // Scroll-triggered luxury stagger reveals
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.from('#project .section-header', {
        scrollTrigger: { trigger: '#project', start: 'top 82%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.project-card', {
        scrollTrigger: { trigger: '#projectGrid', start: 'top 82%', once: true },
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('#skills .section-header', {
        scrollTrigger: { trigger: '#skills', start: 'top 82%', once: true },
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.skill-cat-card', {
        scrollTrigger: { trigger: '#skillCategoryGrid', start: 'top 82%', once: true },
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.skill-detail-panel', {
        scrollTrigger: { trigger: '#skillDetailPanel', start: 'top 85%', once: true },
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.exp-card', {
        scrollTrigger: { trigger: '#experience', start: 'top 80%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.env-showcase-card', {
        scrollTrigger: { trigger: '#environment', start: 'top 82%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.contact-card', {
        scrollTrigger: { trigger: '#contact', start: 'top 84%', once: true },
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }
  }

  // 3. Subtle 3D Luxury Tilt & Parallax Badges on Hero Photo (Desktop)
  if (window.matchMedia('(pointer: fine)').matches) {
    const heroPhotoWrap = document.getElementById('heroPhotoWrapper');
    const heroPhotoFrame = document.getElementById('heroPhotoFrame');
    const floatingBadges = heroPhotoWrap ? heroPhotoWrap.querySelectorAll('.floating-badge') : [];
    if (heroPhotoWrap && heroPhotoFrame) {
      heroPhotoWrap.addEventListener('mousemove', (e) => {
        const rect = heroPhotoWrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroPhotoFrame.style.transform = `perspective(1000px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px) scale(1.015)`;
        floatingBadges.forEach((badge) => {
          const depth = Number(badge.dataset.depth || 16);
          badge.style.transform = `translate3d(${(x * depth).toFixed(1)}px, ${(y * depth).toFixed(1)}px, 24px)`;
        });
      });
      heroPhotoWrap.addEventListener('mouseleave', () => {
        heroPhotoFrame.style.transform = '';
        floatingBadges.forEach((badge) => {
          badge.style.transform = '';
        });
      });
    }

    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 4. Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
        if (match && typeof gsap !== 'undefined') {
          gsap.fromTo(
            item.querySelector('.project-card'),
            { opacity: 0, y: 18, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      });
    });
  });

  // 5. Interactive Skills & Technical Expertise Categories (Pop-up Modal)
  const skillData = {
    programming: {
      kicker: '01 • Programming & Software Development',
      title: 'Programming',
      badge: 'Core Development',
      desc: 'Penguasaan bahasa pemrograman untuk membangun sistem informasi web dinamis, pemrosesan data, implementasi algoritma machine learning, serta arsitektur berbasis Object-Oriented Programming (OOP).',
      techs: [
        'Python — Pengolahan data, scripting otomatisasi, Pandas, Scikit-Learn & pemodelan ML',
        'PHP — Backend logic, CRUD terstruktur, autentikasi, session & integrasi database MySQL',
        'Java — Object-Oriented Programming (OOP), struktur data & logika bisnis terstruktur',
        'C# — Pemrograman OOP & pengembangan aplikasi dasar pada ekosistem .NET',
      ],
      apps: [
        'Membangun model prediksi biaya perjalanan dinas berbasis Python dari data historis',
        'Mengembangkan sistem informasi internal & portal layanan publik berbasis PHP di lingkungan kerja',
        'Menerapkan prinsip clean code, validasi input & struktur modular agar mudah dirawat',
      ],
      tools: ['Python', 'PHP', 'Java', 'C#', '.NET', 'VS Code'],
      projects: ['Prediksi Biaya Perjalanan Dinas', 'Sistem Informasi RSUD Kota Sawahlunto', 'Website Sistem Laundry'],
    },
    web: {
      kicker: '02 • Full-Stack Web Development',
      title: 'Web Development',
      badge: 'Production Proven',
      desc: 'Pengembangan aplikasi website menyeluruh dari antarmuka responsif (frontend) hingga arsitektur server, REST API, autentikasi multi-role, dan manajemen session (backend).',
      techs: [
        'Frontend: HTML5, CSS3, JavaScript ES6+, Bootstrap 5 & Responsive Mobile-First UI',
        'Backend: PHP & Laravel Framework, routing, middleware, CRUD & REST API fundamentals',
        'Keamanan & Alur: Role-based authentication, authorization, CSRF & session management',
      ],
      apps: [
        'Merancang UI modern yang nyaman & konsisten di desktop, tablet, dan smartphone',
        'Membangun sistem pelaporan IT & portal web instansi yang aktif digunakan di produksi',
        'Mengelola versioning source code serta kolaborasi tim melalui Git & GitHub',
      ],
      tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'Laravel', 'Git', 'GitHub'],
      projects: ['Sistem Informasi RSUD Kota Sawahlunto', 'Lapor IT RSUD Sawahlunto', 'Website Sistem Laundry'],
    },
    database: {
      kicker: '03 • Database Management',
      title: 'Database',
      badge: 'Hands-on Experience',
      desc: 'Perancangan skema database relasional, normalisasi tabel, dan integrasi query SQL yang efisien untuk mendukung aplikasi operasional berskala instansi maupun bisnis.',
      techs: [
        'MySQL — Perancangan skema, tipe data presisi, indexing & manajemen database relasional',
        'Database Relationships — Relasi antar tabel (one-to-many, many-to-many, foreign key)',
        'SQL Queries — Query terstruktur untuk CRUD, join multi-tabel, filter & rekap laporan',
      ],
      apps: [
        'Menghubungkan database MySQL dengan aplikasi PHP & Laravel secara aman (prepared statements)',
        'Mengelola data pegawai, laporan unit IT, transaksi pelanggan & rekapitulasi harian',
        'Backup, restore & administrasi database melalui phpMyAdmin maupun MySQL CLI',
      ],
      tools: ['MySQL', 'phpMyAdmin', 'XAMPP', 'SQL'],
      projects: ['Sistem Informasi RSUD Kota Sawahlunto', 'Lapor IT RSUD Sawahlunto', 'Website Sistem Laundry'],
    },
    linux: {
      kicker: '04 • Linux System Administration',
      title: 'Linux & System Administration',
      badge: 'Core Infrastructure',
      desc: 'Pengalaman praktik langsung menginstal dan mengelola sistem operasi Linux (Debian, Ubuntu, dan Linux Mint) secara native pada laptop server khusus untuk lingkungan web server lokal, pengujian aplikasi, dan administrasi via CLI.',
      techs: [
        'Linux Native (Debian / Ubuntu / Mint) — Instalasi penuh, manajemen user, grup, file & permission (chmod/chown)',
        'Linux CLI — Navigasi sistem, manajemen paket (apt), service (systemctl) & monitoring (htop)',
        'Remote Administration — Akses server aman, transfer file (SCP/SFTP) & maintenance via SSH',
      ],
      apps: [
        'Mengoperasikan server Linux pribadi sebagai lab deployment untuk aplikasi PHP & Laravel',
        'Melakukan pengecekan log error, status service & penggunaan resource langsung via terminal',
        'Mengelola konfigurasi server jarak jauh melalui koneksi SSH dengan cepat dan terstruktur',
      ],
      tools: ['Linux (Debian/Ubuntu/Mint)', 'Bash CLI', 'SSH', 'systemctl', 'htop'],
      projects: ['Personal Linux Server Environment', 'Remote Server Administration'],
    },
    deployment: {
      kicker: '05 • Server Administration & Web Deployment',
      title: 'Server Deployment',
      badge: 'Server Deployment Practice',
      desc: 'Praktik deployment aplikasi web PHP dan Laravel dari lingkungan pengembangan hingga siap diakses melalui jaringan lokal (LAN) maupun server publik dengan web server Apache dan Nginx.',
      techs: [
        'Web Server — Konfigurasi VirtualHost, rewrite rules, document root pada Apache & Nginx',
        'Database & Runtime — Setup PHP-FPM, ekstensi PHP, service MySQL & file environment (.env)',
        'Local & Public Access — Pengujian di LAN kantor/lab serta pemahaman DNS, port & akses publik',
      ],
      apps: [
        'Memigrasikan source code & database dari development ke lingkungan server produksi/staging',
        'Mengatasi kendala permission folder, koneksi database & routing saat aplikasi di-deploy',
        'Memastikan aplikasi berjalan stabil dan teruji di jaringan lokal maupun publik',
      ],
      tools: ['Apache', 'Nginx', 'MySQL', 'PHP', 'Laravel', 'LAN / Public IP'],
      projects: ['Local & Public Application Deployment', 'Sistem Informasi RSUD Kota Sawahlunto'],
    },
    virtualization: {
      kicker: '06 • Virtualization Technology',
      title: 'Virtualization',
      badge: 'Lab & Exploration',
      desc: 'Eksplorasi teknologi virtualisasi server menggunakan Proxmox VE untuk memahami isolasi layanan, manajemen Virtual Machine (VM), container LXC, serta topologi jaringan virtual.',
      techs: [
        'Proxmox VE — Pengelolaan hypervisor server melalui antarmuka web & CLI',
        'VM & LXC Container — Pembuatan, cloning & isolasi lingkungan server untuk tiap layanan',
        'Resource & Networking — Alokasi CPU, RAM, disk storage & virtual bridge networking',
      ],
      apps: [
        'Menyediakan lingkungan sandbox terisolasi untuk uji coba deployment tanpa mengganggu host utama',
        'Memahami efisiensi resource antara Virtual Machine penuh dan LXC container ringan',
      ],
      tools: ['Proxmox VE', 'Virtual Machine (VM)', 'LXC Container', 'Virtual Networking'],
      projects: ['Proxmox Virtualization Environment (Lab)'],
    },
    data: {
      kicker: '07 • Data Analysis & Machine Learning',
      title: 'Data Analysis & Machine Learning',
      badge: 'Project-Proven',
      desc: 'Pengolahan, pembersihan, dan pemodelan dataset historis menggunakan Python untuk menemukan pola pengelompokan data dan menghasilkan estimasi prediktif yang akurat.',
      techs: [
        'Data Processing — Pembersihan data (data cleaning), normalisasi & analisis statistik dengan Python',
        'Machine Learning — Implementasi K-Means Clustering untuk segmentasi & Linear Regression untuk prediksi',
        'Evaluasi & Visualisasi — Analisis akurasi model, korelasi fitur & pengolahan awal via Excel',
      ],
      apps: [
        'Menggabungkan K-Means Clustering + Linear Regression untuk memprediksi biaya perjalanan dinas',
        'Menyusun pipeline data historis agar bersih, konsisten & siap diproses algoritma ML',
      ],
      tools: ['Python', 'Pandas', 'Scikit-Learn', 'K-Means', 'Linear Regression', 'Microsoft Excel'],
      projects: ['Prediksi Biaya Perjalanan Dinas'],
    },
    itsupport: {
      kicker: '08 • Additional Skill — IT Support, Hardware & Network',
      title: 'IT Support (Keahlian Tambahan)',
      badge: 'Supporting Capability',
      desc: 'Keahlian pendukung di luar fokus utama Web & Server Development, mencakup instalasi ulang sistem operasi Windows, diagnosa & perbaikan hardware PC, serta pengelolaan jaringan lokal.',
      techs: [
        'OS Deployment — Instalasi ulang Windows 10/11, driver, partisi disk & software operasional',
        'PC Hardware Maintenance — Perakitan, upgrade RAM/SSD, pengecekan PSU/motherboard & laptop',
        'Network Management — Konfigurasi IP static/DHCP, crimping kabel UTP, router/switch & sharing printer',
      ],
      apps: [
        'Menangani troubleshooting harian komputer user, sistem operasi lambat/error & koneksi jaringan putus',
        'Melakukan backup dan migrasi data aman sebelum proses instalasi ulang atau penggantian komponen',
        'Mendukung kelancaran operasional teknis harian instansi secara cepat & terdokumentasi',
      ],
      tools: ['Windows OS', 'Linux', 'PC Hardware', 'LAN / TCP-IP', 'Crimping & Cabling', 'Remote Support'],
      projects: ['Pengalaman Kerja IT & Sistem Produksi', 'Personal Linux Server Environment'],
    },
    softskills: {
      kicker: '09 • Professional & Soft Skills',
      title: 'Soft Skills',
      badge: 'Professional Attitude',
      desc: 'Kompetensi non-teknis yang memastikan pekerjaan teknis berjalan terarah, komunikatif, dan mampu berkolaborasi efektif dengan tim maupun pengguna non-teknis.',
      techs: [
        'Analytical & Critical Thinking — Memecah masalah kompleks menjadi langkah solusi terukur',
        'Systematic Debugging — Teliti menelusuri akar masalah baik di kode, database, maupun server',
        'Teamwork & Communication — Menyampaikan progres & kendala teknis secara jelas ke tim/user',
      ],
      apps: [
        'Berkoordinasi langsung dengan pengguna dan unit kerja dalam pengembangan serta perbaikan sistem',
        'Mandiri belajar teknologi baru seperti Linux server & Proxmox hingga berhasil dipraktikkan',
      ],
      tools: ['Analytical Thinking', 'Problem Solving', 'Teamwork', 'Time Management', 'Adaptability'],
      projects: ['Pengalaman Kerja & Kolaborasi Tim', 'Seluruh Proyek Pengembangan'],
    },
  };

  const catCards = document.querySelectorAll('.skill-cat-card');
  const skillModalEl = document.getElementById('skillModal');
  const skillModal = skillModalEl && typeof bootstrap !== 'undefined' ? new bootstrap.Modal(skillModalEl) : null;
  const detailKicker = document.getElementById('detailKicker');
  const detailTitle = document.getElementById('detailTitle');
  const detailBadge = document.getElementById('detailBadge');
  const detailLogos = document.getElementById('detailLogos');
  const detailDesc = document.getElementById('detailDesc');
  const detailTechList = document.getElementById('detailTechList');
  const detailAppList = document.getElementById('detailAppList');
  const detailTools = document.getElementById('detailTools');
  const detailProjects = document.getElementById('detailProjects');

  const techIcons = {
    Python: 'assets/icon/python.svg',
    PHP: 'assets/icon/php.svg',
    HTML5: 'assets/icon/html.svg',
    CSS3: 'assets/icon/css.svg',
    JavaScript: 'assets/icon/javascript.svg',
    Bootstrap: 'assets/icon/bootstrap.svg',
    MySQL: 'assets/icon/mysql.svg',
    GitHub: 'assets/icon/github.svg',
    Django: 'assets/icon/django.svg',
    Figma: 'assets/icon/figma.svg',
    Photoshop: 'assets/icon/photoshop.svg',
    Illustrator: 'assets/icon/illustrator.svg',
  };

  const makeBadgeSvg = (bg, label, size = 8.5) =>
    `<svg viewBox="0 0 24 24" width="17" height="17"><rect x="1" y="1" width="22" height="22" rx="6" fill="${bg}"/><text x="12" y="15.5" text-anchor="middle" font-size="${size}" font-weight="800" fill="#FFFFFF" font-family="sans-serif">${label}</text></svg>`;

  const techSvgIcons = {
    Java: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#E76F00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    'C#': makeBadgeSvg('#68217A', 'C#', 9.5),
    '.NET': makeBadgeSvg('#512BD4', 'NET', 7.5),
    'VS Code': makeBadgeSvg('#007ACC', 'VS', 9),
    Laravel: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#FF2D20" stroke-width="2" stroke-linejoin="round"><path d="M4 5l4.5-2.5L13 5v5l-4.5 2.5L4 10V5z"/><path d="M13 10l4.5-2.5L22 10v5l-4.5 2.5L13 15v-5z"/></svg>',
    Git: makeBadgeSvg('#F05032', 'GIT', 8),
    phpMyAdmin: makeBadgeSvg('#F89C0E', 'PMA', 7.5),
    XAMPP: makeBadgeSvg('#FB7A24', 'X', 10),
    SQL: makeBadgeSvg('#00758F', 'SQL', 8),
    'Linux (Debian/Ubuntu/Mint)': makeBadgeSvg('#1F5B4A', 'LNX', 7.5),
    Linux: makeBadgeSvg('#1F5B4A', 'LNX', 7.5),
    'Bash CLI': makeBadgeSvg('#1E2924', '>_', 9.5),
    SSH: makeBadgeSvg('#1F5B4A', 'SSH', 7.5),
    systemctl: makeBadgeSvg('#2D6A4F', 'SYS', 7.5),
    htop: makeBadgeSvg('#374151', 'TOP', 7.5),
    Apache: makeBadgeSvg('#D22128', 'AP', 9),
    Nginx: makeBadgeSvg('#009639', 'N', 10.5),
    'LAN / Public IP': '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#C28E3A" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19"/></svg>',
    'Proxmox VE': makeBadgeSvg('#E57000', 'PVE', 7.5),
    'Virtual Machine (VM)': makeBadgeSvg('#1F5B4A', 'VM', 9),
    'LXC Container': makeBadgeSvg('#3B6B5C', 'LXC', 7.5),
    'Virtual Networking': makeBadgeSvg('#4B5563', 'VN', 8.5),
    Pandas: makeBadgeSvg('#150458', 'PD', 8.5),
    'Scikit-Learn': makeBadgeSvg('#F7931E', 'SK', 8.5),
    'K-Means': makeBadgeSvg('#C28E3A', 'KM', 8.5),
    'Linear Regression': makeBadgeSvg('#1F5B4A', 'LR', 8.5),
    'Microsoft Excel': makeBadgeSvg('#217346', 'XLS', 7.5),
    'Windows OS': '<svg viewBox="0 0 24 24" width="16" height="16" fill="#0078D4"><path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.2L21 2.8V11.5H11.5V4.2ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.2L11.5 19.8V12.5Z"/></svg>',
    'PC Hardware': '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#374151" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>',
    'LAN / TCP-IP': makeBadgeSvg('#1F5B4A', 'LAN', 7.5),
    'Crimping & Cabling': makeBadgeSvg('#B45309', 'UTP', 7.5),
    'Remote Support': makeBadgeSvg('#0369A1', 'RDP', 7.5),
    'Analytical Thinking': makeBadgeSvg('#C28E3A', 'AN', 8.5),
    'Problem Solving': makeBadgeSvg('#1F5B4A', 'PS', 8.5),
    Teamwork: makeBadgeSvg('#2D6A4F', 'TM', 8.5),
    'Time Management': makeBadgeSvg('#6D28D9', 'T', 10),
    Adaptability: makeBadgeSvg('#0F766E', 'AD', 8.5),
  };

  const renderSkillCategory = (key, triggerCard) => {
    const data = skillData[key];
    if (!data || !skillModal) return;

    detailKicker.textContent = data.kicker;
    detailTitle.textContent = data.title;
    detailBadge.textContent = data.badge;
    detailDesc.textContent = data.desc;

    if (detailLogos) {
      detailLogos.innerHTML = '';
      if (triggerCard) {
        const cardLogos = triggerCard.querySelector('.cat-mini-logos');
        if (cardLogos) {
          detailLogos.innerHTML = cardLogos.innerHTML;
        }
      }
    }

    detailTechList.innerHTML = '';
    data.techs.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      detailTechList.appendChild(li);
    });

    detailAppList.innerHTML = '';
    data.apps.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      detailAppList.appendChild(li);
    });

    detailTools.innerHTML = '';
    data.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'tool-logo-chip';
      if (techIcons[tool]) {
        const img = document.createElement('img');
        img.src = techIcons[tool];
        img.alt = tool;
        img.className = 'tool-chip-icon';
        span.appendChild(img);
      } else if (techSvgIcons[tool]) {
        const iconWrap = document.createElement('span');
        iconWrap.className = 'tool-chip-svg';
        iconWrap.innerHTML = techSvgIcons[tool];
        span.appendChild(iconWrap);
      }
      const label = document.createElement('span');
      label.textContent = tool;
      span.appendChild(label);
      detailTools.appendChild(span);
    });

    detailProjects.innerHTML = '';
    const projectLinks = {
      'Sistem Informasi RSUD Kota Sawahlunto': 'https://rsud.sawahluntokota.go.id/',
      'Website RSUD Kota Sawahlunto': 'https://rsud.sawahluntokota.go.id/',
      'Lapor IT RSUD Sawahlunto': 'https://rsud.sawahluntokota.go.id/kepala-ruangan/login',
    };
    data.projects.forEach((proj) => {
      if (projectLinks[proj]) {
        const link = document.createElement('a');
        link.href = projectLinks[proj];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'detail-project-link';
        link.textContent = `${proj} ↗`;
        detailProjects.appendChild(link);
      } else {
        const span = document.createElement('span');
        span.textContent = proj;
        detailProjects.appendChild(span);
      }
    });

    skillModal.show();
  };

  if (catCards.length) {
    catCards.forEach((card) => {
      card.addEventListener('click', () => {
        catCards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        renderSkillCategory(card.dataset.skillCat, card);
      });
    });
  }

  // 6. Project detail modal
  const projectModalEl = document.getElementById('projectModal');
  if (projectModalEl && typeof bootstrap !== 'undefined') {
    const projectModal = new bootstrap.Modal(projectModalEl);
    const modalTitle = document.getElementById('projectModalLabel');
    const modalCategory = document.getElementById('modalCategory');
    const modalImage = document.getElementById('modalImage');
    const modalDesc = document.getElementById('modalDesc');
    const modalFocusSection = document.getElementById('modalFocusSection');
    const modalFocus = document.getElementById('modalFocus');
    const modalTech = document.getElementById('modalTech');
    const modalLiveWrap = document.getElementById('modalLiveWrap');
    const modalLiveLink = document.getElementById('modalLiveLink');

    const openProjectModal = (card) => {
      modalTitle.textContent = card.dataset.title || '';
      modalCategory.textContent = card.dataset.category || '';
      modalImage.src = card.dataset.image || '';
      modalImage.alt = card.dataset.title || 'Project preview';
      modalDesc.textContent = card.dataset.desc || '';

      if (modalFocusSection && modalFocus) {
        modalFocus.innerHTML = '';
        const focusItems = (card.dataset.focus || '')
          .split(',')
          .map((f) => f.trim())
          .filter(Boolean);
        if (focusItems.length) {
          focusItems.forEach((item) => {
            const span = document.createElement('span');
            span.textContent = item;
            modalFocus.appendChild(span);
          });
          modalFocusSection.classList.remove('d-none');
        } else {
          modalFocusSection.classList.add('d-none');
        }
      }

      if (modalLiveWrap && modalLiveLink) {
        const liveUrl = card.dataset.url;
        if (liveUrl) {
          modalLiveLink.href = liveUrl;
          modalLiveWrap.classList.remove('d-none');
        } else {
          modalLiveWrap.classList.add('d-none');
        }
      }

      modalTech.innerHTML = '';
      (card.dataset.tech || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((tech) => {
          const span = document.createElement('span');
          span.textContent = tech;
          modalTech.appendChild(span);
        });

      projectModal.show();
    };

    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(card);
        }
      });
    });
  }

  // 6. Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'fajarmustaqim@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyText.textContent = 'Email Tersalin!';
        setTimeout(() => {
          copyText.textContent = 'Salin Email';
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});