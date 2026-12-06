/*
 * All site texts in three languages: Kazakh (kk), Russian (ru), English (en).
 * English is the default language. Keys are matched against data-i18n attributes.
 */
const translations = {
  en: {
    title: "Arsen Kudaibergen — Personal Portfolio",
    metaDescription:
      "Personal website of Arsen Kudaibergen, 3rd-year Information Systems student at KBTU. Education, subjects, projects and plans.",
    skipLink: "Skip to main content",
    "aria.nav": "Site sections",
    "aria.lang": "Language",
    "nav.intro": "About",
    "nav.education": "Education",
    "nav.subjects": "Subjects",
    "nav.activities": "Activities",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "intro.heading": "Arsen Kudaibergen",
    "intro.tagline": "3rd-year Information Systems student at KBTU.",
    "education.heading": "Education",
    "education.text":
      "I study Information Systems at the Kazakh-British Technical University (KBTU), 3rd year. Before university, I studied at Turar Ryskulov Lyceum in Lugovoy.",
    "subjects.heading": "Subjects",
    "subjects.intro": "Three subjects I have taken at university.",
    "subjects.algorithmsTitle": "Algorithms and Data Structures",
    "subjects.algorithms":
      "How data can be organized and which methods solve a problem efficiently.",
    "subjects.databasesTitle": "Databases",
    "subjects.databases":
      "How data is stored, linked and retrieved, and how to design this properly.",
    "subjects.architectureTitle": "Computer Architecture",
    "subjects.architecture":
      "How a computer works at a low level: processor, memory, and how programs run on them.",
    "activities.heading": "Activities",
    "activities.text":
      "In my free time I create websites and study game development. A small achievement: I built a local website for buying and renting.",
    "projects.heading": "Projects",
    "projects.title": "Local buying and renting website",
    "projects.text":
      "A website for buying and renting. It is a local project and is not published online.",
    "plans.heading": "Plans",
    "plans.text": "My main plan right now is to create a video game.",
    "contact.heading": "Contact",
    "contact.text": "You can write me at:",
    "privacy.heading": "Privacy",
    "privacy.text":
      "This website shows only the information the owner chose to publish. It does not collect or store any visitor data.",
    "footer.text": "Arsen Kudaibergen",
  },

  ru: {
    title: "Арсен Кудайберген — личный сайт",
    metaDescription:
      "Личный сайт Арсена Кудайбергена — студента 3 курса КБТУ по специальности «Информационные системы». Образование, предметы, проекты и планы.",
    skipLink: "Перейти к основному содержанию",
    "aria.nav": "Разделы сайта",
    "aria.lang": "Язык",
    "nav.intro": "О себе",
    "nav.education": "Образование",
    "nav.subjects": "Предметы",
    "nav.activities": "Занятия",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "nav.privacy": "Приватность",
    "intro.heading": "Арсен Кудайберген",
    "intro.tagline":
      "Студент 3 курса КБТУ по специальности «Информационные системы».",
    "education.heading": "Образование",
    "education.text":
      "Учусь в Казахстанско-Британском техническом университете (КБТУ) по специальности «Информационные системы», 3 курс. До университета учился в лицее имени Турара Рыскулова (Луговой).",
    "subjects.heading": "Предметы",
    "subjects.intro": "Три предмета, которые я изучал в университете.",
    "subjects.algorithmsTitle": "Алгоритмы и структуры данных",
    "subjects.algorithms":
      "Как устроены данные и какие методы позволяют решать задачи эффективно.",
    "subjects.databasesTitle": "Базы данных",
    "subjects.databases":
      "Как хранить, связывать и получать данные, и как правильно это проектировать.",
    "subjects.architectureTitle": "Архитектура компьютера",
    "subjects.architecture":
      "Как компьютер устроен на низком уровне: процессор, память и выполнение программ.",
    "activities.heading": "Занятия",
    "activities.text":
      "В свободное время делаю сайты и изучаю разработку игр. Из небольших достижений — сделал локальный сайт для покупки и аренды.",
    "projects.heading": "Проекты",
    "projects.title": "Локальный сайт для покупки и аренды",
    "projects.text":
      "Сайт для покупки и аренды. Это локальный проект, в интернете он не опубликован.",
    "plans.heading": "Планы",
    "plans.text": "Главный план на сейчас — создать свою видеоигру.",
    "contact.heading": "Контакты",
    "contact.text": "Вы можете написать мне:",
    "privacy.heading": "Приватность",
    "privacy.text":
      "На сайте опубликована только информация, которую владелец решил показать. Сайт не собирает и не хранит данные посетителей.",
    "footer.text": "Арсен Кудайберген",
  },

  kk: {
    title: "Арсен Құдайберген — жеке сайт",
    metaDescription:
      "Арсен Құдайбергеннің жеке сайты — ҚБТУ-дағы «Ақпараттық жүйелер» мамандығының 3-курс студенті. Білімі, пәндері, жобалары мен жоспарлары.",
    skipLink: "Негізгі мазмұнға өту",
    "aria.nav": "Сайт бөлімдері",
    "aria.lang": "Тіл",
    "nav.intro": "Өзім туралы",
    "nav.education": "Білім",
    "nav.subjects": "Пәндер",
    "nav.activities": "Іс-әрекеттер",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "nav.privacy": "Құпиялық",
    "intro.heading": "Арсен Құдайберген",
    "intro.tagline":
      "ҚБТУ-ның «Ақпараттық жүйелер» мамандығының 3-курс студентімін.",
    "education.heading": "Білім",
    "education.text":
      "Қазақ-Британ техникалық университетінде (ҚБТУ) «Ақпараттық жүйелер» мамандығы бойынша 3-курста оқимын. Университетке дейін Тұрар Рысқұлов атындағы лицейде (Луговой) оқыдым.",
    "subjects.heading": "Пәндер",
    "subjects.intro": "Университетте оқыған үш пәнім.",
    "subjects.algorithmsTitle": "Алгоритмдер және деректер құрылымдары",
    "subjects.algorithms":
      "Деректерді қалай ұйымдастыруға болатынын және есепті тиімді шешудің жолдарын үйретеді.",
    "subjects.databasesTitle": "Деректер қоры",
    "subjects.databases":
      "Деректерді қалай сақтап, байланыстырып, алу керектігін және мұны дұрыс жобалауды үйретеді.",
    "subjects.architectureTitle": "Компьютер архитектурасы",
    "subjects.architecture":
      "Компьютердің төменгі деңгейде қалай жұмыс істейтінін қарастырады: процессор, жады және бағдарламалардың орындалуы.",
    "activities.heading": "Іс-әрекеттер",
    "activities.text":
      "Бос уақытымда сайттар жасап жүрмін және ойын әзірлеуді үйренемін. Шағын жетістігім — сатып алу мен жалға беру үшін жергілікті сайт жасағаным.",
    "projects.heading": "Жобалар",
    "projects.title": "Сатып алу мен жалға беру үшін жергілікті сайт",
    "projects.text":
      "Сатып алу мен жалға беру үшін жасалған сайт. Бұл жергілікті жоба, интернетте жарияланбаған.",
    "plans.heading": "Жоспарлар",
    "plans.text": "Қазіргі басты жоспарым — өз видео ойынымды жасау.",
    "contact.heading": "Байланыс",
    "contact.text": "Маған мына мекенжайға жаза аласыз:",
    "privacy.heading": "Құпиялық",
    "privacy.text":
      "Бұл сайтта иесі жариялауды ұсынған ақпарат қана көрсетілген. Сайт келушілер туралы ешқандай дерек жинамайды және сақтамайды.",
    "footer.text": "Арсен Құдайберген",
  },
};
