const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const WA_NUMBER = '6285117773960';
const LYNK_URL = 'https://lynk.id/af.graphees';

const projects = [
  { title: 'PT. KARYA RAFA MADINA', category: 'Logo & Identitas', client: 'PT. Karya Rafa Madina', image: 'images/6.jpg', tools: ['Sketchbook Pro', 'Affinity By Canva'],
    desc: 'Logo PT. Karya Rafa Madina dirancang sebagai representasi visual dari nilai-nilai utama perusahaan, yaitu profesionalisme, pertumbuhan, kolaborasi, dan keberlanjutan bisnis. Bentuk logo menggabungkan unsur inisial perusahaan yang dikembangkan menjadi simbol modern dan dinamis untuk mencerminkan perusahaan yang bergerak pada berbagai lini usaha dengan visi jangka panjang.' },
  { title: 'FEED INSTAGRAM', category: 'Sosial Media', client: 'Arka Parfume', image: 'images/5.jpg', tools: ['Affinity By Canva', 'Photoshop'],
    desc: 'Proyek desain feed Instagram yang kami tangani secara profesional melalui konsep minimalis dan selaras dengan identitas merek yang dibangun oleh klien. Seluruh materi tetap mematuhi ketentuan dan brief strategis dari klien.' },
  { title: 'ARKA PERFUME', category: 'Logo & Identitas', client: 'Arka Perfume', image: 'images/1.jpg', tools: ['Sketchbook Pro', 'Corel Draw'],
    desc: 'Secara keseluruhan bentuk ini merupakan logo inisial dari nama brand parfum ini, dengan modifikasi huruf serta visualisasi nilai kemewahan yang dikandung di dalamnya. Hal ini ditujukan untuk menegaskan visi misi dan profesionalitas kerja ke depannya.' },
  { title: 'SAMPUL BUKU "BALAGHAH PRAKTIS"', short: 'BALAGHAH PRAKTIS', category: 'Desain Sampul Buku', client: 'CV. Pustaka Muba', image: 'images/4.jpg', tools: ['Photoshop'],
    desc: 'Desain sampul buku dengan konsep islami modern yang kami rancang khusus untuk buku "Balaghah Praktis", diterbitkan oleh CV. Pustaka Muba.' },
  { title: 'GEBYAR PENGAJIAN AKBAR-19', short: 'PENGAJIAN AKBAR-19', category: 'Logo & Identitas', client: 'PP. Nurul Ulum Bunangkah', image: 'images/2.jpg', tools: ['Sketchbook Pro', 'Corel Draw'],
    desc: 'Angka 19 pada logo ini dibentuk secara proporsional dengan konsep kaligrafi modern untuk merepresentasikan nilai religius yang selalu tertanam pada pesantren, sehingga seluruh aktivitasnya tetap berpegang pada nilai agama di tengah keberlanjutan peradaban dunia modern.' },
  { title: 'PAMFLET & POSTER EVENT', category: 'Pamflet & Poster', client: 'Motosphere 2025', image: 'images/3.jpg', tools: ['Affinity By Canva'],
    desc: 'Pamflet dan poster ini didesain untuk memenuhi kebutuhan publikasi acara klien kami dengan pendekatan visual otomotif modern yang dinamis.' },
  { title: 'DESAIN KEMASAN PRODUK', short: 'DESAIN KEMASAN', category: 'Packaging & Branding', client: 'UMKM Lokal Madura', image: 'images/1.jpg', tools: ['Corel Draw', 'Photoshop'],
    desc: 'Desain kemasan modern yang dirancang untuk meningkatkan daya tarik produk di pasar ritel sekaligus mempertahankan identitas merek yang kuat dan mudah dikenali konsumen.' },
  { title: 'POSTER KAMPANYE DIGITAL', short: 'POSTER KAMPANYE', category: 'Sosial Media', client: 'Event Kreatif', image: 'images/3.jpg', tools: ['Affinity By Canva', 'Photoshop'],
    desc: 'Materi visual promosi digital yang dirancang khusus untuk meningkatkan interaksi audiens di media sosial dengan komposisi tipografi yang tegas dan modern.' },
  { title: 'IDENTITAS VISUAL KORPORAT', short: 'BRANDING KORPORAT', category: 'Logo & Identitas', client: 'Klien Korporat', image: 'images/6.jpg', tools: ['Sketchbook Pro', 'Corel Draw'],
    desc: 'Pengembangan sistem identitas visual terpadu mencakup logo utama, palet warna, hingga panduan aplikasi pada berbagai media komunikasi perusahaan.' },
  { title: 'KONTEN PROMOSI INSTAGRAM', short: 'KONTEN PROMOSI', category: 'Sosial Media', client: 'Arka Parfume', image: 'images/5.jpg', tools: ['Affinity By Canva', 'Canva'],
    desc: 'Rangkaian desain konten promosi produk untuk kebutuhan pemasaran digital yang estetis, informatif, dan konsisten dengan karakter brand.' },
  { title: 'DESAIN BUKU & PUBLIKASI', short: 'DESAIN PUBLIKASI', category: 'Desain Sampul Buku', client: 'CV. Pustaka Muba', image: 'images/4.jpg', tools: ['Photoshop', 'Corel Draw'],
    desc: 'Tata letak dan desain sampul publikasi cetak dengan sentuhan tipografi modern yang elegan serta mudah dibaca.' },
  { title: 'LOGO EVENT & KOMUNITAS', short: 'LOGO EVENT', category: 'Logo & Identitas', client: 'Komunitas Kreatif', image: 'images/2.jpg', tools: ['Sketchbook Pro', 'Affinity By Canva'],
    desc: 'Perancangan logo khusus untuk kegiatan berskala besar yang memadukan unsur filosofis dan gaya visual kontemporer.' }
];

