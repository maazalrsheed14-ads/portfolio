/* معاذ الرشيد — portfolio */
const V = (n) => `assets/video/${n}.mp4`;
const P = (n) => `assets/poster/${n}.jpg`;

const CATS = {
  featured: 'المختارة',
  ads: 'إعلانات',
  film: 'أفلام قصيرة',
  content: 'محتوى وخطط',
  motion: 'موشن جرافيك',
  explain: 'شرح وتوعية',
  kids: 'رسوم أطفال',
  story: 'أغاني وقصص',
  vo: 'تعليق صوتي',
  vsong: 'أغنية بصوت AI',
};

const WORKS = [
  {
    id: 'tawoos-soap', title: 'صابونة الطاووس', cat: 'ads', dur: '٢٤ ث', wide: true,
    featured: true, role: 'إنتاج وتوليد المشاهد',
    desc: 'ست بتغسل هدومها في حوش بيت سوداني، والغسيل منتشر على الحبل، وبعدها تظهر علبة صابون الطاووس ومميزاتها: حجم كبير، رغوة، وريحة. الإعلان بيقفل بجملة «الطاووس، غسيلك عندو حكاية».',
    video: V('tawoos-soap'), poster: P('tawoos-soap'),
  },
  {
    id: 'workshop', title: 'جولة تصنيع — ورشة أثاث ومفروشات', cat: 'content', dur: '٤٩ ث',
    featured: true, role: 'إنتاج ومونتاج',
    desc: 'جولة مع نهى في ورشة نجارة: بتتابع التصنيع مع العمال، وبتشوف التغليف، والتسليم بالعربة، وبعدها لقطات للأثاث الجاهز زي الدولاب والمرايا. محتوى من خلف الكواليس بيوضح المشوار لحدي ما القطعة توصل.',
    video: V('workshop'), poster: P('workshop'),
  },
  {
    id: 'ghazil-shea', title: 'إعلان زبدة الشيا — غزيل', cat: 'ads', dur: '٤١ ث',
    role: 'إنتاج وتنفيذ', featured: true,
    desc: 'إعلان زبدة الشيا: أم وبنتها في البيت، وبعدها شجرة الشيا وثمارها في السافانا، والزبدة بعد الخفق، وبينتهي بعرض منتجات غزيل.',
    video: V('ghazil-shea'), poster: P('ghazil-shea'),
  },
  {
    id: 'ghazil-products', title: 'غزيل — سبوت المنتجات', cat: 'ads', dur: '٣٩ ث',
    featured: true, role: 'إنتاج وتنفيذ',
    desc: 'لقطات قريبة لزبدة غزيل وهي بتتخفق، وبعدها العلب: زبدة الليمون، وزبدة الفراولة للمناطق الحساسة، وزبدة الشيا. وفي الآخر اسم غزيل ورقم التواصل.',
    video: V('ghazil-products'), poster: P('ghazil-products'),
  },
  {
    id: 'arabi-bank', title: 'عربي واضح — تحديث البيانات في موقع البنك', cat: 'explain', dur: '٣:٤٧',
    featured: true, role: 'فكرة وتنفيذ',
    desc: 'شرح خطوة بخطوة لتحديث بيانات حسابك في بنك الخرطوم من الموقع الرسمي، جوّه موبايل مرسوم: البحث، وتسجيل الدخول ورمز التحقق، وتصوير الوجه، ورفع الإثبات، لحدي إرسال الطلب. وبيبدأ بتحذير من الروابط المزيفة.',
    video: V('arabi-bank'), poster: P('arabi-bank'),
  },
  {
    id: 'arabi-receipt', title: 'عربي واضح — إيصال تحويل مزيف', cat: 'explain', dur: '١:١٦',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'شرح لكيف تعرف إشعار التحويل الأصلي من المزور: تطبيق بيطلّع إشعارات بتشبه إشعار بنكك، والفرق بيبان في زرار «إضافة» وزرار «تحميل». ومعاه مشهد لصاحب بقالة مستلم إشعار.',
    video: V('arabi-receipt'), poster: P('arabi-receipt'),
  },
  {
    id: 'arabi-id', title: 'عربي واضح — احتيال الرقم القومي', cat: 'explain', dur: '٣٣ ث',
    role: 'فكرة وتنفيذ',
    desc: 'تحذير من محتال بيعرض في فيسبوك وتيك توك إنه يحدّث ليك الرقم الوطني مقابل قروش، ويطلب صورة هويتك. التحديث بيتم في السجل المدني بس، والفيديو بيطلب منك تشاركه مع أهلك.',
    video: V('arabi-id'), poster: P('arabi-id'),
  },
  {
    id: 'marah-colors', title: 'شلة مرح — مغامرة الألوان', cat: 'kids', dur: '٢:٠٦',
    role: 'فكرة وإنتاج', wide: true, featured: true,
    desc: 'أغنية ألوان مع شلة مرح: قوس قزح، وبالونات، وشاطئ، وملعب، وزهور بنفسجية، والشخصيات التلاتة ثابتة في كل مشهد. الأغنية بتعلّم الأحمر والأصفر والأزرق والأخضر والبرتقالي والبنفسجي.',
    video: V('marah-colors'), poster: P('marah-colors'),
  },
  {
    id: 'marah-letter', title: 'شلة مرح — حرف الباء', cat: 'kids', dur: '٢:٢١',
    role: 'فكرة وإنتاج', wide: true,
    desc: 'أغنية تعليمية لحرف الباء: باب، وبطة، وبالون، وبيت، والحرف بيظهر على ستاند منوّر بين المقاطع. الشخصيات التلاتة نفسها في الفيديو كله.',
    video: V('marah-letter'), poster: P('marah-letter'),
  },
  {
    id: 'sd-launch', title: 'فيلم افتتاح — ٧ ديسمبر', cat: 'film', dur: '١:٠١',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'ريل إطلاق سودان ديجيتال: بيبدأ بسؤال «نحن منو؟»، وبعدها كروت موشن جرافيك عن الأقسام (تصميم، محتوى، فيديو، برمجة) مع لقطات من الشغل، وبينتهي بشعار الوكالة وموعد ٧ ديسمبر.',
    video: V('sd-launch'), poster: P('sd-launch'),
  },
  {
    id: 'sd-week', title: 'تنفيذ خطة محتوى أسبوع كامل', cat: 'content', dur: '٧ فيديوهات',
    role: 'تنفيذ وإنتاج', featured: true,
    desc: 'سلسلة سبع فيديوهات لخطة محتوى أسبوع: كل واحد بيشرح خدمة (التصميم، إدارة الصفحات، تحليل المواقع)، وبينتهي بسؤال أو دعوة للتعليق. الأفكار جات من الجهة، وأنا نفّذتها زي ما اتحددت.',
    video: V('sd-week-3'), poster: P('sd-week-3'),
    episodes: [
      { title: '١ — مشروعك محتاج شنو عشان يتطور؟', video: V('sd-week-1') },
      { title: '٢ — اختار الخدمة المناسبة لمشروعك', video: V('sd-week-2') },
      { title: '٣ — شنو بتقدم ليك إدارة الصفحات؟', video: V('sd-week-3') },
      { title: '٤ — مشروعك محتاج هوية بصرية جديدة؟', video: V('sd-week-4') },
      { title: '٥ — بنبدأ العمل معاك كيف؟', video: V('sd-week-5') },
      { title: '٦ — اسأل الفريق', video: V('sd-week-6') },
      { title: '٧ — عندك فكرة وعايز تطوّرها رقمي؟', video: V('sd-week-7') },
    ],
  },
  {
    id: 'vizora-reel', title: 'أول تلاتة ثواني', cat: 'motion', dur: '٣٣ ث',
    role: 'فكرة وصوت وتنفيذ',
    desc: 'ريل تعليمي عن أول تلاتة ثواني في الإعلان: لازم تبدأ بمشكلة، أو نتيجة، أو حاجة غريبة توقّف الزول. بصوت معاذ وباللهجة السودانية، وبينتهي بشعار فيزورا ودعوة للمتابعة.',
    video: V('vizora-reel'), poster: P('vizora-reel'),
  },
  {
    id: 'vizora-brand', title: 'إعلان علامة فيزورا', cat: 'ads', dur: '٤٠ ث',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان فيزورا: لقطات سريعة لعصير، ونش، ومشاهد خيالية، وورشة، ووجه روبوت، مع تعليق بالفصحى «في فايزورا نحوّل الخيال إلى واقع مرئي»، وبينتهي بشعار فيزورا.',
    video: V('vizora-brand'), poster: P('vizora-brand'),
  },
  {
    id: 'mstravel', title: 'إعلان MS Travel & Tourism', cat: 'ads', dur: '١:٢٢',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان سفر على أغنية العميل: مطار وطيران، وبحر وجزر، وشوارع قديمة، وجبال، لحدي شعار MS Travel & Tourism. المونتاج ماشي مع كلمات الأغنية، والأغنية بتقفل على «العالم بين يديك».',
    video: V('mstravel'), poster: P('mstravel'),
  },
  {
    id: 'chatgpt-canva', title: 'ربط ChatGPT بـ Canva للتصميم', cat: 'explain', dur: '١:١٠',
    role: 'إعداد وتنفيذ',
    desc: 'شرح عملي لربط ChatGPT بـ Canva: الخطوات على الشاشة من الإعدادات لحدي الربط، وبعدها مثال لتصميم إعلان عطر من الصورة والنص لحدي التصميم القابل للتعديل.',
    video: V('chatgpt-canva'), poster: P('chatgpt-canva'),
  },
  {
    id: 'sd-mistakes', title: '٣ أخطاء بتضر صفحتك', cat: 'content', dur: '٢٥ ث',
    role: 'فكرة وتنفيذ',
    desc: 'تلاتة أخطاء بتضر حساب مشروعك: النشر من غير خطة، وهوية بصرية ما ثابتة، وإهمال الرد على الجمهور. وبينتهي بدعوة للتواصل بكلمة «قسم رقمي».',
    video: V('sd-mistakes'), poster: P('sd-mistakes'),
  },
  {
    id: 'samha-qaalu', title: 'السمحة قالو', cat: 'story', dur: '٤:٤٩',
    role: 'سيناريو ومشاهد', wide: true,
    desc: 'مشاهد درامية على أغنية «السمحة قالو»: قرية على النيل، وشاب وبت، ولمّة أهل، وبعدها وداع وحزن. الأغنية كاملة، والمشاهد ماشية مع كلماتها.',
    video: V('samha-qaalu'), poster: P('samha-qaalu'),
  },
  {
    id: 'film-ya-waladi', title: 'يا ولدي… لما تكبر', cat: 'film', dur: '٥:٣٣',
    role: 'فكرة وسيناريو وتعليق صوتي', wide: true, featured: true,
    desc: 'مونولوج بصوت واحد عن جيل بداية الألفينات: الطفولة واللعب في الشوارع، وبعدها الأزمات والحرب، وبعدها الأبوة. خمس دقايق ونص من السرد المتواصل.',
    video: V('film-ya-waladi'), poster: P('film-ya-waladi'),
  },
];

