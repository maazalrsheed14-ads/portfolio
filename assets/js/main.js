/* معاذ الرشيد — portfolio */
const V = (n) => `assets/video/${n}.mp4`;
const P = (n) => `assets/poster/${n}.jpg`;

const CATS = {
  featured: 'المختارة',
  ads: 'إعلانات',
  content: 'محتوى وخطط',
  motion: 'موشن جرافيك',
  explain: 'شرح وتوعية',
  kids: 'رسوم وأطفال',
  story: 'سرد',
};

const WORKS = [
  {
    id: 'tawoos-soap', title: 'صابونة الطاووس', cat: 'ads', dur: '٢٤ ث', wide: true,
    featured: true, role: 'تصوير وتنفيذ',
    desc: 'إعلان منتج غسيل بتصوير واقعي في حوش بيت سوداني، مع كلام متحرك على الشاشة عن مميزات المنتج.',
    video: V('tawoos-soap'), poster: P('tawoos-soap'),
  },
  {
    id: 'workshop', title: 'جولة تصنيع — ورشة أثاث ومفروشات', cat: 'content', dur: '٤٩ ث',
    featured: true, role: 'تصوير ومونتاج',
    desc: 'فوتاج واقعي من جوّه ورشة: أقمشة، خياطة، ستائر، وأثاث جاهز — محتوى «ورا الكواليس» لعميل بيبني ثقة.',
    video: V('workshop'), poster: P('workshop'),
  },
  {
    id: 'ghazil-shea', title: 'إعلان زبدة الشيا — غزيل', cat: 'ads', dur: '٤١ ث',
    role: 'إنتاج وتنفيذ', featured: true,
    desc: 'إعلان منتج طبيعي: أم وبنتها في البيت، شجرة الشيا في السافانا، ثم صف المنتجات. هوك عاطفي قبل ظهور المنتج، وتعليق صوتي نسائي.',
    video: V('ghazil-shea'), poster: P('ghazil-shea'),
  },
  {
    id: 'ghazil-products', title: 'غزيل — سبوت المنتجات', cat: 'ads', dur: '٣٩ ث',
    featured: true, role: 'إنتاج وتنفيذ',
    desc: 'سبوت منتج نضيف لخط الليمون والفراولة: إضاءة ناعمة وكادرات ثابتة، بدون فوتاج حقيقي.',
    video: V('ghazil-products'), poster: P('ghazil-products'),
  },
  {
    id: 'arabi-bank', title: 'عربي واضح — تحديث البيانات في موقع البنك', cat: 'explain', dur: '٣:٤٧',
    featured: true, role: 'فكرة وتنفيذ',
    desc: 'دليل مصوّر خطوة بخطوة لتحديث البيانات البنكية أونلاين: تسجيل دخول، ملء النموذج، رسالة تأكيد — كله جوا موبايل مرسوم.',
    video: V('arabi-bank'), poster: P('arabi-bank'),
  },
  {
    id: 'arabi-receipt', title: 'عربي واضح — إيصال تحويل مزيف', cat: 'explain', dur: '١:١٦',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'قصة قصيرة عن صاحب بقالة بيستلم إيصال تحويل مزيف وبيتصرف على أساسه. المشكلة بسيناريو مش بتحذير مباشر — وده اللي بيوصل.',
    video: V('arabi-receipt'), poster: P('arabi-receipt'),
  },
  {
    id: 'arabi-id', title: 'عربي واضح — احتيال الرقم القومي', cat: 'explain', dur: '٣٣ ث',
    role: 'فكرة وتنفيذ',
    desc: 'تحذير من رسالة احتيال بطلب بيانات بمناسبة «رقم قومي جديد». مشكلة، دليل، تحذير، في نص دقيقة.',
    video: V('arabi-id'), poster: P('arabi-id'),
  },
  {
    id: 'marah-colors', title: 'شلة مرح — مغامرة الألوان', cat: 'kids', dur: '٢:٠٦',
    role: 'فكرة وإنتاج', wide: true, featured: true,
    desc: 'أغنية أطفال كاملة: قوس قزح، تفاحة، بالونات، ملعب، وشاطئ. شخصيات ثلاثية الأبعاد ثابتة وأغنية بدرس عن الألوان.',
    video: V('marah-colors'), poster: P('marah-colors'),
  },
  {
    id: 'marah-letter', title: 'شلة مرح — حرف الباء', cat: 'kids', dur: '٢:٢١',
    role: 'فكرة وإنتاج', wide: true,
    desc: 'أغنية تعليمية لحرف الباء: شخصيات ثابتة، باب، بطة، وبالون — والحرف بيطلع على ستاند متوهج مع كل مقطع.',
    video: V('marah-letter'), poster: P('marah-letter'),
  },
  {
    id: 'sd-launch', title: 'فيلم افتتاح سودان ديجيتال — ٧ ديسمبر', cat: 'content', dur: '١:٠١',
    role: 'فكرة وتنفيذ — سودان ديجيتال', featured: true,
    desc: 'فيلم إطلاق الوكالة: يفتح بسؤال «ماذا لو…»، وبيقدّم الفريق نفسه في الشغل، وينتهي بكارت العلامة. موشن جرافيك مع فوتاج حقيقي في دقيقة واحدة.',
    video: V('sd-launch'), poster: P('sd-launch'),
  },
  {
    id: 'sd-week', title: 'تنفيذ خطة محتوى أسبوع كاملة', cat: 'content', dur: '٧ فيديوهات',
    role: 'فكرة وتنفيذ — سودان ديجيتال', featured: true,
    desc: 'أسبوع محتوى كامل لسودان ديجيتال: سبع أفكار متسلسلة بنفس الهوية البصرية — من التشخيص للاختيار للشرح للتحويل. اللي بيتعرض مش فيديو واحد، ده نظام إنتاج أسبوع كامل.',
    video: V('sd-week-3'), poster: P('sd-week-3'),
    episodes: [
      { title: '١ — مشروعك محتاج شنو عشان يتطور؟', video: V('sd-week-1') },
      { title: '٢ — اختار الخدمة المناسبة لمشروعك', video: V('sd-week-2') },
      { title: '٣ — شنو بتقدم ليك إدارة الصفحات؟', video: V('sd-week-3') },
      { title: '٤ — هل مشروعك محتاج هوية بصرية جديدة؟', video: V('sd-week-4') },
      { title: '٥ — كيف بنبدأ العمل معاك؟', video: V('sd-week-5') },
      { title: '٦ — اسأل فريق سودان ديجيتال', video: V('sd-week-6') },
      { title: '٧ — عندك فكرة وعايز تطورها رقميًا؟', video: V('sd-week-7') },
    ],
  },
  {
    id: 'vizora-reel', title: 'أول تلاتة ثواني', cat: 'motion', dur: '٣٣ ث',
    role: 'فكرة وصوت وتنفيذ',
    desc: 'ريل تعليمي عن أول ٣ ثواني في الإعلان: لازم فيها مشكلة أو نتيجة أو حاجة غريبة. بصوت معاذ وباللهجة السودانية.',
    video: V('vizora-reel'), poster: P('vizora-reel'),
  },
  {
    id: 'vizora-brand', title: 'إعلان براند فيزورا', cat: 'ads', dur: '٤٠ ث',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان عن توليد الفيديو بالذكاء الاصطناعي: «في فايزورا، نحوّل الخيال إلى واقع». فصحى، وأسلوب بصري غامق وسينمائي.',
    video: V('vizora-brand'), poster: P('vizora-brand'),
  },
  {
    id: 'mstravel', title: 'إعلان MS Travel & Tourism', cat: 'ads', dur: '١:٢٢',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان سفر على أغنية العميل: من الحلم للرحلة للوصول، بهوية الشعار الكحلي والذهبي. مونتاج متزامن مع كلمات الأغنية سطر بسطر.',
    video: V('mstravel'), poster: P('mstravel'),
  },
  {
    id: 'chatgpt-canva', title: 'ربط ChatGPT بـ Canva للتصميم', cat: 'explain', dur: '١:١٠',
    role: 'إعداد وتنفيذ',
    desc: 'درس عملي: ربط الأداتين، وفايدة الربط، وديمو تصميم إعلان عطر من الفكرة للتصميم على الشاشة.',
    video: V('chatgpt-canva'), poster: P('chatgpt-canva'),
  },
  {
    id: 'hosh-urjuha', title: 'حوش الحكايات — الأرجوحة', cat: 'kids', dur: '٢:٠٠',
    role: 'فكرة وإنتاج', wide: true,
    desc: 'حلقة من قناة أطفال سودانية: قصة مصعب وياسمين على الأرجوحة، ببيت طين ونخيل، ودرس المشاركة في أغنية ختامية.',
    video: V('hosh-urjuha'), poster: P('hosh-urjuha'),
  },
  {
    id: 'hosh-tabaq', title: 'حوش الحكايات — طبق الجبنة', cat: 'kids', dur: '٣:٠٨',
    role: 'فكرة وإنتاج',
    desc: 'حلقة كاملة: ولد بيوزّع طبق جبنة على الجيران، وأغنية ودرس عن المشاركة. فصحى مبسطة يفهمها أي طفل عربي.',
    video: V('hosh-tabaq'), poster: P('hosh-tabaq'),
  },
  {
    id: 'sd-mistakes', title: 'سودان ديجيتال — ٣ أخطاء بتضر صفحتك', cat: 'content', dur: '٢٥ ث',
    role: 'فكرة وتنفيذ — سودان ديجيتال',
    desc: 'أقصر فيديو في السلسلة: تلات أخطاء شائعة، ودعوة مباشرة بكلمة مفتاحية. مصمم للوصول السريع.',
    video: V('sd-mistakes'), poster: P('sd-mistakes'),
  },
  {
    id: 'film-ya-waladi', title: 'يا ولدي… لما تكبر', cat: 'story', dur: '٥:٣٣',
    role: 'فكرة وسيناريو وتعليق صوتي', wide: true, featured: true,
    desc: 'فيلم شخصي عن جيل كامل: طفولة بداية الألفينات، سنوات الحرب، وبعدها الأبوة. مونولوج واحد بصوت واحد، وخمس دقايق ونص من السرد المتصل.',
    video: V('film-ya-waladi'), poster: P('film-ya-waladi'),
  },
];

