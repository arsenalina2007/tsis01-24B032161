# Reflection (400-600 words)

## From first prompt to launch
I started with the requirements and the design, and only after that I wrote the first prompt for Bolt. The prompt had my real facts, the three languages, the sections with data-section attributes, the language buttons with data-testid and rules about privacy. Because the prompt was clear, the first version was already usable. It had the three languages, a mobile menu, a dark theme and no external files. The prompt and the first output are saved in docs/evidence/.

After that I made the release. I created the hosting account on InfinityFree and uploaded the files to the htdocs folder. At first I put the files in the wrong folder (htdocs inside htdocs), and the site did not open. I found the mistake in the File Manager path and moved the files. I also found a duplicate header in my requirements.csv and fixed it. [FILL: other changes after the first prompt, for example what you changed in the texts or in the code]

## What I verified
I opened the hosted site on a computer and on a phone. I checked the three languages, the navigation and the layout on a narrow screen. I read the Kazakh and Russian texts myself. [FILL: tests from tests.csv, the number of passed and failed tests, Lighthouse scores, the person who tested the site, and the result of the agentic review: how many suggestions you accepted, corrected and rejected]

## Remaining limitations
The site is one long page. It needs JavaScript to show Kazakh and Russian. The translations were made with AI and I am not a professional translator, so some phrases can sound not natural. The free hosting adds ?i=1 to the address and can be slow. The project "buying and renting website" is not published, so visitors cannot open it. [FILL: any other limitation that you saw]

## Next improvement
First, I want to add a short page about my game development, with my own screenshots, after I make the first game. Second, I want to ask a native speaker to read the Kazakh text. Third, I want to add a simple automatic test that checks the language buttons.
