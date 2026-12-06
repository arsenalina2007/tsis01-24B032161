---
id: 4
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: review
---

## Prompt summary
I sent the three generated code files (index.html, app.js, translations.js) for a code review against requirements, security, accessibility and maintainability, as the assistant asked in the previous message.

## Exact prompt
No text. Attached files: index.html, app.js, translations.js. (The previous assistant message asked me to send these three files for review.)

## Complete response
````text
Я прочитал все три файла. Код рабочий и честный по содержанию, но нашёл 7 мест, которые стоит исправить. Файл `css/style.css` я не видел, поэтому контраст, фокус и анимации не проверял. Пришли его, если хочешь, чтобы я их тоже проверил.

**Находки**

**1. Лишние внешние ссылки в `index.html`.** Bolt оставил три строки с адресом `bolt.new`, это картинка для превью в соцсетях. Они противоречат твоему же требованию «нет внешних запросов» (NFR-05) и могут считаться внешним ресурсом. Удали эти три строки из `<head>`:
```
<meta property="og:image" content="https://bolt.new/static/og_default.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://bolt.new/static/og_default.png">
```

**2. Нет значка сайта (favicon).** Браузер сам запросит `/favicon.ico`, и на хостинге это может дать 404, то есть «missing file». Добавь в `<head>`:
```
<link rel="icon" href="data:,">
```

**3. Ошибка в `app.js`.** Если в localStorage попадёт значение вроде `constructor`, проверка `translations[saved]` пройдёт, и заголовок страницы станет `undefined`. Замени в `readSavedLang` строку с `return`:
```js
return saved && Object.prototype.hasOwnProperty.call(translations, saved) ? saved : DEFAULT_LANG;
```
Проверить можно в консоли браузера (F12): `localStorage.setItem("preferred-lang","constructor")`, потом обнови страницу. До исправления в заголовке вкладки будет `undefined`, после исправления сайт откроется на английском.

**4. Непереведённые подписи для скринридеров.** У `<nav>` стоит `aria-label="Site sections"`, у блока кнопок `aria-label="Language"`, и они всегда английские. Задание считает непереведённый текст незавершённым требованием. Исправление в трёх местах:

В `index.html`: добавь атрибуты `data-i18n-aria="aria.nav"` в тег `<nav>` и `data-i18n-aria="aria.lang"` в `<div class="lang-switch">`.

В `app.js` в `applyLanguage`, после цикла по `data-i18n`, добавь:
```js
document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
  var value = dict[el.getAttribute("data-i18n-aria")];
  if (typeof value === "string") el.setAttribute("aria-label", value);
});
```

В `translations.js` добавь ключи: в `en` `"aria.nav": "Site sections", "aria.lang": "Language"`, в `ru` `"aria.nav": "Разделы сайта", "aria.lang": "Язык"`, в `kk` `"aria.nav": "Сайт бөлімдері", "aria.lang": "Тіл"`.

**5. Текст про проект добавляет то, чего ты не говорил.** Ты написал только «local website». В английской версии стоит «built and tested locally», а в русской и казахской «сделан для практики» / «тәжірибе ретінде». Версии расходятся, а «для практики» и «tested» это придуманные детали. Замени `projects.text`:
- en: `"A website for buying and renting. It is a local project and is not published online."`
- ru: `"Сайт для покупки и аренды. Это локальный проект, в интернете он не опубликован."`
- kk: `"Сатып алу мен жалға беру үшін жасалған сайт. Бұл жергілікті жоба, интернетте жарияланбаған."`

**6. Название школы и «село».** В русском тексте Bolt написал «в селе Луговое», в казахском «Луговое ауылындағы». Ты писал Lugovoy, и слова «село/ауыл» ты не говорил. Скорее всего, правильно «Луговой», но проверь по официальному названию школы. Безопасный вариант:
- ru: `"До университета учился в лицее имени Турара Рыскулова (Луговой)."`
- kk: `"Университетке дейін Тұрар Рысқұлов атындағы лицейде (Луговой) оқыдым."`

Это в `education.text`, оставь первую часть предложения как есть. Проверь заодно, как ты сам пишешь своё имя по-казахски и по-русски («Құдайберген», «Кудайберген»).

**7. Неестественная казахская фраза.** `contact.text` «Мына жерге хат жаза аласыз:» звучит как дословный перевод. Лучше: `"Маған мына мекенжайға жаза аласыз:"`. Если у тебя есть знакомый, который хорошо знает казахский, покажи ему казахские тексты целиком.

**Необязательное предложение (8).** Можно спрятать email за JavaScript, чтобы боты не собирали адрес. Я бы не делал: адрес ломается без JS, хуже для скринридеров, а требование задания это не требует. Решаешь ты.

**Что делать дальше (честно)**
1. Применяй только те исправления, с которыми согласен. Каждое проверь сам: открой сайт, нажми KK, RU и EN, проверь консоль (F12), нет ли красных ошибок.
2. Каждое исправление коммить отдельно, например «Remove external og meta tags». Эти коммиты и будут доказательствами в таблице.
3. После правок **заново загрузи изменённые файлы в `htdocs`** на хостинге, иначе на сайте останется старая версия.
4. Потом напиши мне, что ты принял (accepted), что изменил по-своему (corrected) и что отклонил (rejected), и дай причины. Я заполню таблицу в `05_ai_review.md` по твоим решениям. Для «corrected» нужна находка, где ты реально изменил мой вариант (например, свой казахский вариант фразы). Для «rejected» нужна находка, которую ты реально отклонил. Записывать их заранее нельзя, это будет ложь в отчёте.

Этот разговор тоже идёт в `ai/exchange-NN.md` как настоящий обмен на этапе review. Позже скажу, как сохранить остальные обмены.

Сейчас примерно 21:25. Пришли `style.css` и результат по пунктам 1–7.
````

## Output used
Seven findings about the code (external meta tags, favicon, saved language check, aria labels, project text, school name text, Kazakh phrase). The decisions are in docs/05_ai_review.md.

## Problems found
The review did not include css/style.css, so contrast, focus and animations were not reviewed. [FILL: write which findings you checked yourself and how, for example by opening the site and the DevTools console]

## Changes made
See exchange-05 and the commits in the repository. [FILL: write which findings you accepted, corrected or rejected]

## Verification sources
[FILL: write how you verified, for example: opened the hosted site in three languages, checked the console, ran the localStorage test from finding 3]
