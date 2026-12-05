// Every word on the site lives here, so a text change never means hunting through components.

// The address the site is served from; canonical links are built from it. Set VITE_SITE_URL for a custom domain.
const siteUrl: string =
  import.meta.env?.VITE_SITE_URL ??
  (typeof process !== "undefined" ? process.env.VITE_SITE_URL : undefined) ??
  "https://bezperson.github.io";

export const site = {
  name: "БезПерсон",
  url: siteUrl.replace(/\/$/, ""),
  psychologist: "Рімма Петруня",
  role: "психолог і авторка проєкту БезПерсон",
  email: "bezperson.space+contact@gmail.com",
  // Shown under the link in search results, so it stays under 160 characters.
  description:
    "Анонімна група психологічної підтримки БезПерсон. Тематичні зустрічі та Q&A щовихідних у Zoom, безкоштовно, під модерацією психологині.",
  links: {
    community: "https://t.me/+407aLR6EDYAxOTdi",
    telegram: "https://t.me/bezperson",
    instagram: "https://www.instagram.com/bezperson.space/",
    instagramDm: "https://ig.me/m/bezperson.space",
    threads: "https://www.threads.com/@bezperson.space",
  },
};

export const nav = [
  { to: "/", label: "Група" },
  { to: "/consultations/", label: "Консультації" },
  { to: "/contact/", label: "Контакти" },
];

export const socials = [
  { href: site.links.community, label: "Спільнота в Telegram", icon: "community" },
  { href: site.links.telegram, label: "Написати психологу", icon: "telegram" },
  { href: site.links.instagram, label: "Instagram", icon: "instagram" },
  { href: site.links.threads, label: "Threads", icon: "threads" },
] as const;

// ---------- Home: the BezPerson group ----------

export const group = {
  lead: "Простір для спільного розвитку, де кожен може відверто говорити про свій ментальний стан, знаходити однодумців і відновлювати внутрішній ресурс. Тут не потрібно називати справжнє ім'я, вмикати камеру чи виправдовувати чиїсь очікування.",
  // The words that run across the band under the hero.
  ticker: ["Анонімно", "Без камери", "Без осуду", "Будь-яке ім'я", "Безкоштовно", "Щовихідних", "Під модерацією психолога"],
  // Nicknames drifting around the light in the hero: nobody here has to be anyone in particular.
  nicknames: ["Сонях", "Кіт у пледі", "Тиша", "Хтось", "Ранкова кава", "Без імені", "Дощ", "Лисичка", "Гість_17"],
};

export const formats = [
  {
    title: "Тематичні зустрічі",
    text: "Психолог готує конкретну тему, ділиться дієвими техніками, практиками самодопомоги та корисними інструментами. Поєднання теорії, обговорення й практичних вправ.",
    meta: "40 хв, аудіо або текстовий чат",
  },
  {
    title: "Q&A: відповіді на ваші запитання",
    text: "Живий діалог і розбір того, що турбує саме вас. Запитання можна поставити на зустрічі або залишити заздалегідь анонімно.",
    meta: "40 хв, аудіо або текстовий чат",
  },
];

export const howItWorks = [
  { icon: "link", title: "Онлайн у Zoom", text: "Приєднатися можна в один клік, без реєстрації та створення профілю." },
  { icon: "mask", title: "Будь-яке ім'я", text: "Ви самі обираєте нікнейм перед входом у кімнату." },
  { icon: "mute", title: "Без камери й мікрофона", text: "Вмикати відео чи говорити голосом можна тільки за вашим бажанням." },
] as const;

export const rules = [
  { title: "Анонімність і конфіденційність", text: "Усе, що проговорюється в групі, залишається в групі." },
  { title: "Повага та безоціночність", text: "Ми приймаємо досвід кожного без засудження й знецінення." },
  { title: "Поради лише за запитом", text: "Ми ділимося почуттями через «Я‑повідомлення», а не повчаємо." },
  { title: "Правило «Стоп»", text: "Ви маєте право не відповідати, зупинити розмову чи вийти будь-якої миті." },
  { title: "Професійна модерація", text: "Ведучий-психолог стежить за безпекою та екологічністю розмови." },
  { title: "Простір без реклами", text: "Заборонені спам, самопросування й комерційні пропозиції." },
];

