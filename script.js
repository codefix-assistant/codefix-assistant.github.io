/* =========================================================
   Settings you can edit
   ========================================================= */

// Social links: paste the full https:// URL. An empty value hides that button.
const FACEBOOK_URL = "";
const INSTAGRAM_URL = "";
const X_URL = "";
const TIKTOK_URL = "";
const TELEGRAM_URL = "https://t.me/CFix24Bot";

// WhatsApp number (international format, digits only).
const WHATSAPP_NUMBER = "218922195158";

// Technology badges (shown as-is in both languages).
const TECH = ["Python", "JavaScript", "HTML/CSS", "Automation"];

/* =========================================================
   All page text, in one place. "CodeFix Assistant" is never translated.
   ========================================================= */
const I18N = {
  en: {
    docTitle: "CodeFix Assistant | Bug fixing & Python automation",
    metaDesc: "Debugging, script updates, Python automation and small custom tools — reviewed carefully before any work begins.",
    skip: "Skip to content",
    navLabel: "Sections",
    langLabel: "Language",
    navServices: "Services",
    navAbout: "About",
    navWhy: "Why us",
    navProcess: "How it works",
    navFaq: "FAQ",
    navContact: "Contact",

    heroTitleA: "Broken code?",
    heroTitleB: "Let's fix it.",
    heroLead: "Debugging, script updates, Python automation and small custom tools — reviewed carefully before any work begins.",
    ctaWhatsapp: "Message us on WhatsApp",
    ctaTelegram: "Message us on Telegram",
    ctaProcess: "See how it works",
    termTag: "Example",
    termCaption: "Example: a Python function fails with a NameError, the typo is corrected, and the tests pass.",

    servicesTitle: "Services",
    bugT: "Bug fixing",
    bugD: "We find and fix errors in your code.",
    scriptT: "Script updates",
    scriptD: "We edit and update your existing scripts.",
    autoT: "Python & automation",
    autoD: "Python scripts that handle repetitive tasks for you.",
    toolT: "Small programs & tools",
    toolD: "Custom small programs and tools built for your needs.",
    largeT: "Larger project",
    largeD: "We review the full project first, then agree on scope, timeline and price before any work starts.",
    techTitle: "Technologies we work with",

    // Service dialogs
    whatToSend: "What to send",
    requestWa: "Request on WhatsApp",
    close: "Close",
    svc: {
      bug: {
        send: ["The code or file", "The full error message", "What the code should do"],
        msg: "[Bug fix]\nLanguage:\nProblem:\nError message:\n(I'll attach the code)",
      },
      script: {
        send: ["The current script", "The change you need in detail"],
        msg: "[Script update]\nLanguage:\nWhat the script does now:\nWhat I want changed:",
      },
      auto: {
        send: ["A description of the repetitive task", "Sample files or data"],
        msg: "[Automation]\nThe task I repeat:\nHow often:\nFiles/data involved:",
      },
      tool: {
        send: ["What the tool should do", "Which device or system"],
        msg: "[Small tool]\nWhat it should do:\nDevice/system:\nAny examples:",
      },
      large: {
        send: ["The project idea", "Required features", "Any existing files or designs"],
        msg: "[Larger project]\nProject idea:\nMain features:\nExisting files/designs:",
      },
    },

    aboutTitle: "About CodeFix Assistant",
    aboutP1: "CodeFix Assistant is a remote software service that helps people and businesses fix, improve and build code. Whether it's a single error stopping your script or a full project that needs planning, we start by understanding what you actually need — then deliver clean, working code.",
    aboutP2: "We combine careful engineering with modern AI-assisted development tools. Every change is reviewed and tested before it reaches you.",
    audienceTitle: "Who we work with",
    aud1: "Individuals & students",
    aud2: "Freelancers",
    aud3: "Small businesses & shops",
    aud4: "Startups & companies",
    aboutMotto: "From a one-line fix to a complete project.",

    whyTitle: "Why CodeFix",
    w1t: "Review first, price second",
    w1d: "We review your request before agreeing on anything.",
    w2t: "You own the code",
    w2d: "Everything we deliver is fully yours.",
    w3t: "Your code stays private",
    w3d: "Your files are used only for your request.",
    w4t: "Clear communication",
    w4d: "You know the status at every step.",

    processTitle: "How it works",
    p1t: "Send the details",
    p1d: "Describe what you need and attach the code or error message.",
    p2t: "We review",
    p2d: "We review what you sent and get back to you.",
    p3t: "Agreement for larger projects",
    p3d: "We review the full project and agree on scope, timeline and price before starting.",
    p4t: "Work & delivery",
    p4d: "We do the work and deliver it to you.",

    faqTitle: "Frequently asked questions",
    q1: "What should I send?",
    a1: "A short description, the code or files, any error message, and what you expect it to do.",
    q2: "How is the price decided?",
    a2: "After we review your request. The price is agreed before any work starts.",
    q3: "Which languages do you work with?",
    a3: "Mainly Python, plus JavaScript and simple web pages (HTML/CSS).",
    q4: "How long does it take?",
    a4: "It depends on the size of the task. We give you an estimate after the review.",
    q5: "Is my code safe with you?",
    a5: "Yes. Your files stay private and are used only for your request.",

    contactTitle: "Have code that needs fixing?",
    contactText: "Tell us what you need — we'll review it and reply.",
    socialLabel: "Social media",
    facebook: "Facebook",
    instagram: "Instagram",
    x: "X",
    tiktok: "TikTok",
    newTab: "(opens in a new tab)",
    footer: "© 2026 CodeFix Assistant",
  },

  ar: {
    docTitle: "CodeFix Assistant | إصلاح الأكواد وأتمتة بايثون",
    metaDesc: "إصلاح الأخطاء، تعديل السكربتات، أتمتة بايثون، وأدوات صغيرة مخصصة — بمراجعة دقيقة قبل بدء أي عمل.",
    skip: "انتقل إلى المحتوى",
    navLabel: "أقسام الصفحة",
    langLabel: "اللغة",
    navServices: "الخدمات",
    navAbout: "من نحن",
    navWhy: "لماذا نحن",
    navProcess: "طريقة العمل",
    navFaq: "أسئلة شائعة",
    navContact: "التواصل",

    heroTitleA: "كودك لا يعمل؟",
    heroTitleB: "نصلحه لك.",
    heroLead: "إصلاح الأخطاء، تعديل السكربتات، أتمتة بايثون، وأدوات صغيرة مخصصة — بمراجعة دقيقة قبل بدء أي عمل.",
    ctaWhatsapp: "راسلنا على واتساب",
    ctaTelegram: "راسلنا على تيليجرام",
    ctaProcess: "شاهد طريقة العمل",
    termTag: "مثال",
    termCaption: "مثال: دالة بايثون تفشل بخطأ NameError، ثم يُصحَّح الخطأ الإملائي وتنجح الاختبارات.",

    servicesTitle: "الخدمات",
    bugT: "إصلاح الأخطاء",
    bugD: "نكتشف أخطاء الكود ونصلحها.",
    scriptT: "تعديل السكربتات",
    scriptD: "نعدّل سكربتاتك الحالية ونحدّثها.",
    autoT: "بايثون والأتمتة",
    autoD: "سكربتات بايثون تنجز مهامك المتكررة تلقائياً.",
    toolT: "برامج وأدوات صغيرة",
    toolD: "نبني برامج وأدوات صغيرة حسب احتياجك.",
    largeT: "مشروع كبير",
    largeD: "نراجع المشروع كاملاً أولاً، ثم نتفق على المطلوب والمدة والسعر قبل بدء أي عمل.",
    techTitle: "التقنيات التي نعمل بها",

    // نوافذ الخدمات
    whatToSend: "ماذا ترسل",
    requestWa: "اطلب عبر واتساب",
    close: "إغلاق",
    svc: {
      bug: {
        send: ["الكود أو الملف", "رسالة الخطأ كاملة", "ما المتوقع أن يفعله الكود"],
        msg: "[إصلاح خطأ]\nلغة البرمجة:\nالمشكلة:\nرسالة الخطأ:\n(سأرفق الكود)",
      },
      script: {
        send: ["السكربت الحالي", "التعديل المطلوب بالتفصيل"],
        msg: "[تعديل سكربت]\nلغة البرمجة:\nماذا يفعل السكربت الآن:\nالتعديل المطلوب:",
      },
      auto: {
        send: ["وصف المهمة المتكررة", "أمثلة على الملفات أو البيانات"],
        msg: "[أتمتة]\nالمهمة التي أكررها:\nكم مرة:\nالملفات أو البيانات:",
      },
      tool: {
        send: ["ماذا يجب أن تفعل الأداة", "على أي جهاز أو نظام"],
        msg: "[أداة صغيرة]\nماذا يجب أن تفعل:\nالجهاز أو النظام:\nأمثلة إن وجدت:",
      },
      large: {
        send: ["فكرة المشروع", "الميزات المطلوبة", "أي ملفات أو تصميمات موجودة"],
        msg: "[مشروع كبير]\nفكرة المشروع:\nالميزات الأساسية:\nملفات أو تصميمات موجودة:",
      },
    },

    aboutTitle: "عن CodeFix Assistant",
    aboutP1: "CodeFix Assistant خدمة برمجية عن بُعد، تساعد الأفراد والشركات على إصلاح الأكواد وتطويرها وبنائها. سواء كان خطأً واحداً يوقف السكربت، أو مشروعاً كاملاً يحتاج تخطيطاً، نبدأ بفهم ما تحتاجه فعلاً، ثم نسلّمك كوداً نظيفاً يعمل.",
    aboutP2: "نجمع بين الهندسة الدقيقة وأدوات التطوير الحديثة المدعومة بالذكاء الاصطناعي، وكل تعديل نراجعه ونختبره قبل أن يصلك.",
    audienceTitle: "نعمل مع",
    aud1: "الأفراد والطلاب",
    aud2: "المستقلون",
    aud3: "المحلات والأعمال الصغيرة",
    aud4: "الشركات الناشئة والشركات",
    aboutMotto: "من إصلاح سطر واحد إلى مشروع متكامل.",

    whyTitle: "لماذا CodeFix",
    w1t: "نراجع أولاً، ثم السعر",
    w1d: "نراجع طلبك قبل الاتفاق على أي شيء.",
    w2t: "الكود ملكك",
    w2d: "كل ما نسلّمه ملكك بالكامل.",
    w3t: "خصوصية كودك",
    w3d: "ملفاتك تُستخدم لطلبك فقط.",
    w4t: "تواصل واضح",
    w4d: "تعرف حالة عملك في كل خطوة.",

    processTitle: "طريقة العمل",
    p1t: "أرسل التفاصيل",
    p1d: "اكتب ما تحتاجه، وأرفق الكود أو رسالة الخطأ.",
    p2t: "نراجع طلبك",
    p2d: "نراجع ما أرسلته ونرد عليك.",
    p3t: "اتفاق مسبق للمشاريع الكبيرة",
    p3d: "نراجع المشروع كاملاً، ونتفق على المطلوب والمدة والسعر قبل البدء.",
    p4t: "التنفيذ والتسليم",
    p4d: "ننفّذ العمل ونسلّمه لك.",

    faqTitle: "أسئلة شائعة",
    q1: "ماذا أرسل؟",
    a1: "وصفاً مختصراً، والكود أو الملفات، ورسالة الخطأ إن وجدت، وما تتوقع أن يفعله.",
    q2: "كيف يُحدَّد السعر؟",
    a2: "بعد مراجعة طلبك، ونتفق على السعر قبل بدء أي عمل.",
    q3: "ما لغات البرمجة التي تعملون بها؟",
    a3: "بايثون بشكل أساسي، إضافة إلى JavaScript وصفحات الويب البسيطة (HTML/CSS).",
    q4: "كم يستغرق العمل؟",
    a4: "حسب حجم المهمة، ونعطيك تقديراً بعد المراجعة.",
    q5: "هل كودي آمن معكم؟",
    a5: "نعم، ملفاتك تبقى خاصة وتُستخدم لطلبك فقط.",

    contactTitle: "عندك كود يحتاج إصلاحاً؟",
    contactText: "أخبرنا بما تحتاجه، وسنراجعه ونرد عليك.",
    socialLabel: "حساباتنا",
    facebook: "فيسبوك",
    instagram: "إنستغرام",
    x: "X",
    tiktok: "تيك توك",
    newTab: "(يفتح في نافذة جديدة)",
    footer: "© 2026 CodeFix Assistant",
  },
};

