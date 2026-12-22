here/* =========================================
   COSMOS — Main JavaScript
========================================= */

"use strict";

/* ---------- LANGUAGE SETTINGS ---------- */

const translations = {
  en: {
    navHome: "Home",
    navArticles: "Research",
    navCommunity: "Community",
    navAbout: "About",
    explore: "Explore",
    heroLabel: "A scientific journey through the universe",
    heroTitle: "Discover the Universe Beyond Imagination.",
    heroDescription: "Explore the origins, structure and mysteries of the cosmos through scientific research.",
    startExploring: "Start Exploring",
    learnMore: "Learn More",
    searchPlaceholder: "Search scientific articles...",
    search: "Search",
    researchEyebrow: "KNOWLEDGE LIBRARY",
    researchTitle: "Scientific Research",
    researchDescription: "Explore the science behind the universe.",
    allResearch: "All research",
    loading: "Loading research...",
    backToResearch: "← Back to research",
    askAboutArticle: "Have a question about this research?",
    askAboutDescription: "Ask the scientific assistant about this article.",
    askAssistant: "Ask the assistant",
    assistantEyebrow: "SCIENTIFIC AI",
    assistantTitle: "Explore Your Questions",
    assistantDescription: "Ask questions about the published research.",
    assistantNotConnected: "Assistant connection not configured",
    assistantName: "COSMOS AI",
    assistantWelcome: "Welcome! Ask a question about this encyclopedia.",
    assistantPlaceholder: "Ask a scientific question...",
    assistantDisclaimer: "AI answers require a real server connection.",
    communityEyebrow: "SCIENTIFIC COMMUNITY",
    communityTitle: "Share Your Thoughts",
    communityDescription: "Discuss scientific topics and share your ideas.",
    writeComment: "Write a comment",
    yourName: "Display name",
    namePlaceholder: "Your name",
    selectArticle: "Research topic",
    chooseArticle: "Choose a topic",
    yourComment: "Your comment",
    commentPlaceholder: "Write your thoughts...",
    sendComment: "Submit comment",
    recentComments: "Recent comments",
    noComments: "No comments have been published yet.",
    aboutEyebrow: "ABOUT THIS ENCYCLOPEDIA",
    aboutTitle: "Understanding the Universe Through Science",
    aboutDescription: "COSMOS is an educational knowledge platform focused on cosmology and astronomy.",
    valueAccuracy: "Scientific accuracy",
    valueLearning: "Accessible learning",
    valueDiscovery: "Continuous discovery",
    footerDescription: "A journey through space, science and discovery.",
    rights: "All rights reserved.",
    footerDisclaimer: "Educational scientific content.",
    factAge: "Approximate age of the universe",
    factPlanets: "In our solar system",
    factQuestions: "Waiting to be explored",
    noResults: "we couldn't found project",
    searchResults: "Search results",
    articlePending: "The complete research text and its scientific references will be published in this section.",
    connectionPending: "This feature will be activated after connecting the secure server.",
    commentPending: "Public comments are not connected yet. Please try again after server setup.",
    assistantPending: "The AI assistant is not connected yet. It will be activated after server setup."
  },

  fa: {
    navHome: "خانه",
    navArticles: "پژوهش‌ها",
    navCommunity: "انجمن",
    navAbout: "درباره ما",
    explore: "کاوش",
    heroLabel: "سفری علمی در جهان هستی",
    heroTitle: "جهان را فراتر از تصور کشف کنید.",
    heroDescription: "با پژوهش‌های علمی، خاستگاه، ساختار و رازهای کیهان را بررسی کنید.",
    startExploring: "شروع کاوش",
    learnMore: "بیشتر بدانید",
    searchPlaceholder: "جست‌وجوی مقالات علمی...",
    search: "جست‌وجو",
    researchEyebrow: "کتابخانه دانش",
    researchTitle: "پژوهش‌های علمی",
    researchDescription: "علم پشت جهان هستی را کشف کنید.",
    allResearch: "تمام پژوهش‌ها",
    loading: "در حال بارگذاری...",
    backToResearch: "بازگشت به پژوهش‌ها ←",
    askAboutArticle: "درباره این پژوهش سؤالی دارید؟",
    askAboutDescription: "درباره این مقاله از دستیار علمی بپرسید.",
    askAssistant: "پرسش از دستیار",
    assistantEyebrow: "هوش مصنوعی علمی",
    assistantTitle: "پرسش‌های خود را بررسی کنید",
    assistantDescription: "درباره پژوهش‌های منتشرشده سؤال بپرسید.",
    assistantNotConnected: "دستیار هنوز متصل نشده است",
    assistantName: "هوش مصنوعی کاسموس",
    assistantWelcome: "خوش آمدید! درباره این دانشنامه سؤال بپرسید.",
    assistantPlaceholder: "یک پرسش علمی بنویسید...",
    assistantDisclaimer: "پاسخ‌گویی هوش مصنوعی به اتصال سرور نیاز دارد.",
    communityEyebrow: "جامعه علمی",
    communityTitle: "دیدگاه خود را به اشتراک بگذارید",
    communityDescription: "درباره موضوعات علمی گفت‌وگو کنید.",
    writeComment: "نوشتن دیدگاه",
    yourName: "نام نمایشی",
    namePlaceholder: "نام شما",
    selectArticle: "موضوع پژوهش",
    chooseArticle: "انتخاب موضوع",
    yourComment: "دیدگاه شما",
    commentPlaceholder: "دیدگاه خود را بنویسید...",
    sendComment: "ارسال دیدگاه",
    recentComments: "دیدگاه‌های اخیر",
    noComments: "هنوز دیدگاهی منتشر نشده است.",
    aboutEyebrow: "درباره دانشنامه",
    aboutTitle: "شناخت جهان هستی با علم",
    aboutDescription: "کاسموس یک پایگاه آموزشی درباره کیهان‌شناسی و اخترشناسی است.",
    valueAccuracy: "دقت علمی",
    valueLearning: "یادگیری آسان",
    valueDiscovery: "کشف پیوسته",
    footerDescription: "سفری در فضا، علم و اکتشاف.",
    rights: "تمام حقوق محفوظ است.",
    footerDisclaimer: "محتوای علمی آموزشی.",
    factAge: "سن تقریبی کیهان",
    factPlanets: "در منظومه شمسی",
    factQuestions: "در انتظار کشف",
    noResults: "we couldn't found project",
    searchResults: "نتایج جست‌وجو",
    articlePending: "متن کامل پژوهش و منابع علمی آن در مرحله آماده‌سازی است.",
    connectionPending: "این قابلیت پس از اتصال سرور امن فعال خواهد شد.",
    commentPending: "نظرات عمومی هنوز متصل نشده‌اند.",
    assistantPending: "دستیار هوش مصنوعی هنوز به سرور متصل نشده است."
  },

  ar: {
    navHome: "الرئيسية",
    navArticles: "الأبحاث",
    navCommunity: "المجتمع",
    navAbout: "حول الموقع",
    explore: "استكشف",
    heroLabel: "رحلة علمية عبر الكون",
    heroTitle: "اكتشف الكون وراء الخيال.",
    heroDescription: "استكشف أصول الكون وبنيته وأسراره من خلال الأبحاث العلمية.",
    startExploring: "ابدأ الاستكشاف",
    learnMore: "اعرف المزيد",
    searchPlaceholder: "ابحث في المقالات العلمية...",
    search: "بحث",
    researchEyebrow: "مكتبة المعرفة",
    researchTitle: "الأبحاث العلمية",
    researchDescription: "اكتشف العلم وراء الكون.",
    allResearch: "جميع الأبحاث",
    loading: "جارٍ تحميل الأبحاث...",
    backToResearch: "العودة إلى الأبحاث",
    askAboutArticle: "هل لديك سؤال حول هذا البحث؟",
    askAboutDescription: "اسأل المساعد العلمي عن هذا المقال.",
    askAssistant: "اسأل المساعد",
    assistantEyebrow: "الذكاء الاصطناعي العلمي",
    assistantTitle: "استكشف أسئلتك",
    assistantDescription: "اطرح أسئلة حول الأبحاث المنشورة.",
    assistantNotConnected: "المساعد غير متصل",
    assistantName: "كوزموس AI",
    assistantWelcome: "مرحباً! اطرح سؤالاً حول هذه الموسوعة.",
    assistantPlaceholder: "اكتب سؤالاً علمياً...",
    assistantDisclaimer: "تحتاج إجابات الذكاء الاصطناعي إلى اتصال بالخادم.",
    communityEyebrow: "المجتمع العلمي",
    communityTitle: "شارك أفكارك",
    communityDescription: "ناقش الموضوعات العلمية وشارك أفكارك.",
    writeComment: "اكتب تعليقاً",
    yourName: "الاسم المعروض",
    namePlaceholder: "اسمك",
    selectArticle: "موضوع البحث",
    chooseArticle: "اختر موضوعاً",
    yourComment: "تعليقك",
    commentPlaceholder: "اكتب أفكارك...",
    sendComment: "إرسال التعليق",
    recentComments: "أحدث التعليقات",
    noComments: "لم يتم نشر أي تعليقات بعد.",
    aboutEyebrow: "حول الموسوعة",
    aboutTitle: "فهم الكون من خلال العلم",
    aboutDescription: "كوزموس منصة تعليمية متخصصة في علم الكون والفلك.",
    valueAccuracy: "الدقة العلمية",
    valueLearning: "التعلم السهل",
    valueDiscovery: "الاكتشاف المستمر",
    footerDescription: "رحلة عبر الفضاء والعلم والاكتشاف.",
    rights: "جميع الحقوق محفوظة.",
    footerDisclaimer: "محتوى علمي تعليمي.",
    factAge: "العمر التقريبي للكون",
    factPlanets: "في نظامنا الشمسي",
    factQuestions: "بانتظار الاستكشاف",
    noResults: "we couldn't found project",
    searchResults: "نتائج البحث",
    articlePending: "سيتم نشر النص الكامل والمراجع العلمية لهذا البحث في هذا القسم.",
    connectionPending: "سيتم تفعيل هذه الميزة بعد ربط الخادم الآمن.",
    commentPending: "التعليقات العامة غير متصلة بعد.",
    assistantPending: "المساعد غير متصل بالخادم بعد."
  },

  zh: {
    navHome: "首页",
    navArticles: "研究",
    navCommunity: "社区",
    navAbout: "关于",
    explore: "探索",
    heroLabel: "一场探索宇宙的科学之旅",
    heroTitle: "探索超越想象的宇宙。",
    heroDescription: "通过科学研究探索宇宙的起源、结构与奥秘。",
    startExploring: "开始探索",
    learnMore: "了解更多",
    searchPlaceholder: "搜索科学文章...",
    search: "搜索",
    researchEyebrow: "知识图书馆",
    researchTitle: "科学研究",
    researchDescription: "探索宇宙背后的科学。",
    allResearch: "全部研究",
    loading: "正在加载研究...",
    backToResearch: "返回研究",
    askAboutArticle: "对这项研究有疑问吗？",
    askAboutDescription: "向科学助手询问这篇文章。",
    askAssistant: "询问助手",
    assistantEyebrow: "科学人工智能",
    assistantTitle: "探索你的问题",
    assistantDescription: "询问已发布的科学研究。",
    assistantNotConnected: "助手尚未连接",
    assistantName: "COSMOS AI",
    assistantWelcome: "欢迎！请提出有关本百科全书的问题。",
    assistantPlaceholder: "输入科学问题...",
    assistantDisclaimer: "人工智能回答需要服务器连接。",
    communityEyebrow: "科学社区",
    communityTitle: "分享你的想法",
    communityDescription: "讨论科学话题并分享你的想法。",
    writeComment: "发表评论",
    yourName: "显示名称",
    namePlaceholder: "你的名字",
    selectArticle: "研究主题",
    chooseArticle: "选择主题",
    yourComment: "你的评论",
    commentPlaceholder: "写下你的想法...",
    sendComment: "提交评论",
    recentComments: "最新评论",
    noComments: "目前还没有评论。",
    aboutEyebrow: "关于本百科",
    aboutTitle: "通过科学认识宇宙",
    aboutDescription: "COSMOS 是一个专注于宇宙学和天文学的教育平台。",
    valueAccuracy: "科学准确性",
    valueLearning: "轻松学习",
    valueDiscovery: "持续探索",
    footerDescription: "一段探索太空、科学与发现的旅程。",
    rights: "版权所有。",
    footerDisclaimer: "科学教育内容。",
    factAge: "宇宙的大致年龄",
    factPlanets: "太阳系中的行星",
    factQuestions: "等待探索的问题",
    noResults: "we couldn't found project",
    searchResults: "搜索结果",
    articlePending: "完整研究文章及其科学参考资料将在此部分发布。",
    connectionPending: "连接安全服务器后将启用此功能。",
    commentPending: "公开评论功能尚未连接。",
    assistantPending: "人工智能助手尚未连接服务器。"
  }
};


