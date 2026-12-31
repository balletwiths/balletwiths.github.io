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
      contact: "Contact me",
contactDesc: "For questions, suggestions and ballet-related enquiries.",
email: "Email",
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
      contact: "İletişim",
contactDesc: "Sorularınız, önerileriniz ve baleyle ilgili konular için.",
email: "E-posta",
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
      contactDesc: "Voor vragen, suggesties en balletgerelateerde zaken.",
email: "E-mail",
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
      contactDesc: "Pour toute question, suggestion ou demande concernant le ballet.",
email: "E-mail",
      train: "S’ENTRAÎNER",
create: "CRÉER",
discover: "DÉCOUVRIR",
learn: "APPRENDRE",
listen: "ÉCOUTER",
grow: "PROGRESSER",
reflect: "RÉFLÉCHIR",
plan: "PLANIFIER",
practiceDesc: "Échauffement, barre, milieu et récupération.",
atelierDesc: "Créez vos propres enchaînements et cours.",
dictionaryDesc: "Explorez la terminologie du ballet classique.",
classroomDesc: "Quiz, vocabulaire et révision technique.",
musicDesc: "Musicalité, rythme, tempo et comptes.",
journalDesc: "Retracez votre parcours personnel en ballet.",
notesDesc: "Conservez vos corrections, découvertes et inspirations.",
plannerDesc: "Organisez vos cours, séances de pratique et rappels.",
welcome: "Bienvenue dans votre studio",
welcomeDesc: "Un espace pour chaque danseur, chaque méthode et chaque étape du parcours.",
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
      contactDesc: "Per domande, suggerimenti e richieste relative al balletto.",
email: "E-mail",
      train: "ALLENARSI",
create: "CREARE",
discover: "SCOPRIRE",
learn: "IMPARARE",
listen: "ASCOLTARE",
grow: "CRESCERE",
reflect: "RIFLETTERE",
plan: "PIANIFICARE",
practiceDesc: "Riscaldamento, sbarra, centro e recupero.",
atelierDesc: "Crea le tue combinazioni e lezioni.",
dictionaryDesc: "Esplora la terminologia del balletto classico.",
classroomDesc: "Quiz, vocabolario e ripasso della tecnica.",
musicDesc: "Musicalità, ritmo, tempo e conteggi.",
journalDesc: "Documenta il tuo percorso personale nel balletto.",
notesDesc: "Conserva le tue correzioni, scoperte e ispirazioni.",
plannerDesc: "Organizza le tue lezioni, sessioni di pratica e promemoria.",
welcome: "Benvenuti nel vostro studio",
welcomeDesc: "Uno spazio per ogni danzatore, ogni metodo e ogni fase del percorso.",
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
      contactDesc: "للأسئلة والاقتراحات والاستفسارات المتعلقة بالباليه.",
email: "البريد الإلكتروني",
      train: "تدرّب",