/* =========================================================
   Language
   ========================================================= */
const STORAGE_KEY = "codefix-lang";
const root = document.documentElement;
root.classList.add("js");

const SOCIAL = [
  { key: "facebook", url: FACEBOOK_URL },
  { key: "instagram", url: INSTAGRAM_URL },
  { key: "x", url: X_URL },
  { key: "tiktok", url: TIKTOK_URL },
];

function pickInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") return saved;
  } catch (e) { /* storage unavailable */ }
  const pref = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  return pref.toLowerCase().startsWith("ar") ? "ar" : "en";
}

function renderSocial(t) {
  const list = document.getElementById("social");
  const items = SOCIAL.filter((s) => s.url.trim()).map((s) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = s.url.trim();
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = t[s.key];
    a.setAttribute("aria-label", t[s.key] + " " + t.newTab);
    li.append(a);
    return li;
  });
  list.replaceChildren(...items);
  list.setAttribute("aria-label", t.socialLabel);
  list.hidden = items.length === 0;
}

function setLanguage(lang) {
  const t = I18N[lang];
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.docTitle;
  document.querySelector('meta[name="description"]').setAttribute("content", t.metaDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t[el.dataset.i18nAria]);
  });
  document.querySelectorAll(".wa-link").forEach((a) => {
    a.setAttribute("aria-label", t.ctaWhatsapp + " " + t.newTab);
  });
  const tg = document.getElementById("tg-link");
  tg.hidden = !TELEGRAM_URL;
  tg.href = TELEGRAM_URL;
  tg.setAttribute("aria-label", t.ctaTelegram + " " + t.newTab);
  document.querySelectorAll(".lang button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  renderSocial(t);
  if (dialog.open) renderDialog(dialog.dataset.service);
}

