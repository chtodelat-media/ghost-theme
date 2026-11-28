# Что делать?

Тема Ghost для саратовской редакции, основанная на [Ghost Starter](https://github.com/TryGhost/Starter). Главная воспроизводит холст «v4 • Последняя статья» из Sketch.

В локальной установке папка `GhostWebsite/content/themes/chtodelat` ссылается на этот репозиторий. Главная берёт девять публикаций в порядке Ghost: первую показывает обложкой, следующие восемь выводит карточками. Пункт «Спецпроекты» появляется для рубрики со slug `spetsproekty`.

## Разработка

Для сборки используются Node.js 24 и версия pnpm из `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Разметка главной находится в `home.hbs`, карточка статьи в `partials/card.hbs`, оформление макета в `assets/css/editorial.css`. Шрифты, логотип и знак Волги загружаются из самой темы.

`pnpm test:ci` собирает и проверяет тему. `pnpm zip` формирует архив `chtodelat.zip` для загрузки через Ghost Admin. Лицензия Starter находится в `LICENSE`, лицензии шрифтов в `assets/fonts/`.
