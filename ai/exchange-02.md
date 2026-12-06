---
id: 2
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: implementation
---

## Prompt summary
I gave my real facts (group, school, major, subjects, interests, plans, contact) and asked for the first prompt for the vibe coding platform Bolt.new.

## Exact prompt
````text
1. Thu 14-17
2. Lugovoy, Turar Ryskulov Lyceum
3. Information Systems, 3
4. Creating sites, studying gamedev
5. Created a site for buying and renting
6. Algorithms and data structures, databases, computer archtitecture
7. Local website
8. Create a videogame
9. email: kudaybergen20007@gmail.com
10. Какое нужно?
````

## Complete response
````text
Отлично, этого достаточно. Всё честное и без выдумок.

**Про фото (пункт 10):** оно не нужно. Самый безопасный вариант: без фото. Вместо него на сайте будет круг с твоими инициалами «AK», его рисует CSS. Тогда нет проблем с авторскими правами, и в LICENSES.md писать нечего. Свою фото можно добавить, только если на нём ты один и тебе комфортно его публиковать.

**Про email:** репозиторий публичный, значит адрес увидят все. Если тебе это нормально, оставляем. Проверь, что адрес написан верно: в нём `20007` (пять цифр), это не опечатка? Если не хочешь светить основной адрес, можно завести отдельный почтовый ящик для сайта.

Сайт делаем одной страницей на чистом HTML/CSS/JS, без сборки. Так его можно просто загрузить в `htdocs`. Вот промпт для Bolt.new. Скопируй его целиком:

```
Build a personal portfolio website for a university student. Use plain HTML, CSS and JavaScript only. No React, no build step, no npm packages, no CDN. The result must be static files that I can upload to a basic web host: index.html, css/style.css, js/app.js, js/translations.js. Use system fonts only. Do not load any external image, script, font or icon.

OWNER
Name: Arsen Kudaibergen
Study: KBTU, Information Systems, 3rd year
Previous school: Turar Ryskulov Lyceum, Lugovoy
Subjects taken: Algorithms and Data Structures, Databases, Computer Architecture
Interests: creating websites, studying game development
Achievement: created a local website for buying and renting
Project: the same local website for buying and renting (it was made locally and is not published online)
Plans: create a video game
Contact: email kudaybergen20007@gmail.com (use a mailto link only, no contact form)
Use only these facts. Do not invent any achievement, award, company, number or skill. If a section has little content, keep it short and honest. Do not add a phone number, address, grades or documents.

LANGUAGES
Support Kazakh (kk), Russian (ru) and English (en). Put all texts in js/translations.js as an object with kk, ru and en. Mark every text element with data-i18n and fill it from the object. Translate everything: navigation, buttons, section texts, privacy statement, page title and meta description. English is the default language.
- Three buttons in the header, always visible, also on mobile: <button data-testid="lang-kk">KK</button>, <button data-testid="lang-ru">RU</button>, <button data-testid="lang-en">EN</button>.
- When a language is chosen, set document.documentElement.lang to kk, ru or en, update document.title and the meta description, and mark the active button with aria-pressed="true".
- Remember the choice in localStorage inside try/catch. If storage fails, the site still works.
- Use natural Kazakh and Russian, not word-for-word translation.

SECTIONS (one page, anchor navigation)
Use these exact attributes: data-section="intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy".
- intro: name, short one-line description, a round avatar with the initials AK made with CSS (no photo)
- education: KBTU, Information Systems, 3rd year; previous school
- subjects: the three subjects with one honest sentence each about what the subject is about
- activities: hobbies and interests, and the small achievement
- projects: the buying and renting website, with a note that it is local and not published
- plans: create a video game
- contact: the email as a mailto link
- privacy: a short statement that the site shows only information the owner chose to publish, and that it does not collect or store visitor data

TECHNICAL RULES
- Semantic HTML: header, nav, main, section, footer, one h1, correct heading order.
- <meta charset="utf-8"> and <meta name="viewport" content="width=device-width, initial-scale=1">.
- A meaningful <title>. Every image or SVG has alt text or aria-label. If there are no images, that is fine.
- No horizontal scrolling at 375 px width. Use flexbox or grid, relative units and a mobile-first layout.
- Navigation links may wrap on mobile. Do not hide the language buttons.
- Good contrast, visible focus outline, keyboard navigation, a skip link, support for prefers-color-scheme dark and prefers-reduced-motion.
- Add a few small animations (fade-in on scroll, button hover). Stop them if prefers-reduced-motion is set.
- All links must work. Use https only.
- Keep the code clean and commented. Remove unused code and placeholder text such as Lorem ipsum.
- Also create README.md (what the site is, files, how to run: open index.html) and AGENTS.md (scope, file map, conventions, acceptance criteria).
```

**Что делать дальше:**
1. Вставь промпт в Bolt.new и дождись результата.
2. Сохрани этот промпт в `docs/evidence/initial_prompt.md` в репозитории. Это обязательное требование.
3. Сделай скриншот первого результата и сохрани текст первого ответа Bolt в `docs/evidence/first_output.md`.
4. Скачай проект (Download), положи файлы в папку `src/` и загрузи на InfinityFree в `htdocs`.
5. Прочитай казахский и русский тексты сам. Если в них есть странные места, пришли мне, поправим.

Когда Bolt закончит, пришли скриншот или список файлов. Пока он работает, я могу параллельно писать для тебя `requirements.csv` и `01_requirements.md`. Скажи, начинать?
````

## Output used
The prompt was sent to Bolt.new. The result is the first version of the site (index.html, css/style.css, js/app.js, js/translations.js).

## Problems found
The email had to be checked for a typo. Bolt also left three external meta tags that point to bolt.new in index.html (found later, see exchange-04).

## Changes made
The prompt is saved in docs/evidence/initial_prompt.md. The three external meta tags were removed later.

## Verification sources
I opened the Bolt preview and saw the three language buttons and all sections. Screenshots are in docs/evidence/.