export const disclaimer = "Формат відкритої групи підтримки не замінює індивідуальну психотерапію чи медичну допомогу.";

// The meetings come from a published Google Sheet (columns: дата, час, формат, тема, посилання).
// Edit the sheet to change the schedule; past meetings hide themselves.
export const schedule = {
  src: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ3gWA6eihJZ61R41_1ybkXb1zznbcxuADK2Lj-2ShcP2eoq0cqbqWBKrufFCj6wmA4RY5s9ddLHKUR/pub?gid=0&single=true&output=csv",
  durationMin: 40,
  max: 6,
};

// Anonymous questions go into a Google Form that collects no emails: only the text arrives.
export const askForm = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSew5pSyp5YuOc5NTOMn7NYCBzm3lfexq_xzK0DJ0XuSGFQwPg/formResponse",
  field: "entry.537454051",
};

// ---------- Consultations ----------

export const intro = {
  lead: "Мене звати Рімма. Я допомагаю дорослим людям прожити складні періоди, повернути внутрішню опору й знайти сили рухатися далі в теплій, безпечній і безоціночній атмосфері.",
  badges: ["Конфіденційно", "Без осуду", "У зручному для вас темпі"],
};

export const about = {
  quote: "Для мене психологія означає повернення до себе справжнього.",
  stats: [
    { value: "50 хв", label: "консультація" },
    { value: "1500 грн", label: "за сесію" },
    { value: "Онлайн", label: "Zoom або Meet" },
  ],
  story: [
    "Вітаю! Я Рімма Петруня, сертифікований клінічний психолог, магістр психології. У своїй практиці я допомагаю людям долати вигорання, тривожність, життєві кризи та шукати внутрішню опору у складні часи.",
    "У роботі з людьми для мене найважливіше створити безпечний, дбайливий простір, де немає місця оцінкам чи засудженню, а є повага до вашого особистого темпу, щирість та глибоке прийняття вашого досвіду.",
  ],
  facts: [
    { label: "Освіта", value: "Маріупольський державний університет, психологія" },
    { label: "Напрями", value: "КПТ, ACT, ППТ, ТОТ, EMDR, арт-терапія, майндфулнес" },
    { label: "Досвід", value: "2+ роки практики" },
    { label: "Формат", value: "Онлайн" },
  ],
};

export const helpWith = [
  "Втома",
  "Дратівливість",
  "Тривожні стани",
  "Психосоматика",
  "Навʼязливі думки",
  "Стрес",
  "Травматичний досвід",
  "Проблеми у стосунках",
];

export const services = [
  {
    title: "Індивідуальна консультація",
    price: "1500 грн",
    text: "Особиста зустріч онлайн, повністю присвячена вам і вашому запиту. Конфіденційно та у безпечній атмосфері.",
    meta: [
      { icon: "clock", text: "50 хв" },
      { icon: "video", text: "Zoom або Google Meet" },
    ],
    cta: { to: "/contact/#booking", label: "Записатися" },
  },
  {
    title: "Група підтримки БезПерсон",
    price: "Безкоштовно",
    text: "Анонімні онлайн-зустрічі у дружній атмосфері, які модерує дипломований психолог. Простір, де можна говорити про те, що болить.",
    meta: [
      { icon: "clock", text: "40 хв" },
      { icon: "calendar", text: "Сб та Нд" },
      { icon: "mask", text: "Zoom, анонімно" },
    ],
    cta: { to: "/", label: "Докладніше про групу" },
  },
] as const;

export type Certificate = { src: string; alt: string; kind: string; title: string; org: string };