/* ---------- RESEARCH STRUCTURE ---------- */

const chapters = [
  {
    id: "universe",
    titles: {
      en: "Birth and Structure of the Universe",
      fa: "تولد و ساختار کیهان",
      ar: "نشأة الكون وبنيته",
      zh: "宇宙的诞生与结构"
    },
    articles: [
      ["big-bang", "How the Universe Formed: The Big Bang Theory", "چگونگی تشکیل کیهان؛ نظریه مه‌بانگ"],
      ["universe", "What Is the Universe?", "کیهان چیست؟"],
      ["galaxies", "Galaxies and Their Types", "کهکشان‌ها و انواع آن‌ها"],
      ["galaxy-examples", "Examples of Galaxies and Their Features", "نمونه‌هایی از کهکشان‌ها و توضیحات هرکدام"],
      ["stars", "Stars and How They Form", "ستاره‌ها و چگونگی شکل‌گیری آن‌ها"],
      ["star-examples", "Examples of Stars and Their Characteristics", "نمونه‌هایی از ستاره‌ها و ویژگی‌هایشان"]
    ]
  },

  {
    id: "solar-system",
    titles: {
      en: "The Solar System",
      fa: "منظومه شمسی",
      ar: "النظام الشمسي",
      zh: "太阳系"
    },
    articles: [
      ["solar-definition", "What Is the Solar System?", "منظومه شمسی چیست؟"],
      ["solar-formation", "How the Solar System Formed", "چگونگی تشکیل منظومه شمسی"],
      ["sun-formation", "How the Sun Formed", "چگونگی تشکیل خورشید"],
      ["sun-structure", "The Structure and Particles of the Sun", "ساختار و ذرات خورشید"],
      ["planet-formation", "How Planets Form", "چگونگی تشکیل سیارات"],
      ["eight-planets", "The Eight Planets of the Solar System", "معرفی هشت سیاره منظومه شمسی همراه تصویر"],
      ["moons", "Moons and How They Form", "قمرها و چگونگی شکل‌گیری آن‌ها"]
    ]
  },

  {
    id: "planets",
    titles: {
      en: "Planets and Their Moons",
      fa: "سیارات و قمرهایشان",
      ar: "الكواكب وأقمارها",
      zh: "行星及其卫星"
    },
    articles: [
      ["mercury", "Mercury and Its Moons", "عطارد و قمرهای آن"],
      ["venus", "Venus and Its Moons", "زهره و قمرهای آن"],
      ["earth", "Earth and Its Moons", "زمین و قمرهای آن"],
      ["mars", "Mars and Its Moons", "مریخ و قمرهای آن"],
      ["jupiter", "Jupiter and Its Moons", "مشتری و قمرهای آن"],
      ["saturn", "Saturn and Its Moons", "زحل و قمرهای آن"],
      ["uranus", "Uranus and Its Moons", "اورانوس و قمرهای آن"],
      ["neptune", "Neptune and Its Moons", "نپتون و قمرهای آن"],
      ["planet-years", "Planetary Years and Orbital Periods", "سال سیارات و مدت گردش آن‌ها به دور خورشید"]
    ]
  },

  {
    id: "sun-light",
    titles: {
      en: "The Sun, Light and Energy",
      fa: "خورشید، نور و انرژی",
      ar: "الشمس والضوء والطاقة",
      zh: "太阳、光与能量"
    },
    articles: [
      ["light", "What Is Light and How Is Brightness Produced?", "نور چیست و روشنایی چگونه ایجاد می‌شود؟"],
      ["sunlight", "How Sunlight Reaches the Planets", "نور خورشید چگونه به سیارات می‌رسد؟"],
      ["hydrogen-helium", "The Conversion of Hydrogen into Helium", "تبدیل هیدروژن به هلیم"],
      ["nuclear-fusion", "Nuclear Fusion Inside the Sun", "همجوشی هسته‌ای در خورشید"],
      ["earth-sunlight", "How Earth Uses Sunlight", "زمین چگونه از نور خورشید استفاده می‌کند؟"],
      ["without-sun", "What Would Happen Without the Sun?", "اگر خورشید وجود نداشت چه اتفاقی می‌افتاد؟"]
    ]
  },

  {
    id: "cosmic-phenomena",
    titles: {
      en: "Cosmic Phenomena",
      fa: "پدیده‌های کیهانی",
      ar: "الظواهر الكونية",
      zh: "宇宙现象"
    },
    articles: [
      ["extraterrestrial-life", "Extraterrestrial Life and the Search for Life", "حیات فرازمینی و جست‌وجوی موجودات فضایی"],
      ["light-year", "Light and the Light-Year", "نور و سال نوری"],
      ["nebulae", "Nebulae and Their Types", "سحابی‌ها و انواع آن‌ها"]
    ]
  },

  {
    id: "end",
    titles: {
      en: "Reference Materials",
      fa: "بخش پایانی",
      ar: "المراجع والمواد",
      zh: "参考资料"
    },
    articles: [
      ["glossary", "Glossary of Cosmology Terms", "واژه‌نامه اصطلاحات تخصصی کیهان‌شناسی"],
      ["references", "Scientific Internet References", "منابع و مراجع علمی اینترنتی"]
    ]
  }
];


