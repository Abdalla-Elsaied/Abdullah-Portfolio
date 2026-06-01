/* =============================================
   Abdalla Elsaied | Portfolio – script.js
   Features: Loading, AOS, Navbar, Typing,
             Counters, Skill Bars, Contact Form,
             Dark/Light Theme, EN/AR i18n
   ============================================= */

/* =============================================
   TRANSLATIONS
   ============================================= */
const translations = {
  en: {
    /* Navbar */
    "nav.about":      "About",
    "nav.education":  "Education",
    "nav.experience": "Internships",
    "nav.skills":     "Skills",
    "nav.projects":   "Projects",
    "nav.more":       "More",
    "nav.contact":    "Contact",
    /* Hero */
    "hero.name1":     "Abdalla",
    "hero.name2":     "Elsaied",
    "hero.greeting":  "Hello, I'm",
    "hero.intro":     "I build modern, scalable, and secure web applications using <strong>ASP.NET Core</strong>, <strong>Angular</strong>, <strong>SQL Server</strong>, and modern frontend technologies.",
    "hero.btn.resume":   "Download Resume",
    "hero.btn.projects": "View Projects",
    "hero.btn.contact":  "Contact Me",
    /* Stats */
    "stats.years":    "Years Learning",
    "stats.projects": "Projects Built",
    "stats.tech":     "Technologies",
    "stats.ecpc":     "ECPC Ranking",
    /* About */
    "about.tag":      "Get to know me",
    "about.title":    "About",
    "about.title2":   "Me",
    "about.location": "Tanta, Gharbia, Egypt",
    "about.p1":       "I am a passionate <strong>Full Stack .NET Developer</strong> with experience building modern web applications using ASP.NET Core, Angular, Entity Framework Core, SQL Server, and modern frontend technologies.",
    "about.p2":       "My expertise spans both backend and frontend development, allowing me to build complete end-to-end solutions. I enjoy designing scalable architectures, developing secure RESTful APIs, creating responsive user interfaces, and solving complex software engineering problems.",
    "about.p3":       "I follow industry best practices including <strong>Clean Architecture</strong>, <strong>SOLID Principles</strong>, <strong>Dependency Injection</strong>, <strong>Repository Pattern</strong>, and <strong>Unit of Work</strong> to deliver maintainable, high-quality software solutions.",
    "about.phone":    "Phone",
    "about.email":    "Email",
    "about.loc":      "Location",
    "about.locVal":   "Tanta, Egypt",
    "about.degree":   "Degree",
    "about.degreeVal":"B.Eng. Computer Engineering",
    /* Education */
    "edu.tag":        "Academic Background",
    "edu.title":      "Edu<span>cation</span>",
    "edu.iti.name":   "Information Technology Institute (ITI)",
    "edu.iti.degree": "Professional Diploma — Professional Development & BI-infused CRM Track",
    "edu.iti.date":   "Oct 2025 – Present",
    "edu.tanta.name": "Tanta University",
    "edu.tanta.degree":"Bachelor of Engineering — Computer Engineering Department",
    "edu.tanta.date": "Sep 2020 – Jul 2025",
    "edu.tanta.gpa":  "GPA 3.4 / 4.0",
    /* Experience */
    "exp.tag":        "Work History",
    "exp.title":      "Intern<span>ships</span>",
    "exp.depi.name":  "Digital Egypt Pioneers Initiative (DEPI)",
    "exp.depi.role":  ".NET Web Developer Trainee",
    "exp.depi.date":  "Apr 2024 – Oct 2024",
    "exp.depi.li1":   "Developed ASP.NET Core applications",
    "exp.depi.li2":   "Built and documented REST APIs",
    "exp.depi.li3":   "Worked on full-stack development projects",
    "exp.depi.li4":   "Applied software engineering best practices",
    "exp.zewail.name":"Zewail City",
    "exp.zewail.role":"Artificial Intelligence Intern",
    "exp.zewail.date":"Aug 2023 – Oct 2023",
    "exp.zewail.li1": "Built machine learning models",
    "exp.zewail.li2": "Data preprocessing and feature engineering",
    "exp.zewail.li3": "AI experimentation and model evaluation",
    "exp.innov.name": "InnovEgypt – ITIDA",
    "exp.innov.role": "Entrepreneurship Trainee",
    "exp.innov.date": "Jul 2022",
    "exp.innov.li1":  "Innovation Management",
    "exp.innov.li2":  "Design Thinking",
    "exp.innov.li3":  "Entrepreneurship Training",
    /* Skills */
    "skills.tag":     "What I Know",
    "skills.lang":    "Languages",
    "skills.backend": "Backend",
    "skills.frontend":"Frontend",
    "skills.db":      "Databases",
    "skills.auth":    "Auth & Security",
    "skills.arch":    "Architecture",
    "skills.tools":   "Tools & Platforms",
    /* Projects */
    "proj.tag":       "What I've Built",
    "proj.jm.name":   "JourneyMate",
    "proj.jm.tagline":"Smart Tourism Platform",
    "proj.jm.desc":   "Developed backend services and management systems for a smart tourism platform. Built REST APIs for travel companies, booking management, itinerary planning, and administration dashboards.",
    "proj.jm.f1":     "Travel Management",
    "proj.jm.f2":     "Booking System",
    "proj.jm.f3":     "Admin Dashboard",
    "proj.jm.f4":     "Payment Integration",
    "proj.ec.name":   "E-Commerce Api",
    "proj.ec.tagline":"Scalable Backend API",
    "proj.ec.desc":   "Developed a scalable e-commerce backend API supporting products, categories, carts, orders, authentication, and payment processing.",
    "proj.ec.f1":     "Authentication",
    "proj.ec.f2":     "Product Management",
    "proj.ec.f3":     "Shopping Cart",
    "proj.ec.f4":     "Payments",
    "proj.rh.name":   "Resort Hub",
    "proj.rh.tagline":"Full-featured villa booking web application",
    "proj.rh.desc":   "It allows guests to browse and book villas, while admins manage listings, users, and reservations through a dedicated dashboard.",
    "proj.rh.f1":     "Register & Login",
    "proj.rh.f2":     "Role-Based Auth",
    "proj.rh.f3":     "Book Villas",
    "proj.rh.f4":     "Google OAuth2",
    /* Achievements */
    "ach.tag":        "Recognition",
    "ach.title":      "43rd Place — ECPC Qualifications",
    "ach.desc":       "Ranked 43rd out of 230 teams in the Egyptian Collegiate Programming Contest Qualifications (2023).",
    /* Volunteering */
    "vol.tag":        "Community",
    "vol.ieee.name":  "IEEE Tanta Student Branch",
    "vol.ieee.role":  "Public Relations Specialist",
    "vol.ieee.date":  "Oct 2022 – Jul 2025",
    "vol.gdsc.name":  "Google Developer Student Club",
    "vol.gdsc.role":  "Public Relations Specialist",
    "vol.gdsc.date":  "Sep 2023 – Jul 2024",
    /* Languages section */
    "lang.tag":       "Communication",
    "lang.ar":        "Arabic",
    "lang.native":    "Native",
    "lang.en":        "English",
    "lang.inter":     "Intermediate",
    /* Contact */
    "contact.tag":    "Get In Touch",
    "contact.phone":  "Phone",
    "contact.email":  "Email",
    "contact.loc":    "Location",
    "contact.form.title":      "Send a Message",
    "contact.form.success":    "Thanks for reaching out! I'll get back to you soon.",
    "contact.form.name":       "Full Name",
    "contact.form.name_ph":    "John Doe",
    "contact.form.email":      "Email Address",
    "contact.form.email_ph":   "john@example.com",
    "contact.form.subject":    "Subject",
    "contact.form.subject_ph": "Project Collaboration",
    "contact.form.message":    "Message",
    "contact.form.message_ph": "Hello Abdalla, I'd like to discuss...",
    "contact.form.send":       "Send Message",
    /* Footer */
    "footer.copy":    "© 2026 Abdalla Elsaied. All Rights Reserved.",
  },

  ar: {
    /* Navbar */
    "nav.about":      "عني",
    "nav.education":  "التعليم",
    "nav.experience": "التدريب",
    "nav.skills":     "المهارات",
    "nav.projects":   "المشاريع",
    "nav.more":       "المزيد",
    "nav.contact":    "تواصل",
    /* Hero */
    "hero.name1":     "عبدالله",
    "hero.name2":     "السيد",
    "hero.greeting":  "مرحباً، أنا",
    "hero.intro":     "أبني تطبيقات ويب حديثة وقابلة للتوسع وآمنة باستخدام <strong>ASP.NET Core</strong> و<strong>Angular</strong> و<strong>SQL Server</strong> وتقنيات الواجهة الأمامية الحديثة.",
    "hero.btn.resume":   "تحميل السيرة الذاتية",
    "hero.btn.projects": "عرض المشاريع",
    "hero.btn.contact":  "تواصل معي",
    /* Stats */
    "stats.years":    "سنوات التعلم",
    "stats.projects": "مشروع منجز",
    "stats.tech":     "تقنية",
    "stats.ecpc":     "تصنيف ECPC",
    /* About */
    "about.tag":      "تعرّف عليّ",
    "about.title":    "نبذة",
    "about.title2":   "عني",
    "about.location": "طنطا، الغربية، مصر",
    "about.p1":       "أنا مطور <strong>Full Stack .NET</strong> شغوف، لديّ خبرة في بناء تطبيقات ويب حديثة باستخدام ASP.NET Core وAngular وEntity Framework Core وSQL Server وتقنيات الواجهة الأمامية الحديثة.",
    "about.p2":       "تمتد خبرتي لتشمل تطوير الجانبين الخلفي والأمامي، مما يتيح لي بناء حلول متكاملة من الألف إلى الياء. أستمتع بتصميم الأنظمة القابلة للتوسع، وتطوير واجهات برمجة التطبيقات RESTful الآمنة، وإنشاء واجهات مستخدم متجاوبة، وحل مشكلات هندسة البرمجيات المعقدة.",
    "about.p3":       "أتبع أفضل الممارسات في الصناعة، بما فيها <strong>البنية النظيفة</strong> ومبادئ <strong>SOLID</strong> و<strong>حقن التبعيات</strong> و<strong>نمط المستودع</strong> و<strong>وحدة العمل</strong> لتقديم حلول برمجية قابلة للصيانة وعالية الجودة.",
    "about.phone":    "الهاتف",
    "about.email":    "البريد الإلكتروني",
    "about.loc":      "الموقع",
    "about.locVal":   "طنطا، مصر",
    "about.degree":   "الدرجة العلمية",
    "about.degreeVal":"بكالوريوس هندسة حاسبات",
    /* Education */
    "edu.tag":        "الخلفية الأكاديمية",
    "edu.title":      "التع<span>ليم</span>",
    "edu.iti.name":   "معهد تكنولوجيا المعلومات (ITI)",
    "edu.iti.degree": "دبلوم مهني — مسار التطوير المهني وإدارة CRM",
    "edu.iti.date":   "أكتوبر 2025 – حتى الآن",
    "edu.tanta.name": "جامعة طنطا",
    "edu.tanta.degree":"بكالوريوس هندسة — قسم هندسة الحاسبات",
    "edu.tanta.date": "سبتمبر 2020 – يوليو 2025",
    "edu.tanta.gpa":  "المعدل التراكمي 3.4 / 4.0",
    /* Experience */
    "exp.tag":        "المسيرة المهنية",
    "exp.title":      "فترات<span> التدريب</span>",
    "exp.depi.name":  "مبادرة رواد مصر الرقمية (DEPI)",
    "exp.depi.role":  "متدرب تطوير ويب .NET",
    "exp.depi.date":  "أبريل 2024 – أكتوبر 2024",
    "exp.depi.li1":   "تطوير تطبيقات ASP.NET Core",
    "exp.depi.li2":   "بناء وتوثيق واجهات REST API",
    "exp.depi.li3":   "العمل على مشاريع تطوير متكاملة",
    "exp.depi.li4":   "تطبيق أفضل الممارسات في هندسة البرمجيات",
    "exp.zewail.name":"مدينة زويل",
    "exp.zewail.role":"متدرب في الذكاء الاصطناعي",
    "exp.zewail.date":"أغسطس 2023 – أكتوبر 2023",
    "exp.zewail.li1": "بناء نماذج التعلم الآلي",
    "exp.zewail.li2": "معالجة البيانات واستخراج الميزات",
    "exp.zewail.li3": "تجريب الذكاء الاصطناعي وتقييم النماذج",
    "exp.innov.name": "InnovEgypt – ITIDA",
    "exp.innov.role": "متدرب ريادة أعمال",
    "exp.innov.date": "يوليو 2022",
    "exp.innov.li1":  "إدارة الابتكار",
    "exp.innov.li2":  "التفكير التصميمي",
    "exp.innov.li3":  "تدريب ريادة الأعمال",
    /* Skills */
    "skills.tag":     "ما أعرفه",
    "skills.lang":    "لغات البرمجة",
    "skills.backend": "الواجهة الخلفية",
    "skills.frontend":"الواجهة الأمامية",
    "skills.db":      "قواعد البيانات",
    "skills.auth":    "المصادقة والأمان",
    "skills.arch":    "البنية والأنماط",
    "skills.tools":   "الأدوات والمنصات",
    /* Projects */
    "proj.tag":       "ما بنيته",
    "proj.jm.name":   "JourneyMate",
    "proj.jm.tagline":"منصة سياحة ذكية",
    "proj.jm.desc":   "طورت خدمات الخلفية وأنظمة الإدارة لمنصة سياحة ذكية. بنيت REST APIs لشركات السفر وإدارة الحجوزات وتخطيط الرحلات ولوحات إدارة النظام.",
    "proj.jm.f1":     "إدارة السفر",
    "proj.jm.f2":     "نظام الحجز",
    "proj.jm.f3":     "لوحة الإدارة",
    "proj.jm.f4":     "تكامل الدفع",
    "proj.ec.name":   "E-Commerce Api",
    "proj.ec.tagline":"واجهة برمجية للتجارة الإلكترونية",
    "proj.ec.desc":   "طورت واجهة برمجية قابلة للتوسع تدعم المنتجات والفئات والسلات والطلبات والمصادقة ومعالجة الدفع.",
    "proj.ec.f1":     "المصادقة",
    "proj.ec.f2":     "إدارة المنتجات",
    "proj.ec.f3":     "سلة التسوق",
    "proj.ec.f4":     "المدفوعات",
    "proj.rh.name":   "Resort Hub",
    "proj.rh.tagline":"تطبيق حجز فلل متكامل",
    "proj.rh.desc":   "يتيح للضيوف تصفح الفلل وحجزها، بينما يدير المشرفون القوائم والمستخدمين والحجوزات عبر لوحة تحكم مخصصة.",
    "proj.rh.f1":     "التسجيل وتسجيل الدخول",
    "proj.rh.f2":     "صلاحيات الأدوار",
    "proj.rh.f3":     "حجز الفلل",
    "proj.rh.f4":     "تسجيل الدخول بجوجل",
    /* Achievements */
    "ach.tag":        "الإنجازات",
    "ach.title":      "المركز 43 — تصفيات ECPC",
    "ach.desc":       "حققت المركز الـ43 من أصل 230 فريقاً في تصفيات مسابقة ECPC البرمجية المصرية (2023).",
    /* Volunteering */
    "vol.tag":        "المجتمع",
    "vol.ieee.name":  "فرع IEEE طنطا الطلابي",
    "vol.ieee.role":  "أخصائي علاقات عامة",
    "vol.ieee.date":  "أكتوبر 2022 – يوليو 2025",
    "vol.gdsc.name":  "نادي مطوري جوجل الطلابي",
    "vol.gdsc.role":  "أخصائي علاقات عامة",
    "vol.gdsc.date":  "سبتمبر 2023 – يوليو 2024",
    /* Languages section */
    "lang.tag":       "التواصل",
    "lang.ar":        "العربية",
    "lang.native":    "لغة أم",
    "lang.en":        "الإنجليزية",
    "lang.inter":     "متوسط",
    /* Contact */
    "contact.tag":    "تواصل معي",
    "contact.phone":  "الهاتف",
    "contact.email":  "البريد الإلكتروني",
    "contact.loc":    "الموقع",
    "contact.form.title":      "أرسل رسالة",
    "contact.form.success":    "شكراً للتواصل! سأرد عليك في أقرب وقت.",
    "contact.form.name":       "الاسم الكامل",
    "contact.form.name_ph":    "محمد أحمد",
    "contact.form.email":      "البريد الإلكتروني",
    "contact.form.email_ph":   "example@gmail.com",
    "contact.form.subject":    "الموضوع",
    "contact.form.subject_ph": "التعاون في مشروع",
    "contact.form.message":    "الرسالة",
    "contact.form.message_ph": "مرحباً عبدالله، أريد أن أتحدث عن...",
    "contact.form.send":       "إرسال الرسالة",
    /* Footer */
    "footer.copy":    "© 2026 عبدالله السيد. جميع الحقوق محفوظة.",
  }
};

