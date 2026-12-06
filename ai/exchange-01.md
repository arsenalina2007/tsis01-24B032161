---
id: 1
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: planning
---

## Prompt summary
I showed the TSIS assignment page from Teams and the two PDF files (Lesson 14 TSIS 01 and the Submission Guide) and asked what I must do.

## Exact prompt
Message text: "Что делать"
Attached: screenshot of the Teams assignment page, Lesson_14_-_Software_Engineering_-_TSIS_01.pdf, TSIS__01_Submission_Guide_1.pdf

## Complete response
````text
Сейчас 20:13, дедлайн сегодня в 23:59 (по Алматы), то есть осталось примерно 3 часа 40 минут. Задание большое, поэтому делай в таком порядке: сначала то, что проверяется автоматически, потом документы.

**Главное, что нужно знать**
- Оценивается только форма MS Forms и коммит, SHA которого ты в неё впишешь. Без формы будет 0.
- Форму можно отправлять несколько раз, так что отправь ближе к концу рабочую версию, а потом при необходимости обнови.
- Не покупай хостинг, домен и подписки на платформах.
- Всё, что пишешь про тесты, ИИ-диалоги и чекпоинты, должно быть правдой. Если чекпоинта не было, так и напиши.

**План по времени**

1. 20:15–20:30. Создай публичный репозиторий `tsis01-24B032161` из шаблона (файл tsis01-template 1.zip в Teams). Распакуй и залей структуру: README.md, AGENTS.md, LICENSES.md, submission.json, src/, docs/, submission/. Делай коммиты регулярно, не одним разом. Параллельно зарегистрируйся на InfinityFree и создай субдомен. Активация может занять время, а на их странице статуса сейчас есть проблемы, так что начни сразу.

2. 20:30–21:30. Сайт. Открой Bolt.new и дай один подробный первый промпт. Сохрани этот промпт и первый результат в docs/evidence/. В промпте укажи:
- три языка (kk, ru, en) и кнопки `data-testid="lang-kk"`, `lang-ru`, `lang-en`;
- смену `<html lang>` при переключении;
- блоки `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy;
- `meta charset utf-8`, viewport, title, alt у всех картинок;
- отсутствие горизонтального скролла на 375 px;
- никаких телефонов, адреса, оценок и паролей.

   Потом выгрузи файлы в `src/`, залей на InfinityFree через File Manager (папка htdocs) и проверь сайт по HTTPS на телефоне и компьютере.

3. 21:30–22:30. Документы. Нужны docs/01…08 в .md, requirements.csv (минимум 8 FR, 6 NFR, 6 US с AC, 2 итерации), tests.csv (минимум 12 тестов, каждый AC хотя бы раз), 2 диаграммы в Mermaid (use-case или sequence, и component или class), sitemap и wireframes, таблица R-01… в 05_ai_review.md (3 accepted, 1 corrected, 1 rejected). Тесты реально прогони, один из них с другим человеком.

4. 22:30–23:15. ИИ-обмены. Нужно минимум 6 в ai/exchange-01…06.md (planning, implementation, testing, debugging, refactoring, review). Их можно делать со мной здесь, по-настоящему, и сохранять промпт и ответ. Потом собери из md файлы submission/: 01_Report.pdf, 03_AI_Evidence.pdf, 02_Source.txt, 04_Demo.txt, 05_presentation.pptx.

5. 23:15–23:45. Заполни submission.json (group строго как в форме), закоммить, `git tag v1.0`, `git push origin v1.0`, `git rev-parse v1.0` для полного SHA. Заполни форму: ID, ФИО, группа, URL сайта, URL репозитория, SHA, платформа.

**Если времени не хватит**, режь в таком порядке: сначала рабочий сайт с маркерами, структура репозитория, submission.json, тег и форма. Потом csv и ключевые md, и только в конце презентация и красивые PDF.

Я могу сделать для тебя: первый промпт для Bolt, все md и csv, диаграммы, README и AGENTS, структуру submission.json. Кода пушить в GitHub я не могу, это делаешь ты.

Чтобы начать, пришли свою группу (Tue 13-16, Tue 16-19 или Thu 14-17) и факты о себе для сайта: школа, специальность в KBTU, интересы, достижения, планы. Что делаем первым: промпт для Bolt?
````

## Output used
The order of work (hosting and website first, documents after), the list of what the submission needs, and the time plan.

## Problems found
The answer was a general plan. It did not know my group or my personal facts, so I had to give them in the next messages.

## Changes made
I created the repository from the template and the InfinityFree hosting account.

## Verification sources
The plan was compared with the two assignment PDFs (Lesson 14 TSIS 01 and TSIS #01 Submission Guide).