const PROJECTS = [
  {
    title: 'فيزورا — إنتاج فيديو بالذكاء الاصطناعي', tag: 'مشروعي',
    desc: 'صفحة بتقدّم إعلانات فيديو للعلامات الصغيرة، وفيها ريلز تعليمية بتشرح فكرة الإعلان، وإعلانات بتعرض إمكانيات الإنتاج بالذكاء الاصطناعي.',
    items: ['vizora-reel', 'vizora-brand'],
  },
  {
    title: 'عربي واضح — توعية تقنية', tag: 'مشروعي',
    desc: 'صفحة توعوية بتشرح للمستخدم السوداني مواضيع بتخص تلفونو والإنترنت وقروشو، بلغة بسيطة ومن خلال سيناريوهات.',
    items: ['arabi-receipt', 'arabi-id', 'arabi-bank'],
  },
  {
    title: 'شلة مرح — أغاني وأطفال', tag: 'مشروعي',
    desc: 'سلسلة رسوم ثلاثية الأبعاد وأغاني تعليمية للأطفال عن الحروف والألوان، بشخصيات ثابتة وأغاني أصلية.',
    items: ['marah-colors', 'marah-letter'],
  },
];

/* ---------- audio player (voice gallery) ---------- */
const SONGS = [
  { id: 'a-ajyal',   group: 'kids', label: 'أغاني رياض أطفال', title: 'أجيال النهضة', dur: 116, src: 'assets/audio/a-ajyal.m4a' },
  { id: 'a-amira',   group: 'kids', label: 'أغاني رياض أطفال', title: 'الأميرة', dur: 102, src: 'assets/audio/a-amira.m4a' },
  { id: 'a-ala',     group: 'kids', label: 'أغاني رياض أطفال', title: 'العلا', dur: 114, src: 'assets/audio/a-ala.m4a' },
  { id: 'a-ghaba',   group: 'kids', label: 'أغاني رياض أطفال', title: 'الغابة ٢', dur: 52, src: 'assets/audio/a-ghaba.m4a' },
  { id: 'a-rua',     group: 'kids', label: 'أغاني رياض أطفال', title: 'رؤى', dur: 128, src: 'assets/audio/a-rua.m4a' },
  { id: 'a-rawdah',  group: 'kids', label: 'أغاني رياض أطفال', title: 'روضة أم وسيم', dur: 218, src: 'assets/audio/a-rawdah.m4a' },
  { id: 'vo-ghazil', group: 'vo', label: 'صوت ست', title: 'غزيل — زبدة الشيا', dur: 20, src: 'assets/audio/vo-ghazil.m4a' },
  { id: 'vo-bank',   group: 'vo', label: 'صوت راجل', title: 'عربي واضح — البنك', dur: 20, src: 'assets/audio/vo-bank.m4a' },
  { id: 'vo-1',      group: 'vo', label: 'صوت راجل', title: 'خدمات رقمية — تصميم وهوية وإدارة صفحات', dur: 47, src: 'assets/audio/vo-1.m4a' },
  { id: 'vo-2',      group: 'vo', label: 'صوت راجل', title: 'هل مشروعك الصغير محتاج تسويق رقمي؟', dur: 31, src: 'assets/audio/vo-2.m4a' },
  { id: 'vo-4',      group: 'vo', label: 'صوت ست', title: 'خمس علامات إن مشروعك محتاج هوية جديدة', dur: 45, src: 'assets/audio/vo-4.m4a' },
  { id: 'vo-5',      group: 'vo', label: 'صوت راجل', title: 'إدارة الصفحات — خمس خطوات', dur: 59, src: 'assets/audio/vo-5.m4a' },
  { id: 'a-nasheed', group: 'nasheed', label: 'نشيد إسلامي', title: 'نشيد اقرأ', dur: 124, src: 'assets/audio/a-nasheed.m4a' },
  { id: 'o-roh',     group: 'own', label: 'من شغله', title: 'لسة فينا الروح', dur: 363, src: 'assets/audio/o-roh.m4a' },
  { id: 'o-omr',     group: 'own', label: 'من شغله', title: 'العمر', dur: 187, src: 'assets/audio/o-omr.m4a' },
  { id: 'o-hal',     group: 'own', label: 'من شغله', title: 'حال الدنيا', dur: 165, src: 'assets/audio/o-hal.m4a' },
  { id: 'o-isra',    group: 'own', label: 'أغنية', title: 'إسراء', dur: 152, src: 'assets/audio/o-isra.m4a' },
  { id: 'm-noha',    group: 'music', label: 'موسيقى بالذكاء الاصطناعي', title: 'موسيقى نهى', dur: 133, src: 'assets/audio/m-noha.m4a' },
  { id: 'j-garnier', group: 'jingle', label: 'لحن إعلاني', title: 'لحن إعلان — غارنييه', dur: 45, src: 'assets/audio/j-garnier.m4a' },
  { id: 'j-barakat', group: 'jingle', label: 'أغنية إعلانية', title: 'بركات قاسم', dur: 154, src: 'assets/audio/j-barakat.m4a' },
  { id: 'j-nile',    group: 'jingle', label: 'لحن موسيقي', title: 'مطعم النيل', dur: 60, src: 'assets/audio/j-nile.m4a' },
  { id: 'j-ms',      group: 'jingle', label: 'أغنية إعلانية', title: 'إم إس للسفر والسياحة', dur: 113, src: 'assets/audio/j-ms.m4a' },
];

