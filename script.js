// ===== Config (Rubik contact)
const RUBIK_WHATSAPP_NUMBER = "970599094331"; // wa.me number format
const RUBIK_EMAIL = "Info@rubikagencey.com";

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

const BOOTSTRAP_RTL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css";
const BOOTSTRAP_LTR = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
const THEME_LIGHT = "light";
const THEME_DARK = "dark";

// ===== i18n
const i18n = {
  ar: {
    "nav.services": "الخدمات",
    "nav.work": "أعمالنا",
    "nav.process": "آلية العمل",
    "nav.contact": "تواصل",
    "nav.cta": "اطلب عرض سعر",

    "hero.badge": "Marketing • Design • Development",
    "hero.title": "نطوّر علامتك من الفكرة إلى نتائج ملموسة",
    "hero.subtitle": "Rubik Agency تقدّم حلول تسويق وتصميم وبرمجة بخبرة +7 سنوات في السوق السعودي، مع تنفيذ سريع وتقارير واضحة.",
    "hero.primary": "ابدأ الآن",
    "hero.secondary": "شاهد أعمالنا",
    "hero.point1": "خطة واضحة + تنفيذ",
    "hero.point2": "تصميم عصري يرفع الثقة",
    "hero.point3": "مواقع سريعة ومتجاوبة",

    "stats.years": "سنوات خبرة",
    "stats.projects": "مشروع",
    "stats.clients": "عميل دائم",

    "heroCard.m1.title": "تسويق ونتائج قابلة للقياس",
    "heroCard.m1.desc": "إعلانات + محتوى + تقارير وتحسين مستمر",
    "heroCard.m2.title": "تصميم يعبّر عنك",
    "heroCard.m2.desc": "هوية • سوشيال • UI/UX",
    "heroCard.m3.title": "برمجة احترافية",
    "heroCard.m3.desc": "Landing • مواقع • متاجر",

    "services.title": "خدمات Rubik",
    "services.subtitle": "كل شيء تحتاجه لبناء حضور قوي وتحويل الزوار إلى عملاء.",
    "services.s1.title": "التسويق الرقمي",
    "services.s1.p1": "إعلانات ممولة Meta / Google",
    "services.s1.p2": "خطة محتوى للسوشيال",
    "services.s1.p3": "تحسين التحويل وتحليل الأداء",
    "services.s2.title": "التصميم والهوية",
    "services.s2.p1": "هوية بصرية كاملة",
    "services.s2.p2": "تصاميم سوشيال احترافية",
    "services.s2.p3": "UI/UX للمواقع والتطبيقات",
    "services.s3.title": "البرمجة والتطوير",
    "services.s3.p1": "Landing Pages عالية التحويل",
    "services.s3.p2": "متاجر إلكترونية",
    "services.s3.p3": "SEO + سرعة + ربط API",
    "services.cta": "احجز مكالمة",

    "work.title": "نماذج من أعمالنا",
    "work.subtitle": "روابط Behance الرسمية متاحة بالأعلى.",
    "work.c1.title": "Branding & Identity",
    "work.c1.desc": "شعار • دليل هوية • تطبيقات",
    "work.c2.title": "Company Profile",
    "work.c2.desc": "عرض احترافي للشركة والخدمات",
    "work.c3.title": "Web & Landing Pages",
    "work.c3.desc": "تصميم وتنفيذ صفحات سريعة",

    "process.title": "كيف نشتغل معك؟",
    "process.subtitle": "عملية بسيطة… ونتيجة قوية.",
    "process.p1.title": "تحليل وفهم",
    "process.p1.desc": "نحدد هدفك والجمهور والمنافسين",
    "process.p2.title": "خطة وتنفيذ",
    "process.p2.desc": "تصميم + محتوى + تطوير حسب الحاجة",
    "process.p3.title": "إطلاق وقياس",
    "process.p3.desc": "تتبع النتائج وتقارير واضحة",
    "process.p4.title": "تحسين مستمر",
    "process.p4.desc": "تطوير الأداء أسبوعيًا",

    "contact.title": "خلّينا نبدأ",
    "contact.subtitle": "ارسل بياناتك وسنرجع لك بسرعة.",
    "contact.whatsapp": "واتساب",
    "contact.email": "البريد",
    "contact.location": "الموقع",
    "contact.locationValue": "فلسطين • السعودية (عن بُعد)",
    "contact.waBtn": "تواصل واتساب",
    "contact.top": "رجوع للأعلى",

    "forms.name": "الاسم",
    "forms.phone": "رقم الهاتف",
    "forms.email": "البريد الإلكتروني",
    "forms.service": "الخدمة المطلوبة",
    "forms.message": "تفاصيل المشروع",
    "forms.namePh": "الإسم",
    "forms.phonePh": "رقم جوالك",
    "forms.emailPh": "بريدك الإلكتروني",
    "forms.messagePh": "احكي لنا عن مشروعك باختصار...",
    "forms.servicePick": "اختر خدمة",
    "forms.s1": "تسويق وإعلانات",
    "forms.s2": "تصميم وهوية",
    "forms.s3": "برمجة وتطوير",
    "forms.s4": "باقة كاملة",
    "forms.send": "إرسال الطلب",
    "forms.quickBtn": "اطلب عرض سعر سريع",

    "msgs.opening": "مرحبًا Rubik Agency 👋\nأرغب بالحصول على عرض سعر:",
    "msgs.name": "الاسم",
    "msgs.phone": "الهاتف",
    "msgs.email": "الإيميل",
    "msgs.service": "الخدمة",
    "msgs.details": "التفاصيل",
    "msgs.thanks": "شكرًا لكم 🙏",

    "results.title": "أرقام ونتائج",
    "results.subtitle": "مؤشرات سريعة تعكس خبرتنا وحجم أعمالنا.",
    "results.r1": "سنوات خبرة",
    "results.r2": "مشروع منجز",
    "results.r3": "عميل دائم",
    "results.r4": "ساعة دعم وتواصل",
 },

  en: {
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "nav.cta": "Get a Quote",

    "hero.badge": "Marketing • Design • Development",
    "hero.title": "We grow your brand from idea to measurable results",
    "hero.subtitle": "Rubik Agency delivers marketing, design, and development with 7+ years in the Saudi market—fast execution and clear reporting.",
    "hero.primary": "Start Now",
    "hero.secondary": "View Work",
    "hero.point1": "Clear plan + execution",
    "hero.point2": "Modern design builds trust",
    "hero.point3": "Fast responsive websites",

    "stats.years": "Years",
    "stats.projects": "Projects",
    "stats.clients": "Retainers",

    "heroCard.m1.title": "Performance Marketing",
    "heroCard.m1.desc": "Ads + content + reports + optimization",
    "heroCard.m2.title": "Standout Design",
    "heroCard.m2.desc": "Branding • Social • UI/UX",
    "heroCard.m3.title": "Solid Development",
    "heroCard.m3.desc": "Landing • Websites • Stores",

    "services.title": "Rubik Services",
    "services.subtitle": "Everything you need to build presence and convert visitors into customers.",
    "services.s1.title": "Digital Marketing",
    "services.s1.p1": "Meta / Google Ads",
    "services.s1.p2": "Social content strategy",
    "services.s1.p3": "CRO & analytics",
    "services.s2.title": "Branding & Design",
    "services.s2.p1": "Full brand identity",
    "services.s2.p2": "High-quality social designs",
    "services.s2.p3": "Website/App UI/UX",
    "services.s3.title": "Development",
    "services.s3.p1": "High-converting landing pages",
    "services.s3.p2": "E-commerce stores",
    "services.s3.p3": "SEO + speed + API integration",
    "services.cta": "Book a Call",

    "work.title": "Selected Work",
    "work.subtitle": "Official Behance links are available above.",
    "work.c1.title": "Branding & Identity",
    "work.c1.desc": "Logo • guidelines • applications",
    "work.c2.title": "Company Profile",
    "work.c2.desc": "Professional overview & services",
    "work.c3.title": "Web & Landing Pages",
    "work.c3.desc": "Fast modern pages & websites",

    "process.title": "How we work",
    "process.subtitle": "Simple steps. Strong outcomes.",
    "process.p1.title": "Discovery",
    "process.p1.desc": "Goals, audience & competitors",
    "process.p2.title": "Build",
    "process.p2.desc": "Design + content + development",
    "process.p3.title": "Launch & Measure",
    "process.p3.desc": "Tracking & clear reports",
    "process.p4.title": "Optimize",
    "process.p4.desc": "Weekly improvements",

    "contact.title": "Let’s start",
    "contact.subtitle": "Send your details and we’ll get back quickly.",
    "contact.whatsapp": "WhatsApp",
    "contact.email": "Email",
    "contact.location": "Location",
    "contact.locationValue": "Palestine • KSA (Remote)",
    "contact.waBtn": "WhatsApp Us",
    "contact.top": "Back to top",

    "forms.name": "Name",
    "forms.phone": "Phone",
    "forms.email": "Email",
    "forms.service": "Service",
    "forms.message": "Project details",
    "forms.namePh": "Name",
    "forms.phonePh": "phone number",
    "forms.emailPh": "Email Address",
    "forms.messagePh": "Tell us briefly about your project...",
    "forms.servicePick": "Select a service",
    "forms.s1": "Marketing & Ads",
    "forms.s2": "Branding & Design",
    "forms.s3": "Development",
    "forms.s4": "Full Package",
    "forms.send": "Send Request",
    "forms.quickBtn": "Quick Quote Request",

    "msgs.opening": "Hello Rubik Agency 👋\nI’d like a quote for:",
    "msgs.name": "Name",
    "msgs.phone": "Phone",
    "msgs.email": "Email",
    "msgs.service": "Service",
    "msgs.details": "Details",
    "msgs.thanks": "Thank you 🙏",

    "results.title": "Numbers & Results",
    "results.subtitle": "Quick indicators that reflect our experience and scale.",
    "results.r1": "Years of experience",
    "results.r2": "Completed projects",
    "results.r3": "Retainer clients",
    "results.r4": "Support availability",

  }
};