/* =============================================
   TYPING TEXTS (per language)
   ============================================= */
const typingTextsMap = {
  en: [
    'Full Stack .NET Developer',
    'ASP.NET Core Developer',
    'Angular Developer',
    'REST API Developer',
  ],
  ar: [
    'مطور Full Stack .NET',
    'مطور ASP.NET Core',
    'مطور Angular',
    'مطور REST API',
  ]
};

/* =============================================
   STATE
   ============================================= */
let currentLang  = localStorage.getItem('lang')  || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
let tIdx = 0, cIdx = 0, isDeleting = false;
let typingTimeout = null;

/* =============================================
   LOADING SCREEN
   ============================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

/* =============================================
   AOS INIT
   ============================================= */
AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 60 });

/* =============================================
   NAVBAR SCROLL
   ============================================= */
const navbar      = document.getElementById('mainNavbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  highlightNavLink();
});

function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navLinks.forEach(l => { l.classList.toggle('active', l.getAttribute('href') === '#' + current); });
}

/* =============================================
   SCROLL TO TOP
   ============================================= */
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =============================================
   SMOOTH SCROLL
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    const navMenu = document.getElementById('navMenu');
    if (navMenu.classList.contains('show')) bootstrap.Collapse.getInstance(navMenu)?.hide();
  });
});