const audioEl = document.getElementById('audioEl') || new Audio();
audioEl.preload = 'none';
let curSong = null;

const arNum = (v) => String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return arNum(m) + ':' + arNum(String(s).padStart(2, '0'));
}

function songRow(s) {
  return '<li class="song" data-song="' + s.id + '">' +
    '<button class="song-btn" type="button" aria-label="تشغيل ' + s.title + '"><span class="song-ico">▶</span></button>' +
    '<div class="song-main">' +
      '<div class="song-top"><b class="song-title">' + s.title + '</b><span class="song-right"><span class="song-label">' + s.label + '</span><span class="song-time">' + fmtTime(s.dur) + '</span></span></div>' +
      '<div class="song-bar" role="slider" tabindex="0" aria-label="شريط التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="song-fill"></span></div>' +
    '</div></li>';
}

function renderSongs() {
  const lists = { vo: 'voList', kids: 'songList', nasheed: 'nasheedList', own: 'ownList', music: 'musicList', jingle: 'jingleList' };
  Object.keys(lists).forEach((g) => {
    const el = document.getElementById(lists[g]);
    if (el) el.innerHTML = SONGS.filter((s) => s.group === g).map(songRow).join('');
  });
}

function songEls(id) {
  const row = document.querySelector('[data-song="' + id + '"]');
  if (!row) return null;
  return {
    row: row,
    ico: row.querySelector('.song-ico'),
    time: row.querySelector('.song-time'),
    fill: row.querySelector('.song-fill'),
    btn: row.querySelector('.song-btn'),
  };
}

