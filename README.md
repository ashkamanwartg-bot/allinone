# LearnFun Apps

The LearnFun site: 250 free learning apps by grade, subject and topic, and the live classes that use them.

## Parents share what their child learned

The home page has a sentence to fill in, "My child has been learning ... with ...", which becomes a WhatsApp message with a link to the app. The same offer appears once when a child closes an app after a minute or more.

## Give apps to a student

- **One app:** press **Copy link** on its card.
- **A whole grade or topic:** open its page, then press **Copy this page's link**.
- **Homework or a lesson:** open a grade, press **Make a list**, tap **+ Add to list** on each app, name the list, then press **Copy link** or **WhatsApp**. The student sees only those apps, in your order.

## Change something

| To change | Edit |
|---|---|
| Apps | `apps.js`. Copy a line and change it. The notes at the top explain each field |
| The page about a game, such as `/games/salami-sniper/` | `game-pages.js`: one line for each game. A new app needs a line here unless it has its own address in `/play/`; the build tells you if one is missing. The page address comes from the title in `apps.js` |
| Videos | `videos.js`: the videos by topic, and which topics go with each app. Use only the channel of the people who made a video. Then run `node check-videos.mjs`, which asks YouTube whether each one still plays and has the same owner. The panel and the small button on app pages are in `src/videos-panel.js` |
| A video before a lesson | `STEPS` in `videos.js`: one line for each video, with the lessons it is for. The app must be in `/play/` and show the lesson in its address, such as `#play/1.1`. The "Watch first" card then appears once for each lesson, and the app itself needs no change. |
| Which apps come first | `BEST` at the bottom of `apps.js`: the first eight are the big cards on the home page. `OLDER` and `OLDER_FROM` go last, under "More games to practise with" |
| "What does your child need?" on the home page | `NEEDS` in `build.mjs`. The choices in the booking sentence are `needs` in `site.js` |
| Put the site live without the Hostinger tool | `node build.mjs`, then `node publish.mjs` puts the built site on the `live` branch. In hPanel > Advanced > Git, press Deploy |
| Games chosen from the Gemini collection | List them in `games.js`, look through them with `node sync-games.mjs`, then `node sync-games.mjs --publish` and add them to `apps.js` |
| CodeQuest Kids (HTML, CSS and JavaScript) | Change it in its own folder, then run `node sync-codequest.mjs`. The question and short answer on each lesson page are in `codequest/search.js` |
| Apps made in your own folders (Logic Quest, Number Nights, Logic Lagoon and others) | Change them there, then run `node sync-apps.mjs` to copy them into `play/`, or `node sync-apps.mjs number-nights` for just one |
| An app's picture | `assets/thumbs/<id>.webp`, 480 x 300. Without one, the site draws a titled tile |
| Class booking (`/schedule/`, teacher page `/schedule/?teacher`) | `schedule/`. It needs PHP, so `npm start` shows only the page. Bookings are kept on the server in `learnfunlife-private`, beside `public_html`, with a copy for each of the last 14 days it changed. Never put that folder in this project or in `public_html` |
| Phone, WhatsApp, prices for every country | `site.js` |
| Courses: weekly plans, ages, length | `courses.js` |
| Answers for parents | `guides.js` |
| Sky Islands (Year 1 maths) | Skills and teacher notes in `play/sky-islands/curriculum.js`, questions in `questions.js`, `q-number.js` and `q-world.js`, then run `node test-sky.mjs`. Each topic and skill also gets a page under `/year-1-maths/` |
| Math Comic Club (grades 5, 7 and 8 in Montgomery Township, New Jersey) | In `play/math-comic-club/`: the school calendar in `calendar.js`; comics and rules in `g5.js`, `g7.js` and `g8.js`; the hands-on steps and the 12 questions of each world in `w5.js`, `w7.js` and `w8.js`; earlier topics for the boss battles in `past.js`; the objects players move in `toys.js`; the teacher view in `teacher.html`. Then run `node test-comics.mjs`, which solves thousands of questions again to check the answers |
| Maths check questions | `src/skills.js`, then run `node test-skills.mjs` |
| Words on the pages, page titles | `build.mjs` |
| Look and motion | `src/style.css` |

If a line in `apps.js` or `courses.js` has a mistake, the build stops with a message and the live site stays as it was.

Never change an app's `id` after sharing it, because shared links use it.

## See it on your computer

```
npm start
```

Then open http://localhost:5188. Nothing needs installing except Node.js.

## Put it online

The site lives at https://learnfunlive.com on Hostinger. After a change, run this in the project folder:

```
node build.mjs
hostinger up ./dist --domain learnfunlive.com --type static
```

Pushing to GitHub saves your work, but it does not update the live site.

## Upload by hand instead

1. Run `node build.mjs`. The address comes from `site.js`.
2. Zip everything inside `dist`, including `.htaccess`.
3. In hPanel, open the website's File Manager, upload the zip into `public_html` and extract it there. `index.html` must sit directly in `public_html`.

Hostinger does not rebuild by itself, so repeat this after each change.

## Search engines

Every grade, subject, topic, game and live course has its own page with its own title, description and structured data. A game without a searchable address of its own (on another address, behind a `#` link, or in `/play/games/`) has a page in `/games/`. "Copy link" shares that page, and it opens the game at once. `sitemap.xml` and `robots.txt` are made by the build. Addresses come from `address` in `site.js`.
