# AI workflow and agentic review

## Context given to the agent
Tool: Claude (claude.ai), exact model version not recorded. I gave the agent the full text of index.html, js/app.js and js/translations.js, and the constraints: static site, three languages, no external requests, no personal data. I asked it to review the code for requirements, security, accessibility and maintainability. The review is in ai/exchange-04.md. I did not give it css/style.css, so contrast, focus and animations were not reviewed by the agent.

## Review findings
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|----|------------|----------|--------|-------------------------------|
| R-01 | Remove three meta tags that point to bolt.new (og:image, twitter:card, twitter:image) | accepted | The site must have no external requests and these tags were left by the generator | src/index.html head, test T-13 |
| R-02 | Check the saved language with hasOwnProperty, so a value like "constructor" in localStorage does not break the title | accepted | I ran the test myself and the site opened in English after the fix | src/js/app.js, test T-14 PASS |
| R-03 | Translate the aria-label of the navigation and the language buttons | accepted | Screen reader labels were always English, so the translation was incomplete | src/index.html (data-i18n-aria), src/js/translations.js, src/js/app.js |
| R-04 | Use a more natural wording for the school name in ru and kk | accepted | The first wording added the word "village", which I did not say | src/js/translations.js (education.text) |
| R-05 | Hide the email address behind JavaScript against spam bots | rejected | The link would not work without JavaScript and would be worse for screen readers. The task does not require it. I accept the spam risk, it is written in docs/02_content_privacy.md | src/index.html (mailto link unchanged), test T-07 |
| R-06 | Add an empty favicon link | accepted | Avoids a request to /favicon.ico that gives 404 on the hosting | src/index.html head |
| R-07 | Remove invented details from the project text ("built and tested", "for practice") | accepted | I only said that the project is local, so the text must not say more | src/js/translations.js (projects.text), test T-06 |
| R-08 | Use a more natural Kazakh phrase in contact.text | accepted | The first phrase sounded like a word-for-word translation | src/js/translations.js (contact.text) |