/* ---------- ELEMENT HELPERS ---------- */

const $ = (selector) => document.querySelector(selector);

const currentYear = $("#currentYear");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

let currentLanguage = "en";
let currentArticle = null;


/* ---------- LANGUAGE ---------- */

function setLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "fa" || language === "ar" ? "rtl" : "ltr";

  document.body.dir = document.documentElement.dir;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = translations[language][key];

    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    const value = translations[language][key];

    if (value) element.placeholder = value;
  });

  const search = $("#globalSearch");
  if (search) search.placeholder = translations[language].searchPlaceholder;

  renderChapters();
  renderCommentArticleOptions();

  if (currentArticle) {
    openArticle(currentArticle.chapterId, currentArticle.articleId);
  }
}

const languageSelect = $("#languageSelect");

if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    setLanguage(event.target.value);
  });
}


/* ---------- CHAPTER RENDERING ---------- */

function renderChapters(list = chapters) {
  const container = $("#chapterList");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(chapter => {
    const chapterTitle = chapter.titles[currentLanguage] || chapter.titles.en;

    const card = document.createElement("section");
    card.className = "chapter-card";

    const header = document.createElement("div");
    header.className = "chapter-header";
    header.tabIndex = 0;
    header.setAttribute("role", "button");
    header.setAttribute("aria-expanded", "false");

    const headingContent = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = chapterTitle;

    const description = document.createElement("p");
    description.textContent = `${chapter.articles.length} articles`;

    headingContent.append(heading, description);

    const toggle = document.createElement("span");
    toggle.className = "chapter-toggle";
    toggle.textContent = "⌄";

    header.append(headingContent, toggle);

    const articleContainer = document.createElement("div");
    articleContainer.className = "chapter-articles";
    articleContainer.hidden = true;

    chapter.articles.forEach(article => {
      const [id, englishTitle, persianTitle] = article;

      const item = document.createElement("div");
      item.className = "article-card";
      item.tabIndex = 0;
      item.setAttribute("role", "button");

      const textContainer = document.createElement("div");

      const title = document.createElement("h4");
      title.textContent =
        currentLanguage === "fa" ? persianTitle : englishTitle;

      const subtitle = document.createElement("p");
      subtitle.textContent = chapterTitle;

      textContainer.append(title, subtitle);

      const arrow = document.createElement("span");
      arrow.className = "article-card-arrow";
      arrow.textContent = currentLanguage === "fa" || currentLanguage === "ar" ? "←" : "→";

      item.append(textContainer, arrow);

      const activate = () => openArticle(chapter.id, id);

      item.addEventListener("click", activate);
      item.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });

      articleContainer.appendChild(item);
    });

    const toggleChapter = () => {
      const isOpen = card.classList.toggle("open");
      articleContainer.hidden = !isOpen;
      header.setAttribute("aria-expanded", String(isOpen));
    };

    header.addEventListener("click", toggleChapter);
    header.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleChapter();
      }
    });

    card.append(header, articleContainer);
    container.appendChild(card);
  });
}