/* =========================================================
   Service dialogs
   ========================================================= */
const dialog = document.getElementById("svc-dialog");
let dialogOpener = null;

function waUrl(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function renderDialog(id) {
  const t = I18N[root.lang];
  const s = t.svc[id];
  const card = document.querySelector('.card-btn[data-service="' + id + '"]').closest(".card");
  dialog.dataset.service = id;
  document.getElementById("dlg-icon").textContent = card.querySelector(".icon").textContent;
  document.getElementById("dlg-title").textContent = t[id + "T"];
  document.getElementById("dlg-desc").textContent = t[id + "D"];
  document.getElementById("dlg-list").replaceChildren(
    ...s.send.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    })
  );
  const wa = document.getElementById("dlg-wa");
  wa.href = waUrl(s.msg);
  wa.setAttribute("aria-label", t.requestWa + " " + t.newTab);
}

document.querySelectorAll(".card-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    dialogOpener = btn;
    renderDialog(btn.dataset.service);
    dialog.showModal();
  });
});

dialog.querySelector(".dlg-close").addEventListener("click", () => dialog.close());

// Click on the backdrop (outside the inner panel) closes the dialog.
// Both press and release must be on the backdrop, so a text selection
// dragged out of the panel doesn't close it.
let pressedBackdrop = false;
dialog.addEventListener("pointerdown", (e) => { pressedBackdrop = e.target === dialog; });
dialog.addEventListener("click", (e) => {
  if (e.target === dialog && pressedBackdrop) dialog.close();
  pressedBackdrop = false;
});