export const certificates: Certificate[] = [
  {
    src: "/certs/cert-1.jpg",
    alt: "Диплом магістра з психології, Маріупольський державний університет",
    kind: "Диплом магістра, 2025",
    title: "Практична психологія",
    org: "Маріупольський державний університет",
  },
  {
    src: "/certs/cert-2.jpg",
    alt: "Сертифікат з клінічної психології, УДУ ім. Драгоманова",
    kind: "Підвищення кваліфікації, 2025",
    title: "Клінічна психологія",
    org: "УДУ ім. М. Драгоманова, 45 год",
  },
  {
    src: "/certs/cert-3.jpg",
    alt: "Сертифікат «Психологічна допомога при травмі війни»",
    kind: "Інтенсив, 2026",
    title: "Психологічна допомога при травмі війни",
    org: "International Psychology School",
  },
  {
    src: "/certs/cert-4.jpg",
    alt: "Сертифікат з клінічної психології, центр Hideaway",
    kind: "Курс, 2025",
    title: "Клінічна психологія",
    org: "Центр Hideaway / Асоціація педагогів і психологів, 40 год",
  },
];

// Newest first; the page groups them by year.
export const courses: { name: string; date: string; org?: string }[] = [
  { name: "Психологічна допомога при травмі війни", date: "13.10.2026", org: "International Psychology School" },
  { name: "Позитивна психотерапія", date: "16.09.2026", org: "New Leaf Академія" },
  { name: "Перша психологічна допомога / практика", date: "17.04.2026", org: "Український Червоний Хрест" },
  { name: "Клінічна психологія", date: "31.12.2025", org: "Educational Psychological Center Hideaway" },
  { name: "Робота з фінансовими установками та сценаріями", date: "23.05.2025" },
  { name: "Психосоматика: діагностика, терапія, інтеграція", date: "18.05.2025" },
  { name: "Робота з тривогою", date: "14.05.2025" },
  { name: "КПТ: від теорії до практики", date: "24.04.2025", org: "UPPRO SCHOOL" },
  { name: "Самооцінка. Практичний досвід", date: "12.04.2025" },
  { name: "Клінічна психологія", date: "15.03.2025", org: "УДУ ім. М. Драгоманова" },
  { name: "Робота військового психолога", date: "06.01.2025" },
  { name: "Техніка роботи з МАК", date: "17.11.2024" },
  { name: "Марафон арт-терапевтичних технік", date: "25.10.2024" },
  { name: "Ментальне здоров'я та емоційний інтелект", date: "11.09.2024", org: "«4people»" },
  { name: "Супровід осіб, які пережили полон та/або тортури, і членів їхніх сімей", date: "17.08.2024", org: "БФ «Схід-SOS»" },
  { name: "ПТСР у ветеранів Хорватської війни", date: "20.06.2024", org: "Асоціація DOBRO DOBRIM DoDo" },
];

// ---------- Contact: booking ----------

export const booking = {
  // The Google Form a booking is written to, and the IDs of its fields.
  action: "https://docs.google.com/forms/d/e/1FAIpQLSd8_oDA7srp-MYm-wnUNbpWE_foU2So6mkZ0SY3XDj8VAbcRw/formResponse",
  fields: {
    slot: "entry.263105239",
    method: "entry.831449461",
    name: "entry.1322819686",
    contact: "entry.1367201549",
    comment: "entry.1358243250",
  },
  // The published CSV of the "busy" tab: every cell that reads as a date and time is a taken slot.
  busySrc:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLvzUr6ZMdcrMBk_9wRnjuA3sUY8bQiqWHym2xtH8rAG-RSPm-Hyxxm_2ZCUYWfGNE1yMXPvJcg5x1/pub?gid=672801365&single=true&output=csv",
  // When consultations can be booked (change here).
  rules: {
    days: [6, 0], // 6 = субота, 0 = неділя
    times: ["10:00", "11:30", "13:00", "14:30", "16:00"], // час початку за Києвом
    weeksAhead: 4, // на скільки тижнів уперед показувати
    minNoticeHours: 24, // не раніше ніж за N годин до початку
  },
  timeZone: "Europe/Kyiv",
};
