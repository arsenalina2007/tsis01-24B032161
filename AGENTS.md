# AGENTS.md

## Scope
A static personal website for Arsen Kudaibergen in Kazakh (kk), Russian (ru) and English (en). One page, eight sections. No backend, no login, no forms, no external requests.

## Files
- src/index.html: structure and sections
- src/css/style.css: styles
- src/js/translations.js: all texts for kk, ru and en
- src/js/app.js: language switching and animations

## Commands
There is no build. To check the site, open src/index.html in a browser and use DevTools. There are no package commands.

## Conventions
- Use only plain HTML, CSS and JavaScript. No frameworks and no CDN.
- Every text element has a data-i18n key, and the key must exist in kk, ru and en.
- Language buttons have data-testid lang-kk, lang-ru and lang-en. Switching changes html lang, the title and the meta description.
- Sections have data-section: intro, education, subjects, activities, projects, plans, contact, privacy.
- Every image has alt text. Use https only. Save files as UTF-8.
- Do not add facts about the owner that he did not give. Do not add a phone, address, grades, photos, passwords or tokens.

## Acceptance criteria
- No horizontal scrolling at 375 px width.
- All three languages are complete.
- No console errors and no broken links.
- The tests in docs/tests.csv pass.

