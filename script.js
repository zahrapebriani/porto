/* =====================================================
   script.js - Portofolio Zahra Pebriani
   Daftar isi:
   1. Konfigurasi (edit bagian ini)
   2. Data proyek (edit bagian ini)
   3. Kontak & tautan sosial
   4. Foto cadangan
   5. Efek mengetik
   6. Navbar, scroll, tombol ke atas
   7. Animasi saat di-scroll
   8. Proyek: render, filter, modal
   9. Kartu ID (balik)
  10. Form kontak
  ===================================================== */
'use strict';

/* ---------- 1. KONFIGURASI ---------- */
// GANTI dengan data kamu. Cukup isi username-nya saja, tanpa @ dan tanpa https://
// Kalau salah satu dikosongkan (''), tombol/kartunya otomatis disembunyikan.
const PROFILE = {
  email: 'zahrapebriani06@gmail.com',
  instagram: 'zlouveraa',
  github: 'zahrapebriani',
  linkedin: ''    // kosongkan kalau tidak punya LinkedIn
};

const SOCIAL_URL = {
  instagram: (u) => `https://instagram.com/${u}`,
  github: (u) => `https://github.com/${u}`,
  linkedin: (u) => `https://www.linkedin.com/in/${u}`
};

const TYPING_WORDS = ['Web Developer', 'Flutter Developer', 'UI/UX Enthusiast'];

