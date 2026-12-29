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
  story: 'أغاني وقصص',
  vo: 'تعليق صوتي',
  vsong: 'أغنية بصوت AI',
};

const WORKS = [
  {
    id: 'tawoos-soap', title: 'صابونة الطاووس', cat: 'ads', dur: '٢٤ ث', wide: true,
    featured: true, role: 'تصوير وتنفيذ',
    desc: 'إعلان صابون غسيل، تصوير حقيقي في حوش بيت سوداني، والكلام على الشاشة بيشرح ميزات المنتج.',
    video: V('tawoos-soap'), poster: P('tawoos-soap'),
  },
  {
    id: 'workshop', title: 'جولة تصنيع — ورشة أثاث ومفروشات', cat: 'content', dur: '٤٩ ث',
    featured: true, role: 'تصوير ومونتاج',
    desc: 'لقطات واقعية من جوّه الورشة: أقمشة، خياطة، ستائر، وأثاث جاهز. محتوى «ورا الكواليس» لصفحة عميل، بيبني ثقة.',
    video: V('workshop'), poster: P('workshop'),
  },
  {
    id: 'ghazil-shea', title: 'إعلان زبدة الشيا — غزيل', cat: 'ads', dur: '٤١ ث',
    role: 'إنتاج وتنفيذ', featured: true,
    desc: 'إعلان منتج طبيعي: أم وبنتها في البيت، شجرة الشيا في السافانا، وبعدها عرض المنتجات. هوك عاطفي قبل ما يظهر المنتج، وتعليق صوتي نسائي.',
    video: V('ghazil-shea'), poster: P('ghazil-shea'),
  },
  {
    id: 'ghazil-products', title: 'غزيل — سبوت المنتجات', cat: 'ads', dur: '٣٩ ث',
    featured: true, role: 'إنتاج وتنفيذ',
    desc: 'سبوت منتج نضيف لخط الليمون والفراولة: إضاءة ناعمة وكادرات ثابتة، من غير لقطات حقيقية.',
    video: V('ghazil-products'), poster: P('ghazil-products'),
  },
  {
    id: 'arabi-bank', title: 'عربي واضح — تحديث البيانات في موقع البنك', cat: 'explain', dur: '٣:٤٧',
    featured: true, role: 'فكرة وتنفيذ',
    desc: 'دليل مصوّر خطوة بخطوة لتحديث بياناتك البنكية أونلاين: تسجيل دخول، ملء النموذج، رسالة تأكيد، كلو جوّه موبايل مرسوم.',
    video: V('arabi-bank'), poster: P('arabi-bank'),
  },
  {
    id: 'arabi-receipt', title: 'عربي واضح — إيصال تحويل مزيف', cat: 'explain', dur: '١:١٦',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'قصة قصيرة عن صاحب بقالة بيستلم إيصال تحويل مزيف وبتصرف على أساسه. المشكلة بتتقدّم في شكل سيناريو، ما بتحذير مباشر، وده البوصل الفكرة.',
    video: V('arabi-receipt'), poster: P('arabi-receipt'),
  },
  {
    id: 'arabi-id', title: 'عربي واضح — احتيال الرقم القومي', cat: 'explain', dur: '٣٣ ث',
    role: 'فكرة وتنفيذ',
    desc: 'تحذير من رسالة احتيال بتطلب بياناتك بمناسبة «رقم قومي جديد». مشكلة، دليل، تحذير، في نص دقيقة.',
    video: V('arabi-id'), poster: P('arabi-id'),
  },
  {
    id: 'marah-colors', title: 'شلة مرح — مغامرة الألوان', cat: 'kids', dur: '٢:٠٦',
    role: 'فكرة وإنتاج', wide: true, featured: true,
    desc: 'أغنية أطفال كاملة: قوس قزح، تفاحة، بالونات، ملعب، وشاطئ. شخصيات ثلاثية الأبعاد ثابتة وأغنية فيها درس عن الألوان.',
    video: V('marah-colors'), poster: P('marah-colors'),
  },
  {
    id: 'marah-letter', title: 'شلة مرح — حرف الباء', cat: 'kids', dur: '٢:٢١',
    role: 'فكرة وإنتاج', wide: true,
    desc: 'أغنية تعليمية لحرف الباء: شخصيات ثابتة، باب، بطة، وبالون، والحرف بيطلع على ستاند منوّر مع كل مقطع.',
    video: V('marah-letter'), poster: P('marah-letter'),
  },
  {
    id: 'sd-launch', title: 'فيلم افتتاح — ٧ ديسمبر', cat: 'content', dur: '١:٠١',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'فيلم إطلاق بيبدأ بسؤال «ماذا لو…»، وبعدها الفريق نفسه في الشغل، وينتهي بكارت البراند. موشن جرافيك مع لقطات حقيقية في دقيقة واحدة.',
    video: V('sd-launch'), poster: P('sd-launch'),
  },
  {
    id: 'sd-week', title: 'تنفيذ خطة محتوى أسبوع كاملة', cat: 'content', dur: '٧ فيديوهات',
    role: 'فكرة وتنفيذ', featured: true,
    desc: 'أسبوع محتوى كامل: سبع أفكار متسلسلة بنفس الهوية البصرية، من التشخيص للاختيار للشرح للتحويل. البتشوفو ما فيديو واحد، ده نظام إنتاج أسبوع كامل.',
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
    desc: 'ريل تعليمي عن أول ٣ ثواني في الإعلان: لازم تكون فيها مشكلة أو نتيجة أو حاجة غريبة. بصوت معاذ وبالسوداني.',
    video: V('vizora-reel'), poster: P('vizora-reel'),
  },
  {
    id: 'vizora-brand', title: 'إعلان براند فيزورا', cat: 'ads', dur: '٤٠ ث',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان عن توليد الفيديو بالذكاء الاصطناعي: «في فيزورا، نحوّل الخيال إلى واقع». فصحى، وأسلوب بصري غامق وسينمائي.',
    video: V('vizora-brand'), poster: P('vizora-brand'),
  },
  {
    id: 'mstravel', title: 'إعلان MS Travel & Tourism', cat: 'ads', dur: '١:٢٢',
    role: 'إنتاج وتنفيذ',
    desc: 'إعلان سفر على أغنية العميل: من الحلم للرحلة لحدي الوصول، بهوية الشعار الكحلي والذهبي. مونتاج متزامن مع كلمات الأغنية سطر بسطر.',
    video: V('mstravel'), poster: P('mstravel'),
  },
  {
    id: 'chatgpt-canva', title: 'ربط ChatGPT بـ Canva للتصميم', cat: 'explain', dur: '١:١٠',
    role: 'إعداد وتنفيذ',
    desc: 'درس عملي: كيف تربط الأداتين، فايدة الربط شنو، وديمو لتصميم إعلان عطر من الفكرة للتصميم على الشاشة.',
    video: V('chatgpt-canva'), poster: P('chatgpt-canva'),
  },
  {
    id: 'sd-mistakes', title: '٣ أخطاء بتضر صفحتك', cat: 'content', dur: '٢٥ ث',
    role: 'فكرة وتنفيذ',
    desc: 'أقصر فيديو في السلسلة: تلات أخطاء شائعة، ودعوة مباشرة بكلمة مفتاحية. مصمم للوصول السريع.',
    video: V('sd-mistakes'), poster: P('sd-mistakes'),
  },
  {
    id: 'samha-qaalu', title: 'السمحة قالو', cat: 'story', dur: '٤:٤٩',
    role: 'سيناريو ومشاهد',
    desc: 'معاذ جاب القصة الحقيقية للأغنية وحوّلها لسيناريو ومشاهد متزامنة مع الأغنية. الأغنية «السمحة قالو» للراحل مصطفى سيد أحمد.',
    video: V('samha-qaalu'), poster: P('samha-qaalu'),
  },
  {
    id: 'film-ya-waladi', title: 'يا ولدي… لما تكبر', cat: 'story', dur: '٥:٣٣',
    role: 'فكرة وسيناريو وتعليق صوتي', wide: true, featured: true,
    desc: 'فيلم شخصي عن جيل كامل: طفولة أوائل الألفينات، سنوات الحرب، وبعدها الأبوة. مونولوج واحد بصوت واحد، وخمس دقايق ونص من السرد المتصل.',
    video: V('film-ya-waladi'), poster: P('film-ya-waladi'),
  },
];