function paintSong() {
  if (!curSong) return;
  const e = songEls(curSong.id);
  if (!e) return;
  const dur = (audioEl.duration && isFinite(audioEl.duration)) ? audioEl.duration : curSong.dur;
  const pct = dur ? Math.min(100, (audioEl.currentTime / dur) * 100) : 0;
  e.fill.style.width = pct + '%';
  e.time.textContent = fmtTime(audioEl.currentTime) + ' / ' + fmtTime(dur);
  const bar = e.row.querySelector('.song-bar');
  if (bar) bar.setAttribute('aria-valuenow', String(Math.round(pct)));
}

audioEl.addEventListener('timeupdate', paintSong);
audioEl.addEventListener('loadedmetadata', paintSong);
audioEl.addEventListener('play', function () {
  if (!curSong) return;
  const e = songEls(curSong.id);
  if (e) { e.row.classList.add('active'); e.ico.textContent = '❚❚'; e.btn.setAttribute('aria-label', 'إيقاف ' + curSong.title); }
});
audioEl.addEventListener('pause', function () {
  if (!curSong) return;
  const e = songEls(curSong.id);
  if (e) { e.ico.textContent = '▶'; e.btn.setAttribute('aria-label', 'تشغيل ' + curSong.title); }
});
audioEl.addEventListener('ended', function () {
  if (!curSong) return;
  const e = songEls(curSong.id);
  if (e) { e.row.classList.remove('active'); e.ico.textContent = '▶'; e.time.textContent = fmtTime(curSong.dur); e.fill.style.width = '0%'; }
});

