(() => {
  const languages = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  pt: "Português",
  tr: "Türkçe",
  ru: "Русский",
  uk: "Українська",
  ar: "العربية",
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
hi: "हिन्दी",
th: "ไทย"
};

  const translations = {
    en: {
      disclaimerTitle: "A note on ballet training",
disclaimerText: "Ballet with S. is designed to complement professional ballet instruction, not replace it. It provides supplementary resources for home practice, revision and artistic development. Always practise within your abilities and seek guidance from a qualified ballet teacher.",
      personalisation: "Personalisation Studio",
personalisationDesc: "Make this little ballet world your own.",
personalise: "PERSONALISE",
sparkles: "Sparkles",
enableSparkles: "Enable sparkles",
sparkleColor: "Sparkle colour",
sparkleGlow: "Inner glow",
sparkleGlowOuter: "Outer glow",
restoreDefaults: "Restore defaults",
preferencesSaved: "Your preferences have been saved.",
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
    es: {
  contact: "Contacto",
  contactDesc: "Para preguntas, sugerencias y consultas relacionadas con el ballet.",
  email: "Correo electrónico",
  train: "ENTRENAR",
  create: "CREAR",
  discover: "DESCUBRIR",
  learn: "APRENDER",
  listen: "ESCUCHAR",
  grow: "PROGRESAR",
  reflect: "REFLEXIONAR",
  plan: "PLANIFICAR",
  practiceDesc: "Calentamiento, barra, centro y recuperación.",
  atelierDesc: "Diseña tus propias combinaciones y clases.",
  dictionaryDesc: "Explora la terminología del ballet clásico.",
  classroomDesc: "Cuestionarios, vocabulario y repaso de la técnica.",
  musicDesc: "Musicalidad, ritmo, tempo y tiempos musicales.",
  journalDesc: "Registra tu trayectoria personal en el ballet.",
  notesDesc: "Conserva tus correcciones, descubrimientos e inspiración.",
  plannerDesc: "Organiza tus clases, sesiones de práctica y recordatorios.",
  welcome: "Te damos la bienvenida a tu estudio",
  welcomeDesc: "Un espacio para cada bailarín, cada método y cada etapa del camino.",
  home: "Inicio",
  language: "Idioma",
  subtitle: "El arte del ballet clásico",
  tagline: "Gracia · Conocimiento · Arte",
  practice: "Práctica guiada",
  atelier: "El taller de combinaciones",
  dictionary: "Diccionario de ballet",
  classroom: "El aula de ballet",
  music: "Estudio musical",
  journal: "Mi diario de ballet",
  notes: "Mis notas de ballet",
  planner: "Mi agenda de ballet"
},
    pt: {
  contact: "Contacto",
  contactDesc: "Para perguntas, sugestões e informações relacionadas com o ballet.",
  email: "Correio eletrónico",
  train: "TREINAR",
  create: "CRIAR",
  discover: "DESCOBRIR",
  learn: "APRENDER",
  listen: "OUVIR",
  grow: "EVOLUIR",
  reflect: "REFLETIR",
  plan: "PLANEAR",
  practiceDesc: "Aquecimento, barra, centro e recuperação.",
  atelierDesc: "Cria as tuas próprias combinações e aulas.",
  dictionaryDesc: "Explora a terminologia do ballet clássico.",
  classroomDesc: "Questionários, vocabulário e revisão da técnica.",
  musicDesc: "Musicalidade, ritmo, tempo e contagens.",
  journalDesc: "Regista o teu percurso pessoal no ballet.",
  notesDesc: "Guarda as tuas correções, descobertas e inspirações.",
  plannerDesc: "Organiza as tuas aulas, sessões de prática e lembretes.",
  welcome: "Bem-vindo ao teu estúdio",
  welcomeDesc: "Um espaço para cada bailarino, cada método e cada etapa do percurso.",
  home: "Início",
  language: "Idioma",
  subtitle: "A arte do ballet clássico",
  tagline: "Graça · Conhecimento · Arte",
  practice: "Prática guiada",
  atelier: "O atelier de combinações",
  dictionary: "Dicionário de ballet",
  classroom: "A sala de aula de ballet",
  music: "Estúdio musical",
  journal: "O meu diário de ballet",
  notes: "As minhas notas de ballet",
  planner: "A minha agenda de ballet"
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

  const practiceKeys = [
  "personalise", "dressingRoom", "dressingRoomDesc",
  "prepare", "warmup", "warmupDesc",
  "foundation", "barre", "barreDesc",
  "balance", "centre", "centreDesc",
  "control", "adagio", "adagioDesc",
  "elevation", "petitAllegro", "petitAllegroDesc",
  "flight", "grandAllegro", "grandAllegroDesc",
  "recover", "cooldown", "cooldownDesc",
  "restore", "postClassStretching", "postClassStretchingDesc"
];

const practiceTranslations = {
  en: [
    "PERSONALISE", "The Dressing Room", "Personalise your character.",
    "PREPARE", "Warm-up", "Prepare your body for class.",
    "FOUNDATION", "Barre", "Develop strength, alignment and technique.",
    "BALANCE", "Centre", "Explore balance and coordination.",
    "CONTROL", "Adagio", "Develop grace, stability and control.",
    "ELEVATION", "Petit Allegro", "Practise light and precise jumps.",
    "FLIGHT", "Grand Allegro", "Explore expansive travelling jumps.",
    "RECOVER", "Cool-down", "Gradually release muscular tension.",
    "RESTORE", "Post-class Stretching", "Restore mobility and flexibility."
  ],

  nl: [
    "PERSONALISEER", "De kleedkamer", "Personaliseer je personage.",
    "BEREID JE VOOR", "Warming-up", "Bereid je lichaam voor op de les.",
    "BASIS", "Barre", "Ontwikkel kracht, uitlijning en techniek.",
    "BALANS", "Centre", "Ontdek balans en coördinatie.",
    "CONTROLE", "Adagio", "Ontwikkel gratie, stabiliteit en controle.",
    "SPRONGKRACHT", "Petit Allegro", "Oefen lichte en precieze sprongen.",
    "VLUCHT", "Grand Allegro", "Ontdek grote, verplaatsende sprongen.",
    "HERSTEL", "Cooling-down", "Verminder geleidelijk de spierspanning.",
    "ONTSPAN", "Rekken na de les", "Herstel mobiliteit en flexibiliteit."
  ],

  fr: [
    "PERSONNALISER", "Le vestiaire", "Personnalisez votre personnage.",
    "PRÉPARATION", "Échauffement", "Préparez votre corps pour le cours.",
    "FONDAMENTAUX", "Barre", "Développez la force, l’alignement et la technique.",
    "ÉQUILIBRE", "Milieu", "Explorez l’équilibre et la coordination.",
    "MAÎTRISE", "Adage", "Développez la grâce, la stabilité et la maîtrise.",
    "ÉLÉVATION", "Petit Allegro", "Travaillez des sauts légers et précis.",
    "ENVOL", "Grand Allegro", "Explorez les grands sauts avec déplacement.",
    "RÉCUPÉRATION", "Retour au calme", "Relâchez progressivement les tensions musculaires.",
    "DÉTENTE", "Étirements après le cours", "Retrouvez mobilité et souplesse."
  ],

  it: [
    "PERSONALIZZA", "Il camerino", "Personalizza il tuo personaggio.",
    "PREPARAZIONE", "Riscaldamento", "Prepara il corpo per la lezione.",
    "FONDAMENTI", "Sbarra", "Sviluppa forza, allineamento e tecnica.",
    "EQUILIBRIO", "Centro", "Esplora equilibrio e coordinazione.",
    "CONTROLLO", "Adagio", "Sviluppa grazia, stabilità e controllo.",
    "ELEVAZIONE", "Petit Allegro", "Esercitati con salti leggeri e precisi.",
    "VOLO", "Grand Allegro", "Esplora ampi salti con spostamento.",
    "RECUPERO", "Defaticamento", "Rilascia gradualmente la tensione muscolare.",
    "RIGENERAZIONE", "Stretching dopo la lezione", "Ripristina mobilità e flessibilità."
  ],

  ar: [
    "تخصيص", "غرفة تبديل الملابس", "خصص شخصيتك.",
    "استعداد", "الإحماء", "هيئ جسمك للدرس.",
    "الأساسيات", "تمارين البار", "طور القوة والمحاذاة والتقنية.",
    "التوازن", "تمارين الوسط", "استكشف التوازن والتنسيق الحركي.",
    "التحكم", "أداجيو", "طور الرشاقة والثبات والتحكم.",
    "الارتفاع", "بيتي أليغرو", "تدرب على القفزات الخفيفة والدقيقة.",
    "التحليق", "غراند أليغرو", "استكشف القفزات الواسعة مع الانتقال.",
    "التعافي", "التهدئة", "خفف التوتر العضلي تدريجياً.",
    "الاستعادة", "تمارين الإطالة بعد الدرس", "استعد القدرة على الحركة والمرونة."
  ],

  zh: [
    "个性化", "更衣室", "自定义你的角色。",
    "准备", "热身", "为芭蕾课程做好身体准备。",
    "基础", "把杆练习", "培养力量、身体对位和技巧。",
    "平衡", "中间练习", "探索平衡与协调能力。",
    "控制", "慢板练习", "培养优雅、稳定性和控制力。",
    "腾跃", "小跳练习", "练习轻盈而精准的跳跃。",
    "飞跃", "大跳练习", "探索大幅度的移动跳跃。",
    "恢复", "放松练习", "逐渐释放肌肉紧张。",
    "舒展", "课后拉伸", "恢复活动能力和柔韧性。"
  ],

  ja: [
    "カスタマイズ", "更衣室", "キャラクターをカスタマイズしましょう。",
    "準備", "ウォームアップ", "レッスンに向けて体を準備しましょう。",
    "基礎", "バーレッスン", "筋力、アライメント、技術を養いましょう。",
    "バランス", "センターレッスン", "バランスと協調性を養いましょう。",
    "コントロール", "アダージオ", "優雅さ、安定性、コントロールを養いましょう。",
    "跳躍", "プティ・アレグロ", "軽やかで正確なジャンプを練習しましょう。",
    "飛翔", "グラン・アレグロ", "大きく移動するジャンプを練習しましょう。",
    "回復", "クールダウン", "筋肉の緊張を徐々にほぐしましょう。",
    "リラックス", "レッスン後のストレッチ", "可動性と柔軟性を取り戻しましょう。"
  ],

  ko: [
    "꾸미기", "탈의실", "나만의 캐릭터를 꾸며 보세요.",
    "준비", "워밍업", "수업을 위해 몸을 준비하세요.",
    "기초", "바 연습", "근력, 신체 정렬 및 테크닉을 향상시키세요.",
    "균형", "센터 연습", "균형 감각과 협응력을 기르세요.",
    "조절", "아다지오", "우아함, 안정성 및 조절 능력을 기르세요.",
    "도약", "쁘띠 알레그로", "가볍고 정확한 점프를 연습하세요.",
    "비상", "그랑 알레그로", "크게 이동하는 점프를 연습하세요.",
    "회복", "쿨다운", "근육의 긴장을 서서히 풀어 주세요.",
    "이완", "수업 후 스트레칭", "가동성과 유연성을 회복하세요."
  ],

  ru: [
    "ПЕРСОНАЛИЗАЦИЯ", "Гардеробная", "Настройте своего персонажа.",
    "ПОДГОТОВКА", "Разминка", "Подготовьте тело к занятию.",
    "ОСНОВА", "Экзерсис у станка", "Развивайте силу, правильную постановку корпуса и технику.",
    "РАВНОВЕСИЕ", "Экзерсис на середине", "Развивайте равновесие и координацию.",
    "КОНТРОЛЬ", "Адажио", "Развивайте грацию, устойчивость и контроль.",
    "ПРЫЖКИ", "Маленькое аллегро", "Отрабатывайте лёгкие и точные прыжки.",
    "ПОЛЁТ", "Большое аллегро", "Осваивайте большие прыжки с продвижением.",
    "ВОССТАНОВЛЕНИЕ", "Заминка", "Постепенно снимайте мышечное напряжение.",
    "РАССЛАБЛЕНИЕ", "Растяжка после занятия", "Восстанавливайте подвижность и гибкость."
  ],

  uk: [
    "ПЕРСОНАЛІЗАЦІЯ", "Гардеробна", "Налаштуйте свого персонажа.",
    "ПІДГОТОВКА", "Розминка", "Підготуйте тіло до заняття.",
    "ОСНОВА", "Екзерсис біля станка", "Розвивайте силу, правильне положення тіла й техніку.",
    "РІВНОВАГА", "Екзерсис на середині", "Розвивайте рівновагу та координацію.",
    "КОНТРОЛЬ", "Адажіо", "Розвивайте грацію, стійкість і контроль.",
    "СТРИБКИ", "Мале алегро", "Відпрацьовуйте легкі й точні стрибки.",
    "ПОЛІТ", "Велике алегро", "Опануйте великі стрибки з переміщенням.",
    "ВІДНОВЛЕННЯ", "Заминка", "Поступово знімайте м’язове напруження.",
    "РОЗСЛАБЛЕННЯ", "Розтягування після заняття", "Відновлюйте рухливість і гнучкість."
  ],
  es: [
  "PERSONALIZAR", "El vestuario", "Personaliza tu personaje.",
  "PREPARAR", "Calentamiento", "Prepara tu cuerpo para la clase.",
  "BASE", "Barra", "Desarrolla fuerza, alineación y técnica.",
  "EQUILIBRIO", "Centro", "Desarrolla el equilibrio y la coordinación.",
  "CONTROL", "Adagio", "Desarrolla gracia, estabilidad y control.",
  "SALTOS", "Petit allegro", "Practica saltos ligeros y precisos.",
  "VUELO", "Grand allegro", "Domina los grandes saltos con desplazamiento.",
  "RECUPERACIÓN", "Vuelta a la calma", "Reduce gradualmente la tensión muscular.",
  "RELAJACIÓN", "Estiramientos después de clase", "Recupera la movilidad y la flexibilidad."
],

pt: [
  "PERSONALIZAR", "O camarim", "Personaliza a tua personagem.",
  "PREPARAR", "Aquecimento", "Prepara o teu corpo para a aula.",
  "BASE", "Barra", "Desenvolve força, alinhamento e técnica.",
  "EQUILÍBRIO", "Centro", "Desenvolve o equilíbrio e a coordenação.",
  "CONTROLO", "Adagio", "Desenvolve graça, estabilidade e controlo.",
  "SALTOS", "Petit allegro", "Pratica saltos leves e precisos.",
  "VOO", "Grand allegro", "Domina os grandes saltos com deslocação.",
  "RECUPERAÇÃO", "Retorno à calma", "Reduz gradualmente a tensão muscular.",
  "RELAXAMENTO", "Alongamentos após a aula", "Recupera a mobilidade e a flexibilidade."
],

  de: [
    "PERSONALISIEREN", "Die Garderobe", "Gestalte deinen Charakter.",
    "VORBEREITUNG", "Aufwärmen", "Bereite deinen Körper auf den Unterricht vor.",
    "GRUNDLAGEN", "Stangentraining", "Entwickle Kraft, Körperausrichtung und Technik.",
    "BALANCE", "Mitte", "Erkunde Gleichgewicht und Koordination.",
    "KONTROLLE", "Adagio", "Entwickle Anmut, Stabilität und Kontrolle.",
    "SPRUNGHÖHE", "Petit Allegro", "Übe leichte und präzise Sprünge.",
    "FLUG", "Grand Allegro", "Erkunde raumgreifende Sprünge.",
    "ERHOLUNG", "Abwärmen", "Löse allmählich muskuläre Spannungen.",
    "REGENERATION", "Dehnen nach dem Unterricht", "Stelle Beweglichkeit und Flexibilität wieder her."
  ],

  pl: [
    "PERSONALIZACJA", "Garderoba", "Spersonalizuj swoją postać.",
    "PRZYGOTOWANIE", "Rozgrzewka", "Przygotuj ciało do zajęć.",
    "PODSTAWY", "Ćwiczenia przy drążku", "Rozwijaj siłę, prawidłowe ustawienie ciała i technikę.",
    "RÓWNOWAGA", "Ćwiczenia na środku", "Rozwijaj równowagę i koordynację.",
    "KONTROLA", "Adagio", "Rozwijaj grację, stabilność i kontrolę.",
    "UNIESIENIE", "Petit Allegro", "Ćwicz lekkie i precyzyjne skoki.",
    "LOT", "Grand Allegro", "Poznawaj obszerne skoki z przemieszczaniem.",
    "REGENERACJA", "Wyciszenie", "Stopniowo zmniejszaj napięcie mięśniowe.",
    "ROZLUŹNIENIE", "Rozciąganie po zajęciach", "Przywróć mobilność i elastyczność."
  ],

  tr: [
    "KİŞİSELLEŞTİR", "Soyunma Odası", "Karakterini kişiselleştir.",
    "HAZIRLIK", "Isınma", "Vücudunu derse hazırla.",
    "TEMEL", "Bar Çalışmaları", "Gücünü, vücut hizanı ve tekniğini geliştir.",
    "DENGE", "Orta Çalışmaları", "Denge ve koordinasyonunu geliştir.",
    "KONTROL", "Adagio", "Zarafet, istikrar ve kontrolünü geliştir.",
    "YÜKSELİŞ", "Petit Allegro", "Hafif ve kontrollü sıçramalar çalış.",
    "UÇUŞ", "Grand Allegro", "Geniş ve ilerleyerek yapılan sıçramaları keşfet.",
    "TOPARLANMA", "Soğuma", "Kas gerginliğini yavaşça azalt.",
    "ESNEKLİK", "Ders Sonrası Esneme", "Hareket kabiliyetini ve esnekliğini geri kazan."
  ]
};

Object.entries(practiceTranslations).forEach(([lang, values]) => {
  practiceKeys.forEach((key, index) => {
    translations[lang][key] = values[index];
  });
});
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
  const dressingStatusTranslations = {
  en: [
    "Your dancer has been saved.",
    "Unable to save on this device.",
    "Default appearance restored. Save to keep it.",
    "Choose a custom colour"
  ],
  de: [
    "Dein Tänzer wurde gespeichert.",
    "Speichern auf diesem Gerät nicht möglich.",
    "Standardaussehen wiederhergestellt. Speichere es, um es beizubehalten.",
    "Eigene Farbe auswählen"
  ],
  es: [
    "Tu personaje se ha guardado.",
    "No se puede guardar en este dispositivo.",
    "Apariencia predeterminada restaurada. Guarda para conservarla.",
    "Elige un color personalizado"
  ],
  fr: [
    "Ton personnage a été enregistré.",
    "Impossible d’enregistrer sur cet appareil.",
    "Apparence par défaut restaurée. Enregistre-la pour la conserver.",
    "Choisir une couleur personnalisée"
  ],
  it: [
    "Il tuo personaggio è stato salvato.",
    "Impossibile salvare su questo dispositivo.",
    "Aspetto predefinito ripristinato. Salva per mantenerlo.",
    "Scegli un colore personalizzato"
  ],
  nl: [
    "Je danser is opgeslagen.",
    "Opslaan op dit apparaat is niet mogelijk.",
    "Standaarduiterlijk hersteld. Sla op om het te behouden.",
    "Kies een aangepaste kleur"
  ],
  pl: [
    "Twoja postać została zapisana.",
    "Nie można zapisać na tym urządzeniu.",
    "Przywrócono domyślny wygląd. Zapisz, aby go zachować.",
    "Wybierz własny kolor"
  ],
  pt: [
    "A tua personagem foi guardada.",
    "Não é possível guardar neste dispositivo.",
    "Aspeto predefinido restaurado. Guarda para o manter.",
    "Escolhe uma cor personalizada"
  ],
  tr: [
    "Dansçınız kaydedildi.",
    "Bu cihazda kaydedilemiyor.",
    "Varsayılan görünüm geri yüklendi. Korumak için kaydedin.",
    "Özel bir renk seçin"
  ],
  ru: [
    "Ваш персонаж сохранён.",
    "Не удалось сохранить на этом устройстве.",
    "Внешний вид по умолчанию восстановлен. Сохраните его.",
    "Выберите свой цвет"
  ],
  uk: [
    "Вашого персонажа збережено.",
    "Не вдалося зберегти на цьому пристрої.",
    "Стандартний вигляд відновлено. Збережіть його.",
    "Виберіть власний колір"
  ],
  ar: [
    "تم حفظ شخصيتك.",
    "تعذر الحفظ على هذا الجهاز.",
    "تمت استعادة المظهر الافتراضي. احفظه للاحتفاظ به.",
    "اختر لونًا مخصصًا"
  ],
  zh: [
    "你的舞者已保存。",
    "无法在此设备上保存。",
    "已恢复默认外观。请保存以保留。",
    "选择自定义颜色"
  ],
  ja: [
    "ダンサーが保存されました。",
    "この端末では保存できません。",
    "初期設定の外見に戻しました。保持するには保存してください。",
    "カスタムカラーを選択"
  ],
  ko: [
    "댄서가 저장되었습니다.",
    "이 기기에서는 저장할 수 없습니다.",
    "기본 외형이 복원되었습니다. 유지하려면 저장하세요.",
    "사용자 지정 색상 선택"
  ]
};

Object.entries(dressingStatusTranslations).forEach(([code, values]) => {
  Object.assign(translations[code], {
    drSaved: values[0],
    drSaveError: values[1],
    drRestored: values[2],
    drCustomColour: values[3]
  });
});
  const dressingColourTranslations = {
  en: [
    ["Very fair", "Fair", "Medium", "Tan", "Deep", "Very deep"],
    ["Black", "Dark brown", "Light brown", "Auburn", "Blonde", "Grey", "White"]
  ],
  de: [
    ["Sehr hell", "Hell", "Mittel", "Gebräunt", "Dunkel", "Sehr dunkel"],
    ["Schwarz", "Dunkelbraun", "Hellbraun", "Rotbraun", "Blond", "Grau", "Weiß"]
  ],
  es: [
    ["Muy clara", "Clara", "Media", "Bronceada", "Oscura", "Muy oscura"],
    ["Negro", "Castaño oscuro", "Castaño claro", "Castaño rojizo", "Rubio", "Gris", "Blanco"]
  ],
  fr: [
    ["Très claire", "Claire", "Intermédiaire", "Mate", "Foncée", "Très foncée"],
    ["Noir", "Brun foncé", "Châtain clair", "Auburn", "Blond", "Gris", "Blanc"]
  ],
  it: [
    ["Molto chiara", "Chiara", "Media", "Abbronzata", "Scura", "Molto scura"],
    ["Nero", "Castano scuro", "Castano chiaro", "Castano ramato", "Biondo", "Grigio", "Bianco"]
  ],
  nl: [
    ["Zeer licht", "Licht", "Medium", "Getint", "Donker", "Zeer donker"],
    ["Zwart", "Donkerbruin", "Lichtbruin", "Roodbruin", "Blond", "Grijs", "Wit"]
  ],
  pl: [
    ["Bardzo jasna", "Jasna", "Średnia", "Opalona", "Ciemna", "Bardzo ciemna"],
    ["Czarne", "Ciemnobrązowe", "Jasnobrązowe", "Kasztanowe", "Blond", "Siwe", "Białe"]
  ],
  pt: [
    ["Muito clara", "Clara", "Média", "Bronzeada", "Escura", "Muito escura"],
    ["Preto", "Castanho escuro", "Castanho claro", "Castanho acobreado", "Loiro", "Cinzento", "Branco"]
  ],
  tr: [
    ["Çok açık", "Açık", "Orta", "Bronz", "Koyu", "Çok koyu"],
    ["Siyah", "Koyu kahverengi", "Açık kahverengi", "Kızıl kahverengi", "Sarı", "Gri", "Beyaz"]
  ],
  ru: [
    ["Очень светлая", "Светлая", "Средняя", "Загорелая", "Тёмная", "Очень тёмная"],
    ["Чёрный", "Тёмно-каштановый", "Светло-каштановый", "Рыже-каштановый", "Блонд", "Седой", "Белый"]
  ],
  uk: [
    ["Дуже світла", "Світла", "Середня", "Засмагла", "Темна", "Дуже темна"],
    ["Чорний", "Темно-каштановий", "Світло-каштановий", "Рудо-каштановий", "Блонд", "Сивий", "Білий"]
  ],
  ar: [
    ["فاتحة جدًا", "فاتحة", "متوسطة", "برونزية", "داكنة", "داكنة جدًا"],
    ["أسود", "بني داكن", "بني فاتح", "بني محمر", "أشقر", "رمادي", "أبيض"]
  ],
  zh: [
    ["极浅肤色", "浅肤色", "中等肤色", "小麦肤色", "深肤色", "极深肤色"],
    ["黑色", "深棕色", "浅棕色", "红棕色", "金色", "灰色", "白色"]
  ],
  ja: [
    ["非常に明るい", "明るい", "中間", "小麦色", "濃い", "非常に濃い"],
    ["黒", "ダークブラウン", "ライトブラウン", "赤褐色", "金髪", "グレー", "白"]
  ],
  ko: [
    ["매우 밝은 피부", "밝은 피부", "중간 피부", "그을린 피부", "어두운 피부", "매우 어두운 피부"],
    ["검정", "진한 갈색", "밝은 갈색", "적갈색", "금발", "회색", "흰색"]
  ]
};

Object.entries(dressingColourTranslations).forEach(([code, values]) => {
  ["skin", "hair"].forEach((category, groupIndex) => {
    values[groupIndex].forEach((name, index) => {
      translations[code]["drColour_" + category + "_" + index] = name;
    });
  });
});

  const dressingLabelKeys = [
  "drSkin", "drHair", "drOutfit",
  "drSkirt", "drTights", "drShoes",
  "drSkinColour", "drHairColour",
  "drOutfitColour", "drSkirtColour",
  "drTightsColour", "drShoesColour",
  "drViewingAngle", "drFront",
  "drSide", "drBack", "drSave",
  "drReset", "drNoSkirt",
  "drWrapSkirt", "drPullOnSkirt"
];

const dressingLabelTranslations = {
  en: [
    "Skin", "Hair", "Outfit",
    "Skirt", "Tights", "Shoes",
    "Skin tone", "Hair colour",
    "Outfit colour", "Skirt colour",
    "Tights colour", "Shoe colour",
    "Viewing angle", "Front",
    "Side", "Back", "Save",
    "Reset", "No skirt",
    "Wrap skirt", "Pull-on skirt"
  ],
  de: [
    "Haut", "Haare", "Trikot",
    "Rock", "Strumpfhose", "Schuhe",
    "Hautton", "Haarfarbe",
    "Trikotfarbe", "Rockfarbe",
    "Strumpfhosenfarbe", "Schuhfarbe",
    "Ansicht", "Vorne",
    "Seite", "Hinten", "Speichern",
    "Zurücksetzen", "Ohne Rock",
    "Wickelrock", "Schlupfrock"
  ],
  es: [
    "Piel", "Cabello", "Maillot",
    "Falda", "Medias", "Zapatillas",
    "Tono de piel", "Color de cabello",
    "Color del maillot", "Color de falda",
    "Color de medias", "Color de zapatillas",
    "Ángulo de visión", "Frente",
    "Lado", "Espalda", "Guardar",
    "Restablecer", "Sin falda",
    "Falda cruzada", "Falda elástica"
  ],
  fr: [
    "Peau", "Cheveux", "Justaucorps",
    "Jupe", "Collants", "Chaussons",
    "Teint", "Couleur des cheveux",
    "Couleur du justaucorps", "Couleur de la jupe",
    "Couleur des collants", "Couleur des chaussons",
    "Angle de vue", "Face",
    "Profil", "Dos", "Enregistrer",
    "Réinitialiser", "Sans jupe",
    "Jupe portefeuille", "Jupe à enfiler"
  ],
  it: [
    "Pelle", "Capelli", "Body",
    "Gonna", "Collant", "Scarpette",
    "Tonalità della pelle", "Colore dei capelli",
    "Colore del body", "Colore della gonna",
    "Colore dei collant", "Colore delle scarpette",
    "Angolo di visuale", "Fronte",
    "Lato", "Retro", "Salva",
    "Ripristina", "Senza gonna",
    "Gonna a portafoglio", "Gonna elasticizzata"
  ],
  nl: [
    "Huid", "Haar", "Balletpak",
    "Rok", "Maillot", "Schoenen",
    "Huidskleur", "Haarkleur",
    "Kleur balletpak", "Kleur rok",
    "Kleur maillot", "Kleur schoenen",
    "Kijkhoek", "Voor",
    "Zij", "Achter", "Opslaan",
    "Herstellen", "Geen rok",
    "Wikkelrok", "Instaprok"
  ],
  pl: [
    "Skóra", "Włosy", "Trykot",
    "Spódnica", "Rajstopy", "Baletki",
    "Odcień skóry", "Kolor włosów",
    "Kolor trykotu", "Kolor spódnicy",
    "Kolor rajstop", "Kolor baletek",
    "Widok", "Przód",
    "Bok", "Tył", "Zapisz",
    "Przywróć", "Bez spódnicy",
    "Spódnica kopertowa", "Spódnica na gumce"
  ],
  pt: [
    "Pele", "Cabelo", "Maillot",
    "Saia", "Collants", "Sapatilhas",
    "Tom de pele", "Cor do cabelo",
    "Cor do maillot", "Cor da saia",
    "Cor dos collants", "Cor das sapatilhas",
    "Ângulo de visão", "Frente",
    "Lado", "Costas", "Guardar",
    "Repor", "Sem saia",
    "Saia de trespasse", "Saia elástica"
  ],
  tr: [
    "Ten", "Saç", "Bale mayosu",
    "Etek", "Külotlu çorap", "Bale patiği",
    "Ten rengi", "Saç rengi",
    "Mayo rengi", "Etek rengi",
    "Çorap rengi", "Patik rengi",
    "Görüş açısı", "Ön",
    "Yan", "Arka", "Kaydet",
    "Sıfırla", "Eteksiz",
    "Bağlamalı etek", "Lastikli etek"
  ],
  ru: [
    "Кожа", "Волосы", "Купальник",
    "Юбка", "Колготки", "Балетки",
    "Тон кожи", "Цвет волос",
    "Цвет купальника", "Цвет юбки",
    "Цвет колготок", "Цвет балеток",
    "Ракурс", "Спереди",
    "Сбоку", "Сзади", "Сохранить",
    "Сбросить", "Без юбки",
    "Юбка с запахом", "Юбка на резинке"
  ],
  uk: [
    "Шкіра", "Волосся", "Купальник",
    "Спідниця", "Колготки", "Балетки",
    "Тон шкіри", "Колір волосся",
    "Колір купальника", "Колір спідниці",
    "Колір колготок", "Колір балеток",
    "Ракурс", "Спереду",
    "Збоку", "Ззаду", "Зберегти",
    "Скинути", "Без спідниці",
    "Спідниця із запахом", "Спідниця на гумці"
  ],
  ar: [
    "البشرة", "الشعر", "لباس الباليه",
    "التنورة", "الجوارب الطويلة", "حذاء الباليه",
    "لون البشرة", "لون الشعر",
    "لون اللباس", "لون التنورة",
    "لون الجوارب", "لون الحذاء",
    "زاوية العرض", "الأمام",
    "الجانب", "الخلف", "حفظ",
    "إعادة ضبط", "بدون تنورة",
    "تنورة ملفوفة", "تنورة بخصر مطاطي"
  ],
  zh: [
    "皮肤", "头发", "芭蕾舞衣",
    "舞裙", "连裤袜", "舞鞋",
    "肤色", "发色",
    "舞衣颜色", "舞裙颜色",
    "连裤袜颜色", "舞鞋颜色",
    "观察角度", "正面",
    "侧面", "背面", "保存",
    "重置", "无裙",
    "裹裙", "松紧腰裙"
  ],
  ja: [
    "肌", "髪", "レオタード",
    "スカート", "タイツ", "シューズ",
    "肌の色", "髪の色",
    "レオタードの色", "スカートの色",
    "タイツの色", "シューズの色",
    "表示角度", "正面",
    "側面", "背面", "保存",
    "リセット", "スカートなし",
    "巻きスカート", "プルオンスカート"
  ],
  ko: [
    "피부", "머리카락", "레오타드",
    "스커트", "타이츠", "발레 슈즈",
    "피부색", "머리 색상",
    "레오타드 색상", "스커트 색상",
    "타이츠 색상", "슈즈 색상",
    "보기 각도", "정면",
    "측면", "후면", "저장",
    "초기화", "스커트 없음",
    "랩 스커트", "풀온 스커트"
  ]
};

Object.entries(dressingLabelTranslations)
  .forEach(([code, values]) => {
    dressingLabelKeys.forEach((key, index) => {
      translations[code][key] = values[index];
    });
  });
  const conditioningKeys = [
  "condition",
  "conditioning",
  "conditioningDesc",
  "lengthen",
  "flexibility",
  "flexibilityDesc",
  "strengthen",
  "strength",
  "strengthDesc"
];

const conditioningTranslations = {
  en: [
    "CONDITION",
    "Flexibility & Strength",
    "Develop mobility, strength and control.",
    "LENGTHEN",
    "Flexibility",
    "Develop mobility and active flexibility.",
    "STRENGTHEN",
    "Strength",
    "Build stability, balance and muscular control."
  ],
  nl: [
    "CONDITIE",
    "Lenigheid & kracht",
    "Ontwikkel mobiliteit, kracht en controle.",
    "VERLENGEN",
    "Lenigheid",
    "Ontwikkel mobiliteit en actieve lenigheid.",
    "VERSTERKEN",
    "Kracht",
    "Ontwikkel stabiliteit, balans en spiercontrole."
  ],
  fr: [
    "CONDITIONNEMENT",
    "Souplesse et force",
    "Développez votre mobilité, votre force et votre contrôle.",
    "ALLONGER",
    "Souplesse",
    "Développez votre mobilité et votre souplesse active.",
    "RENFORCER",
    "Force",
    "Développez votre stabilité, votre équilibre et votre contrôle musculaire."
  ],
  it: [
    "PREPARAZIONE",
    "Flessibilità e forza",
    "Sviluppa mobilità, forza e controllo.",
    "ALLUNGARE",
    "Flessibilità",
    "Sviluppa mobilità e flessibilità attiva.",
    "RAFFORZARE",
    "Forza",
    "Sviluppa stabilità, equilibrio e controllo muscolare."
  ],
  de: [
    "KONDITION",
    "Beweglichkeit und Kraft",
    "Entwickle Beweglichkeit, Kraft und Kontrolle.",
    "DEHNEN",
    "Beweglichkeit",
    "Entwickle Mobilität und aktive Beweglichkeit.",
    "KRÄFTIGEN",
    "Kraft",
    "Verbessere Stabilität, Gleichgewicht und Muskelkontrolle."
  ],
  es: [
    "ACONDICIONAR",
    "Flexibilidad y fuerza",
    "Desarrolla movilidad, fuerza y control.",
    "ALARGAR",
    "Flexibilidad",
    "Desarrolla movilidad y flexibilidad activa.",
    "FORTALECER",
    "Fuerza",
    "Desarrolla estabilidad, equilibrio y control muscular."
  ],
  pt: [
    "CONDICIONAMENTO",
    "Flexibilidade e força",
    "Desenvolva mobilidade, força e controlo.",
    "ALONGAR",
    "Flexibilidade",
    "Desenvolva mobilidade e flexibilidade ativa.",
    "FORTALECER",
    "Força",
    "Desenvolva estabilidade, equilíbrio e controlo muscular."
  ],
  tr: [
    "KONDİSYON",
    "Esneklik ve kuvvet",
    "Hareket kabiliyetinizi, kuvvetinizi ve kontrolünüzü geliştirin.",
    "ESNETME",
    "Esneklik",
    "Hareket kabiliyetinizi ve aktif esnekliğinizi geliştirin.",
    "GÜÇLENDİRME",
    "Kuvvet",
    "Stabilite, denge ve kas kontrolünüzü geliştirin."
  ],
  ru: [
    "ПОДГОТОВКА",
    "Гибкость и сила",
    "Развивайте подвижность, силу и контроль движений.",
    "РАСТЯЖКА",
    "Гибкость",
    "Развивайте подвижность и активную гибкость.",
    "УКРЕПЛЕНИЕ",
    "Сила",
    "Развивайте устойчивость, равновесие и мышечный контроль."
  ],
  uk: [
    "ПІДГОТОВКА",
    "Гнучкість і сила",
    "Розвивайте рухливість, силу та контроль рухів.",
    "РОЗТЯГУВАННЯ",
    "Гнучкість",
    "Розвивайте рухливість та активну гнучкість.",
    "ЗМІЦНЕННЯ",
    "Сила",
    "Розвивайте стійкість, рівновагу та м’язовий контроль."
  ],
  pl: [
    "KONDYCJA",
    "Elastyczność i siła",
    "Rozwijaj mobilność, siłę i kontrolę ruchu.",
    "ROZCIĄGANIE",
    "Elastyczność",
    "Rozwijaj mobilność i aktywną elastyczność.",
    "WZMACNIANIE",
    "Siła",
    "Rozwijaj stabilność, równowagę i kontrolę mięśni."
  ],
  ar: [
    "الإعداد البدني",
    "المرونة والقوة",
    "طوّر قدرتك على الحركة والقوة والتحكم.",
    "الإطالة",
    "المرونة",
    "طوّر قدرتك على الحركة والمرونة النشطة.",
    "التقوية",
    "القوة",
    "طوّر الثبات والتوازن والتحكم العضلي."
  ],
  zh: [
    "体能训练",
    "柔韧性与力量",
    "提升活动能力、力量与控制力。",
    "伸展",
    "柔韧性",
    "提升活动能力与主动柔韧性。",
    "强化",
    "力量",
    "增强稳定性、平衡能力与肌肉控制力。"
  ],
  ja: [
    "コンディショニング",
    "柔軟性と筋力",
    "可動性、筋力、身体のコントロールを高めましょう。",
    "ストレッチ",
    "柔軟性",
    "可動性と能動的な柔軟性を高めましょう。",
    "強化",
    "筋力",
    "安定性、バランス、筋肉のコントロールを高めましょう。"
  ],
  ko: [
    "컨디셔닝",
    "유연성과 근력",
    "가동성, 근력 및 신체 조절 능력을 향상시키세요.",
    "스트레칭",
    "유연성",
    "가동성과 능동적 유연성을 향상시키세요.",
    "강화",
    "근력",
    "안정성, 균형 및 근육 조절 능력을 기르세요."
  ]
};

Object.entries(conditioningTranslations).forEach(([code, values]) => {
  if (!translations[code]) return;
  conditioningKeys.forEach((key, index) => {
    translations[code][key] = values[index];
  });
});
  const entranceTranslations = {
  en: ["Explore", "Return to previous page", "Return to entrance"],
  de: ["Entdecken", "Zurück zur vorherigen Seite", "Zurück zum Eingang"],
  es: ["Explorar", "Volver a la página anterior", "Volver a la entrada"],
  fr: ["Explorer", "Retour à la page précédente", "Retour à l’entrée"],
  it: ["Esplora", "Torna alla pagina precedente", "Torna all’ingresso"],
  nl: ["Ontdek", "Terug naar de vorige pagina", "Terug naar de ingang"],
  pl: ["Odkrywaj", "Wróć do poprzedniej strony", "Wróć do wejścia"],
  pt: ["Explorar", "Voltar à página anterior", "Voltar à entrada"],
  tr: ["Keşfet", "Önceki sayfaya dön", "Girişe dön"],
  ru: ["Исследовать", "Вернуться на предыдущую страницу", "Вернуться ко входу"],
  uk: ["Досліджувати", "Повернутися на попередню сторінку", "Повернутися до входу"],
  ar: ["استكشف", "العودة إلى الصفحة السابقة", "العودة إلى المدخل"],
  zh: ["探索", "返回上一页", "返回入口"],
  ja: ["探索する", "前のページに戻る", "入口に戻る"],
  ko: ["둘러보기", "이전 페이지로 돌아가기", "입구로 돌아가기"],
  hi: ["अन्वेषण करें", "पिछले पृष्ठ पर लौटें", "प्रवेश द्वार पर लौटें"],
  th: ["สำรวจ", "กลับไปยังหน้าก่อนหน้า", "กลับไปยังทางเข้า"]
};

Object.entries(entranceTranslations).forEach(([code, labels]) => {
if (!translations[code]) translations[code] = {};

  Object.assign(translations[code], {
    explore: labels[0],
    returnPrevious: labels[1],
    returnEntrance: labels[2]
  });
});
  const touchEffectsTranslations = {
  en: ["Touch Effects", "None", "Sparkles", "Swan feathers", "Sparkles & swan feathers"],
  de: ["Berührungseffekte", "Keine", "Funkeln", "Schwanenfedern", "Funkeln und Schwanenfedern"],
  es: ["Efectos táctiles", "Ninguno", "Destellos", "Plumas de cisne", "Destellos y plumas de cisne"],
  fr: ["Effets tactiles", "Aucun", "Scintillements", "Plumes de cygne", "Scintillements et plumes de cygne"],
  it: ["Effetti al tocco", "Nessuno", "Scintille", "Piume di cigno", "Scintille e piume di cigno"],
  nl: ["Aanraakeffecten", "Geen", "Sterretjes", "Zwanenveren", "Sterretjes en zwanenveren"],
  pl: ["Efekty dotykowe", "Brak", "Iskierki", "Łabędzie pióra", "Iskierki i łabędzie pióra"],
  pt: ["Efeitos de toque", "Nenhum", "Brilhos", "Penas de cisne", "Brilhos e penas de cisne"],
  tr: ["Dokunma efektleri", "Yok", "Işıltılar", "Kuğu tüyleri", "Işıltılar ve kuğu tüyleri"],
  ru: ["Эффекты касания", "Нет", "Искорки", "Лебединые перья", "Искорки и лебединые перья"],
  uk: ["Ефекти дотику", "Немає", "Іскорки", "Лебедині пера", "Іскорки та лебедині пера"],
  ar: ["تأثيرات اللمس", "بدون", "بريق", "ريش البجع", "بريق وريش البجع"],
  zh: ["触摸特效", "无", "闪光", "天鹅羽毛", "闪光与天鹅羽毛"],
  ja: ["タッチエフェクト", "なし", "きらめき", "白鳥の羽", "きらめきと白鳥の羽"],
  ko: ["터치 효과", "없음", "반짝임", "백조 깃털", "반짝임과 백조 깃털"],
  hi: ["स्पर्श प्रभाव", "कोई नहीं", "झिलमिलाहट", "हंस के पंख", "झिलमिलाहट और हंस के पंख"],
  th: ["เอฟเฟกต์การสัมผัส", "ไม่มี", "ประกายระยิบระยับ", "ขนหงส์", "ประกายระยิบระยับและขนหงส์"],
  vi: ["Hiệu ứng chạm", "Không có", "Ánh lấp lánh", "Lông thiên nga", "Ánh lấp lánh và lông thiên nga"],
  id: ["Efek sentuhan", "Tidak ada", "Kilauan", "Bulu angsa", "Kilauan dan bulu angsa"]
};

Object.entries(touchEffectsTranslations).forEach(([code, labels]) => {
  if (!translations[code]) return;

  Object.assign(translations[code], {
    touchEffects: labels[0],
    touchEffectsOff: labels[1],
    touchEffectsSparkles: labels[2],
    touchEffectsFeathers: labels[3],
    touchEffectsBoth: labels[4]
  });
});
const portalDisclaimerTranslations = {
  en: "I understand",
  de: "Ich verstehe",
  es: "Entiendo",
  fr: "Je comprends",
  it: "Ho capito",
  nl: "Ik begrijp het",
  pl: "Rozumiem",
  pt: "Compreendo",
  tr: "Anladım",
  ru: "Понятно",
  uk: "Зрозуміло",
  ar: "فهمت",
  zh: "我明白了",
  ja: "理解しました",
  ko: "이해했습니다",
  hi: "मैं समझ गया/गई",
  th: "เข้าใจแล้ว"
};

Object.entries(portalDisclaimerTranslations).forEach(([code, label]) => {
  if (!translations[code]) translations[code] = {};
  translations[code].iUnderstand = label;
});
  const dontShowAgainTranslations = {
  en: "Don't show again",
  de: "Nicht mehr anzeigen",
  es: "No volver a mostrar",
  fr: "Ne plus afficher",
  it: "Non mostrare più",
  nl: "Niet meer weergeven",
  pl: "Nie pokazuj ponownie",
  pt: "Não mostrar novamente",
  tr: "Bir daha gösterme",
  ru: "Больше не показывать",
  uk: "Більше не показувати",
  ar: "عدم العرض مرة أخرى",
  zh: "不再显示",
  ja: "今後表示しない",
  ko: "다시 표시하지 않기",
  hi: "दोबारा न दिखाएँ",
  th: "ไม่ต้องแสดงอีก"
};

Object.entries(dontShowAgainTranslations).forEach(([code, label]) => {
  if (!translations[code]) translations[code] = {};
  translations[code].dontShowAgain = label;
});
  const aboutKeys = [
  "aboutMe",
  "aboutHeading",
  "aboutP1",
  "aboutP2",
  "aboutP3",
  "aboutP4",
  "aboutP5",
  "aboutFreeHeading",
  "aboutP6",
  "aboutP7",
  "aboutP8",
  "aboutP9",
  "aboutP10",
  "aboutP11",
  "aboutP12"
];

const aboutTranslations = {
  en: [
    "About me",
    "The heart behind Ballet with S.",
    "My ballet journey began in 2025.",
    "I am an adult ballet student, still a beginner myself, with a deep love for classical ballet, its traditions, musicality, discipline and artistry.",
    "I am not a professional dancer or a qualified ballet teacher. Like many of you, I am still learning, making mistakes, discovering new movements and celebrating the little achievements along the way.",
    "Ballet with S. was born from my own experiences as a student and my desire to create a beautiful, organised and welcoming space dedicated entirely to classical ballet.",
    "Rather than waiting until I had mastered the art, I decided to build something that could grow alongside me.",
    "Why Ballet with S. is free",
    "Ballet is already an expensive pursuit. Between classes, shoes, clothing, equipment and transportation, following our passion can come at a considerable cost.",
    "I never wanted this little studio to become another financial obstacle between someone and something they love.",
    "That is why Ballet with S. is completely free and ad-free. A quiet little corner of the world where we can learn without distractions, regardless of our financial circumstances or the language we speak.",
    "This platform is intended to complement professional ballet instruction, never to replace it.",
    "Wherever you are in your ballet journey, whether you are taking your very first steps or rediscovering a childhood dream, I hope you find something here that makes you feel welcome, encouraged and inspired to continue.",
    "We do not have to be perfect to belong here. We simply have to love what we do.",
    "We are learning together."
  ],

  de: [
    "Über mich",
    "Das Herz hinter Ballet with S.",
    "Meine Ballettreise begann im Jahr 2025.",
    "Ich bin eine erwachsene Ballettschülerin, selbst noch Anfängerin, mit einer tiefen Liebe zum klassischen Ballett, seinen Traditionen, seiner Musikalität, Disziplin und Kunstfertigkeit.",
    "Ich bin weder professionelle Tänzerin noch ausgebildete Ballettlehrerin. Wie viele von euch lerne ich noch, mache Fehler, entdecke neue Bewegungen und freue mich über die kleinen Erfolge auf diesem Weg.",
    "Ballet with S. entstand aus meinen eigenen Erfahrungen als Schülerin und meinem Wunsch, einen schönen, übersichtlichen und einladenden Ort zu schaffen, der ganz dem klassischen Ballett gewidmet ist.",
    "Anstatt zu warten, bis ich diese Kunst beherrsche, beschloss ich, etwas aufzubauen, das mit mir wachsen kann.",
    "Warum Ballet with S. kostenlos ist",
    "Ballett ist bereits eine kostspielige Leidenschaft. Unterricht, Schuhe, Kleidung, Ausstattung und Fahrtkosten können sich zu erheblichen Ausgaben summieren.",
    "Ich wollte nie, dass dieses kleine Studio zu einer weiteren finanziellen Hürde zwischen einem Menschen und seiner Leidenschaft wird.",
    "Deshalb ist Ballet with S. vollkommen kostenlos und werbefrei. Ein ruhiger kleiner Ort auf dieser Welt, an dem wir unabhängig von unseren finanziellen Möglichkeiten oder unserer Sprache ungestört lernen können.",
    "Diese Plattform soll professionellen Ballettunterricht ergänzen, niemals ersetzen.",
    "Ganz gleich, wo ihr auf eurer Ballettreise steht, ob ihr eure ersten Schritte macht oder einen Kindheitstraum wiederentdeckt, ich hoffe, dass ihr hier etwas findet, das euch willkommen fühlen lässt, ermutigt und zum Weitermachen inspiriert.",
    "Wir müssen nicht perfekt sein, um hier dazuzugehören. Wir müssen nur lieben, was wir tun.",
    "Wir lernen gemeinsam."
  ],

  es: [
    "Sobre mí",
    "El corazón de Ballet with S.",
    "Mi camino en el ballet comenzó en 2025.",
    "Soy una estudiante adulta de ballet, todavía principiante, con un profundo amor por el ballet clásico, sus tradiciones, su musicalidad, su disciplina y su arte.",
    "No soy bailarina profesional ni profesora de ballet titulada. Como muchos de vosotros, sigo aprendiendo, cometiendo errores, descubriendo nuevos movimientos y celebrando los pequeños logros del camino.",
    "Ballet with S. nació de mis propias experiencias como estudiante y de mi deseo de crear un espacio hermoso, organizado y acogedor dedicado por completo al ballet clásico.",
    "En lugar de esperar hasta dominar este arte, decidí construir algo que pudiera crecer conmigo.",
    "Por qué Ballet with S. es gratuito",
    "El ballet ya es una actividad costosa. Entre clases, zapatillas, ropa, material y transporte, seguir nuestra pasión puede suponer un gasto considerable.",
    "Nunca quise que este pequeño estudio se convirtiera en otro obstáculo económico entre una persona y aquello que ama.",
    "Por eso Ballet with S. es completamente gratuito y no contiene publicidad. Un pequeño rincón tranquilo del mundo donde podemos aprender sin distracciones, independientemente de nuestra situación económica o del idioma que hablamos.",
    "Esta plataforma pretende complementar la enseñanza profesional del ballet, nunca sustituirla.",
    "Estés donde estés en tu camino por el ballet, ya sea dando tus primeros pasos o redescubriendo un sueño de infancia, espero que encuentres aquí algo que te haga sentir bienvenido, te anime y te inspire a continuar.",
    "No tenemos que ser perfectos para formar parte de este lugar. Solo tenemos que amar lo que hacemos.",
    "Estamos aprendiendo juntos."
  ],

  fr: [
    "À propos de moi",
    "Le cœur de Ballet with S.",
    "Mon parcours dans le ballet a commencé en 2025.",
    "Je suis une élève adulte en danse classique, encore débutante, profondément attachée au ballet classique, à ses traditions, à sa musicalité, à sa discipline et à son art.",
    "Je ne suis ni danseuse professionnelle ni professeure de danse classique diplômée. Comme beaucoup d’entre vous, je continue à apprendre, à faire des erreurs, à découvrir de nouveaux mouvements et à célébrer les petites réussites en chemin.",
    "Ballet with S. est né de mes propres expériences d’élève et de mon désir de créer un espace beau, organisé et accueillant, entièrement consacré au ballet classique.",
    "Plutôt que d’attendre de maîtriser cet art, j’ai décidé de créer quelque chose qui pourrait grandir avec moi.",
    "Pourquoi Ballet with S. est gratuit",
    "Le ballet est déjà une passion coûteuse. Entre les cours, les chaussons, les vêtements, le matériel et les déplacements, suivre notre passion peut représenter une dépense considérable.",
    "Je n’ai jamais voulu que ce petit studio devienne un obstacle financier supplémentaire entre une personne et ce qu’elle aime.",
    "C’est pourquoi Ballet with S. est entièrement gratuit et sans publicité. Un petit coin paisible du monde où nous pouvons apprendre sans distraction, quelles que soient nos ressources financières ou la langue que nous parlons.",
    "Cette plateforme a pour vocation de compléter l’enseignement professionnel du ballet, jamais de le remplacer.",
    "Où que vous en soyez dans votre parcours, que vous fassiez vos premiers pas ou que vous redécouvriez un rêve d’enfance, j’espère que vous trouverez ici de quoi vous sentir accueillis, encouragés et inspirés à poursuivre.",
    "Nous n’avons pas besoin d’être parfaits pour avoir notre place ici. Il suffit d’aimer ce que nous faisons.",
    "Nous apprenons ensemble."
  ],

  it: [
    "Chi sono",
    "Il cuore di Ballet with S.",
    "Il mio percorso nel balletto è iniziato nel 2025.",
    "Sono un’allieva adulta di danza classica, ancora principiante, con un profondo amore per il balletto classico, le sue tradizioni, la musicalità, la disciplina e l’arte.",
    "Non sono una ballerina professionista né un’insegnante di danza qualificata. Come molti di voi, sto ancora imparando, commettendo errori, scoprendo nuovi movimenti e celebrando i piccoli traguardi lungo il cammino.",
    "Ballet with S. è nato dalle mie esperienze di allieva e dal desiderio di creare uno spazio bello, organizzato e accogliente, interamente dedicato al balletto classico.",
    "Anziché aspettare di padroneggiare quest’arte, ho deciso di costruire qualcosa che potesse crescere insieme a me.",
    "Perché Ballet with S. è gratuito",
    "Il balletto è già una passione costosa. Tra lezioni, scarpette, abbigliamento, attrezzatura e trasporti, seguire la nostra passione può comportare spese considerevoli.",
    "Non ho mai voluto che questo piccolo studio diventasse un ulteriore ostacolo economico tra una persona e ciò che ama.",
    "Per questo Ballet with S. è completamente gratuito e privo di pubblicità. Un piccolo angolo tranquillo del mondo in cui possiamo imparare senza distrazioni, indipendentemente dalle nostre condizioni economiche o dalla lingua che parliamo.",
    "Questa piattaforma è pensata per integrare l’insegnamento professionale del balletto, mai per sostituirlo.",
    "Ovunque vi troviate nel vostro percorso, che stiate muovendo i primi passi o riscoprendo un sogno d’infanzia, spero che qui troviate qualcosa che vi faccia sentire accolti, incoraggiati e ispirati a continuare.",
    "Non dobbiamo essere perfetti per appartenere a questo luogo. Dobbiamo semplicemente amare ciò che facciamo.",
    "Impariamo insieme."
  ],

  nl: [
    "Over mij",
    "Het hart achter Ballet with S.",
    "Mijn balletreis begon in 2025.",
    "Ik ben een volwassen balletleerlinge, zelf nog een beginner, met een diepe liefde voor klassiek ballet, zijn tradities, muzikaliteit, discipline en artistieke expressie.",
    "Ik ben geen professionele danseres of gediplomeerde balletdocente. Net als velen van jullie ben ik nog aan het leren, maak ik fouten, ontdek ik nieuwe bewegingen en vier ik onderweg de kleine successen.",
    "Ballet with S. is ontstaan uit mijn eigen ervaringen als leerlinge en mijn wens om een mooie, overzichtelijke en uitnodigende plek te creëren die volledig in het teken staat van klassiek ballet.",
    "In plaats van te wachten totdat ik deze kunst volledig beheerste, besloot ik iets te bouwen dat met mij mee kon groeien.",
    "Waarom Ballet with S. gratis is",
    "Ballet is al een kostbare bezigheid. Met lessen, balletschoenen, kleding, benodigdheden en reiskosten kan het volgen van onze passie behoorlijk duur zijn.",
    "Ik heb nooit gewild dat deze kleine studio nog een financiële drempel zou vormen tussen iemand en datgene waarvan diegene houdt.",
    "Daarom is Ballet with S. volledig gratis en reclamevrij. Een klein, rustig hoekje van de wereld waar we zonder afleiding kunnen leren, ongeacht onze financiële omstandigheden of de taal die we spreken.",
    "Dit platform is bedoeld als aanvulling op professioneel balletonderwijs, nooit als vervanging daarvan.",
    "Waar je je ook bevindt op jouw balletreis, of je nu je allereerste stappen zet of een kinderdroom herontdekt, ik hoop dat je hier iets vindt waardoor je je welkom, aangemoedigd en geïnspireerd voelt om verder te gaan.",
    "We hoeven niet perfect te zijn om hier thuis te horen. We hoeven alleen maar te houden van wat we doen.",
    "We leren samen."
  ],

  pl: [
    "O mnie",
    "Serce Ballet with S.",
    "Moja przygoda z baletem rozpoczęła się w 2025 roku.",
    "Jestem dorosłą uczennicą baletu, wciąż początkującą, głęboko zakochaną w balecie klasycznym, jego tradycjach, muzykalności, dyscyplinie i artyzmie.",
    "Nie jestem zawodową tancerką ani wykwalifikowaną nauczycielką baletu. Podobnie jak wielu z was, wciąż się uczę, popełniam błędy, odkrywam nowe ruchy i cieszę się z małych osiągnięć.",
    "Ballet with S. powstało z moich własnych doświadczeń jako uczennicy oraz pragnienia stworzenia pięknej, uporządkowanej i przyjaznej przestrzeni poświęconej wyłącznie baletowi klasycznemu.",
    "Zamiast czekać, aż opanuję tę sztukę, postanowiłam stworzyć coś, co mogłoby rozwijać się razem ze mną.",
    "Dlaczego Ballet with S. jest bezpłatne",
    "Balet jest już kosztowną pasją. Zajęcia, obuwie, odzież, wyposażenie i dojazdy mogą wiązać się ze znacznymi wydatkami.",
    "Nigdy nie chciałam, aby to małe studio stało się kolejną przeszkodą finansową między człowiekiem a tym, co kocha.",
    "Dlatego Ballet with S. jest całkowicie bezpłatne i pozbawione reklam. To mały, spokojny zakątek świata, w którym możemy uczyć się bez rozpraszania uwagi, niezależnie od naszej sytuacji finansowej czy języka, którym mówimy.",
    "Platforma ta ma uzupełniać profesjonalną naukę baletu, nigdy jej zastępować.",
    "Niezależnie od tego, na jakim etapie baletowej drogi jesteście, czy stawiacie pierwsze kroki, czy odkrywacie na nowo marzenie z dzieciństwa, mam nadzieję, że znajdziecie tutaj coś, co pozwoli wam poczuć się mile widzianymi, doda odwagi i zainspiruje do dalszej nauki.",
    "Nie musimy być doskonali, aby mieć tutaj swoje miejsce. Wystarczy kochać to, co robimy.",
    "Uczymy się razem."
  ],

  pt: [
    "Sobre mim",
    "O coração de Ballet with S.",
    "O meu percurso no ballet começou em 2025.",
    "Sou uma aluna adulta de ballet, ainda principiante, com um profundo amor pelo ballet clássico, pelas suas tradições, musicalidade, disciplina e arte.",
    "Não sou bailarina profissional nem professora de ballet qualificada. Tal como muitos de vocês, continuo a aprender, a cometer erros, a descobrir novos movimentos e a celebrar as pequenas conquistas ao longo do caminho.",
    "Ballet with S. nasceu das minhas próprias experiências como aluna e do desejo de criar um espaço bonito, organizado e acolhedor, inteiramente dedicado ao ballet clássico.",
    "Em vez de esperar até dominar esta arte, decidi construir algo que pudesse crescer comigo.",
    "Por que Ballet with S. é gratuito",
    "O ballet já é uma paixão dispendiosa. Entre aulas, sapatilhas, roupa, equipamento e transportes, seguir a nossa paixão pode representar uma despesa considerável.",
    "Nunca quis que este pequeno estúdio se tornasse mais um obstáculo financeiro entre alguém e aquilo que ama.",
    "É por isso que Ballet with S. é completamente gratuito e sem publicidade. Um pequeno recanto tranquilo do mundo onde podemos aprender sem distrações, independentemente da nossa situação financeira ou da língua que falamos.",
    "Esta plataforma destina-se a complementar o ensino profissional de ballet, nunca a substituí-lo.",
    "Onde quer que estejam no vosso percurso, quer estejam a dar os primeiros passos ou a redescobrir um sonho de infância, espero que encontrem aqui algo que vos faça sentir acolhidos, encorajados e inspirados a continuar.",
    "Não precisamos de ser perfeitos para pertencer a este lugar. Basta amarmos aquilo que fazemos.",
    "Estamos a aprender juntos."
  ],

  tr: [
    "Hakkımda",
    "Ballet with S.'in ardındaki kalp",
    "Bale yolculuğum 2025 yılında başladı.",
    "Ben yetişkin bir bale öğrencisiyim. Henüz başlangıç seviyesinde olmama rağmen klasik baleye, geleneklerine, müzikalitesine, disiplinine ve sanatına derin bir sevgi duyuyorum.",
    "Profesyonel bir balerin ya da yetkin bir bale eğitmeni değilim. Birçoğunuz gibi ben de hâlâ öğreniyor, hatalar yapıyor, yeni hareketler keşfediyor ve yol boyunca küçük başarıların sevincini yaşıyorum.",
    "Ballet with S., bir öğrenci olarak kendi deneyimlerimden ve tamamen klasik baleye adanmış, güzel, düzenli ve sıcak bir alan yaratma arzumdan doğdu.",
    "Bu sanatta ustalaşmayı beklemek yerine benimle birlikte gelişebilecek bir şey inşa etmeye karar verdim.",
    "Ballet with S. neden ücretsiz?",
    "Bale zaten masraflı bir uğraş. Dersler, bale ayakkabıları, kıyafetler, ekipman ve ulaşım derken tutkumuzun peşinden gitmek oldukça maliyetli olabiliyor.",
    "Bu küçük stüdyonun, bir insanla sevdiği şey arasında yeni bir maddi engel olmasını hiçbir zaman istemedim.",
    "Bu nedenle Ballet with S. tamamen ücretsiz ve reklamsızdır. Maddi koşullarımız veya konuştuğumuz dil ne olursa olsun, dikkatimizi dağıtan unsurlar olmadan öğrenebileceğimiz, dünyanın küçük ve huzurlu bir köşesi.",
    "Bu platform, profesyonel bale eğitimini tamamlamak amacıyla oluşturulmuştur; hiçbir zaman onun yerini almak için değil.",
    "Bale yolculuğunuzun neresinde olursanız olun, ister ilk adımlarınızı atıyor ister bir çocukluk hayalinizi yeniden keşfediyor olun, umarım burada kendinizi hoş karşılanmış hissettiren, sizi cesaretlendiren ve devam etmeniz için ilham veren bir şey bulursunuz.",
    "Buraya ait olmak için kusursuz olmamız gerekmiyor. Yaptığımız şeyi sevmemiz yeterli.",
    "Birlikte öğreniyoruz."
  ],

  ru: [
    "Обо мне",
    "Сердце Ballet with S.",
    "Мой путь в балете начался в 2025 году.",
    "Я взрослая ученица балетной студии, пока ещё начинающая, с глубокой любовью к классическому балету, его традициям, музыкальности, дисциплине и искусству.",
    "Я не профессиональная балерина и не дипломированный педагог по балету. Как и многие из вас, я продолжаю учиться, совершать ошибки, открывать для себя новые движения и радоваться маленьким достижениям на этом пути.",
    "Ballet with S. родился из моего собственного опыта ученицы и желания создать красивое, организованное и уютное пространство, полностью посвящённое классическому балету.",
    "Вместо того чтобы ждать, пока я овладею этим искусством, я решила создать нечто, что могло бы расти вместе со мной.",
    "Почему Ballet with S. бесплатен",
    "Балет сам по себе является дорогостоящим увлечением. Занятия, балетная обувь, одежда, оборудование и транспорт могут потребовать значительных расходов.",
    "Я никогда не хотела, чтобы эта маленькая студия стала ещё одним финансовым препятствием между человеком и тем, что он любит.",
    "Именно поэтому Ballet with S. совершенно бесплатен и не содержит рекламы. Маленький тихий уголок мира, где мы можем учиться, не отвлекаясь, независимо от нашего финансового положения или языка, на котором говорим.",
    "Эта платформа призвана дополнять профессиональное обучение балету, но никогда не заменять его.",
    "На каком бы этапе своего балетного пути вы ни находились, делаете ли вы первые шаги или вновь открываете для себя мечту детства, я надеюсь, что здесь вы почувствуете, что вам рады, обретёте поддержку и вдохновение продолжать.",
    "Нам не нужно быть идеальными, чтобы быть здесь своими. Достаточно любить то, что мы делаем.",
    "Мы учимся вместе."
  ],

  uk: [
    "Про мене",
    "Серце Ballet with S.",
    "Мій шлях у балеті розпочався у 2025 році.",
    "Я доросла учениця балетної студії, поки що початківиця, з глибокою любов’ю до класичного балету, його традицій, музикальності, дисципліни та мистецтва.",
    "Я не професійна балерина й не дипломована викладачка балету. Як і багато хто з вас, я продовжую вчитися, припускатися помилок, відкривати нові рухи та радіти маленьким досягненням на цьому шляху.",
    "Ballet with S. народився з мого власного досвіду учениці та бажання створити красивий, упорядкований і затишний простір, повністю присвячений класичному балету.",
    "Замість того щоб чекати, доки я опаную це мистецтво, я вирішила створити щось, що могло б зростати разом зі мною.",
    "Чому Ballet with S. безкоштовний",
    "Балет уже сам по собі є дорогим захопленням. Заняття, балетне взуття, одяг, обладнання та транспорт можуть потребувати значних витрат.",
    "Я ніколи не хотіла, щоб ця маленька студія стала ще однією фінансовою перешкодою між людиною і тим, що вона любить.",
    "Саме тому Ballet with S. цілком безкоштовний і не містить реклами. Маленький тихий куточок світу, де ми можемо навчатися без відволікань, незалежно від нашого фінансового становища чи мови, якою розмовляємо.",
    "Ця платформа покликана доповнювати професійне навчання балету, але ніколи не замінювати його.",
    "На якому б етапі балетного шляху ви не перебували, чи робите ви перші кроки, чи знову відкриваєте для себе дитячу мрію, сподіваюся, що тут ви відчуєте, що вам раді, знайдете підтримку та натхнення продовжувати.",
    "Нам не потрібно бути досконалими, щоб мати тут своє місце. Достатньо любити те, що ми робимо.",
    "Ми навчаємося разом."
  ]
};
  Object.assign(aboutTranslations, {
  ar: [
    "نبذة عني",
    "القلب وراء Ballet with S.",
    "بدأت رحلتي مع الباليه في عام 2025.",
    "أنا طالبة باليه بالغة، وما زلت في مرحلة المبتدئين، وأحمل حباً عميقاً للباليه الكلاسيكي وتقاليده وموسيقاه وانضباطه وفنه.",
    "لست راقصة محترفة ولا معلمة باليه مؤهلة. ومثل الكثيرين منكم، ما زلت أتعلم وأرتكب الأخطاء وأكتشف حركات جديدة وأحتفل بالإنجازات الصغيرة على طول الطريق.",
    "ولد Ballet with S. من تجاربي الشخصية كطالبة ومن رغبتي في إنشاء مساحة جميلة ومنظمة ومرحبة مكرسة بالكامل للباليه الكلاسيكي.",
    "بدلاً من الانتظار حتى أتقن هذا الفن، قررت أن أبني شيئاً يمكنه أن ينمو معي.",
    "لماذا Ballet with S. مجاني",
    "الباليه شغف مكلف بالفعل. فبين الدروس والأحذية والملابس والمعدات والمواصلات، قد يتطلب اتباع شغفنا نفقات كبيرة.",
    "لم أرد يوماً أن يصبح هذا الاستوديو الصغير عقبة مالية أخرى بين الإنسان وما يحب.",
    "لهذا فإن Ballet with S. مجاني تماماً وخالٍ من الإعلانات. إنه ركن صغير وهادئ من العالم يمكننا فيه التعلم دون تشتيت، بغض النظر عن ظروفنا المالية أو اللغة التي نتحدث بها.",
    "تهدف هذه المنصة إلى استكمال تعليم الباليه الاحترافي، وليس إلى استبداله أبداً.",
    "أينما كنتم في رحلتكم مع الباليه، سواء كنتم تخطون خطواتكم الأولى أو تعيدون اكتشاف حلم من أحلام الطفولة، آمل أن تجدوا هنا ما يشعركم بالترحيب والتشجيع ويلهمكم للاستمرار.",
    "لا يجب أن نكون مثاليين حتى ننتمي إلى هذا المكان. يكفي أن نحب ما نفعله.",
    "نحن نتعلم معاً."
  ],

  zh: [
    "关于我",
    "Ballet with S. 背后的初心",
    "我的芭蕾之旅始于2025年。",
    "我是一名成年芭蕾学员，目前仍处于初学阶段，却深深热爱古典芭蕾及其传统、音乐性、纪律与艺术魅力。",
    "我不是职业舞者，也不是具备专业资质的芭蕾教师。和许多人一样，我仍在学习、犯错、探索新的动作，并为一路上的小小进步而欣喜。",
    "Ballet with S. 源于我作为学员的亲身经历，以及创造一个美丽、有序、温馨且完全致力于古典芭蕾的空间的愿望。",
    "与其等待自己完全掌握这门艺术，我决定创造一个能够与我共同成长的空间。",
    "为什么 Ballet with S. 是免费的",
    "芭蕾本身就是一项花费不菲的爱好。从课程、舞鞋、服装到器材和交通，追寻我们的热爱可能需要相当大的开支。",
    "我从未希望这个小小的工作室成为人们与自己所热爱之事之间的又一道经济障碍。",
    "因此，Ballet with S. 完全免费且没有广告。这是世界上一个宁静的小角落，无论经济状况如何，也无论使用何种语言，我们都可以在这里专心学习。",
    "本平台旨在辅助专业芭蕾教学，而绝非取代它。",
    "无论你正处于芭蕾之旅的哪个阶段，无论是迈出最初的步伐，还是重新拾起童年的梦想，我都希望你能在这里感受到欢迎与鼓励，并获得继续前行的灵感。",
    "我们不必完美，也能在这里找到归属。只需要热爱自己所做的事。",
    "我们一起学习。"
  ],

  ja: [
    "私について",
    "Ballet with S. に込めた想い",
    "私のバレエの旅は2025年に始まりました。",
    "私は大人になってからバレエを学び始めた、まだ初心者の生徒です。クラシックバレエとその伝統、音楽性、規律、芸術性を心から愛しています。",
    "私はプロのダンサーでも、有資格のバレエ講師でもありません。皆さんの多くと同じように、今も学び、失敗し、新しい動きを発見しながら、小さな達成を喜んでいます。",
    "Ballet with S. は、生徒としての私自身の経験と、クラシックバレエに捧げられた美しく整った温かな場所を作りたいという想いから生まれました。",
    "この芸術を完全に習得するまで待つのではなく、自分とともに成長できるものを作ろうと決めました。",
    "Ballet with S. が無料である理由",
    "バレエはもともと費用のかかる趣味です。レッスン、シューズ、衣装、用具、交通費など、情熱を追い続けるにはかなりの費用がかかることがあります。",
    "この小さなスタジオが、誰かとその人の愛するものとの間に、新たな経済的な壁を作ることは望んでいませんでした。",
    "だからこそ、Ballet with S. は完全無料で、広告もありません。経済状況や話す言語に関係なく、気を散らされずに学べる、世界の小さな静かな片隅です。",
    "このプラットフォームは専門的なバレエ指導を補うためのものであり、決してその代わりとなるものではありません。",
    "バレエの旅のどの段階にいても、初めての一歩を踏み出す方も、幼い頃の夢を再び見つけた方も、ここで温かく迎えられ、励まされ、続けていく力を見つけられることを願っています。",
    "ここに居場所を持つために、完璧である必要はありません。ただ、自分たちのしていることを愛していればいいのです。",
    "私たちは一緒に学んでいます。"
  ],

  ko: [
    "저에 대해",
    "Ballet with S.에 담긴 마음",
    "저의 발레 여정은 2025년에 시작되었습니다.",
    "저는 아직 초보 단계에 있는 성인 발레 수강생으로, 클래식 발레와 그 전통, 음악성, 규율, 예술성을 깊이 사랑합니다.",
    "저는 전문 무용수도, 자격을 갖춘 발레 강사도 아닙니다. 여러분 중 많은 분들처럼 저 역시 여전히 배우고, 실수하고, 새로운 동작을 발견하며 작은 성취를 기뻐하고 있습니다.",
    "Ballet with S.는 학생으로서의 제 경험과 클래식 발레만을 위한 아름답고 체계적이며 따뜻한 공간을 만들고 싶다는 바람에서 탄생했습니다.",
    "이 예술을 완전히 익힐 때까지 기다리기보다 저와 함께 성장할 수 있는 무언가를 만들기로 했습니다.",
    "Ballet with S.가 무료인 이유",
    "발레는 이미 비용이 많이 드는 취미입니다. 수업, 발레 슈즈, 의류, 장비, 교통비까지 우리의 열정을 이어가는 데 상당한 비용이 들 수 있습니다.",
    "저는 이 작은 스튜디오가 누군가와 그 사람이 사랑하는 것 사이에 또 하나의 경제적 장벽이 되는 것을 원하지 않았습니다.",
    "그래서 Ballet with S.는 완전히 무료이며 광고도 없습니다. 경제적 상황이나 사용하는 언어에 관계없이 방해받지 않고 배울 수 있는 세상의 작고 평온한 공간입니다.",
    "이 플랫폼은 전문적인 발레 교육을 보완하기 위한 것이며, 결코 이를 대체하기 위한 것이 아닙니다.",
    "발레 여정의 어느 단계에 있든, 첫걸음을 내딛고 있든 어린 시절의 꿈을 다시 발견하고 있든, 이곳에서 환영받는 느낌과 격려, 그리고 계속 나아갈 영감을 얻으시기를 바랍니다.",
    "이곳에 함께하기 위해 완벽할 필요는 없습니다. 우리가 하는 일을 사랑하면 충분합니다.",
    "우리는 함께 배우고 있습니다."
  ],

  hi: [
    "मेरे बारे में",
    "Ballet with S. के पीछे की भावना",
    "मेरी बैले यात्रा 2025 में शुरू हुई।",
    "मैं एक वयस्क बैले छात्रा हूँ और अभी शुरुआती स्तर पर हूँ। मुझे शास्त्रीय बैले, उसकी परंपराओं, संगीतात्मकता, अनुशासन और कलात्मकता से गहरा प्रेम है।",
    "मैं न तो पेशेवर नृत्यांगना हूँ और न ही योग्य बैले शिक्षिका। आप में से कई लोगों की तरह मैं भी अभी सीख रही हूँ, गलतियाँ कर रही हूँ, नई मुद्राएँ और गतियाँ खोज रही हूँ तथा छोटी-छोटी उपलब्धियों का आनंद ले रही हूँ।",
    "Ballet with S. का जन्म एक छात्रा के रूप में मेरे अपने अनुभवों और शास्त्रीय बैले को समर्पित एक सुंदर, सुव्यवस्थित और स्वागतपूर्ण स्थान बनाने की इच्छा से हुआ।",
    "इस कला में पूरी तरह निपुण होने की प्रतीक्षा करने के बजाय मैंने कुछ ऐसा बनाने का निर्णय लिया जो मेरे साथ विकसित हो सके।",
    "Ballet with S. निःशुल्क क्यों है",
    "बैले पहले से ही एक महँगा शौक है। कक्षाओं, जूतों, कपड़ों, उपकरणों और आने-जाने के खर्च के कारण अपने जुनून को आगे बढ़ाना काफी महँगा हो सकता है।",
    "मैं कभी नहीं चाहती थी कि यह छोटा-सा स्टूडियो किसी व्यक्ति और उसकी प्रिय चीज़ के बीच एक और आर्थिक बाधा बन जाए।",
    "इसीलिए Ballet with S. पूरी तरह निःशुल्क और विज्ञापन-मुक्त है। दुनिया का एक छोटा-सा शांत कोना, जहाँ हम अपनी आर्थिक परिस्थितियों या भाषा की परवाह किए बिना, बिना किसी व्यवधान के सीख सकते हैं।",
    "यह मंच पेशेवर बैले प्रशिक्षण का पूरक बनने के लिए है, उसका स्थान लेने के लिए नहीं।",
    "आप अपनी बैले यात्रा के किसी भी पड़ाव पर हों, चाहे पहला कदम उठा रहे हों या बचपन के किसी सपने को फिर से खोज रहे हों, मुझे आशा है कि यहाँ आपको अपनापन, प्रोत्साहन और आगे बढ़ने की प्रेरणा मिलेगी।",
    "यहाँ अपना स्थान पाने के लिए हमें पूर्ण होने की आवश्यकता नहीं है। हमें बस अपने काम से प्रेम होना चाहिए।",
    "हम साथ मिलकर सीख रहे हैं।"
  ],

  th: [
    "เกี่ยวกับฉัน",
    "หัวใจเบื้องหลัง Ballet with S.",
    "เส้นทางบัลเลต์ของฉันเริ่มต้นขึ้นในปี 2025",
    "ฉันเป็นนักเรียนบัลเลต์วัยผู้ใหญ่ที่ยังอยู่ในระดับเริ่มต้น และมีความรักอย่างลึกซึ้งต่อบัลเลต์คลาสสิก ประเพณี ความเป็นดนตรี ระเบียบวินัย และศิลปะของบัลเลต์",
    "ฉันไม่ใช่นักเต้นมืออาชีพหรือครูบัลเลต์ที่มีคุณวุฒิ เช่นเดียวกับหลาย ๆ คน ฉันยังคงเรียนรู้ ทำผิดพลาด ค้นพบการเคลื่อนไหวใหม่ ๆ และชื่นชมความสำเร็จเล็ก ๆ ระหว่างทาง",
    "Ballet with S. เกิดจากประสบการณ์ของฉันในฐานะนักเรียน และความปรารถนาที่จะสร้างพื้นที่ที่สวยงาม เป็นระเบียบ และอบอุ่น ซึ่งอุทิศให้กับบัลเลต์คลาสสิกโดยเฉพาะ",
    "แทนที่จะรอจนเชี่ยวชาญศิลปะแขนงนี้ ฉันตัดสินใจสร้างบางสิ่งที่สามารถเติบโตไปพร้อมกับฉันได้",
    "เหตุใด Ballet with S. จึงเปิดให้ใช้ฟรี",
    "บัลเลต์เป็นความหลงใหลที่มีค่าใช้จ่ายสูงอยู่แล้ว ทั้งค่าเรียน รองเท้า เสื้อผ้า อุปกรณ์ และการเดินทาง การทำตามความรักของเราอาจมีค่าใช้จ่ายไม่น้อย",
    "ฉันไม่เคยต้องการให้สตูดิโอเล็ก ๆ แห่งนี้กลายเป็นอุปสรรคทางการเงินอีกอย่างหนึ่งระหว่างใครสักคนกับสิ่งที่เขารัก",
    "ด้วยเหตุนี้ Ballet with S. จึงเปิดให้ใช้ฟรีอย่างสมบูรณ์และไม่มีโฆษณา เป็นมุมเล็ก ๆ ที่สงบของโลก ซึ่งเราสามารถเรียนรู้ได้โดยไม่มีสิ่งรบกวน ไม่ว่าสถานะทางการเงินหรือภาษาที่เราใช้จะเป็นอย่างไร",
    "แพลตฟอร์มนี้มีจุดประสงค์เพื่อเสริมการเรียนบัลเลต์กับผู้สอนมืออาชีพ ไม่ใช่เพื่อทดแทนการเรียนดังกล่าว",
    "ไม่ว่าคุณจะอยู่ในช่วงใดของเส้นทางบัลเลต์ กำลังก้าวเดินเป็นครั้งแรกหรือค้นพบความฝันในวัยเด็กอีกครั้ง ฉันหวังว่าที่นี่จะทำให้คุณรู้สึกได้รับการต้อนรับ มีกำลังใจ และมีแรงบันดาลใจที่จะก้าวต่อไป",
    "เราไม่จำเป็นต้องสมบูรณ์แบบเพื่อเป็นส่วนหนึ่งของที่นี่ เพียงแค่รักในสิ่งที่เราทำก็เพียงพอแล้ว",
    "เรากำลังเรียนรู้ไปด้วยกัน"
  ],

  vi: [
    "Về tôi",
    "Trái tim đằng sau Ballet with S.",
    "Hành trình ballet của tôi bắt đầu vào năm 2025.",
    "Tôi là một học viên ballet trưởng thành, vẫn đang ở trình độ nhập môn, với tình yêu sâu sắc dành cho ballet cổ điển, những truyền thống, tính âm nhạc, kỷ luật và nghệ thuật của bộ môn này.",
    "Tôi không phải là vũ công chuyên nghiệp hay giáo viên ballet có chuyên môn được chứng nhận. Cũng như nhiều bạn, tôi vẫn đang học hỏi, mắc lỗi, khám phá những động tác mới và vui mừng trước những thành tựu nhỏ trên hành trình của mình.",
    "Ballet with S. ra đời từ những trải nghiệm của tôi với tư cách là một học viên và mong muốn tạo nên một không gian đẹp đẽ, ngăn nắp, thân thiện, dành riêng cho ballet cổ điển.",
    "Thay vì chờ đến khi thành thạo bộ môn nghệ thuật này, tôi quyết định xây dựng một điều gì đó có thể trưởng thành cùng mình.",
    "Vì sao Ballet with S. miễn phí",
    "Ballet vốn là một niềm đam mê tốn kém. Từ các lớp học, giày múa, trang phục, dụng cụ đến chi phí đi lại, việc theo đuổi đam mê có thể đòi hỏi một khoản chi phí đáng kể.",
    "Tôi chưa bao giờ muốn studio nhỏ này trở thành một rào cản tài chính nữa giữa một người và điều họ yêu thích.",
    "Đó là lý do Ballet with S. hoàn toàn miễn phí và không có quảng cáo. Một góc nhỏ yên bình của thế giới, nơi chúng ta có thể học tập mà không bị phân tâm, bất kể hoàn cảnh tài chính hay ngôn ngữ chúng ta sử dụng.",
    "Nền tảng này được tạo ra để bổ trợ cho việc đào tạo ballet chuyên nghiệp, chứ không bao giờ thay thế nó.",
    "Dù bạn đang ở đâu trên hành trình ballet, dù mới bước những bước đầu tiên hay đang tìm lại giấc mơ thời thơ ấu, tôi hy vọng bạn sẽ tìm thấy ở đây sự chào đón, động viên và nguồn cảm hứng để tiếp tục.",
    "Chúng ta không cần phải hoàn hảo để thuộc về nơi này. Chỉ cần yêu những gì mình làm.",
    "Chúng ta đang học cùng nhau."
  ],

  id: [
    "Tentang saya",
    "Hati di balik Ballet with S.",
    "Perjalanan balet saya dimulai pada tahun 2025.",
    "Saya adalah seorang pelajar balet dewasa yang masih berada di tingkat pemula, dengan kecintaan yang mendalam terhadap balet klasik, tradisi, musikalitas, disiplin, dan nilai seninya.",
    "Saya bukan penari profesional ataupun pengajar balet yang berkualifikasi. Seperti banyak dari kalian, saya masih belajar, melakukan kesalahan, menemukan gerakan baru, dan merayakan pencapaian-pencapaian kecil sepanjang perjalanan.",
    "Ballet with S. lahir dari pengalaman saya sendiri sebagai pelajar dan keinginan untuk menciptakan ruang yang indah, tertata, dan ramah, yang sepenuhnya didedikasikan untuk balet klasik.",
    "Alih-alih menunggu hingga saya menguasai seni ini, saya memutuskan untuk membangun sesuatu yang dapat tumbuh bersama saya.",
    "Mengapa Ballet with S. gratis",
    "Balet sudah merupakan kegiatan yang membutuhkan biaya besar. Mulai dari kelas, sepatu, pakaian, perlengkapan hingga transportasi, mengikuti kecintaan kita dapat memerlukan biaya yang cukup besar.",
    "Saya tidak pernah ingin studio kecil ini menjadi hambatan finansial tambahan antara seseorang dan sesuatu yang dicintainya.",
    "Itulah sebabnya Ballet with S. sepenuhnya gratis dan bebas iklan. Sebuah sudut kecil yang tenang di dunia, tempat kita dapat belajar tanpa gangguan, terlepas dari kondisi keuangan atau bahasa yang kita gunakan.",
    "Platform ini dimaksudkan untuk melengkapi pengajaran balet profesional, bukan untuk menggantikannya.",
    "Di mana pun kalian berada dalam perjalanan balet, baik sedang mengambil langkah pertama maupun menemukan kembali impian masa kecil, saya berharap kalian menemukan sesuatu di sini yang membuat kalian merasa diterima, didukung, dan terinspirasi untuk terus melangkah.",
    "Kita tidak harus sempurna untuk menjadi bagian dari tempat ini. Kita hanya perlu mencintai apa yang kita lakukan.",
    "Kita belajar bersama."
  ]
});

Object.entries(aboutTranslations).forEach(([code, values]) => {
  if (!translations[code]) translations[code] = {};

  aboutKeys.forEach((key, index) => {
    translations[code][key] = values[index];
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
    const key = element.dataset.i18n;

    if (!element.hasAttribute("data-i18n-fallback")) {
      element.setAttribute(
        "data-i18n-fallback",
        element.textContent
      );
    }

    element.textContent =
      translations[currentLanguage]?.[key]
      ?? translations.en[key]
      ?? element.getAttribute("data-i18n-fallback");
  });
    document.querySelectorAll("[data-i18n-placeholder]")
      .forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (!element.hasAttribute("data-i18n-placeholder-fallback")) {
          element.setAttribute(
            "data-i18n-placeholder-fallback",
            element.placeholder
          );
        }

        element.placeholder =
          translations[currentLanguage]?.[key]
          ?? translations.en[key]
          ?? element.getAttribute("data-i18n-placeholder-fallback");
      });
    document.querySelectorAll("[data-i18n-aria]")
  .forEach(element => {
    const key = element.dataset.i18nAria;

    if (!element.hasAttribute("data-i18n-aria-fallback")) {
      element.setAttribute(
        "data-i18n-aria-fallback",
        element.getAttribute("aria-label") || ""
      );
    }

    element.setAttribute(
      "aria-label",
      translations[currentLanguage]?.[key]
      ?? translations.en[key]
      ?? element.getAttribute("data-i18n-aria-fallback")
    );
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
// Personalisation Studio translations

Object.assign(translations.de, {
  personalisation: "Personalisierungsstudio",
  personalisationDesc: "Gestalte diese kleine Ballettwelt ganz nach deinen Wünschen.",
  personalise: "PERSONALISIEREN",
  sparkles: "Funkeln",
  enableSparkles: "Funkeln aktivieren",
  sparkleColor: "Farbe der Lichtpunkte",
  sparkleGlow: "Inneres Leuchten",
  sparkleGlowOuter: "Äußeres Leuchten",
  restoreDefaults: "Standardeinstellungen wiederherstellen",
  preferencesSaved: "Deine Einstellungen wurden gespeichert."
});

Object.assign(translations.es, {
  personalisation: "Estudio de personalización",
  personalisationDesc: "Haz tuyo este pequeño mundo del ballet.",
  personalise: "PERSONALIZAR",
  sparkles: "Destellos",
  enableSparkles: "Activar destellos",
  sparkleColor: "Color de los destellos",
  sparkleGlow: "Resplandor interior",
  sparkleGlowOuter: "Resplandor exterior",
  restoreDefaults: "Restaurar valores predeterminados",
  preferencesSaved: "Tus preferencias se han guardado."
});

Object.assign(translations.fr, {
  personalisation: "Studio de personnalisation",
  personalisationDesc: "Faites de ce petit univers du ballet le vôtre.",
  personalise: "PERSONNALISER",
  sparkles: "Scintillements",
  enableSparkles: "Activer les scintillements",
  sparkleColor: "Couleur des scintillements",
  sparkleGlow: "Lueur intérieure",
  sparkleGlowOuter: "Lueur extérieure",
  restoreDefaults: "Rétablir les paramètres par défaut",
  preferencesSaved: "Vos préférences ont été enregistrées."
});

Object.assign(translations.it, {
  personalisation: "Studio di personalizzazione",
  personalisationDesc: "Rendi tuo questo piccolo mondo del balletto.",
  personalise: "PERSONALIZZA",
  sparkles: "Scintille",
  enableSparkles: "Attiva le scintille",
  sparkleColor: "Colore delle scintille",
  sparkleGlow: "Bagliore interno",
  sparkleGlowOuter: "Bagliore esterno",
  restoreDefaults: "Ripristina le impostazioni predefinite",
  preferencesSaved: "Le tue preferenze sono state salvate."
});

Object.assign(translations.nl, {
  personalisation: "Personalisatiestudio",
  personalisationDesc: "Maak deze kleine balletwereld helemaal van jou.",
  personalise: "PERSONALISEER",
  sparkles: "Glitters",
  enableSparkles: "Glitters inschakelen",
  sparkleColor: "Glitterkleur",
  sparkleGlow: "Binnenste gloed",
  sparkleGlowOuter: "Buitenste gloed",
  restoreDefaults: "Standaardinstellingen herstellen",
  preferencesSaved: "Je voorkeuren zijn opgeslagen."
});

Object.assign(translations.pl, {
  personalisation: "Studio personalizacji",
  personalisationDesc: "Stwórz swój własny mały świat baletu.",
  personalise: "PERSONALIZUJ",
  sparkles: "Iskierki",
  enableSparkles: "Włącz iskierki",
  sparkleColor: "Kolor iskierek",
  sparkleGlow: "Wewnętrzna poświata",
  sparkleGlowOuter: "Zewnętrzna poświata",
  restoreDefaults: "Przywróć ustawienia domyślne",
  preferencesSaved: "Twoje preferencje zostały zapisane."
});

Object.assign(translations.pt, {
  personalisation: "Estúdio de personalização",
  personalisationDesc: "Faz deste pequeno mundo do balé o teu próprio espaço.",
  personalise: "PERSONALIZAR",
  sparkles: "Cintilações",
  enableSparkles: "Ativar cintilações",
  sparkleColor: "Cor das cintilações",
  sparkleGlow: "Brilho interior",
  sparkleGlowOuter: "Brilho exterior",
  restoreDefaults: "Restaurar definições predefinidas",
  preferencesSaved: "As tuas preferências foram guardadas."
});

Object.assign(translations.tr, {
  personalisation: "Kişiselleştirme Stüdyosu",
  personalisationDesc: "Bu küçük bale dünyasını kendine özgü kıl.",
  personalise: "KİŞİSELLEŞTİR",
  sparkles: "Işıltılar",
  enableSparkles: "Işıltıları etkinleştir",
  sparkleColor: "Işıltı rengi",
  sparkleGlow: "İç parıltı",
  sparkleGlowOuter: "Dış parıltı",
  restoreDefaults: "Varsayılan ayarları geri yükle",
  preferencesSaved: "Tercihlerin kaydedildi."
});

Object.assign(translations.ru, {
  personalisation: "Студия персонализации",
  personalisationDesc: "Сделайте этот маленький мир балета своим.",
  personalise: "ПЕРСОНАЛИЗАЦИЯ",
  sparkles: "Искорки",
  enableSparkles: "Включить искорки",
  sparkleColor: "Цвет искорок",
  sparkleGlow: "Внутреннее свечение",
  sparkleGlowOuter: "Внешнее свечение",
  restoreDefaults: "Восстановить настройки по умолчанию",
  preferencesSaved: "Ваши настройки сохранены."
});

Object.assign(translations.uk, {
  personalisation: "Студія персоналізації",
  personalisationDesc: "Зробіть цей маленький світ балету своїм.",
  personalise: "ПЕРСОНАЛІЗАЦІЯ",
  sparkles: "Іскорки",
  enableSparkles: "Увімкнути іскорки",
  sparkleColor: "Колір іскорок",
  sparkleGlow: "Внутрішнє сяйво",
  sparkleGlowOuter: "Зовнішнє сяйво",
  restoreDefaults: "Відновити налаштування за замовчуванням",
  preferencesSaved: "Ваші налаштування збережено."
});

Object.assign(translations.ar, {
  personalisation: "استوديو التخصيص",
  personalisationDesc: "اجعل عالم الباليه الصغير هذا خاصًا بك.",
  personalise: "تخصيص",
  sparkles: "اللمعات",
  enableSparkles: "تفعيل اللمعات",
  sparkleColor: "لون اللمعات",
  sparkleGlow: "التوهج الداخلي",
  sparkleGlowOuter: "التوهج الخارجي",
  restoreDefaults: "استعادة الإعدادات الافتراضية",
  preferencesSaved: "تم حفظ تفضيلاتك."
});

Object.assign(translations.zh, {
  personalisation: "个性化工作室",
  personalisationDesc: "打造属于自己的芭蕾小世界。",
  personalise: "个性化",
  sparkles: "闪光效果",
  enableSparkles: "启用闪光效果",
  sparkleColor: "闪光颜色",
  sparkleGlow: "内发光",
  sparkleGlowOuter: "外发光",
  restoreDefaults: "恢复默认设置",
  preferencesSaved: "您的偏好设置已保存。"
});

Object.assign(translations.ja, {
  personalisation: "カスタマイズスタジオ",
  personalisationDesc: "この小さなバレエの世界を自分らしく彩りましょう。",
  personalise: "カスタマイズ",
  sparkles: "きらめき",
  enableSparkles: "きらめきを有効にする",
  sparkleColor: "きらめきの色",
  sparkleGlow: "内側の輝き",
  sparkleGlowOuter: "外側の輝き",
  restoreDefaults: "初期設定に戻す",
  preferencesSaved: "設定が保存されました。"
});

Object.assign(translations.ko, {
  personalisation: "개인화 스튜디오",
  personalisationDesc: "이 작은 발레 세상을 나만의 공간으로 꾸며 보세요.",
  personalise: "개인화",
  sparkles: "반짝임",
  enableSparkles: "반짝임 활성화",
  sparkleColor: "반짝임 색상",
  sparkleGlow: "내부 광채",
  sparkleGlowOuter: "외부 광채",
  restoreDefaults: "기본 설정 복원",
  preferencesSaved: "설정이 저장되었습니다."
});

  Object.assign(translations.de, {
  disclaimerTitle: "Ein Hinweis zum Balletttraining",
  disclaimerText: "Ballet with S. dient als Ergänzung zum professionellen Ballettunterricht und ersetzt diesen nicht. Es bietet zusätzliche Möglichkeiten zum Üben zu Hause, zur Wiederholung und zur künstlerischen Weiterentwicklung. Üben Sie stets im Rahmen Ihrer Fähigkeiten und lassen Sie sich von einer qualifizierten Ballettlehrkraft anleiten."
});

Object.assign(translations.es, {
  disclaimerTitle: "Una nota sobre la formación en ballet",
  disclaimerText: "Ballet with S. está diseñado para complementar la enseñanza profesional del ballet, no para sustituirla. Ofrece recursos adicionales para practicar en casa, repasar y desarrollar las habilidades artísticas. Practica siempre dentro de tus capacidades y busca la orientación de un profesor de ballet cualificado."
});

Object.assign(translations.fr, {
  disclaimerTitle: "Une note sur la formation en ballet",
  disclaimerText: "Ballet with S. est conçu pour compléter l'enseignement professionnel de la danse classique, et non pour le remplacer. Il propose des ressources supplémentaires pour la pratique à domicile, la révision et le développement artistique. Pratiquez toujours dans les limites de vos capacités et sollicitez les conseils d'un professeur de danse classique qualifié."
});

Object.assign(translations.it, {
  disclaimerTitle: "Una nota sulla formazione nella danza classica",
  disclaimerText: "Ballet with S. è progettato per integrare, non sostituire, l'insegnamento professionale della danza classica. Offre risorse supplementari per la pratica a casa, il ripasso e lo sviluppo artistico. Esercitati sempre nel rispetto delle tue capacità e affidati alla guida di un insegnante qualificato."
});

Object.assign(translations.nl, {
  disclaimerTitle: "Een opmerking over ballettraining",
  disclaimerText: "Ballet with S. is bedoeld als aanvulling op professionele balletlessen, niet als vervanging daarvan. Het biedt aanvullende hulpmiddelen om thuis te oefenen, lesstof te herhalen en je artistiek verder te ontwikkelen. Oefen altijd binnen je eigen mogelijkheden en laat je begeleiden door een gekwalificeerde balletdocent."
});

Object.assign(translations.pl, {
  disclaimerTitle: "Kilka słów o nauce baletu",
  disclaimerText: "Ballet with S. ma uzupełniać profesjonalną naukę baletu, a nie ją zastępować. Oferuje dodatkowe materiały do ćwiczeń w domu, powtórek i rozwoju artystycznego. Zawsze ćwicz w granicach swoich możliwości i korzystaj ze wskazówek wykwalifikowanego nauczyciela baletu."
});

Object.assign(translations.pt, {
  disclaimerTitle: "Uma nota sobre a formação em ballet",
  disclaimerText: "Ballet with S. foi concebido para complementar o ensino profissional de ballet, não para o substituir. Disponibiliza recursos adicionais para a prática em casa, a revisão e o desenvolvimento artístico. Pratica sempre dentro dos limites das tuas capacidades e procura a orientação de um professor de ballet qualificado."
});

Object.assign(translations.tr, {
  disclaimerTitle: "Bale eğitimi hakkında bir not",
  disclaimerText: "Ballet with S., profesyonel bale eğitiminin yerini almak için değil, onu desteklemek için tasarlanmıştır. Evde pratik yapmak, öğrenilenleri tekrar etmek ve sanatsal gelişimi desteklemek amacıyla ek kaynaklar sunar. Her zaman kendi becerilerinizin sınırları içinde çalışın ve yetkin bir bale eğitmeninin rehberliğine başvurun."
});

Object.assign(translations.ru, {
  disclaimerTitle: "О занятиях балетом",
  disclaimerText: "Ballet with S. создано в дополнение к профессиональному обучению балету, а не для его замены. Здесь представлены дополнительные материалы для домашних занятий, повторения изученного и художественного развития. Всегда занимайтесь в пределах своих возможностей и обращайтесь за рекомендациями к квалифицированному педагогу по балету."
});

Object.assign(translations.uk, {
  disclaimerTitle: "Про навчання балету",
  disclaimerText: "Ballet with S. створено для доповнення професійного навчання балету, а не для його заміни. Тут представлені додаткові матеріали для домашніх занять, повторення вивченого та художнього розвитку. Завжди займайтеся в межах своїх можливостей і звертайтеся за порадами до кваліфікованого викладача балету."
});

Object.assign(translations.ar, {
  disclaimerTitle: "ملاحظة حول التدريب على الباليه",
  disclaimerText: "صُمم Ballet with S. ليكون مكملاً لتعليم الباليه الاحترافي وليس بديلاً عنه. ويوفر موارد إضافية للتدريب في المنزل ومراجعة ما تم تعلمه والتطور الفني. تدرب دائماً في حدود قدراتك واستعن بإرشادات مدرب باليه مؤهل."
});

Object.assign(translations.zh, {
  disclaimerTitle: "关于芭蕾训练的说明",
  disclaimerText: "Ballet with S. 旨在辅助专业芭蕾教学，而非取代它。本应用提供用于居家练习、复习和艺术发展的补充资源。请始终在自身能力范围内练习，并寻求合格芭蕾教师的专业指导。"
});

Object.assign(translations.ja, {
  disclaimerTitle: "バレエの練習について",
  disclaimerText: "Ballet with S. は、専門的なバレエ指導を補完するためのものであり、その代わりとなるものではありません。自宅での練習、復習、芸術的な成長のための補助教材を提供します。常にご自身の能力の範囲内で練習し、資格や専門性を備えたバレエ教師の指導を受けてください。"
});

Object.assign(translations.ko, {
  disclaimerTitle: "발레 훈련에 관한 안내",
  disclaimerText: "Ballet with S.는 전문적인 발레 교육을 보완하기 위해 만들어졌으며, 이를 대체하지 않습니다. 가정에서의 연습, 복습 및 예술적 발전을 위한 보조 자료를 제공합니다. 항상 자신의 능력 범위 내에서 연습하고 자격을 갖춘 발레 지도자의 지도를 받으세요."
});

  const bowOutlineTranslations = {
  en: "Bow outline",
  de: "Schleifenkontur",
  es: "Contorno del lazo",
  fr: "Contour du nœud",
  it: "Contorno del fiocco",
  nl: "Strikcontour",
  pl: "Kontur kokardy",
  pt: "Contorno do laço",
  tr: "Fiyonk konturu",
  ru: "Контур банта",
  uk: "Контур банта",
  ar: "حدود الفيونكة",
  zh: "蝴蝶结轮廓",
  ja: "リボンの輪郭",
  ko: "리본 윤곽선",
  hi: "रिबन की बाहरी रेखा",
  th: "เส้นขอบโบ"
};

Object.entries(bowOutlineTranslations).forEach(([lang, value]) => {
  translations[lang] = translations[lang] || {};
  translations[lang].bowOutlineColor = value;
});

  Object.assign(translations.hi, {
  disclaimerTitle: "बैले प्रशिक्षण के बारे में",
  disclaimerText: "Ballet with S. पेशेवर बैले प्रशिक्षण का पूरक है, उसका विकल्प नहीं। यह घर पर अभ्यास, पुनरावृत्ति और कलात्मक विकास के लिए अतिरिक्त संसाधन प्रदान करता है। हमेशा अपनी क्षमता के अनुसार अभ्यास करें और योग्य बैले शिक्षक से मार्गदर्शन लें।",
  personalisation: "वैयक्तिकरण स्टूडियो",
  personalisationDesc: "बैले की इस छोटी सी दुनिया को अपना बनाएँ।",
  personalise: "अनुकूलित करें",
  sparkles: "चमक",
  enableSparkles: "चमक सक्रिय करें",
  sparkleColor: "चमक का रंग",
  sparkleGlow: "आंतरिक आभा",
  sparkleGlowOuter: "बाहरी आभा",
  restoreDefaults: "मूल सेटिंग्स बहाल करें",
  preferencesSaved: "आपकी प्राथमिकताएँ सहेज ली गई हैं।",
  contact: "मुझसे संपर्क करें",
  contactDesc: "प्रश्नों, सुझावों और बैले से संबंधित पूछताछ के लिए।",
  email: "ईमेल",
  train: "अभ्यास करें",
  create: "रचना करें",
  discover: "खोजें",
  learn: "सीखें",
  listen: "सुनें",
  grow: "आगे बढ़ें",
  reflect: "चिंतन करें",
  plan: "योजना बनाएँ",
  practiceDesc: "वार्म-अप, बार, सेंटर और रिकवरी।",
  atelierDesc: "अपने अभ्यास क्रम और कक्षाएँ तैयार करें।",
  dictionaryDesc: "शास्त्रीय बैले की शब्दावली जानें।",
  classroomDesc: "प्रश्नोत्तरी, शब्दावली और तकनीक की पुनरावृत्ति।",
  musicDesc: "संगीतात्मकता, लय, गति और गिनती।",
  journalDesc: "अपनी व्यक्तिगत बैले यात्रा दर्ज करें।",
  notesDesc: "अपने सुधार, खोज और प्रेरणाएँ सहेजें।",
  plannerDesc: "अपनी कक्षाएँ, अभ्यास सत्र और अनुस्मारक व्यवस्थित करें।",
  welcome: "अपने स्टूडियो में आपका स्वागत है",
  welcomeDesc: "हर नर्तक, हर पद्धति और यात्रा के हर चरण के लिए एक स्थान।",
  home: "मुखपृष्ठ",
  language: "भाषा",
  subtitle: "शास्त्रीय बैले की कला",
  tagline: "लावण्य · ज्ञान · कलात्मकता",
  practice: "निर्देशित अभ्यास",
  atelier: "अभ्यास संयोजन स्टूडियो",
  dictionary: "बैले शब्दकोश",
  classroom: "बैले कक्षा",
  music: "संगीत स्टूडियो",
  journal: "मेरी बैले डायरी"
});

Object.assign(translations.th, {
  disclaimerTitle: "ข้อแนะนำเกี่ยวกับการฝึกบัลเลต์",
  disclaimerText: "Ballet with S. ออกแบบมาเพื่อเสริมการเรียนบัลเลต์กับผู้เชี่ยวชาญ ไม่ใช่เพื่อทดแทนการเรียน โดยมีสื่อเพิ่มเติมสำหรับการฝึกที่บ้าน การทบทวน และการพัฒนาด้านศิลปะ ควรฝึกตามความสามารถของตนเองและขอคำแนะนำจากครูบัลเลต์ที่มีคุณสมบัติเหมาะสม",
  personalisation: "สตูดิโอปรับแต่งส่วนตัว",
  personalisationDesc: "สร้างโลกบัลเลต์เล็ก ๆ แห่งนี้ให้เป็นของคุณเอง",
  personalise: "ปรับแต่ง",
  sparkles: "ประกายระยิบระยับ",
  enableSparkles: "เปิดใช้งานประกาย",
  sparkleColor: "สีประกาย",
  sparkleGlow: "แสงเรืองด้านใน",
  sparkleGlowOuter: "แสงเรืองด้านนอก",
  restoreDefaults: "คืนค่าเริ่มต้น",
  preferencesSaved: "บันทึกการตั้งค่าของคุณแล้ว",
  contact: "ติดต่อฉัน",
  contactDesc: "สำหรับคำถาม ข้อเสนอแนะ และเรื่องเกี่ยวกับบัลเลต์",
  email: "อีเมล",
  train: "ฝึกฝน",
  create: "สร้างสรรค์",
  discover: "ค้นพบ",
  learn: "เรียนรู้",
  listen: "รับฟัง",
  grow: "พัฒนา",
  reflect: "ทบทวน",
  plan: "วางแผน",
  practiceDesc: "อบอุ่นร่างกาย บาร์ เซ็นเตอร์ และฟื้นฟูร่างกาย",
  atelierDesc: "ออกแบบชุดท่าฝึกและคลาสของคุณเอง",
  dictionaryDesc: "สำรวจคำศัพท์บัลเลต์คลาสสิก",
  classroomDesc: "แบบทดสอบ คำศัพท์ และการทบทวนเทคนิค",
  musicDesc: "ความเป็นดนตรี จังหวะ ความเร็ว และการนับจังหวะ",
  journalDesc: "บันทึกเส้นทางบัลเลต์ของคุณ",
  notesDesc: "เก็บบันทึกคำแนะนำแก้ไข สิ่งที่ค้นพบ และแรงบันดาลใจ",
  plannerDesc: "จัดตารางเรียน การฝึกซ้อม และการแจ้งเตือน",
  welcome: "ยินดีต้อนรับสู่สตูดิโอของคุณ",
  welcomeDesc: "พื้นที่สำหรับนักเต้นทุกคน ทุกแนวทาง และทุกช่วงของการเดินทาง",
  home: "หน้าหลัก",
  language: "ภาษา",
  subtitle: "ศิลปะแห่งบัลเลต์คลาสสิก",
  tagline: "ความสง่างาม · ความรู้ · ศิลปะ",
  practice: "การฝึกแบบมีคำแนะนำ",
  atelier: "สตูดิโอสร้างชุดท่าฝึก",
  dictionary: "พจนานุกรมบัลเลต์",
  classroom: "ห้องเรียนบัลเลต์",
  music: "สตูดิโอดนตรี",
  journal: "บันทึกบัลเลต์ของฉัน"
});

  const decorationKeys = [
  "ornamentOutline",
  "rosePetalColor",
  "roseLeafColor",
  "roseOutlineColor",
  "bowColor",
  "decorativeLace",
  "originalLace",
  "laceColor",
  "floralLace",
  "scallopedLace"
];

const decorationTranslations = {
  en: ["Shoe outline", "Rose petals", "Rose leaves", "Rose outline", "Bow colour", "Decorative lace", "Original lace", "Lace colour", "Floral lace", "Scalloped lace"],

  de: ["Schuhkontur", "Rosenblütenblätter", "Rosenblätter", "Rosenkontur", "Schleifenfarbe", "Dekorative Spitze", "Originalspitze", "Spitzenfarbe", "Blumenspitze", "Spitze mit Bogenrand"],

  es: ["Contorno del zapato", "Pétalos de rosa", "Hojas de rosa", "Contorno de la rosa", "Color del lazo", "Encaje decorativo", "Encaje original", "Color del encaje", "Encaje floral", "Encaje festoneado"],

  fr: ["Contour du chausson", "Pétales de rose", "Feuilles de rose", "Contour de la rose", "Couleur du nœud", "Dentelle décorative", "Dentelle originale", "Couleur de la dentelle", "Dentelle florale", "Dentelle festonnée"],

  it: ["Contorno della scarpetta", "Petali di rosa", "Foglie di rosa", "Contorno della rosa", "Colore del fiocco", "Pizzo decorativo", "Pizzo originale", "Colore del pizzo", "Pizzo floreale", "Pizzo smerlato"],

  nl: ["Schoencontour", "Rozenblaadjes", "Rozenbladeren", "Rozencontour", "Strikkleur", "Decoratief kant", "Origineel kant", "Kleur van het kant", "Bloemenkant", "Geschulpt kant"],

  pl: ["Kontur baletki", "Płatki róży", "Liście róży", "Kontur róży", "Kolor kokardy", "Koronka dekoracyjna", "Oryginalna koronka", "Kolor koronki", "Koronka kwiatowa", "Koronka z falistym brzegiem"],

  pt: ["Contorno da sapatilha", "Pétalas de rosa", "Folhas de rosa", "Contorno da rosa", "Cor do laço", "Renda decorativa", "Renda original", "Cor da renda", "Renda floral", "Renda recortada"],

  tr: ["Bale ayakkabısı konturu", "Gül taç yaprakları", "Gül yaprakları", "Gül konturu", "Fiyonk rengi", "Dekoratif dantel", "Orijinal dantel", "Dantel rengi", "Çiçekli dantel", "Dilimli kenarlı dantel"],

  ru: ["Контур пуантов", "Лепестки розы", "Листья розы", "Контур розы", "Цвет банта", "Декоративное кружево", "Исходное кружево", "Цвет кружева", "Цветочное кружево", "Кружево с фестонами"],

  uk: ["Контур пуантів", "Пелюстки троянди", "Листя троянди", "Контур троянди", "Колір банта", "Декоративне мереживо", "Початкове мереживо", "Колір мережива", "Квіткове мереживо", "Мереживо з фестонами"],

  ar: ["حدود حذاء الباليه", "بتلات الوردة", "أوراق الوردة", "حدود الوردة", "لون الفيونكة", "دانتيل زخرفي", "الدانتيل الأصلي", "لون الدانتيل", "دانتيل مزهر", "دانتيل بحواف متموجة"],

  zh: ["舞鞋轮廓", "玫瑰花瓣", "玫瑰叶片", "玫瑰轮廓", "蝴蝶结颜色", "装饰蕾丝", "原始蕾丝", "蕾丝颜色", "花卉蕾丝", "波浪边蕾丝"],

  ja: ["シューズの輪郭", "バラの花びら", "バラの葉", "バラの輪郭", "リボンの色", "装飾レース", "オリジナルレース", "レースの色", "花柄レース", "スカラップレース"],

  ko: ["발레 슈즈 윤곽선", "장미 꽃잎", "장미 잎", "장미 윤곽선", "리본 색상", "장식 레이스", "기본 레이스", "레이스 색상", "꽃무늬 레이스", "물결 가장자리 레이스"],

  hi: ["बैले जूते की बाहरी रेखा", "गुलाब की पंखुड़ियाँ", "गुलाब की पत्तियाँ", "गुलाब की बाहरी रेखा", "रिबन का रंग", "सजावटी लेस", "मूल लेस", "लेस का रंग", "फूलों वाली लेस", "लहरदार किनारे वाली लेस"],

  th: ["เส้นขอบรองเท้าบัลเลต์", "กลีบกุหลาบ", "ใบกุหลาบ", "เส้นขอบดอกกุหลาบ", "สีโบ", "ลูกไม้ตกแต่ง", "ลูกไม้แบบดั้งเดิม", "สีลูกไม้", "ลูกไม้ลายดอกไม้", "ลูกไม้ขอบหยัก"]
};

Object.entries(decorationTranslations).forEach(([lang, values]) => {
  translations[lang] = translations[lang] || {};

  decorationKeys.forEach((key, index) => {
    translations[lang][key] = values[index];
  });
});
  
{
  const missingPersonalisationKeys = [
    "themeColours",
    "themePrimary",
    "themeBackground",
    "themePanel",
    "themeText",
    "themeBorder",
    "decorativeOrnaments",
    "pointeShoes",
    "rose",
    "bow",
    "none",
    "ornamentColor",
    "ornamentAccent"
  ];

  const missingPersonalisationTranslations = {
    en: ["Studio colours", "Primary colour", "Background colour", "Panel colour", "Text colour", "Border colour", "Decorative ornaments", "Pointe shoes", "Rose", "Bow", "None", "Shoe colour", "Shoe accent"],

    de: ["Studiofarben", "Hauptfarbe", "Hintergrundfarbe", "Flächenfarbe", "Textfarbe", "Rahmenfarbe", "Dekorative Ornamente", "Spitzenschuhe", "Rose", "Schleife", "Keine", "Schuhfarbe", "Akzentfarbe der Schuhe"],

    es: ["Colores del estudio", "Color principal", "Color de fondo", "Color del panel", "Color del texto", "Color del borde", "Adornos decorativos", "Zapatillas de punta", "Rosa", "Lazo", "Ninguno", "Color de la zapatilla", "Color de los detalles"],

    fr: ["Couleurs du studio", "Couleur principale", "Couleur de fond", "Couleur du panneau", "Couleur du texte", "Couleur de bordure", "Ornements décoratifs", "Pointes", "Rose", "Nœud", "Aucun", "Couleur du chausson", "Couleur des détails"],

    it: ["Colori dello studio", "Colore principale", "Colore dello sfondo", "Colore del pannello", "Colore del testo", "Colore del bordo", "Ornamenti decorativi", "Scarpette da punta", "Rosa", "Fiocco", "Nessuno", "Colore della scarpetta", "Colore dei dettagli"],

    nl: ["Studiokleuren", "Hoofdkleur", "Achtergrondkleur", "Paneelkleur", "Tekstkleur", "Randkleur", "Decoratieve ornamenten", "Spitzen", "Roos", "Strik", "Geen", "Schoenkleur", "Accentkleur van de schoen"],

    pl: ["Kolory studia", "Kolor główny", "Kolor tła", "Kolor panelu", "Kolor tekstu", "Kolor obramowania", "Ozdoby dekoracyjne", "Pointy", "Róża", "Kokarda", "Brak", "Kolor baletek", "Kolor detali"],

    pt: ["Cores do estúdio", "Cor principal", "Cor de fundo", "Cor do painel", "Cor do texto", "Cor da borda", "Ornamentos decorativos", "Sapatilhas de ponta", "Rosa", "Laço", "Nenhum", "Cor da sapatilha", "Cor dos detalhes"],

    tr: ["Stüdyo renkleri", "Ana renk", "Arka plan rengi", "Panel rengi", "Metin rengi", "Çerçeve rengi", "Dekoratif süslemeler", "Puant ayakkabıları", "Gül", "Fiyonk", "Yok", "Bale ayakkabısı rengi", "Ayakkabı detay rengi"],

    ru: ["Цвета студии", "Основной цвет", "Цвет фона", "Цвет панели", "Цвет текста", "Цвет рамки", "Декоративные украшения", "Пуанты", "Роза", "Бант", "Нет", "Цвет пуантов", "Цвет деталей пуантов"],

    uk: ["Кольори студії", "Основний колір", "Колір фону", "Колір панелі", "Колір тексту", "Колір рамки", "Декоративні прикраси", "Пуанти", "Троянда", "Бант", "Немає", "Колір пуантів", "Колір деталей пуантів"],

    ar: ["ألوان الاستوديو", "اللون الأساسي", "لون الخلفية", "لون اللوحة", "لون النص", "لون الإطار", "الزخارف", "أحذية الباليه على أطراف الأصابع", "وردة", "فيونكة", "بدون", "لون الحذاء", "لون تفاصيل الحذاء"],

    zh: ["工作室配色", "主色", "背景颜色", "面板颜色", "文字颜色", "边框颜色", "装饰图案", "足尖鞋", "玫瑰", "蝴蝶结", "无", "舞鞋颜色", "舞鞋细节颜色"],

    ja: ["スタジオの配色", "メインカラー", "背景色", "パネルの色", "文字色", "枠線の色", "装飾モチーフ", "トウシューズ", "バラ", "リボン", "なし", "シューズの色", "シューズのアクセント色"],

    ko: ["스튜디오 색상", "기본 색상", "배경 색상", "패널 색상", "글자 색상", "테두리 색상", "장식 요소", "토슈즈", "장미", "리본", "없음", "슈즈 색상", "슈즈 강조 색상"],

    hi: ["स्टूडियो के रंग", "मुख्य रंग", "पृष्ठभूमि का रंग", "पैनल का रंग", "पाठ का रंग", "किनारे का रंग", "सजावटी अलंकरण", "पॉइंट जूते", "गुलाब", "रिबन की गाँठ", "कोई नहीं", "जूते का रंग", "जूते की सजावट का रंग"],

    th: ["สีของสตูดิโอ", "สีหลัก", "สีพื้นหลัง", "สีแผง", "สีข้อความ", "สีขอบ", "ลวดลายตกแต่ง", "รองเท้าปวงต์", "ดอกกุหลาบ", "โบว์", "ไม่มี", "สีรองเท้า", "สีรายละเอียดรองเท้า"]
  };

  Object.entries(missingPersonalisationTranslations)
    .forEach(([lang, values]) => {
      translations[lang] = translations[lang] || {};

      missingPersonalisationKeys.forEach((key, index) => {
        translations[lang][key] = values[index];
      });
    });
}

  {
    const studioKeys = [
      "studioPresets",
      "myStudioPresets",
      "applyStudioPreset",
      "saveStudioPreset",
      "loadStudioPreset",
      "deleteStudioPreset",
      "restorePanelDefaults",
      "confirmResetTitle",
      "confirmPanelReset",
      "dontAskAgain",
      "cancel",
      "confirmRestoreDefaults",
      "studioLivePreview",
      "studioPreviewText",
      "applyStudioChanges",
      "closeStudioPreview",
      "openStudioPreview",
      "studioPresetName",
      "confirmDeletePresetTitle",
      "confirmDeletePresetText",
      "confirmReplacePresetTitle",
      "confirmReplacePresetText",
      "replaceStudioPreset",
      "unableToSavePresets",
      "studioPresetNotFound",
      "presetOriginal",
      "presetSugarPlum",
      "presetSnowQueen",
      "presetRoseAdagio",
      "presetSwanLake",
"selectStudioColour",
"returnToDefault",
"setStudioColour"
    ];

    const studioTranslations = {
      en: [
        "Studio presets",
        "My saved presets",
        "Apply preset",
        "Save current preset",
        "Load preset",
        "Delete preset",
        "Restore panel defaults",
        "Restore defaults?",
        "Are you sure you want to restore the default settings for this panel?",
        "Don't ask again",
        "Cancel",
        "Restore defaults",
        "Live preview",
        "Grace · Knowledge · Artistry",
        "Apply changes",
        "Close preview",
        "Preview",
        "Preset name",
        "Delete preset?",
        "Are you sure you want to delete this saved preset?",
        "Replace preset?",
        "Are you sure you want to replace this saved preset?",
        "Replace preset",
        "Unable to save presets.",
        "Preset not found.",
        "Original Studio defaults",
        "Sugar Plum",
        "Snow Queen",
        "Rose Adagio",
        "Swan Lake",
"Select colour",
"Return to default",
"Set colour"
      ],

      de: [
        "Studiovorlagen",
        "Meine gespeicherten Vorlagen",
        "Vorlage anwenden",
        "Aktuelle Vorlage speichern",
        "Vorlage laden",
        "Vorlage löschen",
        "Bereich zurücksetzen",
        "Standardeinstellungen wiederherstellen?",
        "Möchtest du die Standardeinstellungen für diesen Bereich wiederherstellen?",
        "Nicht erneut fragen",
        "Abbrechen",
        "Standardeinstellungen wiederherstellen",
        "Live-Vorschau",
        "Anmut · Wissen · Kunstfertigkeit",
        "Änderungen anwenden",
        "Vorschau schließen",
        "Vorschau",
        "Vorlagenname",
        "Vorlage löschen?",
        "Möchtest du diese gespeicherte Vorlage wirklich löschen?",
        "Vorlage ersetzen?",
        "Möchtest du diese gespeicherte Vorlage wirklich ersetzen?",
        "Vorlage ersetzen",
        "Vorlagen konnten nicht gespeichert werden.",
        "Vorlage nicht gefunden.",
        "Ursprüngliche Studioeinstellungen",
        "Zuckerfee",
        "Schneekönigin",
        "Rosen-Adagio",
        "Schwanensee"
      ],

      es: [
        "Preajustes del estudio",
        "Mis preajustes guardados",
        "Aplicar preajuste",
        "Guardar preajuste actual",
        "Cargar preajuste",
        "Eliminar preajuste",
        "Restablecer ajustes del panel",
        "¿Restablecer ajustes?",
        "¿Seguro que quieres restablecer los ajustes predeterminados de este panel?",
        "No volver a preguntar",
        "Cancelar",
        "Restablecer ajustes",
        "Vista previa en directo",
        "Gracia · Conocimiento · Arte",
        "Aplicar cambios",
        "Cerrar vista previa",
        "Vista previa",
        "Nombre del preajuste",
        "¿Eliminar preajuste?",
        "¿Seguro que quieres eliminar este preajuste guardado?",
        "¿Reemplazar preajuste?",
        "¿Seguro que quieres reemplazar este preajuste guardado?",
        "Reemplazar preajuste",
        "No se pudieron guardar los preajustes.",
        "Preajuste no encontrado.",
        "Ajustes originales del estudio",
        "Hada de Azúcar",
        "Reina de las Nieves",
        "Adagio de la Rosa",
        "El lago de los cisnes"
      ],

      fr: [
        "Préréglages du studio",
        "Mes préréglages enregistrés",
        "Appliquer le préréglage",
        "Enregistrer le préréglage actuel",
        "Charger le préréglage",
        "Supprimer le préréglage",
        "Réinitialiser le panneau",
        "Rétablir les réglages par défaut ?",
        "Voulez-vous vraiment rétablir les réglages par défaut de ce panneau ?",
        "Ne plus demander",
        "Annuler",
        "Rétablir les réglages par défaut",
        "Aperçu en direct",
        "Grâce · Savoir · Art",
        "Appliquer les modifications",
        "Fermer l’aperçu",
        "Aperçu",
        "Nom du préréglage",
        "Supprimer le préréglage ?",
        "Voulez-vous vraiment supprimer ce préréglage enregistré ?",
        "Remplacer le préréglage ?",
        "Voulez-vous vraiment remplacer ce préréglage enregistré ?",
        "Remplacer le préréglage",
        "Impossible d’enregistrer les préréglages.",
        "Préréglage introuvable.",
        "Réglages d’origine du studio",
        "Fée Dragée",
        "Reine des Neiges",
        "Adagio de la Rose",
        "Le Lac des cygnes"
      ],

      it: [
        "Preimpostazioni dello studio",
        "Le mie preimpostazioni salvate",
        "Applica preimpostazione",
        "Salva preimpostazione attuale",
        "Carica preimpostazione",
        "Elimina preimpostazione",
        "Ripristina impostazioni del pannello",
        "Ripristinare le impostazioni?",
        "Vuoi davvero ripristinare le impostazioni predefinite di questo pannello?",
        "Non chiedere più",
        "Annulla",
        "Ripristina impostazioni",
        "Anteprima in tempo reale",
        "Grazia · Conoscenza · Arte",
        "Applica modifiche",
        "Chiudi anteprima",
        "Anteprima",
        "Nome della preimpostazione",
        "Eliminare la preimpostazione?",
        "Vuoi davvero eliminare questa preimpostazione salvata?",
        "Sostituire la preimpostazione?",
        "Vuoi davvero sostituire questa preimpostazione salvata?",
        "Sostituisci preimpostazione",
        "Impossibile salvare le preimpostazioni.",
        "Preimpostazione non trovata.",
        "Impostazioni originali dello studio",
        "Fata Confetto",
        "Regina delle Nevi",
        "Adagio della Rosa",
        "Il lago dei cigni"
      ],

      nl: [
        "Studiovoorinstellingen",
        "Mijn opgeslagen voorinstellingen",
        "Voorinstelling toepassen",
        "Huidige voorinstelling opslaan",
        "Voorinstelling laden",
        "Voorinstelling verwijderen",
        "Paneelinstellingen herstellen",
        "Standaardinstellingen herstellen?",
        "Weet je zeker dat je de standaardinstellingen van dit paneel wilt herstellen?",
        "Niet opnieuw vragen",
        "Annuleren",
        "Standaardinstellingen herstellen",
        "Livevoorbeeld",
        "Gratie · Kennis · Kunstzinnigheid",
        "Wijzigingen toepassen",
        "Voorbeeld sluiten",
        "Voorbeeld",
        "Naam van voorinstelling",
        "Voorinstelling verwijderen?",
        "Weet je zeker dat je deze opgeslagen voorinstelling wilt verwijderen?",
        "Voorinstelling vervangen?",
        "Weet je zeker dat je deze opgeslagen voorinstelling wilt vervangen?",
        "Voorinstelling vervangen",
        "Voorinstellingen konden niet worden opgeslagen.",
        "Voorinstelling niet gevonden.",
        "Oorspronkelijke studio-instellingen",
        "Suikerfee",
        "Sneeuwkoningin",
        "Rozenadagio",
        "Het Zwanenmeer"
      ],

      pl: [
        "Ustawienia studia",
        "Moje zapisane ustawienia",
        "Zastosuj ustawienie",
        "Zapisz bieżące ustawienie",
        "Wczytaj ustawienie",
        "Usuń ustawienie",
        "Przywróć ustawienia panelu",
        "Przywrócić ustawienia domyślne?",
        "Czy na pewno chcesz przywrócić domyślne ustawienia tego panelu?",
        "Nie pytaj ponownie",
        "Anuluj",
        "Przywróć ustawienia domyślne",
        "Podgląd na żywo",
        "Gracja · Wiedza · Artyzm",
        "Zastosuj zmiany",
        "Zamknij podgląd",
        "Podgląd",
        "Nazwa ustawienia",
        "Usunąć ustawienie?",
        "Czy na pewno chcesz usunąć to zapisane ustawienie?",
        "Zastąpić ustawienie?",
        "Czy na pewno chcesz zastąpić to zapisane ustawienie?",
        "Zastąp ustawienie",
        "Nie można zapisać ustawień.",
        "Nie znaleziono ustawienia.",
        "Oryginalne ustawienia studia",
        "Wróżka Cukrowa",
        "Królowa Śniegu",
        "Adagio Róży",
        "Jezioro łabędzie"
      ],

      pt: [
        "Predefinições do estúdio",
        "As minhas predefinições guardadas",
        "Aplicar predefinição",
        "Guardar predefinição atual",
        "Carregar predefinição",
        "Eliminar predefinição",
        "Restaurar definições do painel",
        "Restaurar definições padrão?",
        "Tem a certeza de que pretende restaurar as definições padrão deste painel?",
        "Não perguntar novamente",
        "Cancelar",
        "Restaurar definições padrão",
        "Pré-visualização em tempo real",
        "Graça · Conhecimento · Arte",
        "Aplicar alterações",
        "Fechar pré-visualização",
        "Pré-visualização",
        "Nome da predefinição",
        "Eliminar predefinição?",
        "Tem a certeza de que pretende eliminar esta predefinição guardada?",
        "Substituir predefinição?",
        "Tem a certeza de que pretende substituir esta predefinição guardada?",
        "Substituir predefinição",
        "Não foi possível guardar as predefinições.",
        "Predefinição não encontrada.",
        "Definições originais do estúdio",
        "Fada Açucarada",
        "Rainha das Neves",
        "Adágio da Rosa",
        "O Lago dos Cisnes"
      ],

      tr: [
        "Stüdyo ön ayarları",
        "Kaydedilmiş ön ayarlarım",
        "Ön ayarı uygula",
        "Mevcut ön ayarı kaydet",
        "Ön ayarı yükle",
        "Ön ayarı sil",
        "Panelin varsayılan ayarlarını geri yükle",
        "Varsayılan ayarlar geri yüklensin mi?",
        "Bu panelin varsayılan ayarlarını geri yüklemek istediğinizden emin misiniz?",
        "Bir daha sorma",
        "İptal",
        "Varsayılan ayarları geri yükle",
        "Canlı ön izleme",
        "Zarafet · Bilgi · Sanat",
        "Değişiklikleri uygula",
        "Ön izlemeyi kapat",
        "Ön izleme",
        "Ön ayar adı",
        "Ön ayar silinsin mi?",
        "Bu kayıtlı ön ayarı silmek istediğinizden emin misiniz?",
        "Ön ayar değiştirilsin mi?",
        "Bu kayıtlı ön ayarı değiştirmek istediğinizden emin misiniz?",
        "Ön ayarı değiştir",
        "Ön ayarlar kaydedilemedi.",
        "Ön ayar bulunamadı.",
        "Orijinal stüdyo ayarları",
        "Şeker Perisi",
        "Kar Kraliçesi",
        "Gül Adajyosu",
        "Kuğu Gölü"
      ],

      ru: [
        "Готовые настройки студии",
        "Мои сохранённые настройки",
        "Применить набор настроек",
        "Сохранить текущие настройки",
        "Загрузить настройки",
        "Удалить набор настроек",
        "Сбросить настройки панели",
        "Восстановить настройки по умолчанию?",
        "Вы уверены, что хотите восстановить настройки этой панели по умолчанию?",
        "Больше не спрашивать",
        "Отмена",
        "Восстановить настройки",
        "Предварительный просмотр",
        "Грация · Знание · Искусство",
        "Применить изменения",
        "Закрыть просмотр",
        "Просмотр",
        "Название набора настроек",
        "Удалить набор настроек?",
        "Вы уверены, что хотите удалить этот сохранённый набор настроек?",
        "Заменить набор настроек?",
        "Вы уверены, что хотите заменить этот сохранённый набор настроек?",
        "Заменить набор настроек",
        "Не удалось сохранить настройки.",
        "Набор настроек не найден.",
        "Исходные настройки студии",
        "Фея Драже",
        "Снежная королева",
        "Адажио розы",
        "Лебединое озеро"
      ],

      uk: [
        "Готові налаштування студії",
        "Мої збережені налаштування",
        "Застосувати набір налаштувань",
        "Зберегти поточні налаштування",
        "Завантажити налаштування",
        "Видалити набір налаштувань",
        "Скинути налаштування панелі",
        "Відновити типові налаштування?",
        "Ви впевнені, що хочете відновити типові налаштування цієї панелі?",
        "Більше не запитувати",
        "Скасувати",
        "Відновити типові налаштування",
        "Попередній перегляд",
        "Грація · Знання · Мистецтво",
        "Застосувати зміни",
        "Закрити перегляд",
        "Перегляд",
        "Назва набору налаштувань",
        "Видалити набір налаштувань?",
        "Ви впевнені, що хочете видалити цей збережений набір налаштувань?",
        "Замінити набір налаштувань?",
        "Ви впевнені, що хочете замінити цей збережений набір налаштувань?",
        "Замінити набір налаштувань",
        "Не вдалося зберегти налаштування.",
        "Набір налаштувань не знайдено.",
        "Початкові налаштування студії",
        "Фея Драже",
        "Снігова королева",
        "Адажіо троянди",
        "Лебедине озеро"
      ],

      ar: [
        "إعدادات الاستوديو المسبقة",
        "إعداداتي المحفوظة",
        "تطبيق الإعداد المسبق",
        "حفظ الإعداد الحالي",
        "تحميل الإعداد المسبق",
        "حذف الإعداد المسبق",
        "استعادة إعدادات اللوحة الافتراضية",
        "استعادة الإعدادات الافتراضية؟",
        "هل أنت متأكد من رغبتك في استعادة الإعدادات الافتراضية لهذه اللوحة؟",
        "عدم السؤال مرة أخرى",
        "إلغاء",
        "استعادة الإعدادات الافتراضية",
        "معاينة مباشرة",
        "الرشاقة · المعرفة · الفن",
        "تطبيق التغييرات",
        "إغلاق المعاينة",
        "معاينة",
        "اسم الإعداد المسبق",
        "حذف الإعداد المسبق؟",
        "هل أنت متأكد من رغبتك في حذف هذا الإعداد المحفوظ؟",
        "استبدال الإعداد المسبق؟",
        "هل أنت متأكد من رغبتك في استبدال هذا الإعداد المحفوظ؟",
        "استبدال الإعداد المسبق",
        "تعذر حفظ الإعدادات المسبقة.",
        "لم يتم العثور على الإعداد المسبق.",
        "إعدادات الاستوديو الأصلية",
        "جنية السكر",
        "ملكة الثلج",
        "أداجيو الوردة",
        "بحيرة البجع"
      ],

      zh: [
        "工作室预设",
        "我保存的预设",
        "应用预设",
        "保存当前预设",
        "加载预设",
        "删除预设",
        "恢复面板默认设置",
        "恢复默认设置？",
        "确定要恢复此面板的默认设置吗？",
        "不再询问",
        "取消",
        "恢复默认设置",
        "实时预览",
        "优雅 · 知识 · 艺术",
        "应用更改",
        "关闭预览",
        "预览",
        "预设名称",
        "删除预设？",
        "确定要删除此已保存的预设吗？",
        "替换预设？",
        "确定要替换此已保存的预设吗？",
        "替换预设",
        "无法保存预设。",
        "未找到预设。",
        "工作室原始设置",
        "糖梅仙子",
        "冰雪女王",
        "玫瑰慢板",
        "天鹅湖"
      ],

      ja: [
        "スタジオのプリセット",
        "保存したプリセット",
        "プリセットを適用",
        "現在のプリセットを保存",
        "プリセットを読み込む",
        "プリセットを削除",
        "パネルの初期設定に戻す",
        "初期設定に戻しますか？",
        "このパネルの設定を初期状態に戻してもよろしいですか？",
        "今後は確認しない",
        "キャンセル",
        "初期設定に戻す",
        "ライブプレビュー",
        "優雅さ · 知識 · 芸術性",
        "変更を適用",
        "プレビューを閉じる",
        "プレビュー",
        "プリセット名",
        "プリセットを削除しますか？",
        "保存したこのプリセットを削除してもよろしいですか？",
        "プリセットを上書きしますか？",
        "保存したこのプリセットを上書きしてもよろしいですか？",
        "プリセットを上書き",
        "プリセットを保存できませんでした。",
        "プリセットが見つかりません。",
        "スタジオの初期設定",
        "金平糖の精",
        "雪の女王",
        "ローズ・アダージオ",
        "白鳥の湖"
      ],

      ko: [
        "스튜디오 프리셋",
        "내가 저장한 프리셋",
        "프리셋 적용",
        "현재 프리셋 저장",
        "프리셋 불러오기",
        "프리셋 삭제",
        "패널 기본 설정 복원",
        "기본 설정을 복원할까요?",
        "이 패널의 기본 설정을 복원하시겠습니까?",
        "다시 묻지 않기",
        "취소",
        "기본 설정 복원",
        "실시간 미리보기",
        "우아함 · 지식 · 예술성",
        "변경 사항 적용",
        "미리보기 닫기",
        "미리보기",
        "프리셋 이름",
        "프리셋을 삭제할까요?",
        "저장된 이 프리셋을 삭제하시겠습니까?",
        "프리셋을 교체할까요?",
        "저장된 이 프리셋을 교체하시겠습니까?",
        "프리셋 교체",
        "프리셋을 저장할 수 없습니다.",
        "프리셋을 찾을 수 없습니다.",
        "스튜디오 초기 설정",
        "사탕 요정",
        "눈의 여왕",
        "장미 아다지오",
        "백조의 호수"
      ],

      hi: [
        "स्टूडियो प्रीसेट",
        "मेरे सहेजे गए प्रीसेट",
        "प्रीसेट लागू करें",
        "वर्तमान प्रीसेट सहेजें",
        "प्रीसेट लोड करें",
        "प्रीसेट हटाएँ",
        "पैनल की मूल सेटिंग्स बहाल करें",
        "मूल सेटिंग्स बहाल करें?",
        "क्या आप इस पैनल की मूल सेटिंग्स बहाल करना चाहते हैं?",
        "दोबारा न पूछें",
        "रद्द करें",
        "मूल सेटिंग्स बहाल करें",
        "लाइव पूर्वावलोकन",
        "लालित्य · ज्ञान · कलात्मकता",
        "बदलाव लागू करें",
        "पूर्वावलोकन बंद करें",
        "पूर्वावलोकन",
        "प्रीसेट का नाम",
        "प्रीसेट हटाएँ?",
        "क्या आप इस सहेजे गए प्रीसेट को हटाना चाहते हैं?",
        "प्रीसेट बदलें?",
        "क्या आप इस सहेजे गए प्रीसेट को बदलना चाहते हैं?",
        "प्रीसेट बदलें",
        "प्रीसेट सहेजे नहीं जा सके।",
        "प्रीसेट नहीं मिला।",
        "स्टूडियो की मूल सेटिंग्स",
        "शुगर प्लम परी",
        "हिम रानी",
        "गुलाब अदाजियो",
        "हंसों की झील"
      ],

      th: [
        "ค่าที่ตั้งไว้ล่วงหน้าของสตูดิโอ",
        "ค่าที่ฉันบันทึกไว้",
        "ใช้ค่าที่ตั้งไว้",
        "บันทึกค่าปัจจุบัน",
        "โหลดค่าที่บันทึกไว้",
        "ลบค่าที่บันทึกไว้",
        "คืนค่าเริ่มต้นของแผง",
        "คืนค่าเริ่มต้นหรือไม่?",
        "คุณแน่ใจหรือไม่ว่าต้องการคืนค่าเริ่มต้นของแผงนี้?",
        "ไม่ต้องถามอีก",
        "ยกเลิก",
        "คืนค่าเริ่มต้น",
        "แสดงตัวอย่างแบบเรียลไทม์",
        "ความสง่างาม · ความรู้ · ศิลปะ",
        "ใช้การเปลี่ยนแปลง",
        "ปิดตัวอย่าง",
        "แสดงตัวอย่าง",
        "ชื่อค่าที่ตั้งไว้",
        "ลบค่าที่บันทึกไว้หรือไม่?",
        "คุณแน่ใจหรือไม่ว่าต้องการลบค่าที่บันทึกไว้นี้?",
        "แทนที่ค่าที่บันทึกไว้หรือไม่?",
        "คุณแน่ใจหรือไม่ว่าต้องการแทนที่ค่าที่บันทึกไว้นี้?",
        "แทนที่ค่าที่บันทึกไว้",
        "ไม่สามารถบันทึกค่าที่ตั้งไว้ได้",
        "ไม่พบค่าที่ตั้งไว้",
        "ค่าเริ่มต้นดั้งเดิมของสตูดิโอ",
        "นางฟ้าน้ำตาล",
        "ราชินีหิมะ",
        "โรส อาดาจิโอ",
        "ทะเลสาบหงส์"
      ]
    };

    Object.entries(studioTranslations)
      .forEach(([lang, values]) => {
        translations[lang] = translations[lang] || {};

        studioKeys.forEach((key, index) => {
          translations[lang][key] ??= values[index];
        });
      });

    const goldenWaltzTranslations = {
      en: "Golden Waltz",
      de: "Goldener Walzer",
      es: "Vals dorado",
      fr: "Valse dorée",
      it: "Valzer dorato",
      nl: "Gouden wals",
      pl: "Złoty walc",
      pt: "Valsa dourada",
      tr: "Altın Vals",
      ru: "Золотой вальс",
      uk: "Золотий вальс",
      ar: "الفالس الذهبي",
      zh: "金色圆舞曲",
      ja: "黄金のワルツ",
      ko: "황금빛 왈츠",
      hi: "सुनहरा वाल्ट्ज़",
      th: "วอลทซ์สีทอง"
    };

    Object.entries(goldenWaltzTranslations)
      .forEach(([lang, value]) => {
        translations[lang].presetGoldenWaltz ??= value;
      });
    const colourPickerTranslations = {
  en: ["Select colour", "Return to default", "Set colour"],
  de: ["Farbe auswählen", "Auf Standard zurücksetzen", "Farbe festlegen"],
  nl: ["Kleur selecteren", "Standaardkleur herstellen", "Kleur instellen"],
  fr: ["Choisir une couleur", "Rétablir la couleur par défaut", "Appliquer la couleur"],
  it: ["Seleziona colore", "Ripristina colore predefinito", "Imposta colore"],
  es: ["Seleccionar color", "Restaurar color predeterminado", "Establecer color"],
  pt: ["Selecionar cor", "Restaurar cor padrão", "Definir cor"],
  pl: ["Wybierz kolor", "Przywróć kolor domyślny", "Ustaw kolor"],
  tr: ["Renk seç", "Varsayılan renge dön", "Rengi ayarla"],
  ru: ["Выбрать цвет", "Вернуть исходный цвет", "Установить цвет"],
  uk: ["Вибрати колір", "Відновити початковий колір", "Встановити колір"],
  ar: ["اختيار اللون", "استعادة اللون الافتراضي", "تعيين اللون"],
  zh: ["选择颜色", "恢复默认颜色", "设置颜色"],
  ja: ["色を選択", "既定の色に戻す", "色を設定"],
  ko: ["색상 선택", "기본 색상으로 복원", "색상 설정"],
  hi: ["रंग चुनें", "मूल रंग बहाल करें", "रंग सेट करें"],
  th: ["เลือกสี", "คืนค่าสีเริ่มต้น", "ตั้งค่าสี"]
};

Object.entries(colourPickerTranslations)
  .forEach(([lang, values]) => {
    if (!translations[lang]) return;

    Object.assign(translations[lang], {
      selectStudioColour: values[0],
      returnToDefault: values[1],
      setStudioColour: values[2]
    });
  });
    const musicStudioKeys = [
  'musicStudioIntro',
  'musicComposer',
  'musicAllComposers',
  'musicComposition',
  'musicChooseComposition',
  'musicNoSelection',
  'musicChooseFirst',
  'musicPlaybackError',
  'musicVolume',
  'musicPlay',
  'musicPause',
  'musicPrevious',
  'musicNext',
  'musicOpen',
  'musicClose'
];

const musicStudioTranslations = {
  en: [
    "A little music for your ballet world.",
    "Composer",
    "All composers",
    "Composition",
    "Choose a composition",
    "No composition selected",
    "Choose a composition first.",
    "Unable to play this composition.",
    "Volume",
    "Play",
    "Pause",
    "Previous track",
    "Next track",
    "Open music player",
    "Close music player"
  ],
  nl: [
    "Een beetje muziek voor jouw balletwereld.",
    "Componist",
    "Alle componisten",
    "Compositie",
    "Kies een compositie",
    "Geen compositie geselecteerd",
    "Kies eerst een compositie.",
    "Deze compositie kan niet worden afgespeeld.",
    "Volume",
    "Afspelen",
    "Pauzeren",
    "Vorig nummer",
    "Volgend nummer",
    "Muziekspeler openen",
    "Muziekspeler sluiten"
  ],
  tr: [
    "Bale dünyan için biraz müzik.",
    "Besteci",
    "Tüm besteciler",
    "Eser",
    "Bir eser seç",
    "Henüz eser seçilmedi",
    "Önce bir eser seç.",
    "Bu eser oynatılamıyor.",
    "Ses seviyesi",
    "Oynat",
    "Duraklat",
    "Önceki eser",
    "Sonraki eser",
    "Müzik çaları aç",
    "Müzik çaları kapat"
  ],
  de: [
    "Ein wenig Musik für deine Ballettwelt.",
    "Komponist",
    "Alle Komponisten",
    "Komposition",
    "Komposition auswählen",
    "Keine Komposition ausgewählt",
    "Wähle zuerst eine Komposition.",
    "Diese Komposition kann nicht abgespielt werden.",
    "Lautstärke",
    "Abspielen",
    "Pause",
    "Vorheriger Titel",
    "Nächster Titel",
    "Musikplayer öffnen",
    "Musikplayer schließen"
  ],
  fr: [
    "Un peu de musique pour ton univers du ballet.",
    "Compositeur",
    "Tous les compositeurs",
    "Composition",
    "Choisir une composition",
    "Aucune composition sélectionnée",
    "Choisis d'abord une composition.",
    "Impossible de lire cette composition.",
    "Volume",
    "Lecture",
    "Pause",
    "Piste précédente",
    "Piste suivante",
    "Ouvrir le lecteur de musique",
    "Fermer le lecteur de musique"
  ],
  it: [
    "Un po’ di musica per il tuo mondo del balletto.",
    "Compositore",
    "Tutti i compositori",
    "Composizione",
    "Scegli una composizione",
    "Nessuna composizione selezionata",
    "Scegli prima una composizione.",
    "Impossibile riprodurre questa composizione.",
    "Volume",
    "Riproduci",
    "Pausa",
    "Brano precedente",
    "Brano successivo",
    "Apri il lettore musicale",
    "Chiudi il lettore musicale"
  ],
  es: [
    "Un poco de música para tu mundo del ballet.",
    "Compositor",
    "Todos los compositores",
    "Composición",
    "Elige una composición",
    "Ninguna composición seleccionada",
    "Elige primero una composición.",
    "No se puede reproducir esta composición.",
    "Volumen",
    "Reproducir",
    "Pausar",
    "Pista anterior",
    "Pista siguiente",
    "Abrir reproductor de música",
    "Cerrar reproductor de música"
  ],
  pt: [
    "Um pouco de música para o teu mundo do ballet.",
    "Compositor",
    "Todos os compositores",
    "Composição",
    "Escolhe uma composição",
    "Nenhuma composição selecionada",
    "Escolhe primeiro uma composição.",
    "Não foi possível reproduzir esta composição.",
    "Volume",
    "Reproduzir",
    "Pausar",
    "Faixa anterior",
    "Faixa seguinte",
    "Abrir leitor de música",
    "Fechar leitor de música"
  ],
  pl: [
    "Odrobina muzyki dla Twojego baletowego świata.",
    "Kompozytor",
    "Wszyscy kompozytorzy",
    "Utwór",
    "Wybierz utwór",
    "Nie wybrano utworu",
    "Najpierw wybierz utwór.",
    "Nie można odtworzyć tego utworu.",
    "Głośność",
    "Odtwórz",
    "Wstrzymaj",
    "Poprzedni utwór",
    "Następny utwór",
    "Otwórz odtwarzacz muzyki",
    "Zamknij odtwarzacz muzyki"
  ],
  ru: [
    "Немного музыки для твоего мира балета.",
    "Композитор",
    "Все композиторы",
    "Произведение",
    "Выбери произведение",
    "Произведение не выбрано",
    "Сначала выбери произведение.",
    "Не удалось воспроизвести произведение.",
    "Громкость",
    "Воспроизвести",
    "Пауза",
    "Предыдущее произведение",
    "Следующее произведение",
    "Открыть музыкальный плеер",
    "Закрыть музыкальный плеер"
  ],
  uk: [
    "Трохи музики для твого світу балету.",
    "Композитор",
    "Усі композитори",
    "Твір",
    "Обери твір",
    "Твір не вибрано",
    "Спочатку обери твір.",
    "Не вдалося відтворити цей твір.",
    "Гучність",
    "Відтворити",
    "Пауза",
    "Попередній твір",
    "Наступний твір",
    "Відкрити музичний програвач",
    "Закрити музичний програвач"
  ],
  ar: [
    "القليل من الموسيقى لعالمك في الباليه.",
    "المؤلف الموسيقي",
    "جميع المؤلفين الموسيقيين",
    "المقطوعة الموسيقية",
    "اختر مقطوعة موسيقية",
    "لم يتم اختيار مقطوعة",
    "اختر مقطوعة موسيقية أولاً.",
    "تعذر تشغيل هذه المقطوعة.",
    "مستوى الصوت",
    "تشغيل",
    "إيقاف مؤقت",
    "المقطوعة السابقة",
    "المقطوعة التالية",
    "فتح مشغل الموسيقى",
    "إغلاق مشغل الموسيقى"
  ],
  zh: [
    "为你的芭蕾世界添一点音乐。",
    "作曲家",
    "所有作曲家",
    "乐曲",
    "选择乐曲",
    "尚未选择乐曲",
    "请先选择一首乐曲。",
    "无法播放此乐曲。",
    "音量",
    "播放",
    "暂停",
    "上一首",
    "下一首",
    "打开音乐播放器",
    "关闭音乐播放器"
  ],
  ja: [
    "あなたのバレエの世界に、少しの音楽を。",
    "作曲家",
    "すべての作曲家",
    "楽曲",
    "楽曲を選択",
    "楽曲が選択されていません",
    "先に楽曲を選択してください。",
    "この楽曲を再生できません。",
    "音量",
    "再生",
    "一時停止",
    "前の曲",
    "次の曲",
    "音楽プレーヤーを開く",
    "音楽プレーヤーを閉じる"
  ],
  ko: [
    "당신의 발레 세계를 위한 작은 음악.",
    "작곡가",
    "모든 작곡가",
    "곡",
    "곡 선택",
    "선택된 곡 없음",
    "먼저 곡을 선택하세요.",
    "이 곡을 재생할 수 없습니다.",
    "음량",
    "재생",
    "일시 정지",
    "이전 곡",
    "다음 곡",
    "음악 플레이어 열기",
    "음악 플레이어 닫기"
  ],
  hi: [
    "आपकी बैले की दुनिया के लिए थोड़ा संगीत।",
    "संगीतकार",
    "सभी संगीतकार",
    "संगीत रचना",
    "एक रचना चुनें",
    "कोई रचना चयनित नहीं है",
    "पहले एक रचना चुनें।",
    "यह रचना नहीं चलाई जा सकी।",
    "ध्वनि स्तर",
    "चलाएँ",
    "रोकें",
    "पिछली रचना",
    "अगली रचना",
    "संगीत प्लेयर खोलें",
    "संगीत प्लेयर बंद करें"
  ],
  th: [
    "เติมเสียงเพลงให้โลกบัลเลต์ของคุณ",
    "นักประพันธ์เพลง",
    "นักประพันธ์เพลงทั้งหมด",
    "บทเพลง",
    "เลือกบทเพลง",
    "ยังไม่ได้เลือกบทเพลง",
    "กรุณาเลือกบทเพลงก่อน",
    "ไม่สามารถเล่นบทเพลงนี้ได้",
    "ระดับเสียง",
    "เล่น",
    "หยุดชั่วคราว",
    "เพลงก่อนหน้า",
    "เพลงถัดไป",
    "เปิดเครื่องเล่นเพลง",
    "ปิดเครื่องเล่นเพลง"
  ]
};

Object.entries(musicStudioTranslations)
  .forEach(([lang, values]) => {
    if (!translations[lang]) return;

    musicStudioKeys.forEach((key, index) => {
      translations[lang][key] = values[index];
    });
  });
  }
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", initialise
    );
  } else {
    initialise();
  }
})();