/* ---------- ARTICLE VIEWER ---------- */

function openArticle(chapterId, articleId) {
  const chapter = chapters.find(item => item.id === chapterId);
  if (!chapter) return;

  const article = chapter.articles.find(item => item[0] === articleId);
  if (!article) return;

  currentArticle = { chapterId, articleId };

  const title = currentLanguage === "fa" ? article[2] : article[1];

  const chapterList = $("#chapterList");
  const viewer = $("#articleViewer");
  const content = $("#articleContent");
  const sources = $("#articleSources");

  if (!viewer || !content) return;

  if (chapterList) chapterList.hidden = true;
  viewer.hidden = false;

  content.replaceChildren();

  const heading = document.createElement("h1");
  heading.textContent = title;

  const notice = document.createElement("p");
  notice.textContent = translations[currentLanguage].articlePending;

  const chapterHeading = document.createElement("h2");
  chapterHeading.textContent =
    chapter.titles[currentLanguage] || chapter.titles.en;

  content.append(heading, chapterHeading, notice);

  if (sources) {
    sources.replaceChildren();

    const sourceHeading = document.createElement("h3");
    sourceHeading.textContent =
      currentLanguage === "fa" ? "منابع علمی" :
      currentLanguage === "ar" ? "المراجع العلمية" :
      currentLanguage === "zh" ? "科学参考资料" :
      "Scientific References";

    sources.appendChild(sourceHeading);

    const sourceNotice = document.createElement("p");
    sourceNotice.textContent = translations[currentLanguage].articlePending;
    sources.appendChild(sourceNotice);
  }

  const languageBadge = $("#articleLanguage");
  if (languageBadge) languageBadge.textContent = currentLanguage.toUpperCase();

  viewer.scrollIntoView({ behavior: "smooth", block: "start" });
}