const steps = [
  { title: 'Brief & Riset', desc: 'Saya mulai dengan mendengarkan kebutuhan utama Anda, mempelajari landskap industri kompetitor, serta memetakan segmen target pasar potensial.' },
  { title: 'Sketsa & Konsep', desc: 'Proses brainstorming dituangkan ke lembaran sketsa mentah guna mengeksplorasi komposisi tata letak, tipografi, dan makna logis.' },
  { title: 'Digitalisasi & Revisi', desc: 'Sketsa terpilih dipindahkan ke perangkat lunak visualisasi digital, kemudian diolah dan disempurnakan secara presisi berdasarkan umpan balik Anda.' },
  { title: 'Serah Terima', desc: 'Seluruh file desain final diserahkan dalam berbagai format lengkap siap cetak maupun digital, disertai panduan penggunaan praktis.' }
];

const lynkAssets = [
  { title: 'Template Kalender 2027 Tema Cokelat Premium', format: 'Template Canva', price: 'Rp 30.000', image: 'images/assets/kalender-cokelat-premium-2027.webp' },
  { title: 'Template Kalender 2027 Tema Hijau Premium', format: 'Template Canva', price: 'Rp 30.000', image: 'images/assets/kalender-hijau-premium-2027.webp' },
  { title: 'Template Kalender 2027 Tema Corporate Biru', format: 'Template Canva', price: 'Rp 30.000', image: 'images/assets/kalender-corporate-biru-2027.webp' },
  { title: 'Template Kalender 2027 Tema Corporate', format: 'Template Canva', price: 'Rp 30.000', image: 'images/assets/kalender-corporate-2027.webp' },
  { title: 'Template Kalender Meja 2027 Tema Biru', format: 'Template Canva', price: 'Rp 30.000', image: 'images/assets/kalender-meja-biru-2027.webp' },
  { title: 'Template Desain Siap Pakai Hari Batik Nasional', format: 'Template Canva', price: 'Rp 15.000', image: 'images/assets/hari-batik-2026.webp' },
  { title: 'Template Desain Siap Pakai Hari Kesaktian Pancasila', format: 'Template Canva', price: 'Rp 15.000', image: 'images/assets/hari-kesaktian-pancasila-2026.webp' },  
];

let shown = 0;
const portfolioCard = (p, i) => {
  const label = esc(p.short ?? p.title);
  return `<button type="button" class="card" data-project="${i}" aria-label="Lihat proyek ${label}"><div class="card-img"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"><div class="card-cap"><small>${esc(p.category)}</small><h4>${label}</h4></div></div></button>`;
};
const showProjects = count => {
  const end = Math.min(shown + count, projects.length);
  $('portfolio-grid').insertAdjacentHTML('beforeend', projects.slice(shown, end).map((p, i) => portfolioCard(p, shown + i)).join(''));
  shown = end;
  $('load-more-wrap').classList.toggle('hide', shown >= projects.length);
};
showProjects(6);
$('load-more-btn').addEventListener('click', () => showProjects(window.matchMedia('(min-width: 960px)').matches ? 3 : 2));

$('process-grid').innerHTML = '<div class="steps-line" aria-hidden="true"></div>' + steps.map(({ title, desc }, i) =>
  `<article class="step reveal" style="transition-delay:${i * 100}ms"><div class="num">${i + 1}</div><h4>${esc(title)}</h4><p class="t2">${esc(desc)}</p></article>`
).join('');

