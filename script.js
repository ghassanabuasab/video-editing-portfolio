// Used by any project below that has no `video` of its own.
const PLACEHOLDER_VIDEO = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0';

// Your portfolio. To add real work, edit these entries:
//   video:     YouTube embed (https://www.youtube.com/embed/VIDEO_ID)
//              or Vimeo embed (https://player.vimeo.com/video/VIDEO_ID)
//   file:      a video file in this repo, such as 'videos/clip.mp4' (used instead of `video`)
//   description: optional paragraph shown under the video when it plays (descriptionAr in Arabic)
//   thumbnail: path or URL of a still, such as 'images/spot-01.jpg' (replaces `art`)
//   art:       placeholder artwork, 1 to 6
// A new category also needs a matching tab button in index.html.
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
  ],
};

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
    tabsLabel: 'Filter work by category',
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
    tabsLabel: 'تصفية الأعمال حسب النوع',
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
  const activeTab = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
  if (activeTab) selectCategory(activeTab);
}

const tabs = [...document.querySelectorAll('.tab')];
const panel = document.getElementById('gallery-panel');
const grid = document.getElementById('gallery-grid');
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

function selectCategory(tab) {
  const category = tab.dataset.category;

  tabs.forEach((other) => {
    const isActive = other === tab;
    other.setAttribute('aria-selected', String(isActive));
    other.tabIndex = isActive ? 0 : -1;
  });

  panel.setAttribute('aria-labelledby', tab.id);
  grid.dataset.category = category;
  grid.replaceChildren(...PROJECTS[category].map((project, index) => createCard(project, category, index)));
}

function moveTabFocus(event) {
  const lastIndex = tabs.length - 1;
  const currentIndex = tabs.indexOf(event.currentTarget);
  const targets = {
    ArrowRight: currentIndex === lastIndex ? 0 : currentIndex + 1,
    ArrowLeft: currentIndex === 0 ? lastIndex : currentIndex - 1,
    Home: 0,
    End: lastIndex,
  };

  if (!(event.key in targets)) return;
  event.preventDefault();
  const nextTab = tabs[targets[event.key]];
  selectCategory(nextTab);
  nextTab.focus();
}

function createEmbed(project) {
  if (project.file) {
    const video = document.createElement('video');
    video.src = project.file;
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

tabs.forEach((tab) => {
  tab.addEventListener('click', () => selectCategory(tab));
  tab.addEventListener('keydown', moveTabFocus);
});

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

selectCategory(document.getElementById('tab-vertical'));
if (currentLang === 'ar') setLanguage('ar');
updatePlayhead();
revealTracks();
