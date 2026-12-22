// Used by any project below that has no `video` of its own.
const PLACEHOLDER_VIDEO = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0';

// Your portfolio. To add real work, edit these entries:
//   video:     YouTube embed (https://www.youtube.com/embed/VIDEO_ID)
//              or Vimeo embed (https://player.vimeo.com/video/VIDEO_ID)
//   file:      a video file in this repo, such as 'videos/clip.mp4' (used instead of `video`)
//   file4k:    optional 4K version of `file`, only loaded on 4K-capable screens
//   description: optional paragraph shown under the video when it plays (descriptionAr in Arabic)
//   thumbnail: path or URL of a still, such as 'images/spot-01.jpg' (replaces `art`)
//   art:       placeholder artwork, 1 to 6
// A new category also needs a matching heading and gallery-grid in index.html.
const PROJECTS = {
  vertical: [
    {
      title: 'Restaurant Review',
      format: 'Food reel · host on camera with food B-roll',
      titleAr: 'مراجعة مطعم',
      formatAr: 'ريل طعام · مقدّم أمام الكاميرا مع لقطات للأكل',
      duration: '0:37',
      video: 'https://www.youtube-nocookie.com/embed/ya8OjAhfYRU?rel=0',
      thumbnail: 'https://i.ytimg.com/vi/ya8OjAhfYRU/oar2.jpg',
    },
    {
      title: 'Dessert Shop Promo',
      format: 'Brand reel · Arabic sweets, kitchen to plate',
      titleAr: 'إعلان محل حلويات',
      formatAr: 'ريل لعلامة تجارية · حلويات عربية من المطبخ إلى الصحن',
      duration: '0:14',
      video: 'https://www.youtube-nocookie.com/embed/FN65_Uy7Yec?rel=0',
      thumbnail: 'https://i.ytimg.com/vi/FN65_Uy7Yec/oar2.jpg',
    },
    {
      title: 'Stay & Play Promo',
      format: 'Venue reel · entertainment spot',
      titleAr: 'إعلان Stay & Play',
      formatAr: 'ريل لمكان ترفيهي',
      duration: '0:20',
      video: 'https://www.youtube-nocookie.com/embed/PruQpjVu2ac?rel=0',
      thumbnail: 'https://i.ytimg.com/vi/PruQpjVu2ac/oar2.jpg',
    },
    {
      title: 'Inside the Kitchen',
      format: 'Behind the scenes · from fresh milk to packed trays',
      titleAr: 'من داخل المطبخ',
      formatAr: 'كواليس · من الحليب الطازج إلى الصواني الجاهزة',
      duration: '0:37',
      video: 'https://www.youtube-nocookie.com/embed/KJC5RUXO8DM?rel=0',
      thumbnail: 'https://i.ytimg.com/vi/KJC5RUXO8DM/oar2.jpg',
    },
  ],
  landscape: [
    {
      title: 'Orthodontic Treatment',
      format: '3D animation · before and after, braces to final smile',
      titleAr: 'علاج تقويم الأسنان',
      formatAr: 'أنيميشن ثلاثي الأبعاد · قبل وبعد، من التقويم إلى الابتسامة النهائية',
      description:
        'A 3D animation for an orthodontic clinic. It opens on crowded, rotated teeth, shows the braces moving them into line, and lands on the final aligned smile. Modelling, animation, lighting, titles and edit by me.',
      descriptionAr:
        'أنيميشن ثلاثي الأبعاد لعيادة تقويم أسنان. يبدأ بأسنان متزاحمة وملتوية، ثم يُظهر التقويم وهو يعيدها إلى مكانها، وينتهي بابتسامة مستقيمة. النمذجة والتحريك والإضاءة والعناوين والمونتاج من عملي.',
      duration: '0:16',
      file: 'videos/orthodontic-3d.mp4',
      thumbnail: 'images/orthodontic-3d.jpg',
    },
    {
      title: 'The Coffee Ritual',
      format: 'Cinematic montage · 4K, bean to espresso',
      titleAr: 'طقوس القهوة',
      formatAr: 'مونتاج سينمائي · 4K، من حبة البن إلى الإسبريسو',
      description:
        'A 4K cinematic montage that follows coffee from freshly roasted beans through pour-over, moka pot and espresso machine to the final cup. Edited to the music, with a warm, moody colour grade and macro detail shots. Filmed, edited and colour graded by me.',
      descriptionAr:
        'مونتاج سينمائي بدقة 4K يتتبّع القهوة من حبوب البن المحمّصة، مرورًا بالتقطير والموكا وآلة الإسبريسو، حتى الفنجان الأخير. مونتاج على إيقاع الموسيقى مع تدريج ألوان دافئ ولقطات قريبة للتفاصيل. التصوير والمونتاج وتدريج الألوان من عملي.',
      duration: '2:39',
      file: 'videos/coffee-1080.mp4',
      file4k: 'videos/coffee-4k.mp4',
      thumbnail: 'images/coffee-4k.jpg',
    },
    {
      title: 'One Decision Changes Everything',
      format: 'Short film · camera and lead role',
      titleAr: 'قرار واحد يغيّر كل شيء',
      formatAr: 'فيلم قصير · التصوير والدور الرئيسي',
      description:
        'A short film about a young creator at a crossroads: late nights at the edit desk, a message on his phone, and the choice that changes where his life goes next. Directed by Dr. Anas Alnajar. Filmed by me, and I play the lead role.',
      descriptionAr:
        'فيلم قصير عن صانع محتوى شاب أمام مفترق طرق: سهر طويل أمام طاولة المونتاج، ورسالة على هاتفه، وقرار يغيّر مسار حياته. إخراج د. أنس النجار. التصوير من عملي، وأؤدي فيه الدور الرئيسي.',
      duration: '3:50',
      file: 'videos/one-decision-1080.mp4',
      thumbnail: 'images/one-decision.jpg',
    },
  ],
};