$('lynk-assets-grid').innerHTML = lynkAssets.map(({ title, format, price, image }, i) =>
  `<article class="asset-card" data-idx="${i}"><a href="${LYNK_URL}" target="_blank" rel="noopener noreferrer" class="asset-thumb" aria-label="Beli ${esc(title)} di Lynk.id"><img src="${image}" alt="${esc(title)}" loading="lazy"><span class="asset-tag">${esc(format)}</span></a><div class="asset-body"><div><h5>${esc(title)}</h5><p class="asset-meta">Aset Digital • Unduh Instan</p></div><div class="asset-foot"><span class="asset-price">${price}</span><a href="${LYNK_URL}" target="_blank" rel="noopener noreferrer" class="asset-cta">Beli <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></div></div></article>`
).join('');
$('lynk-dots').innerHTML = lynkAssets.map(({ title }, i) =>
  `<button type="button" class="lynk-dot" data-dot="${i}" role="tab" aria-label="Produk ${i + 1}: ${esc(title)}"></button>`
).join('');

const assetCards = document.querySelectorAll('.asset-card');
const lynkDots = document.querySelectorAll('.lynk-dot');
let active = 0;
const renderStack = () => {
  const total = assetCards.length;
  assetCards.forEach((el, i) => {
    let diff = (i - active + total) % total;
    if (diff > total / 2) diff -= total;
    el.className = 'asset-card ' + (Math.abs(diff) <= 2 ? `pos-${diff}` : 'pos-hidden');
    el.setAttribute('aria-hidden', diff !== 0);
  });
  lynkDots.forEach((el, i) => {
    el.classList.toggle('active', i === active);
    el.setAttribute('aria-selected', i === active);
  });
};
const goTo = i => {
  active = (i + assetCards.length) % assetCards.length;
  renderStack();
};
renderStack();
$('lynk-prev-btn').addEventListener('click', () => goTo(active - 1));
$('lynk-next-btn').addEventListener('click', () => goTo(active + 1));
$('lynk-assets-grid').addEventListener('click', e => {
  const idx = Number(e.target.closest('.asset-card')?.dataset.idx);
  if (idx !== active && !Number.isNaN(idx)) {
    e.preventDefault();
    goTo(idx);
  }
});
$('lynk-dots').addEventListener('click', e => {
  const dot = e.target.closest('[data-dot]');
  if (dot) goTo(Number(dot.dataset.dot));
});
let touchX = 0, touchY = 0;
const stackWrap = $('lynk-stack-wrap');
stackWrap.addEventListener('touchstart', ({ touches: [t] }) => { touchX = t.clientX; touchY = t.clientY; }, { passive: true });
stackWrap.addEventListener('touchend', ({ changedTouches: [t] }) => {
  const dx = t.clientX - touchX, dy = t.clientY - touchY;
  if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1));
}, { passive: true });

const THEME_COLORS = { midnight: '#070b13', cream: '#FAF6F0', minimalist: '#F4F4F6' };
const themeButtons = document.querySelectorAll('.theme-btn');
const setTheme = name => {
  if (!(name in THEME_COLORS)) name = 'midnight';
  document.body.className = `theme-${name}`;
  document.querySelector('meta[name="theme-color"]').content = THEME_COLORS[name];
  themeButtons.forEach(btn => {
    const on = btn.dataset.theme === name;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on);
  });
  try { localStorage.setItem('af_graphees_theme', name); } catch {}
};
let savedTheme;
try { savedTheme = localStorage.getItem('af_graphees_theme'); } catch {}
setTheme(savedTheme);
themeButtons.forEach(btn => btn.addEventListener('click', () => setTheme(btn.dataset.theme)));

const menu = $('mobile-menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  $('menu-icon').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered';
  $('mobile-menu-btn').setAttribute('aria-expanded', open);
};
$('mobile-menu-btn').addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.matchMedia('(min-width: 768px)').addEventListener('change', e => e.matches && setMenu(false));

const toolItems = document.querySelectorAll('.tool-item');
const setActiveTool = btn => {
  toolItems.forEach(el => {
    const on = el === btn;
    el.classList.toggle('active', on);
    el.setAttribute('aria-pressed', on);
  });
  btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
};
toolItems.forEach(btn => {
  btn.addEventListener('click', () => setActiveTool(btn.classList.contains('active') ? null : btn));
  btn.addEventListener('mouseenter', () => setActiveTool(btn));
});
document.querySelector('.tool-dock').addEventListener('mouseleave', () => setActiveTool(null));