const PROJECTS = [
  {
    title: 'سودان ديجيتال — قسم الذكاء الاصطناعي', tag: 'وكالة',
    desc: 'برأس قسم الذكاء الاصطناعي في الوكالة، وبنفّذ خطط المحتوى والفيديوهات: من فيلم الإطلاق لخطة أسبوع كاملة بسبع أفكار متسلسلة.',
    items: ['sd-week', 'sd-launch', 'sd-mistakes'],
  },
  {
    title: 'فيزورا — إنتاج فيديو بالذكاء الاصطناعي', tag: 'مشروعي',
    desc: 'صفحة بتقدّم إعلانات فيديو للعلامات الصغيرة: ريلز تعليمية بتشرح منطق الإعلان، وإعلان براند بيوضّح القدرة نفسها.',
    items: ['vizora-reel', 'vizora-brand'],
  },
  {
    title: 'عربي واضح — توعية تقنية', tag: 'مشروعي',
    desc: 'صفحة بتشرح للمستخدم السوداني العادي حاجات تلفونه ونتّه وقروشه: احتيال، تحويلات، وتطبيقات — بلغة بسيطة وسيناريو.',
    items: ['arabi-receipt', 'arabi-id', 'arabi-bank'],
  },
  {
    title: 'شلة مرح — أغاني وأطفال', tag: 'مشروعي',
    desc: 'سلسلة رسوم ثلاثية الأبعاد وأغاني تعليمية للأطفال: حروف وألوان، بشخصيات ثابتة وأغانٍ أصلية.',
    items: ['marah-colors', 'marah-letter'],
  },
  {
    title: 'حوش الحكايات — رسوم سودانية', tag: 'مشروعي',
    desc: 'قناة رسوم للأطفال بهوية سودانية: بيت طين، نخيل، وحوش واسع — وقصص بفصحى مبسطة عشان توصل لكل طفل عربي.',
    items: ['hosh-urjuha', 'hosh-tabaq'],
  },
  {
    title: 'إعلانات لعلامات وعملاء', tag: 'شغل عميل',
    desc: 'إعلانات منتجات وسفر: من الهوك العاطفي للمنتج، ومن الأغنية للصورة — بهوية العميل الكاملة.',
    items: ['ghazil-shea', 'ghazil-products', 'tawoos-soap', 'mstravel'],
  },
];

