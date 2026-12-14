# МапПремия

Сайт премии лучших майнкрафт-карт. Статический фронтенд (GitHub Pages) + Firebase (Firestore, Auth, Analytics).

## Страницы
- `index.html` - главная
- `nominations.html` - номинации
- `nomination.html?id=<id>` - карточки номинации, модальное окно с каруселью скриншотов
- `replays.html` - реплеи
- `apply.html` - заявка
- `rules.html` - правила
- `admin.html` - управление (только для админов из `firestore.rules`)

## Firebase
Конфиг - `firebase-config.js`, инициализация - `fb.js`.
Сейчас скриншоты хранятся base64-строками в документах `entries` (`img`/`imgs`).
У документа Firestore лимит ~1 МБ, поэтому в админке стоит ограничение на размер и количество скриншотов.

### App Check (рекомендуется включить)
1. Firebase Console -> App Check -> приложения -> reCAPTCHA v3.
2. Зарегистрировать сайт `medele857.github.io` и получить site key.
3. Вписать ключ в `appcheck-config.js`: `export const appCheckKey='...';`
4. После проверки включить Enforce для Firestore.

Пока ключ пустой, `fb.js` работает без App Check (сайт не ломается).

### Позже: перенос скриншотов в Firebase Storage
Сейчас каждая карта тянет обложку прямо из Firestore. При 4-6 скриншотах на карту это несколько мегабайт на страницу.
План:
1. Включить Storage, загружать сжатые изображения в `entries/<id>/shot-N.jpg`.
2. В Firestore хранить только URL (`imgs: [...]`, `img` - первый).
3. В админке сохранять URL вместо base64.
4. В `app.js` ничего менять не нужно - `entryImgs()` уже понимает http-ссылки.

## Деплой
Пуш в `main` -> GitHub Pages собирает сайт из корня репозитория. Для сброса кеша статики при изменениях `app.js`/`style.css` поднимается параметр `?v=` в HTML.