const backButton = $("#backToArticles");

if (backButton) {
  backButton.addEventListener("click", () => {
    const viewer = $("#articleViewer");
    const list = $("#chapterList");

    if (viewer) viewer.hidden = true;
    if (list) list.hidden = false;

    currentArticle = null;

    $("#articles")?.scrollIntoView({ behavior: "smooth" });
  });
}


/* ---------- ARTICLE SELECT OPTIONS ---------- */

function renderCommentArticleOptions() {
  const select = $("#commentArticle");
  if (!select) return;

  const oldValue = select.value;

  select.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent =
    translations[currentLanguage].chooseArticle;

  select.appendChild(placeholder);

  chapters.forEach(chapter => {
    chapter.articles.forEach(article => {
      const option = document.createElement("option");
      option.value = article[0];
      option.textContent =
        currentLanguage === "fa" ? article[2] : article[1];

      select.appendChild(option);
    });
  });

  if ([...select.options].some(option => option.value === oldValue)) {
    select.value = oldValue;
  }
}


/* ---------- SEARCH ---------- */

function searchArticles() {
  const input = $("#globalSearch");
  const message = $("#searchMessage");

  if (!input) return;

  const query = input.value.trim().toLocaleLowerCase();

  if (!query) {
    renderChapters();
    if (message) message.textContent = "";
    return;
  }

  const filtered = chapters.map(chapter => ({
    ...chapter,
    articles: chapter.articles.filter(article => {
      const title = currentLanguage === "fa" ? article[2] : article[1];

      return title.toLocaleLowerCase().includes(query) ||
        article[0].toLocaleLowerCase().includes(query);
    })
  })).filter(chapter => chapter.articles.length > 0);

  renderChapters(filtered);

  if (message) {
    message.textContent = filtered.length
      ? translations[currentLanguage].searchResults
      : translations[currentLanguage].noResults;
  }

  $("#articles")?.scrollIntoView({ behavior: "smooth" });
}