// Esc closes natively; always return focus to the card that opened it.
dialog.addEventListener("close", () => {
  if (dialogOpener) dialogOpener.focus();
});

document.querySelectorAll(".lang button").forEach((b) => {
  b.addEventListener("click", () => {
    setLanguage(b.dataset.lang);
    try { localStorage.setItem(STORAGE_KEY, b.dataset.lang); } catch (e) { /* not saved */ }
  });
});

/* =========================================================
   Tech badges
   ========================================================= */
document.getElementById("tech-list").replaceChildren(
  ...TECH.map((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  })
);

setLanguage(pickInitialLanguage());

/* =========================================================
   Reveal on scroll
   ========================================================= */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

revealEls.forEach((el) => {
  const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--d", Math.min(siblings.indexOf(el), 4) * 0.08 + "s");
});

if (reduceMotion) {
  revealEls.forEach((el) => el.classList.add("in"));
} else {
  let pending = Array.from(revealEls);
  let ticking = false;
  const check = () => {
    ticking = false;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const limit = atBottom ? Infinity : window.innerHeight * 0.94;
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < limit) { el.classList.add("in"); return false; }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(check); }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  check();
}

/* =========================================================
   Terminal demo (always English code). Types once, then stops.
   Each line: [mode, [[class, text], ...]]   mode: "type" | "print"
   ========================================================= */