/* ---------- render ---------- */
const byId = (id) => WORKS.find((w) => w.id === id);
const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const projectsList = document.getElementById('projectsList');
let activeCat = 'all';
let currentList = [];

function cardHTML(w) {
  const wide = w.wide ? ' wide' : '';
  const hero2 = w.id === 'film-ya-waladi' ? ' hero-card' : '';
  return `<article class="card reveal${hero2}" data-id="${w.id}" tabindex="0" role="button" aria-label="تشغيل ${w.title}">
    <div class="card-media${wide}">
      <img src="${w.poster}" alt="${w.title}" loading="lazy" decoding="async">
      <span class="card-play"><i>▶</i></span>
    </div>
    <div class="card-body">
      <h3>${w.title}</h3>
      <p>${w.desc.split('. ')[0]}.</p>
      <div class="card-meta">
        <span class="chip">${CATS[w.cat]}</span>
        <span class="meta-line">${w.dur} · ${w.role}</span>
      </div>
    </div>
  </article>`;
}

function render() {
  const list = activeCat === 'all' ? WORKS
    : activeCat === 'featured' ? WORKS.filter((w) => w.featured)
    : WORKS.filter((w) => w.cat === activeCat);
  currentList = list;
  grid.innerHTML = list.map(cardHTML).join('');
  observeReveals();
}