// Screens big enough to show the difference get the 4K file; everyone else
// gets the lighter 1080p file, which starts faster and plays more smoothly.
const WANTS_4K = Math.max(screen.width, screen.height) * (window.devicePixelRatio || 1) >= 3200
  && !(navigator.connection && navigator.connection.saveData);

// Page text in both languages. Each key matches a data-i18n (text) or
// data-i18n-aria (aria-label) attribute in index.html.
const TEXT = {
  en: {
    pageTitle: 'Ghassan Abuasab | Video Editor',
    skip: 'Skip to content',
    brand: 'Ghassan Abuasab',
    navLabel: 'Primary',
    navWork: 'Work',
    navAbout: 'About',
    navContact: 'Contact',
    role: 'Video editor',
    firstName: 'Ghassan',
    lastName: 'Abuasab',
    tagline: 'Every frame earns its place.',
    viewWork: 'View work',
    getInTouch: 'Get in touch',
    showreel: 'Showreel',
    showreelLabel: 'Showreel, 2 minutes 5 seconds',
    seq1: 'Seq 01',
    workTitle: 'Selected work',
    tabVertical: 'Vertical/Short-Form',
    tabLandscape: 'Landscape/3D',
    seq2: 'Seq 02',
    aboutTitle: 'About',
    aboutLead: "I find the rhythm in the footage, then cut until nothing is left that the story doesn't need.",
    aboutBody: "I'm Ghassan Abuasab, a video editor. Watch the showreel and short-form work on this page, then get in touch about your next project.",
    stackTitle: 'Tech stack',
    noteEditorial: 'Editorial',
    noteMotion: 'Motion and compositing',
    noteColor: 'Color grading',
    notePhotoshop: 'Thumbnails and photo editing',
    noteIllustrator: 'Logos, icons and vector graphics',
    endCard: 'End card',
    contactTitle: "Got footage? Let's cut.",
    availability: 'Open to full-time video editor roles · Anywhere',
    copyright: '© Ghassan Abuasab',
    backToTop: 'Back to top',
    close: 'Close',
    play: 'Play',
  },
  ar: {
    pageTitle: 'غسان أبوعصب | مونتير فيديو',
    skip: 'انتقل إلى المحتوى',
    brand: 'غسان أبوعصب',
    navLabel: 'القائمة الرئيسية',
    navWork: 'الأعمال',
    navAbout: 'نبذة',
    navContact: 'تواصل',
    role: 'مونتير فيديو',
    firstName: 'غسان',
    lastName: 'أبوعصب',
    tagline: 'كل لقطة تستحق مكانها.',
    viewWork: 'شاهد الأعمال',
    getInTouch: 'تواصل معي',
    showreel: 'الشوريل',
    showreelLabel: 'الشوريل، دقيقتان و5 ثوانٍ',
    seq1: 'مشهد 01',
    workTitle: 'أعمال مختارة',
    tabVertical: 'فيديوهات قصيرة',
    tabLandscape: 'أفقي/ثلاثي الأبعاد',
    seq2: 'مشهد 02',
    aboutTitle: 'نبذة عني',
    aboutLead: 'أبحث عن إيقاع اللقطات، ثم أقصّ حتى لا يبقى إلا ما تحتاجه القصة.',
    aboutBody: 'أنا غسان أبوعصب، مونتير فيديو. شاهد الشوريل والفيديوهات القصيرة في هذه الصفحة، ثم تواصل معي بخصوص مشروعك القادم.',
    stackTitle: 'الأدوات',
    noteEditorial: 'المونتاج',
    noteMotion: 'موشن جرافيك ودمج',
    noteColor: 'تصحيح الألوان',
    notePhotoshop: 'الصور المصغّرة وتعديل الصور',
    noteIllustrator: 'الشعارات والأيقونات والرسومات',
    endCard: 'شارة النهاية',
    contactTitle: 'عندك لقطات؟ خلّينا نبدأ.',
    availability: 'متاح لوظائف مونتير فيديو بدوام كامل · في أي مكان',
    copyright: '© غسان أبوعصب',
    backToTop: 'العودة للأعلى',
    close: 'إغلاق',
    play: 'تشغيل',
  },
};