const portfolio = $('portfolio');
const stickyClose = $('sticky-close-container');
const modal = $('project-modal');
let galleryOpen = false, lastFocus;
const updateStickyClose = () => {
  if (!galleryOpen) return;
  const { top, bottom } = portfolio.getBoundingClientRect();
  stickyClose.classList.toggle('show', top <= window.innerHeight && bottom >= 0);
};
const toggleGallery = () => {
  galleryOpen = !galleryOpen;
  const box = $('extended-portfolio-container');
  box.classList.toggle('open', galleryOpen);
  $('expand-portfolio-btn').setAttribute('aria-expanded', galleryOpen);
  $('expand-btn-icon').className = galleryOpen ? 'fa-solid fa-chevron-up up' : 'fa-solid fa-chevron-down';
  $('expand-btn-label').textContent = galleryOpen ? 'Tutup Portofolio' : 'Lihat Portofolio selengkapnya';
  if (!galleryOpen) stickyClose.classList.remove('show');
  (galleryOpen ? box : portfolio).scrollIntoView({ behavior: 'smooth', block: 'start' });
  updateStickyClose();
};
const openModal = i => {
  const p = projects[i];
  lastFocus = document.activeElement;
  Object.entries({ 'modal-category-badge': p.category, 'modal-category': p.category, 'modal-title': p.title, 'modal-desc': p.desc, 'modal-client': p.client })
    .forEach(([id, text]) => { $(id).textContent = text; });
  Object.assign($('modal-image'), { src: p.image, alt: p.title });
  $('modal-tools').innerHTML = p.tools.map(t => `<span>${esc(t)}</span>`).join('');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  $('modal-close-btn').focus();
};
const closeModal = () => {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  lastFocus?.focus();
};
$('expand-portfolio-btn').addEventListener('click', toggleGallery);
$('sticky-close-btn').addEventListener('click', toggleGallery);
$('portfolio-grid').addEventListener('click', e => {
  const card = e.target.closest('[data-project]');
  if (card) openModal(Number(card.dataset.project));
});
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); setMenu(false); }
});

const toast = $('toast');
let toastTimer;
const showToast = (type, title, message) => {
  $('toast-card').className = `toast-card ${type}`;
  $('toast-icon').className = `fa-solid ${type === 'success' ? 'fa-check' : 'fa-circle-exclamation'}`;
  $('toast-title').textContent = title;
  $('toast-desc').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 5000);
};

const select = $('category_select');
const otherBox = $('other_category_container');
const otherInput = $('other_category_input');
select.addEventListener('change', () => {
  const isOther = select.value === 'Lainnya';
  otherBox.classList.toggle('hide', !isOther);
  if (isOther) otherInput.focus(); else otherInput.value = '';
});
$('creative-contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('name').value.trim();
  const category = (select.value === 'Lainnya' ? otherInput.value : select.value).trim();
  const extra = $('message').value.trim();
  if (!name || !category) {
    showToast('error', 'Formulir Belum Lengkap', 'Mohon isi nama lengkap dan pilih kategori desain terlebih dahulu.');
    return;
  }
  let text = `Halo, Nama Saya ${name}, saya bermaksud untuk melakukan kerjasama proyek desain ${category}.`;
  if (extra) text += `\n\nDetail / Brief:\n${extra}`;
  showToast('success', 'Menghubungkan ke WhatsApp...', 'Pesan brief Anda siap. Mengalihkan ke WhatsApp.');
  setTimeout(() => { window.location.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`; }, 600);
});

const curveBox = $('interactive-box');
const setAttrs = (el, attrs) => Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
const drawCurve = (x, y) => {
  const x2 = 380 - x, y2 = 300 - y;
  $('bezier-path').setAttribute('d', `M 50 150 C ${x} ${y}, ${x2} ${y2}, 330 150`);
  setAttrs($('guide-line1'), { x2: x, y2: y });
  setAttrs($('guide-line2'), { x2, y2 });
  setAttrs($('control-node1'), { cx: x, cy: y });
  setAttrs($('control-node2'), { cx: x2, cy: y2 });
  $('artboard-coords').textContent = `X: ${x}px | Y: ${y}px`;
};
const moveCurve = (clientX, clientY) => {
  const { left, top, width, height } = curveBox.getBoundingClientRect();
  if (!width || !height) return;
  const x = Math.max(0, Math.min(clientX - left, width));
  const y = Math.max(0, Math.min(clientY - top, height));
  drawCurve(Math.round(x / width * 380), Math.round(y / height * 300));
};
const resetCurve = () => drawCurve(120, 40);
curveBox.addEventListener('mousemove', e => moveCurve(e.clientX, e.clientY));
curveBox.addEventListener('mouseleave', resetCurve);
curveBox.addEventListener('touchmove', ({ touches: [t] }) => moveCurve(t.clientX, t.clientY), { passive: true });
curveBox.addEventListener('touchend', resetCurve);
curveBox.addEventListener('touchcancel', resetCurve);

const observer = new IntersectionObserver((entries, obs) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  target.classList.add('active');
  obs.unobserve(target);
}), { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const heroSection = $('hero');
new IntersectionObserver(entries => entries.forEach(({ isIntersecting }) => {
  heroSection.classList.toggle('in-view', isIntersecting);
}), { threshold: 0.15 }).observe(heroSection);

const header = $('main-header');
let ticking = false;
const onScroll = () => {
  header.classList.toggle('small', window.scrollY > 40);
  updateStickyClose();
  ticking = false;
};
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(onScroll);
}, { passive: true });
onScroll();