$("#searchButton")?.addEventListener("click", searchArticles);

$("#globalSearch")?.addEventListener("keydown", event => {
  if (event.key === "Enter") searchArticles();
});


/* ---------- FILTER ---------- */

const articleFilter = $("#articleFilter");

if (articleFilter) {
  articleFilter.addEventListener("change", event => {
    const value = event.target.value;

    if (value === "all") {
      renderChapters();
    } else {
      renderChapters(chapters.filter(chapter => chapter.id === value));
    }
  });
}


/* ---------- MOBILE MENU ---------- */

const menuButton = $("#mobileMenuButton");
const navigation = $("#mainNavigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(open));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}


/* ---------- NAVIGATION ---------- */

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});


/* ---------- AI ASSISTANT ---------- */

function addChatMessage(message, type = "assistant") {
  const container = $("#chatMessages");
  if (!container) return;

  const item = document.createElement("div");
  item.className = `chat-message ${type}-message`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = type === "user" ? "U" : "✦";

  const body = document.createElement("div");
  body.className = "message-body";

  const name = document.createElement("span");
  name.className = "message-name";
  name.textContent = type === "user"
    ? (currentLanguage === "fa" ? "شما" : "YOU")
    : translations[currentLanguage].assistantName;

  const text = document.createElement("p");
  text.textContent = message;

  body.append(name, text);
  item.append(avatar, body);

  container.appendChild(item);
  container.scrollTop = container.scrollHeight;
}