const PROJECTS = [
  {
    title: 'فيزورا — إنتاج فيديو بالذكاء الاصطناعي', tag: 'مشروعي',
    desc: 'صفحة بتقدّم إعلانات فيديو للبراندات الصغيرة: ريلز تعليمية بتشرح منطق الإعلان، وإعلان براند بيوضّح القدرة نفسها.',
    items: ['vizora-reel', 'vizora-brand'],
  },
  {
    title: 'عربي واضح — توعية تقنية', tag: 'مشروعي',
    desc: 'صفحة توعية بتشرح للمستخدم السوداني حاجات بتواجهو في تلفونو والنت بتاعو وقروشو، بلغة بسيطة وسيناريو.',
    items: ['arabi-receipt', 'arabi-id', 'arabi-bank'],
  },
  {
    title: 'شلة مرح — أغاني وأطفال', tag: 'مشروعي',
    desc: 'سلسلة رسوم ثلاثية الأبعاد وأغاني تعليمية للأطفال: حروف وألوان، بشخصيات ثابتة وأغاني أصلية.',
    items: ['marah-colors', 'marah-letter'],
  },
];

const VOICE = [
  { id: 'v-ya-waladi', title: 'مونولوج «يا ولدي»', cat: 'vo', dur: '٠:٤٠',
    desc: 'مقطع من مونولوج فيلم «يا ولدي»: «زمان كان أجمل…».',
    video: 'assets/voice/v-ya-waladi.mp4', poster: 'assets/voiceposter/v-ya-waladi.jpg' },
  { id: 'v-reel3s', title: 'أول ٣ ثواني', cat: 'vo', dur: '٠:٣٠',
    desc: 'شرح سوداني لأول ٣ ثواني في الإعلان: مشكلة، نتيجة، أو حاجة غريبة.',
    video: 'assets/voice/v-reel3s.mp4', poster: 'assets/voiceposter/v-reel3s.jpg' },
  { id: 'v-arabi-bank', title: 'عربي واضح — البنك', cat: 'vo', dur: '٠:٤٥',
    desc: 'مقطع من شرح تحديث البيانات البنكية خطوة بخطوة.',
    video: 'assets/voice/v-arabi-bank.mp4', poster: 'assets/voiceposter/v-arabi-bank.jpg' },
  { id: 'v-arabi-receipt', title: 'عربي واضح — الإيصال', cat: 'vo', dur: '٠:٤٢',
    desc: 'مقطع من شرح الإيصال المزيف والفرق بينو وبين الأصلي.',
    video: 'assets/voice/v-arabi-receipt.mp4', poster: 'assets/voiceposter/v-arabi-receipt.jpg' },
  { id: 'v-tawoos', title: 'صابونة الطاووس', cat: 'vo', dur: '٠:٢٤',
    desc: 'تعليق سوداني على مشاهد الغسيل، والكلام على الشاشة بيكمل الفكرة.',
    video: 'assets/voice/v-tawoos.mp4', poster: 'assets/voiceposter/v-tawoos.jpg' },
  { id: 'v-ghazil', title: 'غزيل — زبدة الشيا', cat: 'vo', dur: '٠:٤١',
    desc: 'تعليق صوتي نسائي على مشاهد الأم والبنت وشجرة الشيا.',
    video: 'assets/voice/v-ghazil.mp4', poster: 'assets/voiceposter/v-ghazil.jpg' },
  { id: 'v-colors', title: 'مغامرة الألوان', cat: 'vsong', dur: '٠:٤٥',
    desc: 'مقطع من أغنية الألوان: أحمر، أصفر، أزرق، أخضر.',
    video: 'assets/voice/v-colors.mp4', poster: 'assets/voiceposter/v-colors.jpg' },
  { id: 'v-letter', title: 'حرف الباء', cat: 'vsong', dur: '٠:٤٥',
    desc: 'مقطع من أغنية حرف الباء: باب، بالون، بطة.',
    video: 'assets/voice/v-letter.mp4', poster: 'assets/voiceposter/v-letter.jpg' },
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
  { id: 'o-isra',    group: 'other', label: 'أغنية', title: 'إسراء', dur: 152, src: 'assets/audio/o-isra.m4a' },
  { id: 'm-noha',    group: 'music', label: 'موسيقى بالـAI', title: 'موسيقى نهى', dur: 133, src: 'assets/audio/m-noha.m4a' },
  { id: 'j-garnier', group: 'jingle', label: 'جنجل إعلاني', title: 'جنجل إعلان — غارنييه', dur: 45, src: 'assets/audio/j-garnier.m4a' },
  { id: 'j-barakat', group: 'jingle', label: 'أغنية إعلانية', title: 'بركات قاسم', dur: 154, src: 'assets/audio/j-barakat.m4a' },
  { id: 'j-nile',    group: 'jingle', label: 'جنجل موسيقي', title: 'مطعم النيل', dur: 60, src: 'assets/audio/j-nile.m4a' },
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
      '<div class="song-bar" role="slider" tabindex="0" aria-label="شريط التقدم"><span class="song-fill"></span></div>' +
    '</div></li>';
}