// ===== Language apply
function applyLang(lang){
  const dict = i18n[lang] || i18n.ar;

  document.documentElement.lang = lang;
  document.documentElement.dir  = (lang === "ar") ? "rtl" : "ltr";

  $("#bootstrapCss").href = (lang === "ar") ? BOOTSTRAP_RTL : BOOTSTRAP_LTR;

  document.body.style.fontFamily = (lang === "ar")
    ? '"Tajawal","Inter",system-ui,-apple-system,"Segoe UI",Arial,sans-serif'
    : '"Inter","Tajawal",system-ui,-apple-system,"Segoe UI",Arial,sans-serif';

  $$("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = dict[key] ?? "";
  });

  $$("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    el.setAttribute("placeholder", dict[key] ?? "");
  });

  $("#langLabel").textContent = (lang === "ar") ? "EN" : "AR";

  // Update WhatsApp button default message for current language
  $("#waBtn").href = makeWhatsAppUrl(lang, {
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });

  localStorage.setItem("rubik_lang", lang);
}

function currentLang(){
  return localStorage.getItem("rubik_lang") || "ar";
}

// ===== Theme
function applyTheme(theme){
  const t = (theme === THEME_DARK) ? THEME_DARK : THEME_LIGHT;
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("rubik_theme", t);
  const icon = $("#themeBtn i");
  const label = $("#themeLabel");
  if (t === THEME_DARK){
    icon.className = "bi bi-sun";
    label.textContent = "Light";
  } else {
    icon.className = "bi bi-moon";
    label.textContent = "Dark";
  }
}
function currentTheme(){
  return localStorage.getItem("rubik_theme") || THEME_LIGHT;
}