/* ---------- 2. DATA PROYEK ---------- */
// "link" boleh dikosongkan. Kalau diisi (misal link GitHub/Figma), tombol "Buka Proyek" muncul di modal.
// "linkLabel" (opsional) = tulisan tombol, contoh: 'Unduh APK'. Kalau kosong, tombolnya bertuliskan "Buka Proyek".
// "image" (opsional) = foto/screenshot proyek di folder img, contoh: 'img/nama-foto.jpg'.
// Kalau tidak diisi atau filenya tidak ditemukan, kartu menampilkan ikon + warna gradasi.
const PROJECTS = [
  {
    id: 'urbanfit-store',
    title: 'UrbanFit Store',
    category: ['web'],
    icon: 'bi-bag-fill',
    gradient: 'linear-gradient(135deg,#a65f40,#26231f)',
    image: 'img/urbanfit-store.jpg',
    summary: 'Website toko fashion kasual dan streetwear dengan simulasi checkout, dibuat dengan HTML, CSS, dan JavaScript.',
    detail: [
      'Menampilkan empat produk: Sneakers Casual, Graphic Baby Tee, Baggy Jeans, dan Graphic Zipper Jacket, lengkap dengan kategori, deskripsi, dan harga.',
      'Halaman terdiri dari header, navigasi (Beranda, Produk, Tentang, Kontak), grid produk, dan footer.',
      'Tombol Checkout membuka jendela pesanan: pengguna mengatur jumlah (1 sampai 99), total dihitung otomatis dengan format Rupiah, lalu menekan Konfirmasi Pesanan.',
      'Checkout bersifat simulasi, belum terhubung ke sistem pembayaran sungguhan.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://zahrapebriani.github.io/toko-fashion-kasual/'
  },
  {
    id: 'uangku-pencatat-keuangan',
    title: 'UangKu: Pencatat Keuangan Mahasiswa',
    category: ['web'],
    icon: 'bi-wallet2',
    gradient: 'linear-gradient(135deg,#059669,#2563eb)',
    image: 'img/UangKu.jpg',
    summary: 'Aplikasi web untuk mencatat uang masuk dan uang keluar mahasiswa, lengkap dengan ringkasan saldo otomatis.',
    detail: [
      'Pengguna menambah transaksi dengan memilih jenis (Pemasukan atau Pengeluaran), tanggal, keterangan, kategori, dan nominal.',
      'Kategori tersedia: Uang Saku, Makan, Transport, Kuliah, Hiburan, Kebutuhan, dan Lainnya.',
      'Total pemasukan, total pengeluaran, dan sisa saldo dihitung otomatis dengan format Rupiah setiap ada perubahan.',
      'Ada validasi input: muncul pesan jika tanggal, keterangan, atau nominal kosong, atau nominal bukan angka lebih dari 0.',
      'Riwayat transaksi bisa dihapus satu per satu, dan data tersimpan di browser (localStorage) sehingga tidak hilang saat halaman ditutup.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    link: 'https://zahrapebriani.github.io/pencatatan-keuangan-mahasiswa/',
    linkLabel: 'Buka Website'
  },
  {
    id: 'pusat-informasi-pariwisata',
    title: 'Pusat Informasi Pariwisata Daerah',
    category: ['web'],
    icon: 'bi-geo-alt',
    gradient: 'linear-gradient(135deg,#0891b2,#16a34a)',
    image: 'img/pariwisata daerah.jpg',
    summary: 'Website multi-halaman sebagai pusat informasi wisata daerah, lengkap dengan jadwal, galeri, dan pendaftaran kunjungan.',
    detail: [
      'Website informasi resmi untuk memudahkan masyarakat dan wisatawan mengakses data pariwisata daerah: wisata alam, tur sejarah, dan wisata kuliner lokal.',
      'Terdiri dari lima halaman: Home, Profil pemandu wisata, Jadwal, Galeri, dan Pendaftaran.',
      'Pengunjung dapat melihat rekomendasi objek wisata dan merencanakan kunjungan dengan mudah lewat menu navigasi di bagian atas.',
      'Halaman Pendaftaran berisi formulir yang bisa diisi langsung dari tombol di halaman utama.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Multi-page'],
    link: 'https://zahrapebriani.github.io/Pusat-Informasi-Pariwisata-Daerah/',
    linkLabel: 'Buka Website'
  },
  {
    id: 'champion-arena',
    title: 'Champion Arena: Booking Lapangan Futsal',
    category: ['mobile'],
    icon: 'bi-trophy-fill',
    gradient: 'linear-gradient(135deg,#16a34a,#2563eb)',
    image: 'img/champion-arena.jpg',
    summary: 'Aplikasi mobile untuk memesan lapangan futsal, lengkap dengan dokumentasi rekayasa perangkat lunak.',
    detail: [
      'Dibangun dengan Flutter dan Firebase Realtime Database.',
      'Foto profil pengguna diunggah ke Cloudinary, lalu URL-nya disimpan di database.',
      'Dirancang dengan tiga aktor: Pelanggan, Admin, dan Payment Gateway. Pembayaran online dan pembayaran langsung (tunai) dibuat sebagai dua alur terpisah.',
      'Didokumentasikan dengan metode Waterfall: use case, activity diagram, ERD, dan pengujian black box (18 skenario).'
    ],
    tags: ['Flutter', 'Firebase', 'Cloudinary', 'UML'],
    link: 'https://github.com/zahrapebriani/champion-arena/releases/download/v1.0/app-release.apk',
    linkLabel: 'Unduh APK'
  },
  {
    id: 'melted-co',
    title: 'Melted & Co.: Prototipe E-Commerce',
    category: ['desain', 'web'],
    icon: 'bi-cup-hot-fill',
    gradient: 'linear-gradient(135deg,#f59e0b,#ec4899)',
    image: 'img/melted-co.jpg',
    summary: 'Prototipe website e-commerce untuk kafe donat, matcha, dan cokelat di Bandung.',
    detail: [
      'Dirancang di Figma Make dengan tiga halaman: Beranda, Tentang Kami, dan Menu.',
      'Dilengkapi analisis tujuan website, target pengguna, dan penerapan prinsip web application design.'
    ],
    tags: ['Figma', 'UI/UX', 'E-Commerce'],
    link: 'https://www.figma.com/make/ODMpdWqlqv722Tb34KVhRV/Melted---Co.-E-Commerce-',
    linkLabel: 'Buka Prototipe'
  }
];

/* ---------- 3. KONTAK & TAUTAN SOSIAL ---------- */
function applyContactLinks() {
  document.querySelectorAll('[data-contact]').forEach((el) => {
    const key = el.dataset.contact;
    const value = PROFILE[key];

    // data belum diisi: sembunyikan, supaya tidak ada tautan kosong atau palsu
    el.classList.toggle('d-none', !value);
    if (!value) return;

    el.href = key === 'email' ? `mailto:${value}` : SOCIAL_URL[key](value);
  });

  document.querySelectorAll('[data-contact-text]').forEach((el) => {
    const key = el.dataset.contactText;
    const value = PROFILE[key];
    if (value) el.textContent = key === 'email' ? value : `@${value}`;
  });
}

/* ---------- 4. FOTO CADANGAN ---------- */
// Jika foto-profil.jpg belum ada, tampilkan gambar inisial agar tampilan tidak rusak.
const FALLBACK_PHOTO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">' +
  '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0" stop-color="#2563eb"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#ec4899"/>' +
  '</linearGradient></defs><rect width="400" height="500" fill="url(#g)"/>' +
  '<text x="200" y="285" font-family="Arial,sans-serif" font-size="150" font-weight="700" fill="#fff" text-anchor="middle">ZP</text></svg>'
);

// event "error" pada gambar tidak menggelembung, jadi dipasang dengan capture
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img.tagName === 'IMG' && img.hasAttribute('data-fallback') && img.src !== FALLBACK_PHOTO) {
    img.src = FALLBACK_PHOTO;
  }
}, true);