create: "ابتكر",
discover: "اكتشف",
learn: "تعلّم",
listen: "استمع",
grow: "تطوّر",
reflect: "تأمّل",
plan: "خطّط",
practiceDesc: "الإحماء، والتمارين على البار، وتمارين الوسط، والاستشفاء.",
atelierDesc: "صمّم مجموعات حركاتك ودروسك الخاصة.",
dictionaryDesc: "استكشف مصطلحات الباليه الكلاسيكي.",
classroomDesc: "اختبارات ومفردات ومراجعة التقنية.",
musicDesc: "الحس الموسيقي والإيقاع والسرعة والعدّ.",
journalDesc: "وثّق رحلتك الشخصية في الباليه.",
notesDesc: "احتفظ بتصحيحاتك واكتشافاتك ومصادر إلهامك.",
plannerDesc: "نظّم دروسك وجلسات تدريبك وتذكيراتك.",
welcome: "مرحبًا بك في الاستوديو الخاص بك",
welcomeDesc: "مساحة لكل راقص، ولكل منهج، ولكل مرحلة من الرحلة.",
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

    zh: {contactDesc: "如有任何问题、建议或芭蕾相关咨询，欢迎联系。",
email: "电子邮件",
      train: "训练",
create: "创作",
discover: "探索",
learn: "学习",
listen: "聆听",
grow: "成长",
reflect: "反思",
plan: "规划",
practiceDesc: "热身、把杆练习、中间练习与恢复。",
atelierDesc: "设计自己的动作组合和课程。",
dictionaryDesc: "探索古典芭蕾术语。",
classroomDesc: "测验、术语学习与技术复习。",
musicDesc: "音乐表现力、节奏、速度与拍数。",
journalDesc: "记录你的个人芭蕾之旅。",
notesDesc: "保存你的动作纠正、发现与灵感。",
plannerDesc: "安排课程、练习和提醒事项。",
welcome: "欢迎来到你的芭蕾工作室",
welcomeDesc: "为每一位舞者、每一种训练体系和每一个成长阶段而设的空间。",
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

    ja: {contactDesc: "ご質問、ご提案、バレエに関するお問い合わせはこちらへ。",
email: "メール",
      train: "練習",
create: "創作",
discover: "発見",
learn: "学習",
listen: "聴く",
grow: "成長",
reflect: "振り返り",
plan: "計画",
practiceDesc: "ウォームアップ、バー、センター、クールダウン。",
atelierDesc: "自分だけのコンビネーションやレッスンを作りましょう。",
dictionaryDesc: "クラシックバレエの用語を学びましょう。",
classroomDesc: "クイズ、用語学習、テクニックの復習。",
musicDesc: "音楽性、リズム、テンポ、カウント。",
journalDesc: "あなた自身のバレエの歩みを記録しましょう。",
notesDesc: "指摘された修正点、発見、ひらめきを残しましょう。",
plannerDesc: "レッスン、練習、リマインダーを管理しましょう。",
welcome: "あなたのスタジオへようこそ",
welcomeDesc: "すべてのダンサー、すべてのメソッド、そして成長のあらゆる段階のための場所。",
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
      contactDesc: "질문, 제안 및 발레 관련 문의를 환영합니다.",
email: "이메일",
      train: "연습",
create: "창작",
discover: "발견",
learn: "학습",
listen: "감상",
grow: "성장",
reflect: "돌아보기",
plan: "계획",
practiceDesc: "워밍업, 바, 센터 연습 및 회복.",
atelierDesc: "나만의 동작 조합과 수업을 만들어 보세요.",
dictionaryDesc: "클래식 발레 용어를 살펴보세요.",
classroomDesc: "퀴즈, 용어 학습 및 테크닉 복습.",
musicDesc: "음악성, 리듬, 템포와 카운트.",
journalDesc: "나만의 발레 여정을 기록하세요.",
notesDesc: "교정 사항, 발견과 영감을 기록하세요.",
plannerDesc: "수업, 연습 일정과 알림을 관리하세요.",
welcome: "당신의 스튜디오에 오신 것을 환영합니다",
welcomeDesc: "모든 무용수, 모든 메소드, 그리고 여정의 모든 단계를 위한 공간.",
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
      contactDesc: "Для вопросов, предложений и обращений, связанных с балетом.",
email: "Электронная почта",
      train: "ТРЕНИРОВАТЬСЯ",
create: "СОЗДАВАТЬ",
discover: "ОТКРЫВАТЬ",
learn: "УЧИТЬСЯ",
listen: "СЛУШАТЬ",
grow: "РАЗВИВАТЬСЯ",
reflect: "ОСМЫСЛЯТЬ",
plan: "ПЛАНИРОВАТЬ",
practiceDesc: "Разминка, упражнения у станка, на середине зала и восстановление.",
atelierDesc: "Создавайте собственные комбинации и уроки.",
dictionaryDesc: "Изучайте терминологию классического балета.",
classroomDesc: "Тесты, терминология и повторение техники.",
musicDesc: "Музыкальность, ритм, темп и счёт.",
journalDesc: "Записывайте историю своего балетного пути.",
notesDesc: "Сохраняйте замечания, открытия и источники вдохновения.",
plannerDesc: "Планируйте уроки, тренировки и напоминания.",
welcome: "Добро пожаловать в вашу студию",
welcomeDesc: "Пространство для каждого танцора, каждой методики и каждого этапа пути.",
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
      contactDesc: "Для запитань, пропозицій та звернень, пов’язаних із балетом.",
email: "Електронна пошта",
      train: "ТРЕНУВАТИСЯ",
create: "СТВОРЮВАТИ",
discover: "ВІДКРИВАТИ",
learn: "НАВЧАТИСЯ",
listen: "СЛУХАТИ",
grow: "РОЗВИВАТИСЯ",
reflect: "ОСМИСЛЮВАТИ",
plan: "ПЛАНУВАТИ",
practiceDesc: "Розминка, вправи біля станка, на середині залу та відновлення.",
atelierDesc: "Створюйте власні комбінації та уроки.",
dictionaryDesc: "Вивчайте термінологію класичного балету.",
classroomDesc: "Тести, термінологія та повторення техніки.",
musicDesc: "Музикальність, ритм, темп і рахунок.",
journalDesc: "Записуйте історію свого балетного шляху.",
notesDesc: "Зберігайте зауваження, відкриття та джерела натхнення.",
plannerDesc: "Плануйте уроки, тренування та нагадування.",
welcome: "Ласкаво просимо до вашої студії",
welcomeDesc: "Простір для кожного танцівника, кожної методики та кожного етапу шляху.",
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
      contactDesc: "Für Fragen, Anregungen und Anfragen rund um das Ballett.",
email: "E-Mail",
      train: "TRAINIEREN",
create: "GESTALTEN",
discover: "ENTDECKEN",
learn: "LERNEN",
listen: "HÖREN",
grow: "WACHSEN",
reflect: "REFLEKTIEREN",
plan: "PLANEN",
practiceDesc: "Aufwärmen, Stange, Mitte und Regeneration.",
atelierDesc: "Gestalte deine eigenen Kombinationen und Unterrichtsstunden.",
dictionaryDesc: "Entdecke die Terminologie des klassischen Balletts.",
classroomDesc: "Quiz, Fachbegriffe und Wiederholung der Technik.",
musicDesc: "Musikalität, Rhythmus, Tempo und Zählzeiten.",
journalDesc: "Dokumentiere deinen persönlichen Ballettweg.",
notesDesc: "Halte deine Korrekturen, Entdeckungen und Inspirationen fest.",
plannerDesc: "Organisiere deine Unterrichtsstunden, Übungen und Erinnerungen.",
welcome: "Willkommen in deinem Studio",
welcomeDesc: "Ein Raum für alle Tanzenden, jede Methode und jede Etappe des Weges.",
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
      contactDesc: "W sprawie pytań, sugestii i zapytań dotyczących baletu.",
email: "E-mail",
      train: "TRENUJ",
create: "TWÓRZ",
discover: "ODKRYWAJ",
learn: "UCZ SIĘ",
listen: "SŁUCHAJ",
grow: "ROZWIJAJ SIĘ",
reflect: "ROZMYŚLAJ",
plan: "PLANUJ",
practiceDesc: "Rozgrzewka, ćwiczenia przy drążku, na środku sali i regeneracja.",
atelierDesc: "Twórz własne kombinacje i lekcje.",
dictionaryDesc: "Poznaj terminologię baletu klasycznego.",
classroomDesc: "Quizy, słownictwo i powtórki techniki.",
musicDesc: "Muzykalność, rytm, tempo i liczenie.",
journalDesc: "Dokumentuj swoją osobistą drogę baletową.",
notesDesc: "Zachowuj uwagi, odkrycia i inspiracje.",
plannerDesc: "Organizuj lekcje, sesje ćwiczeń i przypomnienia.",
welcome: "Witaj w swoim studiu",
welcomeDesc: "Przestrzeń dla każdego tancerza, każdej metody i każdego etapu drogi.",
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
