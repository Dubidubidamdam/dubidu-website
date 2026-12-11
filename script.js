/* ============================================================
   PENGATURAN — cukup ubah di sini
   ============================================================ */
const CONFIG = {
  // Link download Android: link Play Store, atau link langsung file .apk
  androidUrl: 'https://github.com/joceline-sudigdo/Dubidu/releases/tag/finalist-release',
  // Isi link App Store kalau versi iOS sudah rilis (biarkan '' kalau belum)
  iosUrl: '',
  // Link Instagram Dubidu (biarkan '' untuk menyembunyikan ikonnya)
  instagramUrl: 'https://www.instagram.com/dubidu.edu/',
  // Jeda pergantian slide hero (milidetik)
  slideInterval: 6000,
};

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ua = navigator.userAgent || '';
  const isAndroid = /android/i.test(ua);
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMobile = isAndroid || isIOS;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Link store ---------- */
  $$('[data-android]').forEach((a) => { a.href = CONFIG.androidUrl; });
  $$('[data-ios]').forEach((a) => {
    if (!CONFIG.iosUrl) return;
    a.href = CONFIG.iosUrl; a.target = '_blank'; a.rel = 'noopener';
    a.classList.remove('store--soon');
    a.querySelector('small').textContent = 'Download di';
  });
  $$('[data-social="instagram"]').forEach((a) => {
    if (CONFIG.instagramUrl) { a.href = CONFIG.instagramUrl; a.target = '_blank'; a.rel = 'noopener'; }
    else a.remove();
  });

  /* ---------- Popup iOS ---------- */
  const modal = $('#iosModal');
  const openIos = () => { if (!modal) return; modal.hidden = false; $('#iosClose').focus(); };
  const closeIos = () => { if (modal) modal.hidden = true; };
  if (modal) {
    $('#iosClose').addEventListener('click', closeIos);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeIos(); });
  }
  $$('[data-ios]').forEach((a) => a.addEventListener('click', (e) => {
    if (!CONFIG.iosUrl) { e.preventDefault(); openIos(); }
  }));

  /* ---------- Tombol "Download" pintar sesuai perangkat ----------
     Android -> langsung ke link download
     iPhone  -> App Store, atau popup "segera hadir"
     Laptop  -> scroll ke bagian download (ada QR code) */
  const hasDownloadSection = !!$('#download');
  $$('[data-download]').forEach((el) => el.addEventListener('click', (e) => {
    closeMenu();
    if (isAndroid) { e.preventDefault(); window.open(CONFIG.androidUrl, '_blank', 'noopener'); }
    else if (isIOS) { e.preventDefault(); CONFIG.iosUrl ? window.open(CONFIG.iosUrl, '_blank', 'noopener') : openIos(); }
    else if (!hasDownloadSection) { e.preventDefault(); location.href = 'index.html#download'; }
  }));

  $$('[data-hint]').forEach((h) => {
    if (isAndroid) h.textContent = '📱 Kamu memakai Android — tekan tombol Android untuk download.';
    else if (isIOS && !CONFIG.iosUrl) h.textContent = '🍎 Versi iPhone sedang disiapkan. Nantikan, ya!';
    else if (!isMobile) h.textContent = '💻 Sedang di laptop? Scan kode QR dengan kamera HP kamu.';
  });

  /* ---------- QR code ---------- */
  window.addEventListener('load', () => {
    const box = $('#qr');
    if (!box) return;
    if (typeof QRCode === 'undefined') { $('#qrWrap').style.display = 'none'; return; }
    new QRCode(box, { text: CONFIG.androidUrl, width: 264, height: 264, colorDark: '#0F2440', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  });

  /* ---------- Bar pengumuman ---------- */
  const announce = $('#announce');
  try { if (announce && sessionStorage.getItem('dubidu-announce') === 'off') announce.classList.add('is-hidden'); } catch (e) {}
  $('#announceClose')?.addEventListener('click', () => {
    announce.classList.add('is-hidden');
    try { sessionStorage.setItem('dubidu-announce', 'off'); } catch (e) {}
  });

  /* ---------- Menu (HP) & dropdown ---------- */
  const toggle = $('#navToggle');
  const menu = $('#navMenu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
  }
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  $$('.has-dd > button').forEach((btn) => btn.addEventListener('click', () => {
    const li = btn.parentElement;
    const open = li.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  }));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => {
    closeMenu();
    $$('.has-dd').forEach((li) => li.classList.remove('is-open'));
  }));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) { closeMenu(); $$('.has-dd').forEach((li) => li.classList.remove('is-open')); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeIos(); closeMenu(); $$('.has-dd').forEach((li) => li.classList.remove('is-open'));
  });

  /* ---------- Navbar saat scroll ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero slider ---------- */
  const slides = $$('.slide');
  const dotsBox = $('#dots');
  if (slides.length && dotsBox) {
    let idx = 0, timer = null;
    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => { go(i); restart(); });
      dotsBox.appendChild(b);
      return b;
    });
    function go(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, j) => { s.classList.toggle('is-active', j === idx); s.setAttribute('aria-hidden', String(j !== idx)); s.inert = j !== idx; });
      dots.forEach((d, j) => d.setAttribute('aria-selected', String(j === idx)));
    }
    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => go(idx + 1), CONFIG.slideInterval);
    }
    $('#prev')?.addEventListener('click', () => { go(idx - 1); restart(); });
    $('#next')?.addEventListener('click', () => { go(idx + 1); restart(); });
    const hero = $('.hero');
    hero.addEventListener('mouseenter', () => clearInterval(timer));
    hero.addEventListener('mouseleave', restart);
    hero.addEventListener('focusin', () => clearInterval(timer));
    // geser (swipe) di HP
    let x0 = null;
    hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
      x0 = null;
    });
    document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : restart()));
    go(0); restart();
  }

  /* ---------- Carousel bidang kebutuhan ---------- */
  const track = $('#needTrack');
  $$('[data-scroll]').forEach((b) => b.addEventListener('click', () => {
    const card = track.firstElementChild;
    const step = card.getBoundingClientRect().width + 20;
    track.scrollBy({ left: step * Number(b.dataset.scroll), behavior: reduceMotion ? 'auto' : 'smooth' });
  }));

  /* ---------- Tab harga ---------- */
  const tabs = $$('.toggle button');
  tabs.forEach((btn) => btn.addEventListener('click', () => {
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    $$('.plans').forEach((p) => { p.hidden = p.dataset.for !== btn.dataset.plan; });
  }));

  /* ---------- Animasi muncul saat scroll ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Tandai menu aktif ---------- */
  const page = document.body.dataset.page;
  $$('.menu > li > a').forEach((a) => {
    if ((page === 'about' && a.getAttribute('href') === 'tentang.html') || (page === 'partner' && a.getAttribute('href') === 'mitra.html')) a.classList.add('is-active');
  });
  $$('.tabbar a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('is-active', (page === 'home' && href === 'index.html') || (page === 'about' && href === 'tentang.html') || (page === 'partner' && href === 'mitra.html'));
  });

  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });
})();