/* ---------- 5. EFEK MENGETIK ---------- */
function startTyping() {
  const target = document.getElementById('typing');
  if (!target) return;

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = TYPING_WORDS[wordIndex];
    charIndex += deleting ? -1 : 1;
    target.textContent = word.slice(0, charIndex);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- 6. NAVBAR, SCROLL, TOMBOL KE ATAS ---------- */
function setupNavbar() {
  const navbar = document.querySelector('.navbar');
  const menu = document.getElementById('navMenu');
  const toTop = document.getElementById('toTop');

  const links = Array.from(menu.querySelectorAll('.nav-link'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // tandai menu yang sesuai dengan bagian yang sedang dilihat
  function setActive(id) {
    links.forEach((link) => {
      const on = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function updateActive() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections[0];
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= 140) current = sec;
    });
    if (atBottom) current = sections[sections.length - 1];
    setActive(current.id);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    toTop.classList.toggle('show', window.scrollY > 400);
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { updateActive(); ticking = false; });
    }
  }, { passive: true });
  updateActive();

  // klik menu / logo: scroll mulus ke bagian tujuan (Home = paling atas),
  // tandai menu aktif, lalu tutup menu mobile
  function closeMobileMenu() {
    if (!menu.classList.contains('show')) return;
    if (window.bootstrap && bootstrap.Collapse) {
      bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    } else {
      menu.classList.remove('show');   // cadangan kalau Bootstrap belum termuat
    }
  }

  function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    // jarak tetap sesuai scroll-padding-top di CSS (tinggi navbar berubah saat menu mobile terbuka)
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 76;
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset + 1;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: calm ? 'auto' : 'smooth' });
    setActive(id);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      goTo(id);
      closeMobileMenu();
    });
  });

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- 7. ANIMASI SAAT DI-SCROLL ---------- */
function animateCount(el, target) {
  const duration = 1000;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;

      if (el.classList.contains('reveal')) el.classList.add('visible');
      if (el.classList.contains('skill-item')) el.classList.add('in-view');
      if (el.classList.contains('counter')) animateCount(el, Number(el.dataset.target));

      observer.unobserve(el);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .skill-item, .counter').forEach((el) => observer.observe(el));
}