function playSong(s) {
  if (curSong && curSong.id !== s.id) {
    const prev = songEls(curSong.id);
    if (prev) { prev.row.classList.remove('active'); prev.ico.textContent = '▶'; prev.fill.style.width = '0%'; }
  }
  curSong = s;
  audioEl.src = s.src;
  audioEl.load();
  const p = audioEl.play();
  if (p && p.catch) p.catch(function () {});
}

document.addEventListener('click', function (ev) {
  const row = ev.target.closest('[data-song]');
  if (!row) return;
  const s = SONGS.find(function (x) { return x.id === row.dataset.song; });
  if (!s) return;
  const bar = ev.target.closest('.song-bar');
  if (bar && curSong && curSong.id === s.id && isFinite(audioEl.duration)) {
    const r = bar.getBoundingClientRect();
    const rtl = getComputedStyle(bar).direction === 'rtl';
    const ratio = Math.min(1, Math.max(0, (rtl ? (r.right - ev.clientX) : (ev.clientX - r.left)) / r.width));
    audioEl.currentTime = ratio * audioEl.duration;
    paintSong();
    return;
  }
  if (curSong && curSong.id === s.id && !audioEl.paused) { audioEl.pause(); return; }
  if (curSong && curSong.id === s.id && audioEl.paused && audioEl.currentTime > 0) {
    const p = audioEl.play();
    if (p && p.catch) p.catch(function () {});
    return;
  }
  playSong(s);
});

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
  return `<article class="card reveal${hero2}" data-id="${w.id}" data-open="${w.id}" tabindex="0" role="button" aria-label="تشغيل ${w.title}">
    <div class="card-media${wide}">
      <img src="${w.poster}" alt="${w.title}" loading="lazy" decoding="async">
      <span class="card-play"><i>▶</i></span>
    </div>
    <div class="card-body">
      <h3>${w.title}</h3>
      <p>${w.desc.split('. ')[0].replace(/\.+$/,'')}.</p>
      <div class="card-meta">
        <span class="chip">${CATS[w.cat]}</span>
        <span class="meta-line">${w.dur}${w.role ? " · " + w.role : ""}</span>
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
  const keys = ['all', 'featured', 'ads', 'film', 'content', 'motion', 'explain', 'kids', 'story'];
  filtersEl.innerHTML = keys.map((k) => {
    const label = k === 'all' ? 'الكل' : CATS[k];
    const n = k === 'all' ? WORKS.length : k === 'featured' ? WORKS.filter((w) => w.featured).length : WORKS.filter((w) => w.cat === k).length;
    return `<button class="filter${k === activeCat ? ' active' : ''}" data-cat="${k}">${label} <b style="opacity:.55;font-weight:400">${arNum(n)}</b></button>`;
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

function setFallback(src) {
  const el = document.getElementById('videoFallback');
  if (!el) return;
  el.hidden = true;
  el.innerHTML = `لو الفيديو ما اشتغل، <a href="${src}" target="_blank" rel="noopener">افتحو من هنا</a>`;
  const v = modalPlayer.querySelector('video');
  if (v) v.addEventListener('error', function () { el.hidden = false; }, { once: true });
}

function openWork(id) {
  const w = byId(id);
  if (!w) return;
  lastFocus = document.activeElement;
  epIndex = 0;
  const src = w.episodes ? w.episodes[0].video : w.video;
  modalPlayer.innerHTML = `<video controls playsinline webkit-playsinline preload="auto" poster="${w.poster}" src="${src}"></video>`;
  setFallback(src);
  modalCat.textContent = CATS[w.cat];
  modalTitle.textContent = w.title;
  modalMeta.textContent = `${w.dur}${w.role ? ' · ' + w.role : ''}`;
  modalDesc.textContent = w.desc;
  if (w.episodes) {
    modalNav.innerHTML = w.episodes.map((e, i) =>
      `<button data-ep="${i}" class="${i === 0 ? 'active' : ''}" style="${i === 0 ? 'border-color:var(--gold);color:var(--gold)' : ''}">${e.title}</button>`).join('');
    modalNav.style.display = 'grid';
    modalNav.style.gridTemplateColumns = 'repeat(2,1fr)';
  } else {
    const list = currentList;
    const idx = list.findIndex((x) => x.id === id);
    const prev = list[idx - 1], next = list[idx + 1];
    modalNav.innerHTML = `${prev ? `<button data-open="${prev.id}">→ السابق</button>` : ''}${next ? `<button data-open="${next.id}">التالي ←</button>` : ''}`;
    modalNav.style.display = modalNav.innerHTML ? 'flex' : 'none';
    modalNav.style.gridTemplateColumns = '';
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const v = modalPlayer.querySelector('video');
  if (v) { try { v.load(); } catch (e) {} v.play().catch(() => {}); }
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

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
  if (!e.target || !e.target.closest) return;
  const t = e.target.closest('[data-open],[data-song]');
  if (!t) return;
  if (t.dataset.open) { e.preventDefault(); openWork(t.dataset.open); }
});

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-open]');
  if (open) { e.preventDefault(); openWork(open.dataset.open); return; }
  const ep = e.target.closest('[data-ep]');
  if (ep) {
    const w = WORKS.find((x) => x.episodes && modalTitle.textContent === x.title);
    if (!w) return;
    epIndex = +ep.dataset.ep;
    const v = modalPlayer.querySelector('video');
    v.src = w.episodes[epIndex].video;
    setFallback(w.episodes[epIndex].video);
    try { v.load(); } catch (e) {}
    v.play().catch(() => {});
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
renderSongs();
renderProjects();
observeReveals();
filtersEl.addEventListener('click', (e) => {
  const b = e.target.closest('.filter');
  if (!b) return;
  activeCat = b.dataset.cat;
  filtersEl.querySelectorAll('.filter').forEach((f) => f.classList.toggle('active', f === b));
  render();
});

// hero counter follows the real number of works
const wc = document.getElementById('workCount');
if (wc) wc.textContent = arNum(WORKS.length);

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
