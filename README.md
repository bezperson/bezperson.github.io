# БезПерсон: сайт психологині

Сайт анонімної групи психологічної підтримки **БезПерсон** та індивідуальних консультацій Рімми Петруні.

React Router 8 (framework mode, `ssr: false` + prerender), Tailwind v4, TypeScript, шрифт Fixel (MacPaw).
Результат: звичайні статичні файли в `build/client`, які публікуються на **GitHub Pages** (https://bezperson.github.io).

Потрібен Node 22.22+ (`nvm use` візьме версію з `.nvmrc`).

```sh
npm install
npm run dev        # локальний сервер для розробки
npm run build      # зібрати й пререндерити сторінки в build/client
npm run preview    # переглянути зібраний сайт локально
npm run typecheck
npm run og         # перезняти прев'ю посилань для кожної сторінки та іконки (public/og*.png, icon-*.png)
```

## Сторінки

| Адреса | Що там | Файл |
| --- | --- | --- |
| `/` | Група БезПерсон: формати, правила, розклад, анонімне запитання | `app/routes/home.tsx` |
| `/consultations` | Про Рімму, запити, послуги, сертифікати, дихальна вправа | `app/routes/consultations.tsx` |
| `/contact` | Онлайн-запис на консультацію, контакти | `app/routes/contact.tsx` |

Старі адреси (`index.html`, `consultations.html`, `contact.html`, `about.html`, `bezperson.html`) і далі працюють:
вони перенаправляють на нові сторінки (див. `legacyPages` у `react-router.config.ts` і `legacyScript` в `app/root.tsx`).

## Де що змінювати

- **Усі тексти, посилання, ціни, сертифікати, курси**: `app/lib/site.ts`. Компоненти текстів не містять.
- **Розклад зустрічей** підтягується з опублікованої Google-таблиці (колонки `дата, час, формат, тема, посилання`;
  формат `qa` означає Q&A). Редагуйте таблицю, сайт чіпати не треба. Адреса: `schedule.src` у `site.ts`.
- **Анонімні запитання** йдуть у Google-форму без збору email (`askForm` у `site.ts`).
- **Онлайн-запис**: `booking` у `site.ts`: адреса Google-форми та ID її полів, CSV з зайнятими слотами
  (вкладка «busy»), а також `rules`: дні, години (за Києвом), на скільки тижнів уперед, мінімум годин до запису.
  Логіка календаря в `app/lib/booking.ts`, інтерфейс в `app/components/booking.tsx`.
- **Сертифікати**: зображення лежать у `public/certs/`, підписи в `certificates` у `site.ts`.
- **Кольори й шрифти**: CSS-змінні на початку `app/app.css` (один акцентний колір, лише світла тема).
  Шрифти Fixel Display / Fixel Text лежать у `app/fonts/` (ліцензія SIL OFL, `app/fonts/OFL.txt`).
- **Головна візуалка** (коло з анонімними нікнеймами): `app/components/hero-orb.tsx`.

Як під'єднати іншу Google-форму: відкрийте її `…/viewform`, візьміть адресу надсилання (`…/formResponse`)
та `entry.XXXXXXXX` кожного поля з коду сторінки й підставте у `site.ts`. У налаштуваннях форми вимкніть
«Збирати електронні адреси» та «Обмежити до 1 відповіді».

## Публікація

Кожен push у `main` запускає `.github/workflows/deploy.yml`: typecheck, build і публікацію `build/client` на GitHub Pages.

**Одноразово:** Settings → Pages → Build and deployment → Source: **GitHub Actions**
(раніше сайт публікувався з гілки, а тепер у корені репозиторію немає готового `index.html`).

Власний домен: Settings → Pages → Custom domain, а також змінна репозиторію `SITE_URL`
(Settings → Secrets and variables → Actions → Variables), щоб канонічні посилання й sitemap вказували на нього.


Google Analytics 4: створіть змінну репозиторію `GA_ID` (Settings → Secrets and variables → Actions → Variables) зі
значенням ідентифікатора потоку, наприклад `G-ABC123XYZ`. Поки змінної немає, сайт не завантажує жодного коду
аналітики. Локально: `VITE_GA_ID=G-ABC123XYZ npm run build`. Перегляди рахуються й при переходах між сторінками.