function renderFilters() {
  const keys = ['all', 'featured', 'ads', 'content', 'motion', 'explain', 'kids', 'story'];
  filtersEl.innerHTML = keys.map((k) => {
    const label = k === 'all' ? 'الكل' : CATS[k];
    const n = k === 'all' ? WORKS.length : k === 'featured' ? WORKS.filter((w) => w.featured).length : WORKS.filter((w) => w.cat === k).length;
    return `<button class="filter${k === activeCat ? ' active' : ''}" data-cat="${k}">${label} <b style="opacity:.55;font-weight:400">${n}</b></button>`;
  }).join('');
}

function renderProjects() {
  projectsList.innerHTML = PROJECTS.map((p) => {
    const minis = p.items.map((id) => {
      const w = byId(id);
      return `<div class="mini" data-open="${w.id}"><img src="${w.poster}" alt="${w.title}" loading="lazy"><span>${w.title}</span></div>`;
    }).join('');
    return `<section class="project reveal">
      <div class="project-head"><h3>${p.title}</h3><span class="chip">${p.tag}</span></div>
      <p>${p.desc}</p>
      <div class="strip">${minis}</div>
    </section>`;
  }).join('');
}

/* ---------- modal ---------- */
const modal = document.getElementById('modal');
const modalPlayer = document.getElementById('modalPlayer');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalNav = document.getElementById('modalNav');
let lastFocus = null;
let epIndex = 0;

function openWork(id) {
  const w = byId(id);
  if (!w) return;
  lastFocus = document.activeElement;
  epIndex = 0;
  const src = w.episodes ? w.episodes[0].video : w.video;
  modalPlayer.innerHTML = `<video controls playsinline preload="metadata" poster="${w.poster}" src="${src}"></video>`;
  modalCat.textContent = CATS[w.cat];
  modalTitle.textContent = w.title;
  modalMeta.textContent = `${w.dur} · ${w.role}`;
  modalDesc.textContent = w.desc;
  if (w.episodes) {
    modalNav.innerHTML = w.episodes.map((e, i) =>
      `<button data-ep="${i}" class="${i === 0 ? 'active' : ''}" style="${i === 0 ? 'border-color:var(--gold);color:var(--gold)' : ''}">${e.title}</button>`).join('');
    modalNav.style.display = 'grid';
    modalNav.style.gridTemplateColumns = 'repeat(2,1fr)';
  } else {
    const idx = currentList.findIndex((x) => x.id === id);
    const prev = currentList[idx - 1], next = currentList[idx + 1];
    modalNav.innerHTML = `${prev ? `<button data-open="${prev.id}">→ السابق</button>` : ''}${next ? `<button data-open="${next.id}">التالي ←</button>` : ''}`;
    modalNav.style.display = modalNav.innerHTML ? 'flex' : 'none';
    modalNav.style.gridTemplateColumns = '';
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const v = modalPlayer.querySelector('video');
  if (v) v.play().catch(() => {});
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  modalPlayer.innerHTML = '';
  if (lastFocus) lastFocus.focus();
}

document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-open]');
  if (open) { e.preventDefault(); openWork(open.dataset.open); return; }
  const ep = e.target.closest('[data-ep]');
  if (ep) {
    const w = WORKS.find((x) => x.episodes && modalTitle.textContent === x.title);
    if (!w) return;
    epIndex = +ep.dataset.ep;
    const v = modalPlayer.querySelector('video');
    v.src = w.episodes[epIndex].video; v.play().catch(() => {});
    modalNav.querySelectorAll('button').forEach((b, i) => {
      b.style.borderColor = i === epIndex ? 'var(--gold)' : '';
      b.style.color = i === epIndex ? 'var(--gold)' : '';
    });
  }
});

/* ---------- nav + reveal ---------- */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });

function observeReveals(){
  revealCheck();
  setTimeout(revealCheck, 400);
}
function revealCheck(){
  const h = window.innerHeight || 800;
  document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < h * 0.94 && r.bottom > -60) el.classList.add('in');
  });
}
addEventListener('scroll', revealCheck, { passive: true });
addEventListener('resize', revealCheck);

// safety net: nothing stays invisible
setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach((el) => el.classList.add('in')), 5000);

/* ---------- boot ---------- */
renderFilters();
render();
renderProjects();
observeReveals();
filtersEl.addEventListener('click', (e) => {
  const b = e.target.closest('.filter');
  if (!b) return;
  activeCat = b.dataset.cat;
  filtersEl.querySelectorAll('.filter').forEach((f) => f.classList.toggle('active', f === b));
  render();
});

// deep link to a work: #work-<id>
const deep = location.hash.match(/^#work-(.+)$/);
if (deep) setTimeout(() => openWork(deep[1]), 60);

// hero video: try autoplay, keep poster if it fails
const hv = document.getElementById('heroVideo');
if (hv) {
  hv.addEventListener('canplay', () => { hv.style.opacity = ''; }, { once: true });
  const p = hv.play();
  if (p && p.catch) p.catch(() => { hv.setAttribute('poster', 'assets/poster/hero.jpg'); });
}