const TERMINAL = [
  ["type",  [["t-prompt", "$ "], ["t-cmd", "cat stats.py"]]],
  ["print", [["t-kw", "def "], ["t-fn", "average"], ["", "(nums):"]]],
  ["print", [["", "    "], ["t-kw", "return "], ["", "sum(nums) / len(num)"]]],
  ["type",  [["t-prompt", "$ "], ["t-cmd", "python stats.py"]]],
  ["print", [["t-err", "Traceback (most recent call last):"]]],
  ["print", [["t-com", '  File "stats.py", line 2, in average']]],
  ["print", [["t-err", "NameError: name 'num' is not defined"]]],
  ["type",  [["t-com", "# fix: typo in variable name"]]],
  ["print", [["t-del", "-    return sum(nums) / len(num)"]]],
  ["print", [["t-add", "+    return sum(nums) / len(nums)"]]],
  ["type",  [["t-prompt", "$ "], ["t-cmd", "pytest -q"]]],
  ["print", [["t-ok", "✓ tests passed"]]],
];

(function runTerminal() {
  const code = document.getElementById("term-code");
  const cursor = document.createElement("span");
  cursor.className = "cursor";

  function span(cls, text) {
    const s = document.createElement("span");
    if (cls) s.className = cls;
    s.textContent = text;
    return s;
  }

  if (reduceMotion) {
    TERMINAL.forEach(([, parts], i) => {
      parts.forEach(([cls, text]) => code.append(span(cls, text)));
      if (i < TERMINAL.length - 1) code.append("\n");
    });
    return;
  }

  let line = 0;
  code.append(cursor);

  function nextLine() {
    if (line >= TERMINAL.length) return;
    const [mode, parts] = TERMINAL[line];
    if (line > 0) code.insertBefore(document.createTextNode("\n"), cursor);

    if (mode === "print") {
      parts.forEach(([cls, text]) => code.insertBefore(span(cls, text), cursor));
      line++;
      setTimeout(nextLine, 260);
      return;
    }

    // "type": prompt prints instantly, the rest is typed character by character
    let p = 0;
    let c = 0;
    let current = null;
    function typeChar() {
      if (p >= parts.length) {
        line++;
        setTimeout(nextLine, 450);
        return;
      }
      const [cls, text] = parts[p];
      if (!current) { current = span(cls, ""); code.insertBefore(current, cursor); }
      if (cls === "t-prompt") {
        current.textContent = text;
        c = text.length;
      } else {
        current.textContent += text[c++];
      }
      if (c >= text.length) { p++; c = 0; current = null; }
      setTimeout(typeChar, cls === "t-prompt" ? 120 : 38 + Math.random() * 40);
    }
    typeChar();
  }

  setTimeout(nextLine, 700);
})();