/* =============================================
   TYPING EFFECT
   ============================================= */
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const texts   = typingTextsMap[currentLang];
  const current = texts[tIdx % texts.length];
  if (!typedEl) return;

  typedEl.textContent = isDeleting
    ? current.slice(0, cIdx--)
    : current.slice(0, cIdx++);

  let delay = isDeleting ? 40 : 70;

  if (!isDeleting && cIdx === current.length + 1) {
    delay = 1800; isDeleting = true;
  } else if (isDeleting && cIdx < 0) {
    isDeleting = false; cIdx = 0;
    tIdx = (tIdx + 1) % texts.length;
    delay = 300;
  }

  typingTimeout = setTimeout(typeLoop, delay);
}

function restartTyping() {
  clearTimeout(typingTimeout);
  tIdx = 0; cIdx = 0; isDeleting = false;
  if (typedEl) typedEl.textContent = '';
  typeLoop();
}

typeLoop();

/* =============================================
   ANIMATED COUNTERS
   ============================================= */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target);
  const duration = 1800;
  const step     = target / (duration / 16);
  let current    = 0;
  const update = () => {
    current += step;
    if (current >= target) { el.textContent = target; return; }
    el.textContent = Math.floor(current);
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

/* =============================================
   SKILL BARS
   ============================================= */
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.fill[data-width]').forEach(bar => { bar.style.width = bar.dataset.width + '%'; });
      skillBarObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => skillBarObserver.observe(el));