// ===== WhatsApp message builder
function makeWhatsAppMessage(lang, payload){
  const dict = i18n[lang] || i18n.ar;

  const lines = [];
  lines.push(dict["msgs.opening"]);
  lines.push("");
  if (payload.name)   lines.push(`${dict["msgs.name"]}: ${payload.name}`);
  if (payload.phone)  lines.push(`${dict["msgs.phone"]}: ${payload.phone}`);
  if (payload.email)  lines.push(`${dict["msgs.email"]}: ${payload.email}`);
  if (payload.service)lines.push(`${dict["msgs.service"]}: ${payload.service}`);
  if (payload.message)lines.push(`${dict["msgs.details"]}: ${payload.message}`);
  lines.push("");
  lines.push(dict["msgs.thanks"]);

  return lines.join("\n");
}

function makeWhatsAppUrl(lang, payload){
  const text = makeWhatsAppMessage(lang, payload);
  return `https://wa.me/${RUBIK_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// ===== Smooth scroll
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== Year
$("#year").textContent = new Date().getFullYear();

// ===== Counter animation
const counters = $$('[data-count]');
const runCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  let current = 0;
  const step = Math.max(1, Math.floor(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = current;
    }
  }, 18);
};
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });
counters.forEach(c => counterObs.observe(c));

// ===== Reveal on scroll
const revealItems = $$(".reveal");
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(it => revealObs.observe(it));

// ===== Forms -> WhatsApp redirect
function showMsg(el, msg, ok=true){
  el.textContent = msg;
  el.className = ok ? "text-success" : "text-danger";
}

function openWhatsApp(lang, payload){
  const url = makeWhatsAppUrl(lang, payload);
  window.open(url, "_blank", "noopener,noreferrer");
}

// Quick form (name + phone only)
$("#quickForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const lang = currentLang();

  const fd = new FormData(e.target);
  const payload = {
    name: (fd.get("name") || "").toString().trim(),
    phone: (fd.get("phone") || "").toString().trim(),
    email: "",
    service: (lang === "ar") ? "طلب عرض سعر سريع" : "Quick quote request",
    message: ""
  };

  showMsg($("#quickMsg"), lang === "ar"
    ? "تم الإرسال ✅ سيتم فتح واتساب الآن..."
    : "Sent ✅ Opening WhatsApp now..."
  );

  // Open WhatsApp
  openWhatsApp(lang, payload);

  e.target.reset();
});

// Contact form (full)
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const lang = currentLang();

  const fd = new FormData(e.target);
  const payload = {
    name: (fd.get("name") || "").toString().trim(),
    phone: (fd.get("phone") || "").toString().trim(),
    email: (fd.get("email") || "").toString().trim(),
    service: (fd.get("service") || "").toString().trim(),
    message: (fd.get("message") || "").toString().trim()
  };

  if (!payload.service) {
    showMsg($("#formMsg"), lang === "ar"
      ? "اختر الخدمة المطلوبة أولاً."
      : "Please select a service."
    , false);
    return;
  }

  showMsg($("#formMsg"), lang === "ar"
    ? "تم الإرسال ✅ سيتم فتح واتساب الآن..."
    : "Sent ✅ Opening WhatsApp now..."
  );

  // Update WA button too
  $("#waBtn").href = makeWhatsAppUrl(lang, payload);

  // Open WhatsApp
  openWhatsApp(lang, payload);

  e.target.reset();
});

// ===== Language toggle
$("#langBtn").addEventListener("click", () => {
  const lang = currentLang();
  applyLang(lang === "ar" ? "en" : "ar");
});

// Theme toggle
$("#themeBtn").addEventListener("click", () => {
  const theme = currentTheme();
  applyTheme(theme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT);
});

// ===== Init
applyLang(currentLang());
applyTheme(currentTheme());