function renderSongs() {
  const lists = { vo: 'voList', kids: 'songList', nasheed: 'nasheedList', own: 'ownList', other: 'otherList', music: 'musicList', jingle: 'jingleList' };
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
    const ratio = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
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
const byId = (id) => WORKS.find((w) => w.id === id) || VOICE.find((v) => v.id === id);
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
      <p>${w.desc.split('. ')[0]}.</p>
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
  const keys = ['all', 'featured', 'ads', 'content', 'motion', 'explain', 'kids', 'story'];
  filtersEl.innerHTML = keys.map((k) => {
    const label = k === 'all' ? 'الكل' : CATS[k];
    const n = k === 'all' ? WORKS.length : k === 'featured' ? WORKS.filter((w) => w.featured).length : WORKS.filter((w) => w.cat === k).length;
    return `<button class="filter${k === activeCat ? ' active' : ''}" data-cat="${k}">${label} <b style="opacity:.55;font-weight:400">${n}</b></button>`;
  }).join('');
}

function renderVoice() {
  const el = document.getElementById('voiceGrid');
  if (el) { el.innerHTML = VOICE.map(cardHTML).join(''); observeReveals(); }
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
  if (el) el.innerHTML = `لو الفيديو ما اشتغل، <a href="${src}" target="_blank" rel="noopener">افتحو من هنا</a>`;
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
    const list = VOICE.includes(w) ? VOICE : currentList;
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
renderVoice();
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