/* =============================================
   CONTACT FORM
   ============================================= */
document.getElementById('cf-submit')?.addEventListener('click', () => {
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();

  if (!name || !email || !subject || !message) { shakeForm(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('cf-email').style.borderColor = 'var(--accent3)';
    setTimeout(() => document.getElementById('cf-email').style.borderColor = '', 2000);
    return;
  }

  const successMsg = document.getElementById('form-success');
  successMsg.classList.remove('d-none');
  ['cf-name','cf-email','cf-subject','cf-message'].forEach(id => document.getElementById(id).value = '');
  setTimeout(() => successMsg.classList.add('d-none'), 5000);
});

function shakeForm() {
  const form = document.querySelector('.contact-form');
  form.style.animation = 'shake .4s ease';
  setTimeout(() => form.style.animation = '', 400);
}

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}
  40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}
}`;
document.head.appendChild(shakeStyle);

/* =============================================
   THEME TOGGLE
   ============================================= */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const htmlEl      = document.documentElement;

function applyTheme(theme) {
  currentTheme = theme;
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  themeToggle.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

themeToggle.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* =============================================
   LANGUAGE TOGGLE + i18n
   ============================================= */
const langToggle = document.getElementById('langToggle');
const langLabel  = document.getElementById('langLabel');

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  const isAr = lang === 'ar';
  htmlEl.setAttribute('lang', lang);
  htmlEl.setAttribute('dir',  isAr ? 'rtl' : 'ltr');
  langLabel.textContent = isAr ? 'EN' : 'AR';
  langToggle.title = isAr ? 'Switch to English' : 'التبديل إلى العربية';

  const t = translations[lang];

  /* --- Text nodes --- */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  /* --- Placeholders --- */
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  /* Restart typing with correct language texts */
  restartTyping();
}

langToggle.addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'ar' : 'en');
});

/* =============================================
   INIT ON LOAD
   ============================================= */
applyTheme(currentTheme);
applyLang(currentLang);
highlightNavLink();
