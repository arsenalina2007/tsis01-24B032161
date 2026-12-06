# Testing, security and quality

## Automated checks
Run date: 2026-12-06.
- Lighthouse in Chrome DevTools (mobile, incognito window). Scores: Performance 100, Accessibility 100, Best Practices 100, SEO 100. Lighthouse warned that the test URL was redirected to ?i=1 (hosting bot protection). The first two runs failed with the NO_FCP error because the page was not painted during the run, the third run was successful. Screenshot: docs/evidence/lighthouse.png

## Manual user testing
Tester: Bekarys. Date: 06.12.2026. Device and browser: Samsung galaxy s26 ultra, Chrome.
The tester opened the site, switched all three languages, used the menu and read all sections on a phone.
What the tester said: He saw a regular site. Changed languages, touched selections. Everything worked.
All tests with steps, expected and actual results are in docs/tests.csv.

## Defects and corrections
- Defect 1: In requirements.csv the header line was duplicated. Found by checking the file on GitHub. Fixed in the commit "Fix duplicate header in requirements.csv".
- Defect 2: Files were first uploaded to htdocs/htdocs, so the site did not open. Found while uploading. Fixed by moving the files to htdocs.
 - Defect 3: The generated code had three external bolt.new meta tags, an unsafe saved-language check, untranslated aria labels and invented details in the texts. Found by the code review (ai/exchange-04.md). Fixed in src/.

## HTTPS, input validation, secrets, authentication, failure handling, backup
HTTPS: the site opens over https://24b032161.freedev.app. I checked it in Edge, the address bar shows a lock and https.
Input validation: the site has no forms and no text fields, so there is no visitor input to validate.
Secrets: the repository has no passwords, tokens or keys. The hosting password is not in the repository.
Authentication: not used.
Failure handling: if localStorage does not work, the site still works in English. app.js reads and writes localStorage inside try/catch.
Backup: the source is in the GitHub repository and also on my computer.
