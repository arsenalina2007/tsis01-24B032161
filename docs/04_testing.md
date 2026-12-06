# Testing, security and quality

## Automated checks
Run date: 2026-12-06.
- Lighthouse in Chrome DevTools on the hosted site. Scores: Performance [FILL], Accessibility [FILL], Best Practices [FILL], SEO [FILL]. Screenshot: docs/evidence/lighthouse.png
- W3C HTML validator on the hosted page. Result: [FILL]. Screenshot: docs/evidence/validator.png
Problems found by these checks are in the section Defects and corrections.

## Manual user testing
Tester: [FILL: a classmate or a friend, first name only]. Date: [FILL]. Device and browser: [FILL].
The tester opened the site, switched all three languages, used the menu and read all sections on a phone.
What the tester said: [FILL: real comments, even small ones].
All tests with steps, expected and actual results are in docs/tests.csv.

## Defects and corrections
- Defect 1: In requirements.csv the header line was duplicated. Found by checking the file on GitHub. Fixed in the commit "Fix duplicate header in requirements.csv".
- Defect 2: Files were first uploaded to htdocs/htdocs, so the site did not open. Found while uploading. Fixed by moving the files to htdocs.
- [FILL: add every other defect from your tests, or write that you found no more]

## HTTPS, input validation, secrets, authentication, failure handling, backup
HTTPS: the site opens over https://24b032161.freedev.app. [FILL: confirm in Chrome that it says secure]
Input validation: the site has no forms and no text fields, so there is no visitor input to validate.
Secrets: the repository has no passwords, tokens or keys. The hosting password is not in the repository.
Authentication: not used.
Failure handling: if localStorage does not work, the site still works in English. [FILL: confirm that app.js has try/catch]
Backup: the source is in the GitHub repository and also on my computer.