/* ---------- 8. PROYEK: RENDER, FILTER, MODAL ---------- */
// Isi thumbnail: foto kalau ada, kalau tidak ikon
function thumbContent(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="Tampilan proyek ${p.title}" data-thumb-icon="${p.icon}" loading="lazy">`;
  }
  return `<i class="bi ${p.icon}"></i>`;
}

// Jika file foto proyek tidak ditemukan, kembali ke ikon supaya kartu tidak rusak
function attachThumbFallback(root) {
  root.querySelectorAll('img[data-thumb-icon]').forEach((img) => {
    img.addEventListener('error', () => {
      const icon = document.createElement('i');
      icon.className = `bi ${img.dataset.thumbIcon}`;
      img.parentElement.classList.remove('has-img');
      img.replaceWith(icon);
    }, { once: true });
  });
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = PROJECTS.map((p) => `
    <div class="col-md-6 col-lg-4 project-col reveal" data-category="${p.category.join(' ')}">
      <article class="glass-card project-card h-100 d-flex flex-column">
        <div class="project-thumb${p.image ? ' has-img' : ''}" style="background:${p.gradient}">${thumbContent(p)}</div>
        <div class="card-body-custom d-flex flex-column flex-grow-1">
          <h3 class="h6 fw-bold">${p.title}</h3>
          <p class="small text-muted-custom">${p.summary}</p>
          <div class="mb-3">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <button type="button" class="btn btn-grad btn-sm mt-auto" data-project="${p.id}">Lihat Detail</button>
        </div>
      </article>
    </div>`).join('');

  attachThumbFallback(grid);
}

function setupProjectFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-col');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category.split(' ').includes(filter);
        card.classList.toggle('d-none', !match);
      });
    });
  });
}

function setupProjectModal() {
  const modalEl = document.getElementById('projectModal');
  if (!window.bootstrap) { console.warn('Bootstrap belum termuat, modal detail dinonaktifkan.'); return; }
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  document.getElementById('projectGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project]');
    if (!btn) return;

    const p = PROJECTS.find((item) => item.id === btn.dataset.project);
    if (!p) return;

    document.getElementById('projectModalTitle').textContent = p.title;
    document.getElementById('projectModalSummary').textContent = p.summary;
    document.getElementById('projectModalDetail').innerHTML = p.detail.map((d) => `<li>${d}</li>`).join('');
    document.getElementById('projectModalTags').innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    const thumb = document.getElementById('projectModalThumb');
    thumb.style.background = p.gradient;
    thumb.classList.toggle('has-img', Boolean(p.image));
    thumb.innerHTML = thumbContent(p);
    attachThumbFallback(thumb);

    const link = document.getElementById('projectModalLink');
    link.classList.toggle('d-none', !p.link);
    if (p.link) {
      link.href = p.link;
      const icon = /apk|unduh/i.test(p.linkLabel || '') ? 'bi-download' : 'bi-box-arrow-up-right';
      link.innerHTML = `${p.linkLabel || 'Buka Proyek'} <i class="bi ${icon}"></i>`;
    }

    modal.show();
  });
}

/* ---------- 9. KARTU ID (BALIK) ---------- */
function setupIdCard() {
  const card = document.getElementById('idCard');
  if (!card) return;

  function flip() {
    const flipped = card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', String(flipped));
  }

  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // tombol di belakang kartu tidak ikut membalik
    flip();
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });
}

/* ---------- 10. FORM KONTAK ---------- */
// Website statis tidak punya server, jadi pesan dikirim lewat aplikasi email milik pengunjung (mailto).
function setupContactForm() {
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const message = document.getElementById('cMessage').value.trim();

    const body = `Nama: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    alertBox.textContent = `Terima kasih, ${name}! Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan.`;
    alertBox.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
}

/* ---------- JALANKAN SEMUA ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  // angka statistik dihitung otomatis dari data di atas
  document.getElementById('statProjects').dataset.target = PROJECTS.length;
  document.getElementById('statSkills').dataset.target = document.querySelectorAll('[data-skill]').length;

  // setiap bagian dijalankan terpisah: kalau satu gagal (misal Bootstrap lambat dimuat),
  // menu navigasi dan bagian lain tetap berfungsi
  const safe = (fn) => { try { fn(); } catch (err) { console.error('Gagal menjalankan', fn.name, err); } };

  safe(setupNavbar);     // paling awal supaya menu selalu bisa diklik
  safe(applyContactLinks);
  safe(renderProjects);  // harus sebelum filter, modal, dan animasi scroll
  safe(setupProjectFilter);
  safe(setupProjectModal);
  safe(setupScrollAnimations);
  safe(setupIdCard);
  safe(setupContactForm);
  safe(startTyping);
});