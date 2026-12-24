document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const navCollapse = document.getElementById('collapsibleNavbar');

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

  // 3. Subtle 3D Luxury Tilt on Project Cards & Hero Photo (Desktop)
  if (window.matchMedia('(pointer: fine)').matches) {
    const heroPhotoWrap = document.getElementById('heroPhotoWrapper');
    const heroPhotoFrame = document.getElementById('heroPhotoFrame');
    if (heroPhotoWrap && heroPhotoFrame) {
      heroPhotoWrap.addEventListener('mousemove', (e) => {
        const rect = heroPhotoWrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroPhotoFrame.style.transform = `perspective(1000px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px) scale(1.015)`;
      });
      heroPhotoWrap.addEventListener('mouseleave', () => {
        heroPhotoFrame.style.transform = '';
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

  // 5. Interactive Skills & Technical Expertise Categories
  const skillData = {
    programming: {
      kicker: '01 • Programming & Software Development',
      title: 'Programming',
      badge: 'Development Experience',
      desc: 'Penguasaan bahasa pemrograman untuk pengembangan aplikasi web dinamis, pemrosesan data, implementasi algoritma machine learning, serta pemahaman konsep Object-Oriented Programming (OOP).',
      techs: [
        'Python — Fundamentals, data processing, analisis data & algoritma ML',
        'PHP — Aplikasi web dinamis, backend logic, CRUD, auth & session',
        'Java — Object-Oriented Programming, struktur data & logika program',
        'C# — Object-Oriented Programming & pemrograman dasar berbasis .NET',
      ],
      apps: [
        'Otomatisasi & pemodelan prediksi data historis menggunakan Python',
        'Pembangunan sistem informasi & autentikasi user berbasis PHP',
        'Penerapan struktur data & OOP dalam pengembangan aplikasi terstruktur',
      ],
      tools: ['Python', 'PHP', 'Java', 'C#', '.NET', 'VS Code'],
      projects: ['Prediksi Biaya Perjalanan Dinas', 'Sistem Informasi RSUD Kota Sawahlunto', 'Website Sistem Laundry'],
    },
    web: {
      kicker: '02 • Full-Stack Web Development',
      title: 'Web Development',
      badge: 'Practical Knowledge',
      desc: 'Pengembangan aplikasi website dari sisi antarmuka responsif (frontend) hingga logika server, autentikasi, dan manajemen session (backend).',
      techs: [
        'Frontend: HTML5, CSS3, JavaScript, Bootstrap, Responsive Design',
        'Backend: PHP, Laravel, REST API fundamentals & CRUD operations',
        'Keamanan & Alur: Authentication, authorization & session management',
      ],
      apps: [
        'Implementasi UI responsif yang nyaman di desktop, tablet & mobile',
        'Membangun backend sistem informasi & transaksi bisnis berbasis web',
        'Kolaborasi source code terstruktur menggunakan Git & GitHub',
      ],
      tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'Laravel', 'Git', 'GitHub'],
      projects: ['Sistem Informasi RSUD Kota Sawahlunto', 'Website Sistem Laundry', 'Website Penjualan UMKM'],
    },
    database: {
      kicker: '03 • Database Management',
      title: 'Database',
      badge: 'Hands-on Experience',
      desc: 'Perancangan, pengelolaan, dan integrasi basis data relasional untuk mendukung kebutuhan sistem informasi dan aplikasi web.',
      techs: [
        'MySQL — Perancangan skema & manajemen database relasional',
        'Database Relationships — Relasi antar tabel (one-to-many, foreign key)',
        'SQL Queries — Query terstruktur untuk CRUD, filter & laporan',
      ],
      apps: [
        'Integrasi database MySQL dengan aplikasi PHP dan Laravel',
        'Pengelolaan data pegawai, transaksi laundry & laporan keuangan',
        'Backup dan administrasi database melalui phpMyAdmin & CLI',
      ],
      tools: ['MySQL', 'phpMyAdmin', 'XAMPP', 'SQL'],
      projects: ['Sistem Informasi RSUD Kota Sawahlunto', 'Website Sistem Laundry'],
    },
    linux: {
      kicker: '04 • Linux System Administration',
      title: 'Linux & System Administration',
      badge: 'Hands-on Experience',
      desc: 'Pengalaman praktik langsung menggunakan Linux Ubuntu yang diinstal penuh (native installation) pada laptop khusus untuk kebutuhan server lokal, pengujian, dan administrasi via terminal.',
      techs: [
        'Linux Ubuntu — Instalasi native, manajemen user, file & permission',
        'Linux CLI — Navigasi direktori, package, service & process monitoring',
        'Remote Management — Akses & administrasi server jarak jauh via SSH',
      ],
      apps: [
        'Menjalankan lingkungan pengembangan & web server lokal di Ubuntu',
        'Transfer file, manajemen service & troubleshooting dasar via terminal',
        'Koneksi remote server melalui SSH untuk administrasi jarak jauh',
      ],
      tools: ['Ubuntu Linux', 'Bash CLI', 'SSH', 'systemctl', 'htop'],
      projects: ['Personal Ubuntu Server Environment', 'Remote Server Administration'],
    },
    deployment: {
      kicker: '05 • Server Administration & Web Deployment',
      title: 'Server Deployment',
      badge: 'Server Deployment Practice',
      desc: 'Praktik menjalankan aplikasi web PHP dan Laravel di lingkungan server lokal (localhost/LAN) maupun memahami proses publikasi ke server publik.',
      techs: [
        'Local & Public Deployment — Pengujian lokal (LAN) & pemahaman akses publik',
        'Web Server — Konfigurasi dasar & service management Apache & Nginx',
        'Database Server — Instalasi MySQL, koneksi app & backup data',
      ],
      apps: [
        'Memindahkan aplikasi dari development ke lingkungan server',
        'Konfigurasi environment server, domain & konektivitas jaringan',
        'Pengujian fungsionalitas aplikasi dan database setelah deployment',
      ],
      tools: ['Apache', 'Nginx', 'MySQL', 'PHP', 'Laravel', 'LAN / Public IP'],
      projects: ['Local & Public Application Deployment', 'Sistem Informasi RSUD Kota Sawahlunto'],
    },
    virtualization: {
      kicker: '06 • Virtualization Technology',
      title: 'Virtualization',
      badge: 'Continuous Learning',
      desc: 'Mempelajari teknologi virtualisasi server menggunakan Proxmox VE untuk memahami konsep mesin virtual, container, dan lingkungan pengujian terisolasi.',
      techs: [
        'Proxmox VE — Pengenalan environment virtualisasi berbasis web UI',
        'Virtual Machine (VM) & Container (LXC) — Konsep dasar & isolasi',
        'Resource & Networking — Pengelolaan CPU, RAM, storage & virtual network',
      ],
      apps: [
        'Menjalankan lingkungan server virtual untuk pengujian dan pembelajaran',
        'Memahami alokasi resource antar VM dan isolasi layanan server',
      ],
      tools: ['Proxmox VE', 'Virtual Machine (VM)', 'LXC Container', 'Virtual Networking'],
      projects: ['Proxmox Virtualization Environment (Lab)'],
    },
    data: {
      kicker: '07 • Data Analysis & Machine Learning',
      title: 'Data Analysis & Machine Learning',
      badge: 'Project-Proven',
      desc: 'Pengolahan, pembersihan, dan pemodelan data historis menggunakan Python untuk menghasilkan analisis serta prediksi berbasis algoritma machine learning.',
      techs: [
        'Python Data Analysis — Data processing, data cleaning & statistical processing',
        'Machine Learning — Implementasi K-Means Clustering & Linear Regression',
        'Data Mining & Visualization — Eksplorasi pola data & Excel',
      ],
      apps: [
        'Mengombinasikan K-Means Clustering dan Linear Regression untuk prediksi biaya',
        'Mengolah dataset historis agar siap digunakan pada model prediktif',
      ],
      tools: ['Python', 'Pandas', 'Scikit-Learn', 'K-Means', 'Linear Regression', 'Microsoft Excel'],
      projects: ['Prediksi Biaya Perjalanan Dinas'],
    },
    itsupport: {
      kicker: '08 • Additional Skill — IT Support, Hardware & Network',
      title: 'IT Support (Keahlian Tambahan)',
      badge: 'Supporting Capability',
      desc: 'Keahlian tambahan di luar fokus utama Web & Server Development, mencakup instalasi ulang sistem operasi Windows, diagnosa & perbaikan hardware PC, pengelolaan jaringan lokal (LAN/Wi-Fi), serta dukungan teknis pengguna.',
      techs: [
        'OS Deployment — Instalasi ulang Windows, konfigurasi driver, optimasi & software operasional',
        'PC Hardware Maintenance — Perakitan, upgrade komponen (RAM/SSD), diagnosa & perbaikan PC/laptop',
        'Network Management — Konfigurasi LAN, IP addressing, crimping UTP, router/switch & printer sharing',
      ],
      apps: [
        'Menangani troubleshooting harian perangkat komputer, sistem operasi, dan konektivitas jaringan',
        'Melakukan backup & migrasi data aman sebelum proses instalasi ulang atau perbaikan perangkat',
        'Mendukung operasional teknis instansi secara cepat, responsif, dan terdokumentasi',
      ],
      tools: ['Windows OS', 'Ubuntu Linux', 'PC Hardware', 'LAN / TCP-IP', 'Crimping & Cabling', 'Remote Support'],
      projects: ['Pengalaman Kerja RSUD Kota Sawahlunto', 'Personal Ubuntu Server Environment'],
    },
    softskills: {
      kicker: '09 • Professional & Soft Skills',
      title: 'Soft Skills',
      badge: 'Professional Attitude',
      desc: 'Kompetensi non-teknis yang mendukung efektivitas kerja individu maupun kolaborasi tim dalam menyelesaikan proyek pengembangan perangkat lunak.',
      techs: [
        'Analytical & Critical Thinking — Memecah masalah kompleks menjadi solusi terstruktur',
        'Problem Solving & Attention to Detail — Ketelitian dalam debugging & arsitektur',
        'Teamwork, Communication & Leadership — Kolaborasi efektif dan inisiatif',
      ],
      apps: [
        'Manajemen waktu & tanggung jawab dalam penyelesaian proyek tepat sasaran',
        'Adaptasi cepat terhadap teknologi baru seperti Linux server & virtualisasi',
      ],
      tools: ['Analytical Thinking', 'Problem Solving', 'Teamwork', 'Time Management', 'Adaptability'],
      projects: ['Seluruh Proyek Pengembangan & Eksplorasi Mandiri'],
    },
  };

  const catCards = document.querySelectorAll('.skill-cat-card');
  const detailPanel = document.getElementById('skillDetailPanel');
  const detailKicker = document.getElementById('detailKicker');
  const detailTitle = document.getElementById('detailTitle');
  const detailBadge = document.getElementById('detailBadge');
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

  const renderSkillCategory = (key) => {
    const data = skillData[key];
    if (!data || !detailPanel) return;

    detailKicker.textContent = data.kicker;
    detailTitle.textContent = data.title;
    detailBadge.textContent = data.badge;
    detailDesc.textContent = data.desc;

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

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(
        detailPanel,
        { opacity: 0.55, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  };

  if (catCards.length) {
    renderSkillCategory('programming');
    catCards.forEach((card) => {
      card.addEventListener('click', () => {
        catCards.forEach((c) => {
          c.classList.remove('active');
          c.setAttribute('aria-selected', 'false');
        });
        card.classList.add('active');
        card.setAttribute('aria-selected', 'true');
        renderSkillCategory(card.dataset.skillCat);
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