# Reflection (400-600 words)

## From first prompt to launch
I started with requirements, content decisions and design, and only then wrote the first prompt for Bolt.new. The prompt contained my real facts, the three languages, the data-section attributes, the language buttons with data-testid and clear privacy rules: no phone, address, grades or photo. Because the prompt was specific, the first result was already usable. It had three languages, a mobile layout, a dark theme and no external libraries. The exact prompt and the first output are saved in docs/evidence/.

After that I changed the project several times. I asked Claude to review the three generated code files. The review found seven problems. Bolt had left three meta tags that pointed to bolt.new, the saved language was not checked safely, the aria labels were not translated, and the project text contained details that I never gave (for example "built and tested"). The school name text in Russian and Kazakh also had a word that I did not say. I applied these fixes and uploaded the new files to the hosting and to the repository.

I also made mistakes during launch. At first I uploaded the files to htdocs/htdocs, so the site did not open from the main address. I found it in the File Manager path and moved the files one level up. In requirements.csv the header line was duplicated, and I removed it.

## What I verified
I ran 16 tests from docs/tests.csv on the hosted HTTPS site. They cover language switching, content sections, the email link, saved language, mobile layout, keyboard focus, privacy, console, an invalid saved value, a second browser (Edge) and navigation links. All 16 passed. The console had errors in my normal Chrome window, but I found that they came from browser extensions. In an incognito window the console was clean. I also tested on my phone, and my brother opened the site on his device and saw it working normally.

The W3C validator found no errors or warnings. It only showed five info messages about trailing slashes. The hosting blocks checking by URL, so I checked the copied page source. Lighthouse gave 100 for Performance, Accessibility, Best Practices and SEO. The first two Lighthouse runs failed because the page was not painted during the run, and the third run succeeded.

From the agent review I accepted seven suggestions and rejected one: hiding the email behind JavaScript. I rejected it because the link would not work without JavaScript and would be worse for screen readers. I did not have a corrected suggestion that I changed in my own way.

## Remaining limitations
The site is one long page and needs JavaScript to show Kazakh and Russian. The translations were made with AI, and I am not a professional translator, so some phrases can sound unnatural. The free hosting adds ?i=1 to the address and can be slow, and its protection blocks automatic checkers. The buying and renting website is local and not published, so visitors cannot open it. No teacher checkpoint happened, so I did all the checks alone.

## Next improvement
First, I want to ask a native Kazakh speaker to read the Kazakh text. Second, I want to add a page about my game development with my own screenshots after I make my first game. Third, I want to add an automatic test that checks the three language buttons and the html lang value.