const langToggle = document.getElementById('lang-toggle');
let currentLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

// The project's title or format in the current language.
function localized(project, field) {
  return (currentLang === 'ar' && project[`${field}Ar`]) || project[field];
}

function setLanguage(lang) {
  currentLang = lang;
  const text = TEXT[lang];
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = text.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', text[element.dataset.i18nAria]);
  });
  // The button offers the other language, written in that language.
  const isArabic = lang === 'ar';
  langToggle.textContent = isArabic ? 'EN' : 'عربي';
  langToggle.lang = isArabic ? 'en' : 'ar';
  langToggle.setAttribute('aria-label', isArabic ? 'Read the site in English' : 'اقرأ الموقع بالعربية');

  try { localStorage.setItem('lang', lang); } catch (error) { /* private mode */ }
  renderGalleries();
}

const grids = [...document.querySelectorAll('.gallery-grid[data-category]')];
const player = document.getElementById('player');
const playerTitle = document.getElementById('player-title');
const playerFrame = document.getElementById('player-frame');
const playerDescription = document.getElementById('player-description');
const playerClose = document.getElementById('player-close');
const scrollProgress = document.getElementById('scroll-progress');
const tracks = document.getElementById('tracks');

function createSpan(className, text) {
  const span = document.createElement('span');
  span.className = className;
  if (text) span.textContent = text;
  return span;
}

function createCard(project, category, index) {
  const item = document.createElement('li');
  item.className = 'gallery-item';
  item.style.setProperty('--index', index);

  const card = document.createElement('button');
  card.className = 'card';
  card.type = 'button';
  const title = localized(project, 'title');
  const format = localized(project, 'format');
  card.setAttribute('aria-label', `${TEXT[currentLang].play} ${title}, ${format}, ${project.duration}`);
  card.addEventListener('click', () => openPlayer(project, category));

  const thumb = createSpan('thumb');
  if (project.thumbnail) {
    const image = document.createElement('img');
    image.className = 'thumb-art';
    image.src = project.thumbnail;
    image.alt = '';
    image.loading = 'lazy';
    thumb.append(image);
  } else {
    thumb.append(createSpan(`thumb-art art-${project.art}`));
  }
  thumb.append(createSpan('thumb-play'), createSpan('thumb-duration', project.duration));

  card.append(thumb, createSpan('card-title', title), createSpan('card-format', format));
  item.append(card);
  return item;
}

// Every category is shown at once, each in its own grid.
function renderGalleries() {
  grids.forEach((grid) => {
    const category = grid.dataset.category;
    grid.replaceChildren(...PROJECTS[category].map((project, index) => createCard(project, category, index)));
  });
}

function createEmbed(project) {
  if (project.file) {
    const video = document.createElement('video');
    video.src = WANTS_4K && project.file4k ? project.file4k : project.file;
    video.preload = 'auto';
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    if (project.thumbnail) video.poster = project.thumbnail;
    return video;
  }

  const url = new URL(project.video || PLACEHOLDER_VIDEO);
  url.searchParams.set('autoplay', '1');

  const iframe = document.createElement('iframe');
  iframe.src = url.href;
  iframe.title = localized(project, 'title');
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  return iframe;
}

function openPlayer(project, category) {
  const description = localized(project, 'description');
  playerTitle.textContent = localized(project, 'title');
  playerDescription.textContent = description || '';
  playerDescription.hidden = !description;
  player.dataset.category = category;
  playerFrame.replaceChildren(createEmbed(project));
  player.showModal();
}

// Scrolling fills the progress bar under the header.
function updatePlayhead() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
}

function revealTracks() {
  tracks.classList.add('will-reveal');
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    tracks.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.3 });
  observer.observe(tracks);
}

playerClose.addEventListener('click', () => player.close());
player.addEventListener('click', (event) => {
  if (event.target === player) player.close();
});
// Removing the iframe stops playback when the dialog closes.
player.addEventListener('close', () => playerFrame.replaceChildren());

let playheadQueued = false;
window.addEventListener('scroll', () => {
  if (playheadQueued) return;
  playheadQueued = true;
  requestAnimationFrame(() => {
    updatePlayhead();
    playheadQueued = false;
  });
}, { passive: true });
window.addEventListener('resize', updatePlayhead);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.getElementById('showreel').play();
}

langToggle.addEventListener('click', () => setLanguage(currentLang === 'ar' ? 'en' : 'ar'));

renderGalleries();
if (currentLang === 'ar') setLanguage('ar');
updatePlayhead();
revealTracks();
