---
id: 6
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: testing
---

## Prompt summary
After the corrected files were on the hosting, I showed the File Manager and asked what to do next. The answer included the list of tests for docs/tests.csv.

## Exact prompt
Message text: "дальше тчо"
Attached: screenshot of the File Manager with the folder htdocs (css, js, index.html and the placeholder file).

## Complete response
````text
Файлы на хостинге обновились: `index.html` 5.26 KB (раньше 5.38), папка `js` изменена в 12:24. Осталось ещё несколько шагов.

**Сделай сейчас (10 минут)**
1. Выбери галочкой файл «files for your website should be uploaded here!» и нажми Delete.
2. Открой сайт по ссылке, обнови через Ctrl+F5 и пройди KK, RU, EN. В консоли (F12) не должно быть красных ошибок.
3. **Загрузи сайт в GitHub.** В твоём репозитории я не видел папки `src`. Без неё проверка не найдёт сайт, так что это обязательно. Нажми Add file, затем Upload files и перетащи папку `src`, внутри которой лежат `index.html`, `css/style.css`, `js/app.js` и `js/translations.js` (это уже исправленные версии). Commit message: `Add website source`. Потом проверь на GitHub путь `src/index.html`.

**Тесты (по требованиям это 12 штук минимум, у меня 16)**

Открой `docs/tests.csv` через Edit. Заголовок там уже должен быть, второй раз его не добавляй. Вставь эти строки под заголовком. Колонки `actual`, `result`, `date`, `evidence`, `fix` пока пустые, их ты заполняешь сам после каждого теста: в `actual` пиши, что реально увидел, в `result` строго `PASS` или `FAIL`.

```
T-01,AC-01,language,"Open the hosted site and click RU. Check html lang in DevTools",All text is Russian and html lang is ru,,,,,
T-02,AC-02,language,"Click KK. Check html lang in DevTools",All text is Kazakh and html lang is kk,,,,,
T-03,AC-03,language,"After RU click EN. Check html lang in DevTools",All text is English and html lang is en,,,,,
T-04,AC-04,content,"Scroll to the education section",It shows KBTU and Information Systems and 3rd year and the previous school,,,,,
T-05,AC-05,content,"Scroll to the subjects section",It shows three subjects with a description each,,,,,
T-06,AC-06,content,"Scroll to the projects section",It says the project is local and not published,,,,,
T-07,AC-07,links,"Click the email link in the contact section",The mail app opens with the owner address,,,,,
T-08,AC-08,storage,"Click RU and reload the page",The page is still in Russian after reload,,,,,
T-09,AC-09,responsive,"Open the site on a phone or at 375 px width in DevTools",There is no horizontal scrolling,,,,,
T-10,AC-10,responsive,"At 375 px width look at the header",The KK and RU and EN buttons are visible and can be tapped,,,,,
T-11,AC-11,accessibility,"Press Tab from the top of the page",The focus is visible and reaches the language buttons and the navigation links,,,,,
T-12,AC-12,privacy,"Open the privacy section and look through the page for a phone number or an address",The privacy statement is shown and there is no phone and no address,,,,,
T-13,,security,"Open the site by the https address and open the DevTools Console",The browser shows a secure connection and there are no errors and no http assets,,,,,
T-14,,error handling,"In the Console run localStorage.setItem('preferred-lang','constructor') and reload",The site opens in English and the tab title is not undefined,,,,,
T-15,,compatibility,"Open the site in a second browser (Edge or Firefox) and switch all three languages",All three languages work in the second browser,,,,,
T-16,,links,"Click every navigation link",Each link moves to its section and nothing is missing or broken,,,,,
```

**Как проходить**
- Запускай тесты на реальном сайте `https://24b032161.freedev.app`.
- Для каждого теста сделай скриншот и сохрани в `docs/evidence/` как `t01.png`, `t02.png` и так далее. В колонку `evidence` пиши этот путь только когда файл правда лежит в репозитории.
- Если тест упал (FAIL), исправь причину, повтори тест и в колонке `fix` напиши, что исправил. Исходный результат `FAIL` оставь как есть, а повторный прогон добавь отдельной строкой.
- Заполни `date` как `2026-12-06`.

**Ручной тест с другим человеком (обязательно по заданию)**
Попроси одного человека открыть сайт на своём телефоне и пройти T-01, T-02, T-03, T-09 и T-10. Запиши его имя (только имя), модель и браузер телефона и что он сказал, в `04_testing.md` в раздел Manual user testing. Если человека сейчас нет, это нужно сделать до конца вечера, иначе пункт задания не выполнен.

**Что у нас осталось** (сейчас 21:25, до дедлайна около 2 часов 30 минут):
1. Тесты и ручной тест. Они на тебе, это 30–40 минут.
2. `ai/exchange-01…06.md`. Я помогу собрать их из нашего настоящего диалога, нужно шесть, по этапам. Скажи «обмены», когда дойдёшь.
3. `05_ai_review.md` по твоим решениям.
4. PDF и презентация.
5. Тег `v1.0`, SHA и форма.

Начни с пунктов 1–3 выше (удалить файл, проверить сайт, залить `src` в GitHub) и пришли скриншот репозитория с `src`.
````

## Output used
The 16 tests T-01 to T-16 for docs/tests.csv, and the rules for how to run them.

## Problems found
[FILL after you run the tests: write the real defects you found, or write that no test failed]

## Changes made
[FILL after you run the tests: write what you fixed after a failed test, or write that nothing was changed]

## Verification sources
[FILL: write where the results are, for example docs/tests.csv and the screenshots in docs/evidence/]

