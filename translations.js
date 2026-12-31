(() => {
  const languages = {
    en: "English",
    nl: "Nederlands",
    fr: "Français",
    it: "Italiano",
    ar: "العربية",
    zh: "中文",
    ja: "日本語",
    ko: "한국어",
    ru: "Русский",
    uk: "Українська",
    de: "Deutsch",
    pl: "Polski",
tr: "Türkçe"
  };

  const translations = {
    en: {
      train: "TRAIN",
create: "CREATE",
discover: "DISCOVER",
learn: "LEARN",
listen: "LISTEN",
grow: "GROW",
reflect: "REFLECT",
plan: "PLAN",
practiceDesc: "Warm-up, barre, centre and recovery.",
atelierDesc: "Design your own combinations and classes.",
dictionaryDesc: "Explore classical ballet terminology.",
classroomDesc: "Quizzes, vocabulary and technique revision.",
musicDesc: "Musicality, rhythm, tempo and counts.",
journalDesc: "Record your personal ballet journey.",
notesDesc: "Preserve your corrections, discoveries and inspiration.",
plannerDesc: "Organise your classes, practice sessions and reminders.",
welcome: "Welcome to your studio",
welcomeDesc: "A space for every dancer, every method and every stage of the journey.",
      home: "Home",
      language: "Language",
      subtitle: "The Art of Classical Ballet",
      tagline: "Grace · Knowledge · Artistry",
      practice: "Guided Practice",
      atelier: "The Combination Atelier",
      dictionary: "Ballet Dictionary",
      classroom: "The Ballet Classroom",
      music: "Music Studio",
      journal: "My Ballet Journal"
    },
    tr: {
      train: "ANTRENMAN",
create: "YARAT",
discover: "KEŞFET",
learn: "ÖĞREN",
listen: "DİNLE",
grow: "GELİŞ",
reflect: "DEĞERLENDİR",
plan: "PLANLA",
practiceDesc: "Isınma, bar, merkez çalışmaları ve toparlanma.",
atelierDesc: "Kendi kombinasyonlarını ve derslerini oluştur.",
dictionaryDesc: "Klasik bale terminolojisini keşfet.",
classroomDesc: "Testler, bale terimleri ve teknik tekrarları.",
musicDesc: "Müzikalite, ritim, tempo ve sayımlar.",
journalDesc: "Kendi bale yolculuğunu kaydet.",
notesDesc: "Düzeltmelerini, keşiflerini ve ilham kaynaklarını sakla.",
plannerDesc: "Derslerini, çalışmalarını ve hatırlatmalarını düzenle.",
welcome: "Stüdyona hoş geldin",
welcomeDesc: "Her dansçıya, her yönteme ve yolculuğun her aşamasına açık bir alan.",
      home: "Ana Sayfa",
      language: "Dil",
      subtitle: "Klasik Bale Sanatı",
      tagline: "Zarafet · Bilgi · Sanat",
      practice: "Rehberli Bale Çalışmaları",
      atelier: "Kombinasyon Atölyesi",
      dictionary: "Bale Sözlüğü",
      classroom: "Bale Sınıfı",
      music: "Müzik Stüdyosu",
      journal: "Bale Günlüğüm",
      notes: "Bale Notlarım",
      planner: "Bale Planlayıcım",
      contact: "İletişim"
    },
    nl: {
      train: "TRAINEN",
create: "CREËREN",
discover: "ONTDEKKEN",
learn: "LEREN",
listen: "LUISTEREN",
grow: "GROEIEN",
reflect: "REFLECTEREN",
plan: "PLANNEN",
practiceDesc: "Warming-up, barre, centre en herstel.",
atelierDesc: "Ontwerp je eigen combinaties en lessen.",
dictionaryDesc: "Ontdek de klassieke balletterminologie.",
classroomDesc: "Quizzen, woordenschat en techniekherhaling.",
musicDesc: "Muzikaliteit, ritme, tempo en tellen.",
journalDesc: "Leg je persoonlijke balletreis vast.",
notesDesc: "Bewaar je correcties, ontdekkingen en inspiratie.",
plannerDesc: "Organiseer je lessen, oefensessies en herinneringen.",
welcome: "Welkom in je studio",
welcomeDesc: "Een plek voor iedere danser, iedere methode en iedere fase van de reis.",
notes: "Mijn balletnotities",
planner: "Mijn balletplanner",
contact: "Contact",
      home: "Home",
      language: "Taal",
      subtitle: "De kunst van het klassieke ballet",
      tagline: "Gratie · Kennis · Kunstzinnigheid",
      practice: "Begeleide oefeningen",
      atelier: "Het combinatieatelier",
      dictionary: "Balletwoordenboek",
      classroom: "Het balletklaslokaal",
      music: "Muziekstudio",
      journal: "Mijn balletdagboek"
    },

    fr: {
      home: "Accueil",
      language: "Langue",
      subtitle: "L’art du ballet classique",
      tagline: "Grâce · Savoir · Art",
      practice: "Pratique guidée",
      atelier: "L’atelier des enchaînements",
      dictionary: "Dictionnaire de ballet",
      classroom: "La classe de ballet",
      music: "Studio musical",
      journal: "Mon journal de ballet"
    },

    it: {
      home: "Home",
      language: "Lingua",
      subtitle: "L’arte del balletto classico",
      tagline: "Grazia · Conoscenza · Arte",
      practice: "Pratica guidata",
      atelier: "L’atelier delle combinazioni",
      dictionary: "Dizionario di balletto",
      classroom: "L’aula di balletto",
      music: "Studio musicale",
      journal: "Il mio diario di balletto"
    },

    ar: {
      home: "الرئيسية",
      language: "اللغة",
      subtitle: "فن الباليه الكلاسيكي",
      tagline: "الرشاقة · المعرفة · الفن",
      practice: "التدريب الموجّه",
      atelier: "ورشة التمارين المركّبة",
      dictionary: "قاموس الباليه",
      classroom: "صف الباليه",
      music: "استوديو الموسيقى",
      journal: "يومياتي في الباليه"
    },

    zh: {
      home: "首页",
      language: "语言",
      subtitle: "古典芭蕾艺术",
      tagline: "优雅 · 知识 · 艺术",
      practice: "指导练习",
      atelier: "芭蕾组合工作室",
      dictionary: "芭蕾词典",
      classroom: "芭蕾课堂",
      music: "音乐工作室",
      journal: "我的芭蕾日记"
    },

    ja: {
      home: "ホーム",
      language: "言語",
      subtitle: "クラシックバレエの芸術",
      tagline: "優雅さ · 知識 · 芸術性",
      practice: "ガイド付き練習",
      atelier: "コンビネーション・アトリエ",
      dictionary: "バレエ辞典",
      classroom: "バレエ教室",
      music: "音楽スタジオ",
      journal: "私のバレエ日記"
    },

    ko: {
      home: "홈",
      language: "언어",
      subtitle: "클래식 발레의 예술",
      tagline: "우아함 · 지식 · 예술성",
      practice: "가이드 연습",
      atelier: "콤비네이션 아틀리에",
      dictionary: "발레 사전",
      classroom: "발레 교실",
      music: "음악 스튜디오",
      journal: "나의 발레 일기"
    },

    ru: {
      home: "Главная",
      language: "Язык",
      subtitle: "Искусство классического балета",
      tagline: "Грация · Знание · Артистизм",
      practice: "Практические занятия",
      atelier: "Мастерская комбинаций",
      dictionary: "Балетный словарь",
      classroom: "Балетный класс",
      music: "Музыкальная студия",
      journal: "Мой балетный дневник"
    },

    uk: {
      home: "Головна",
      language: "Мова",
      subtitle: "Мистецтво класичного балету",
      tagline: "Грація · Знання · Артистизм",
      practice: "Практичні заняття",
      atelier: "Майстерня комбінацій",
      dictionary: "Балетний словник",
      classroom: "Балетний клас",
      music: "Музична студія",
      journal: "Мій балетний щоденник"
    },

    de: {
      home: "Startseite",
      language: "Sprache",
      subtitle: "Die Kunst des klassischen Balletts",
      tagline: "Anmut · Wissen · Kunst",
      practice: "Angeleitete Übungen",
      atelier: "Das Kombinationsatelier",
      dictionary: "Ballettwörterbuch",
      classroom: "Das Ballettklassenzimmer",
      music: "Musikstudio",
      journal: "Mein Balletttagebuch"
    },

    pl: {
      home: "Strona główna",
      language: "Język",
      subtitle: "Sztuka baletu klasycznego",
      tagline: "Gracja · Wiedza · Artyzm",
      practice: "Ćwiczenia z instruktażem",
      atelier: "Pracownia kombinacji",
      dictionary: "Słownik baletowy",
      classroom: "Klasa baletowa",
      music: "Studio muzyczne",
      journal: "Mój dziennik baletowy"
    }
  };
const extraTranslations = {
  en: ["My Ballet Notes", "My Ballet Planner", "Contact me"],
  nl: ["Mijn balletaantekeningen", "Mijn balletplanner", "Neem contact met mij op"],
  fr: ["Mes notes de ballet", "Mon agenda de ballet", "Contactez-moi"],
  it: ["I miei appunti di balletto", "La mia agenda di balletto", "Contattami"],
  ar: ["ملاحظاتي عن الباليه", "مخطط الباليه الخاص بي", "تواصل معي"],
  zh: ["我的芭蕾笔记", "我的芭蕾计划", "联系我"],
  ja: ["私のバレエノート", "私のバレエ手帳", "お問い合わせ"],
  ko: ["나의 발레 노트", "나의 발레 플래너", "문의하기"],
  ru: ["Мои балетные заметки", "Мой балетный планер", "Связаться со мной"],
  uk: ["Мої балетні нотатки", "Мій балетний планер", "Зв’язатися зі мною"],
  de: ["Meine Ballettnotizen", "Mein Ballettplaner", "Kontaktiere mich"],
  pl: ["Moje notatki baletowe", "Mój planer baletowy", "Skontaktuj się ze mną"]
};

Object.entries(extraTranslations).forEach(([code, values]) => {
  Object.assign(translations[code], {
    notes: values[0],
    planner: values[1],
    contact: values[2]
  });
});
  let currentLanguage = "en";

  try {
    currentLanguage =
      localStorage.getItem("balletLanguage") || "en";
  } catch (error) {}

  if (!languages[currentLanguage]) {
    currentLanguage = "en";
  }

  function translate(key) {
    return translations[currentLanguage]?.[key]
      ?? translations.en[key]
      ?? key;
  }

  function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
      currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]")
      .forEach(element => {
        element.textContent =
          translate(element.dataset.i18n);
      });

    const selector =
      document.getElementById("languageSelector");

    if (selector) {
      selector.value = currentLanguage;
    }
  }

  function setLanguage(code) {
    if (!languages[code]) return;

    currentLanguage = code;

    try {
      localStorage.setItem("balletLanguage", code);
    } catch (error) {}

    applyLanguage();
  }

  window.BalletLanguage = {
    languages,
    translate,
    setLanguage,
    applyLanguage,
    getLanguage: () => currentLanguage
  };

  function initialise() {
    const selector =
      document.getElementById("languageSelector");

    if (selector) {
      selector.replaceChildren();

      Object.entries(languages)
        .forEach(([code, name]) => {
          const option =
            document.createElement("option");

          option.value = code;
          option.textContent = name;
          selector.appendChild(option);
        });

      selector.addEventListener("change", () => {
        setLanguage(selector.value);
      });
    }

    applyLanguage();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", initialise
    );
  } else {
    initialise();
  }
})();