$("#assistantForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const input = $("#assistantInput");
  if (!input || !input.value.trim()) return;

  addChatMessage(input.value.trim(), "user");
  input.value = "";

  addChatMessage(translations[currentLanguage].assistantPending);
});


/* ---------- COMMENTS ---------- */

$("#commentForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const message = $("#commentMessage");

  if (message) {
    message.textContent =
      translations[currentLanguage].commentPending;
  }
});


/* ---------- ARTICLE AI BUTTON ---------- */

$("#askArticleAI")?.addEventListener("click", () => {
  $("#assistant")?.scrollIntoView({ behavior: "smooth" });

  const input = $("#assistantInput");

  if (input && currentArticle) {
    const chapter = chapters.find(item =>
      item.id === currentArticle.chapterId
    );

    const article = chapter.articles.find(item =>
      item[0] === currentArticle.articleId
    );

    input.value = article[1];
    input.focus();
  }
});


/* ---------- INITIALIZATION ---------- */

function initializeCosmos() {
  renderChapters();
  renderCommentArticleOptions();

  if (articleFilter) {
    articleFilter.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = translations[currentLanguage].allResearch;

    articleFilter.appendChild(allOption);

    chapters.forEach(chapter => {
      const option = document.createElement("option");
      option.value = chapter.id;
      option.textContent = chapter.titles.en;

      articleFilter.appendChild(option);
    });
  }

  if (languageSelect) {
    languageSelect.value = currentLanguage;
  }

  const status = $("#assistantStatus");
  if (status) {
    status.textContent =
      translations[currentLanguage].assistantNotConnected;
  }

  setLanguage(currentLanguage);
}

initializeCosmos()
