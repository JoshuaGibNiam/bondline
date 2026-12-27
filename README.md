# Bondline: chemistry notebook (version 1.55)

An installable web app for organic chemistry:

- **Notes:** write notes and draw structures, reactions and curly-arrow mechanisms. Open any drawing in 3D to watch the mechanism step by step. Export notes to PDF.
- **Naming:** IUPAC lessons and a quiz, with progress tracked per topic.
- **Chemistry tools:** templates, draw-from-name, molecule info, R/S and E/Z, predicted spectra, a reaction library, mechanism practice, resonance structures, a reaction builder and a formula calculator.
- **Accounts:** sign in with Google or with an email and password to sync notes and quiz progress across devices. Without signing in, everything is saved on that device only.

## Upload

Drag the whole `bondline-app` folder onto your Netlify site's **Deploys** page. Version 12 needs updated Firestore rules (see below) (`firestore.rules` is included in case you need it).

## Updating to version 12: one extra step in Firebase

Version 12 needs **new Firestore security rules** for shared notebooks and your own glossary terms. Without them, shared notebooks won't work and custom glossary terms won't sync (everything else keeps working).

1. Upload the `bondline-app` folder to Netlify as usual.
2. Open the [Firebase console](https://console.firebase.google.com/) → your Bondline project → **Firestore Database** → **Rules**.
3. Replace everything there with the contents of `firestore.rules` from this folder, and press **Publish**.
4. Check that your domain is allowed: **Authentication** → **Settings** → **Authorized domains** should list `bondline.site` (and any test address you use).

To check the rules, use the **Rules Playground** button on the Rules page:
- Signed in as any user, a `get` of `/users/<that user's id>/notes/test` is **allowed**, and of `/users/someone-else/notes/test` is **denied**.
- A `create` of `/notebooks/abc` is **allowed** when the data has `owner` and `memberIds` set to your own id, and **denied** when `owner` is someone else.

## Fix to version 1.55 (`bondline-v55-5`): co-teacher codes, notebook links and Manage subscription

**One Firebase step, needed for this fix to work:** Firebase console → Firestore Database → **Rules**, paste the whole new `firestore.rules`, press **Publish**. Do it as close as you can to putting the new files online. Between the two, co-teacher codes and notebook invite links can't be made or used. Everything else keeps working.

- **Co-teacher codes** now live in `classes/{class}/private/teacher`, and **notebook invite links** in `notebooks/{notebook}/private/link`. Only the owner can read them. Someone joining writes the code or key in `joins/{their id}`, which only they can read, and the rules compare the two.
- **Codes and links made before this stop working** once the rules are published. Owners see a short note and make a new one. People who already joined stay in.
- **Manage subscription** (and Manage for supporters) shows for as long as Stripe hasn't ended the subscription, including after a failed payment. It uses `STRIPE_PORTAL_URL`; if that isn't set, it's a link to email us instead.
- **Check:** `node tools/check/rules.mjs` tests who can do what with classes and notebooks. It reads the rules itself and isn't Google's engine, so the console still has the last word.

## New in version 1.55: free and Pro versions of the marker and the sketch reader

Service worker version was `bondline-v55-4`. Both tools are labelled beta in the app, on `/draw/` and on the pricing page. No Firebase, Netlify or Stripe steps. Both tools run on the device, with no AI service and no network.

| | Free | Pro | Before 1.55 |
|---|---|---|---|
| Written answers: marking points judged right | 90.6% | 95.5% | 88% |
| One messy hand-drawn molecule read exactly right | 89.8% | 96.4% | 41% |
| Every molecule on a messy page read exactly right (arrows not counted; 152 of 184 reaction arrows are found) | 82% | 92% | 5% |

- **Who gets what:** Pro is decided by the usual rule (`enforce` in `pro-config.js`, then `entitlements`). `app.js` sets `BLSQ.full` for the marker and passes `quick` to `BLInk.run` for the pen; `assets/draw.js` asks `BLPro`. Like the other Pro features this is checked in the browser, so it can be bypassed by someone determined.
- **Free marker:** key words (`sq-kw.js`), plus the real rules for equations, comparisons and two-part points (`BOTH` in `sq-mark.js`). Add key words there when you add a written part; the marking check tells you if you forget.
- **Sketch reader** (`assets/inkmol.js`, `inkmol.bin`): one small network says what each stroke is, another spells the labels, and geometry joins the bonds. Free looks once and is strict about line ends that do not quite meet (`QUICK` in `inkmol.js` sets how strict). Pro looks again at the right size, tries up to 47 ways of joining the lines, second-guesses doubtful strokes and keeps the reading that makes the most sense. Arrows, dots and notes still go through `assets/ink.js`.
- **How it was measured:** the marker on 4,845 marking points, using the rules as they were before each set of answers was first seen. The sketch reader on 2,000 molecules and 200 pages, built from the letters of 25 people the networks never saw (even-numbered writers 12 to 60 of UJI Pen Characters 2) and from real hand-drawn lines, with uneven lengths, gaps, overshoots and slants. These are put together by a program. They aren't photographs of students' work, so expect real results to differ. Very looping, joined-up letters are the weak spot: Pro reads 18 of the 25 people at 97% or better, but one of them at only 68%. The "before" figures are from 400 molecules and 60 pages by the same people. Check with real drawings when you can.
- **Checks:** `node tools/check/sketch.mjs -v` reads 300 saved sketches with both readers and runs on GitHub. Don't tune the reader on them.
- **Training code** is in `tools/ink/` for reference. The data isn't included: UJI Pen Characters (UCI, CC BY 4.0), Omniglot (MIT), Quick, Draw! (Google, CC BY 4.0) and handwriting fonts (SIL Open Font License or Apache).

## Marking written answers (`sq-mark.js`)

Written parts of the structured questions are marked in the browser by fixed rules, with no AI and no network. Each marking point is `['what the examiner looks for', 'rule']`. This is the Pro marker; the free one is described under version 1.55.

- **What it reads:** synonyms and exam shorthand, small typos, H2O and H₂O, "not" and "no", which of two things is said to be bigger or stronger, and equations in any multiple.
- **What it rejects:** answers that say the opposite of the point, contradict themselves, name the wrong kind of bond, or copy the question.
- **Writing a rule:** the rule language is explained at the top of `sq-mark.js`. Every marking point needs one. Watch out: ` + ` joins everything between two ` OR `s or ` & `s, so `a|b + c` means "(a or b) and c".
- **Checking:** `node tools/check/marking.mjs -v` scores the sample answers in `tools/check/marking/` and runs on GitHub. When you add or change a written question, add a few sample answers, wrong ones included.
- **Accuracy:** seven rounds of answers were scored before any fix was made for them: 4,614 of 4,830 marking points agreed (95.5%; rounds ranged from 93.0% to 96.7%), against about 88% for the old key words. The total mark for a part was the same about 91% of the time. The sample answers and their marks were written with AI, not taken from real students, so check it against real answers when you can.
- **Limits:** it can be fooled by unusual wording and by a wrong reason that uses the right words. Students can change any tick. The older `xp` questions and full papers are still marked by the student.

## New in version 1.53: pick up where you left off

- **Lesson links:** the welcome screen no longer covers links that open a course, drill or tool (`wireWelcome`), and `?app` links keep their course (`v16DeepLinks`).
- **Welcome screen** asks for a course. **Landing page:** "Try three questions" is the main button.
- **Trial answers count:** `/try/` keeps answers in `bondline.try`; `tryClaim` adds them to the course.
- **Unfinished quiz:** kept in `bondline.openquiz` on the device for 14 days (`uqSave`, `uqResume`).
- **Install guide:** `/install/` (`install.js` picks the device, shows a one-tap button where the browser supports it, and warns inside Instagram and TikTok).
- **Next goal:** Home shows "2 more units to finish ..." when 1 to 3 open units are left (`goalText`).
- **Streaks:** repair is free for everyone, once every 30 days.
- **Promise and terms:** "Notes, drawing, practice, sync and classes stay free."

**Fixes (service worker `bondline-v53-3`):** the Back button on Bondle works again (the security header blocks inline `onclick`, so use `data-` attributes); landing page text spacing; wide tables on the biochemistry guide; an old Stripe subscription ending no longer switches off a newer one; new `404.html`, which Netlify shows for addresses that don't exist.

**Faster start (service worker `bondline-v53-4`):** the longer lessons and structured questions (`LATE` in `loader.js`) load just after the notebook appears. Lessons, quizzes and mock exams wait for them (`coHold` in `app.js`). New `sq-*.js`, `course-easy-*.js` and `course-deep-*.js` files go in `LATE` and in the list in `sw.js`; files that add quiz questions (`course-x*.js`, `course-qn-*.js`) must stay in the first list, in the same order, because question ids depend on it.

**Checks:** GitHub runs these on every push to `main` and every pull request (`.github/workflows/check.yml`). To run them yourself: `node tools/check/static.mjs`, `node tools/webhook-test.mjs` and `node tools/check/browser.mjs` (needs Playwright; see the top of the file).

## New in version 1.52: draw whole mechanisms by hand, and guides in the lab

- **Pen** (default for *Add drawing*): `assets/ink.js` sorts strokes into bonds, atoms, groups, charges, lone pairs, single electrons, curly/fishhook arrows, reaction/equilibrium/resonance/retro arrows, notes and plain ink, and returns an ordinary scheme. It uses `assets/sketch2mol.js` for the skeleton. The pen block near the end of `app.js` runs it inside `Editor`; `assets/draw.js` runs it on `/draw/` and in the lab.
- **Handwriting reader**: `assets/inktext.js` + `inktext.bin` (a small convolutional network with 8-bit weights and a chemistry word list, run in plain JavaScript on the device). Trained on SIL Open Font License handwriting fonts and Omniglot letters (MIT).
- **Scheme format**: atoms may have `rad` (0–2 unpaired electrons); drawings may have `inks: [{id, p: [x, y, …]}]` (kept ink). Rebuild `chem-core.js` after changing either.
- **Lab guides**: `lab/sim/guide.js` holds one entry per station, the side panel and the stands in the room. Add an entry when you add a station.
- **Tour**: three pen steps in the beginners' tour and in *Show me around*.

## New in version 1.51: practical exams

No Firestore, Netlify or Stripe steps. Service worker version is `bondline-v51-1`.

- **Practical exam** (`/practical/`, Pro only, checked by `assets/pro.js`): `papers.js` has the questions, `bench.js` the apparatus, `practical.js` runs, marks and reports. Papers are made from a random seed, so unknowns differ. A paper is saved on the device (`bondline.practical`) and can be resumed.
- **Add a question:** write a function of `R` in `papers.js` that returns `{title, kind, intro, bench?, items}`, then add it to a paper in `BLPapers`. Item kinds are listed at the top of the file. Written answers are marked by key words, and people can tick a point themselves.
- **Mark totals** follow the real papers: A Level Paper 3 is 40 (14 + 10 + 16), Paper 5 is 30, STPM 962/5 is 45, CBSE is 22 of the 30 (no project or viva) and IB Paper 1B is 25.
- **The lab's instrument wing** is Pro (`lab/ana/pro.js`). The 11 main benches are free.
- **Sketch reader:** letter shapes from eight writers in the Omniglot data set (MIT licence) were added to `assets/sketch2mol.js`.

## New in version 1.50: analytical lab, sketch to structure, growth features and deeper courses

Shown to users as 1.50. `APP_VER` stays `50`, because "what's new" compares whole numbers. No Firestore rule changes and no new Netlify variables. Service worker version is `bondline-v50-1`.

- **Lab** (`lab/ana/`): `chem.js` solves pH, precipitates, complexes, redox and colour for whatever is mixed; `lib.js` holds the chemicals (add new ones to `CH` or `O`); `wing.js` is the instrument room and the shared shelf; `spec.js`, `elem.js` and `sep.js` are the 20 instruments; `store.js` has the unknown samples and case files. `/lab/?mol=SMILES` puts a molecule on the shelf.
- **The instrument wing needs Pro** (`lab/ana/pro.js`), by the same rule as the notebook (`enforce` in `pro-config.js`, then `entitlements`). The 11 benches in the main lab stay free.
- **Sketch to structure** (`/draw/`, and *Sketch a structure* in a note): `assets/sketch2mol.js` reads strokes on the device, `assets/draw.js` is the pad. `chem-core.js` is built from `app.js` by the script in `tools/`.
- **Invites** (`/api/invite`): both people get 7 days once the new account has a verified email and five answers. Up to 10 friends each. Days are added to `grantUntil` in `entitlements`. Change `DAYS` and `MAX` in `netlify/functions/invite.mjs`.
- **Reminders** (`/api/push`, and `push-send` every hour): web push with no message content; the service worker writes the text. The signing key makes itself on first use, in `serverKeys/vapid`. Deleting that record breaks every existing reminder.
- **School against school** (`/api/school`): weekly Bondle table. A school shows after three different players. To remove a name, delete its record in `schoolWeeks`.
- **First visit** (`/try/`) and **teachers** (`/teach/`) pages; Home shows a weekly recap on Sunday and Monday, and one question asked once per device. Its answers are in Admin, under Feedback, starting with `[Weekly question]`.
- **Admin → Overview:** "Came back after a week" and "Pro days from invites".
- **Courses:** new unit `pu-anal` (`course-anal.js`) in A Level, STPM, IB, JEE and NEET, and longer lessons for 16 units in `course-deep-7.js`.
- **Guides:** 24 new ones, 87 in all.

## New in version 49: a quieter interface

- **Account menu** shows five rows: Settings, Bondline Pro, What's new, Help and feedback, More. The other items open inside the same menu. Anything a later version adds with `renderAcctMenu` appears under More. Daily practice and Bondle left this menu because they are on Home and in the side bar.
- **Tools menu** lists every tool by name in three groups. New tools that aren't in `GROUPS` appear under More.
- **Home** is the current unit, one Today list (`hmTidy` in `app.js`) and four recent notes. The tour card and study tip were removed; the tour is under Help.
- **Course pages** list units first, then the mastery map, papers and syllabus.
- **Look:** corners are 4px in every stylesheet, all-caps labels are gone, and the v49 block at the end of `extras.css` removes tints, gradients, icon tiles and shadows. New components should use hairlines (`var(--line)`) and `var(--accent)` only.
- **Season:** Christmas touches are off unless turned on in Settings.

## New in version 48: smart review, a starting point for your exam, 120 more long questions and a Pro list for admins

No Firestore rule changes and no new Netlify variables.

- **Admin → Pro:** everyone with a record in `entitlements`, with their plan, status, and when Pro ends or renews. Filters for paying, on trial, given free, ending in 7 days and ended; search; CSV download. The Overview count now includes Stripe subscriptions and passes (it used to look for the old Lemon Squeezy fields). Students who get Pro through a class licence are not in the list; the licences themselves are shown below it.
- **Admin → Feedback:** "Question reports" filter, for messages sent with the new *Report a problem with this question* link. They are ordinary feedback records (kind `bug`) that start with `[Question id]`.
- **Smart review** (free): a course question answered wrongly comes back the next day, then after 3, 7, 16 and 35 days. The step and date (`iv`, `due`) are stored on the question's own record in `_quiz`, so they sync. Code: `rvMark`, `rvScan`, `rvStart` in `app.js`. Link: `/review`.
- **Exam start** (free): pick an exam, answer 15 free questions spread over the course, and see three units to begin with and a weekly pace. Pro turns it into a day-by-day plan. Saved in `localStorage` as `bondline.examstart`. Link: `/start`.
- **120 new structured questions** in `sq-8.js` to `sq-12.js` (194 in all). Numeric answers are written as calculations.
- **Marking:** keyword checks treat H₂SO₄ and H2SO4 as the same.
- **Bondline Daily:** 31 new stories, 100 in all. They start repeating on 15 February 2027.
- The prices written into the pricing, gift and landing pages now match the prices since the launch sale ended. `pro-config.js` still sets what visitors see.

## New in version 47: exam-style questions, plain-words lessons and a bigger Bondle

**3-day free trial on monthly Pro:** new monthly subscribers get 3 days free, once per account (checked against `entitlements/{uid}`: anyone with a past subscription or `trialUsed` pays straight away). Stripe takes the card at the start and charges the monthly price when the trial ends; if the charge fails, Pro switches off. Change the length with `TRIAL_DAYS` on Netlify (0 turns trials off) and `trialDays` in `pro-config.js`. A failed renewal now gives 3 days' grace from the start of the unpaid month rather than the whole month. Nothing to set up.

Service worker version is `bondline-v47-1`. No Firebase, Netlify or Stripe steps.

- **Structured exam questions** (`sq.js`, data in `sq-1.js` to `sq-7.js`, keyed by unit id in `window.BL_SQ`): a stem plus parts that unlock one at a time. Part kinds: `num` (tolerance and units), `mcq` (right answer first), `text` (accepted answers or `/regex/`) and `open` (self-marked against mark-scheme points; a point can carry a keyword regex that pre-ticks it). `only` works on a question or on a single part. Older `xp` questions are shown through the same engine. Best scores are kept in `localStorage['bondline.sq']`.
- **Where they appear:** the unit page (Exam-style questions), the end of every unit quiz (Section B), and mock exams in the Exam paper format (Section A multiple choice, Section B structured questions marked after hand-in).
- **Plain-words lessons** (`course-easy-1.js` to `course-easy-6.js`): each unit gets "The big idea, in plain words" first (sections with `first:true`) and "Check your understanding" last.
- **Bondle** (`bondle-more.js`, loaded after `bondle-science.js` on `/bondle/` and the admin page): adds answers to existing prompts without changing ids or tiers, and generates systematic names for alkanes, alkenes, alcohols, amines, aldehydes and ketones. Accepted answers play a celebration in `bondle/bondle.js` (`celebrate`).

## New in version 46: new tools, class work from the toolkit, and your mistakes

Service worker version is `bondline-v46-1`. **One Firebase step:** publish the new `firestore.rules` (Firebase console → Firestore Database → Rules → paste the whole file → Publish). Until then, toolkit assignments can't be saved and progress sync quietly does nothing; everything else works.

**Firestore rule changes**
- `validAssignment`: new kind `'toolkit'`; `cfg` may also hold `tool`, `level`, `n` and `plan`. `cfg.tool` must be one of `drills`, `balancegame`, `salt`, `spectra`, `planner`, and is only allowed on toolkit assignments; `level` is an int 0–5, `n` an int 1–20, `plan` an int 0–20. Drill topics reuse `cfg.topics` (at most 12) and `cfg.len` (1–50).
- `validDoc`: new document `users/{uid}/notes/_tk` with only `v` (int), `at` (map, at most 20 entries) and these string fields, each a JSON string with a size cap: `fc` 100000, `drillStats` 8000, `drillBest` 100, `balProg` 400, `bookletBest` 100, `saltStats` 400, `specStats` 400, `bhStats` 4000, `chromStats` 4000, `halideGame` 2000, `dailyCalc` 20000, `elementle` 40000, `bondleWeekly` 8000, `slips` 60000. The general note rule now excludes `_tk`.

**What's new**
- **Show me around** (`app.js`, v46 block): a spotlight tour of what's new in versions 45 and 46, built on the existing guided-tour engine (`startTour(steps, 'wn')`; steps can be `soft` (centred if the target isn't on screen), carry a `tag`, preview `html` and a `link`). Offered once to returning users after an update (instead of the plain "updated" toast), from a button in What's new, from the account menu, the command palette and `/?app&wntour` (short link `/tour`). Seen state: `bondline.wnTour` = app version. `APP_VER` is now `'46'`.
- **Toolkit tour** (`toolkit/tour.js`): a 5-step tour offered once in the corner to first-time toolkit visitors (`bondline.tkTour`), also at `/toolkit/#tour` or any `[data-tk-tour]` link. Keyboard and phone friendly.
- **13 new toolkit tools** (47 in all), each in a module that loads when opened:
  - `toolkit/m/physical2.js`: `bhdrill` (fill-the-gap Born–Haber and Hess drills, any step can be missing, named mistakes), `buffer` (buffer designer from 18 real acid/base pairs, Henderson–Hasselbalch, capacity, adding acid or alkali), `electrolysis` (molten and aqueous, inert and active electrodes, half-equations, Faraday calculator), `gibbs` (ΔG against T, crossover temperature, sign cases, quiz).
  - `toolkit/m/inorganic2.js`: `period3` (elements, oxides, chlorides, mp chart, water and pH, quiz), `groups` (Group 2 solubility and thermal stability lab; Group 17 displacement, conc. H₂SO₄, silver halides, identify-the-halide game), `redox` (KMnO₄ and K₂Cr₂O₇ titration simulator with concordant titres and a checked step-by-step calculation), `isomers` (three.js cis/trans and optical isomers with a mirror view and a superimpose search).
  - `toolkit/m/analytical2.js`: `mselem` (isotope spectra, Ar working, Cl₂/Br₂ patterns, quiz), `chrom` (TLC/paper Rf game with a ruler; GC retention times and peak-area %).
  - `toolkit/m/bio2.js`: `dna` (base pairing, antiparallel strands, transcription and translation, 3D helix), `lipids` (triglyceride builder, hydrolysis and saponification; glycosidic links, starch vs cellulose).
  - `toolkit/m/daily.js`: `daily`, one calculation a day for everyone (the drill generators run with a date-seeded random number generator), one go, streaks in `bondline.dailyCalc`, share card. Local only (no leaderboard). Short link `/calc`.
  - Toolkit styles moved from `toolkit/index.html` to `toolkit/toolkit.css` so the notebook can reuse them.
- **Toolkit work for classes**: new assignment type "Chemistry toolkit" (kind `toolkit`): calculation drills (topics and number of questions), balancing game (level), unknown salts (how many), identify the compound (how many) and the experiment planner (which investigation). Students open it from their class; the tool runs inside the notebook (`BLTK.mount(root, id, arg, asg)` in `toolkit/toolkit.js`, with `asg = {tool, cfg, done}`), and each tool calls `asg.done(score, total, {secs, qo})`. The notebook checks the total matches the assignment, the score is a whole number in range and the time is believable, sends it once with `tcSubmit` (so it appears in Results and on class challenge leaderboards) and ignores anything after that. Like the existing drills, the score is worked out in the student's browser, so it is no harder to fake than those.
- **My mistakes** (Progress → My mistakes, `/?app&mistakes`, short link `/mistakes`): recent wrong answers grouped by slip type (units, mole ratio, sign, upside-down fraction, kelvin/Celsius, square roots, pH/pOH, swapped terms, other) with counts, tips and practice links. Records live in `bondline.slips` (last 200) and come from course quizzes and mock exams (via `BLMistakeHTML`), typed number answers in class quizzes (which now show "Likely slip" too), the toolkit drills and the daily calculation (`BLTK.slip`). `mistakes.js` gained `BLMistake.classify`, `BLMistake.TYPES` and `BLMistake.log`.
- **Practise from your course**: physical and inorganic units (and the biochemistry and analysis units) in every course get toolkit links, chosen by unit title (`tkForUnit` in `app.js`); organic units are left alone.
- **Progress sync** (`assets/tksync.js`, `BLTkSync`): toolkit and game progress (keys above) syncs with `users/{uid}/notes/_tk` for signed-in users. Newest copy of each item wins (recent mistakes are merged); data never synced from a device counts as oldest, so a new device takes the account's copy first. The toolkit page loads the Firebase compat SDK only when `bondline.uid` shows someone has signed in on that device; the notebook uses its own Firebase. It never blocks anything offline or signed out.
- **Cheat sheets**: two new double-sided sheets in `sheets.js`, `physdata` (physical chemistry equations and data) and `inorgtests` (inorganic colours, tests and trends): 14 sheets in all, gated like the others.
- **All of chemistry** (`chemistry/index.html`): cards for every new tool and five new map nodes (Entropy and ΔG, Electrolysis, Period 3 and groups, DNA and biomolecules, Chromatography). `chemistry/chemistry.js` now reads the connections from the map itself.
- **Short links**: `/bornhaber`, `/buffer`, `/electrolysis`, `/gibbs`, `/period3`, `/halogens`, `/redox`, `/isomers`, `/isotopes`, `/chrom`, `/dna`, `/lipids`, `/calc`, `/tour`, `/mistakes`. No new public pages, so the sitemap is unchanged apart from dates.

## New in version 45: all of chemistry

Service worker version is `bondline-v45-1`. **One Firebase step** (for class challenges): publish the new `firestore.rules` (Firestore Database → Rules → paste → Publish). Everything else works without it.

- **All of chemistry hub** at `/chemistry/` (generated page, map hover script in `chemistry/chemistry.js`): every branch with its tools, and a clickable map of how topics connect. Linked from every footer and from Tools → All of chemistry.
- **Toolkit grouped by branch** (`toolkit/toolkit.js`): Physical, Inorganic, Analytical, Biochemistry, Nuclear/environment/industry, Practical skills, Practice, with branch chips (`/toolkit/?branch=inorg`). New tools live in `toolkit/m/*.js` and load the first time they’re opened; each calls `BLTK.def(id, build)`. To add a tool, add a row to `TOOLS` with its module name.
  - `physical.js`: equilibrium sandbox (real ΔH, Le Chatelier with Q vs K), cell builder (animated electrons, Nernst), initial-rates lab (hidden rate laws), Born–Haber and Hess cycles (ΔfH table).
  - `inorganic.js`: identify the unknown salt (12 cations × 6 anions), transition metal complexes (splitting diagrams, spin, colour), inorganic mechanisms (ligand exchange, chelate effect, Fe³⁺ acidity, Taube electron transfer, Fe²⁺ catalysis).
  - `shapes.js` (three.js): VSEPR shapes with lone pairs, build-your-own; crystal structures (SC, BCC, FCC, NaCl, CsCl, diamond) with a density calculator.
  - `analytical.js`: identify the compound from MS, IR, ¹H NMR and UV-vis (19 compounds; points drop as you reveal spectra); UV-vis conjugation and Beer–Lambert.
  - `bio.js`: peptide builder (charge, pI, hydrolysis), enzyme kinetics (inhibitors, Lineweaver–Burk, pH and temperature).
  - `polymers.js`, `nuclear.js` (decay equations, half-life simulation and dating, U-238 chain), `environment.js` (ozone, acid rain from Henry’s law, GWP calculator), `industrial.js` (Haber equilibrium from the Gillespie–Beattie Kp fit, Contact, chlor-alkali by Faraday; the money is a teaching model).
  - `practical.js`: uncertainties, sig figs, apparatus quiz, GHS hazard pictograms, experiment planner, data analysis (paste, transform, fit, R²).
  - `drills.js`: calculation drills (13 topics; every wrong option is a named mistake), balancing game (6 levels to redox half-equations, all checked with the balancer), data booklet trainer. `flashcards.js`: 5 decks with spaced repetition (`bondline.fc`).
- **Share cards** (`assets/share.js`, `BLShare.card({...})`): a 1080×1350 PNG drawn in the browser, shared with the Web Share API or saved. Used by the drills, games, Bondle and Guess the element.
- **Guess the element** at `/bondle/element/` (`bondle/element/element.js`): daily element (1–92, from 6 December 2026), practice mode, streaks in `bondline.elementle`.
- **Bondle weekly hard set**: practice kind `weekly` in `bondle-core.js` (hard prompts only, seeded by the week, hard mode forced; `/bondle/?practice=weekly`). Best score per week in `bondline.bondleWeekly`. Results have “Share as image”.
- **Element of the day** on `/daily/` (`daily/element.js`).
- **Explain my mistake** (`mistakes.js`, loaded before `app.js`): course quizzes and mock exams show a “Likely slip” line when a wrong option matches a known slip (factor of 1000, mole ratio, sign, reciprocal, K vs °C, missed square root, pH vs pOH, swapped anode/cathode and similar pairs). It stays silent when unsure (fires on about 8% of wrong options).
- **Mastery map** on each course home and on the Progress page (`coMastery` in `app.js`).
- **Class challenges**: tick “Class challenge” on an assignment (`opt.board`). Students’ best scores go to `classes/{class}/board/{assignment}_{uid}` (first name only) and everyone in the class sees a 🏆 leaderboard. Needs the new rules (`validBoard`, and `board` allowed in `opt`).
- **Short links** for reels: `/chem`, `/salt`, `/element`, `/whatisit`, `/drills`, `/balancegame`, `/plant`, `/cell`, `/shapes`, `/crystal`, `/complex`, `/nuclear`, `/ozone`, `/flash`, `/sandbox`, `/weekly`.

## New in version 42: four more lab benches, free play, lab reports, a daily lab challenge

No Firebase changes. Service worker version is `bondline-v42-1`.

- **New benches** (`lab/sim/synth.js`, `chrom.js`, `color.js`, `distil.js`; benches and signs in `room.js`, missions in `engine.js`, 15 in all):
  - *Make aspirin* in the fume cupboard: reagent, catalyst, bath temperature and time, cooling, filtration and recrystallisation all change the yield and purity; then melting point, FeCl₃ test and a link to `/lab/nmr/?mol=aspirin`.
  - *Paper chromatography* of five food dyes and two unknown mixtures in three solvents, with pencil/pen and solvent-depth mistakes; click spots to measure Rf.
  - *Colorimetry*: dilute 0.100 mol dm⁻³ CuSO₄ to standards, zero on a blank, pick a filter (ε red 12, green 2.6, blue 0.4 dm³ mol⁻¹ cm⁻¹), fit a calibration line and find the unknown.
  - *Fractional distillation* of 50:50 ethanol–water using tabulated VLE data (azeotrope included); the column counts as 3 plates.
- **Free play** (button on the intro): PPE on, safety penalties off. **Quick travel**: the notebook (Tab) lists every bench. **Lab report**: printable page of missions and notes, with a certificate when all missions are done.
- **Daily lab challenge** on the inorganic bench: the same mystery salt for everyone each day (`bondline.labDaily` keeps your result).
- **Security**: the Stripe webhook no longer puts debugging details in its response (they go to the function log on non-production deploys only).

## New in version 41: the big one (lab, NMR, Bondle, chemistry toolkit)

No Firebase changes. Service worker version is `bondline-v41-2`.

- **Virtual lab: three new benches** on two new islands near the door (`lab/sim/qual.js`, `rates.js`, `cells.js`; islands and signs in `room.js`, missions in `engine.js`, 11 in all).
  - *Inorganic analysis*: four unknowns drawn from 12 salts; NaOH(aq) and NH₃(aq) (a few drops, then excess), NaOH + warm with litmus, acidified AgNO₃, acidified BaCl₂, dilute acid + limewater, and the Devarda's-style Al/NaOH nitrate test.
  - *Rates of reaction*: 0.050 g Mg + 50 cm³ HCl into a gas syringe. Concentration, water-bath temperature and ribbon/powder; live volume–time graph, up to 8 runs. Mission: three concentrations with the other variables unchanged.
  - *Electrochemistry*: voltaic cells from six metal half-cells at 0.001–1 mol dm⁻³ (Nernst equation, salt bridge in/out), and electrolysis of six aqueous solutions with graphite or copper electrodes, with gas tests.
- **NMR lab 2.0** (`lab/nmr/`): type any molecule (name or SMILES) or pick from a 52-molecule library; field 60/300/400/600 MHz; CDCl₃ or DMSO-d₆; D₂O shake; DEPT-135; integrals, peak labels, drag-to-zoom and PNG download. Deep link: `/lab/nmr/?mol=aspirin`. Your molecules are kept in `bondline.nmrOwn`.
  - Predicted shifts come from `lab/nmr/predict.js` (additive increments: alkyl α/β, Pascual–Meier–Simon alkenes, benzene o/m/p, Grant–Paul ¹³C) on the molecule graph from `chem-core.js`.
  - `chem-core.js` is the chemistry part of `app.js` (SMILES and name parsing, naming, spectra), copied out by `tools/build-chem-core.mjs` with the API in `tools/chem-core-api.js`. **Re-run it after changing those parts of `app.js`**: `npm i --no-save acorn eslint-scope@7 && node tools/build-chem-core.mjs`.
  - The ten classic samples now carry carbon H counts for DEPT (`tools/pages/gen_nmr.py` writes them too).
- **Chemistry toolkit** at `/toolkit/` (`toolkit/toolkit.js`, data in `toolkit/elements.js` from the mendeleev package): periodic table coloured by type, block, electronegativity, radius, ionisation energy, electron affinity, melting/boiling point, density, state at any temperature or discovery year, with trend plots; molar mass and moles; equation balancer (exact rational arithmetic, ionic and redox equations); pH of strong/weak/buffer solutions and titration curves with indicator choice; equilibrium ICE solver; ideal gas law; cell potentials with ΔG° and K; Arrhenius and rate laws; calorimetry. Linked from the Tools menu.
- **Bondle**: 33 new categories (phys, bio, earth, space, general science and everyday chemistry). They carry `from:29`, so they join the daily schedule on Bondle #30 (7 December 2026) and every earlier day is unchanged (`bondle-core.js` skips prompts whose `from` is after the day). Topic practice (`?practice=phys|bio|earth|space|gensci`), challenge links (`/bondle/?ch=seed.kind.score.hard.seconds`), a full archive of past puzzles, and per-topic stats.
- **Short links** for reels: `/tk`, `/ptable`, `/balance`, `/titration`, `/mynmr`.

## New in version 40: a 3D virtual chemistry lab

Open **bondline.site/lab** (short link **/vlab**, or Tools → Virtual chemistry lab). It is a first-person 3D lab you can walk around freely: WASD + mouse on a laptop, a joystick and drag-to-look on phones.

- **Seven missions**, tracked in a lab notebook (Tab): put on PPE, a full acid–base titration, flame tests, test-tube reactions on organic unknowns, identifying unknowns from IR / mass / ¹H NMR spectra, a hazard-spotting inspection and two emergency drills.
- **Titration** done properly: rinse and fill the burette, remove the funnel, clear the jet bubble, pipette 25.00 cm³, read the meniscus, titrate drop by drop to the indicator colour change, repeat for concordant titres, then work out the concentration. pH is calculated exactly (strong or weak acid) and sloppy technique gives real errors.
- **Flame tests** with a working Bunsen (air hole, gas tap, igniter), six ions, cobalt glass and two unknowns.
- **Test-tube reactions**: bromine water, acidified dichromate, Tollens', Fehling's, 2,4-DNPH, NaHCO₃ and iodoform on four random unknowns, with a water bath for tests that need warming.
- **Spectroscopy bench**: run IR and mass spectra, print the NMR spectrum, click peaks to see what they mean.
- **Safety**: a score that drops for unsafe actions (no goggles, lighting a Bunsen with the air hole open, heating ethanol over a flame, leaving gas on…), an eye-splash drill at the eyewash station and a fire drill with the right (and wrong) extinguisher.
- The NMR lab is now reached through a door in the virtual lab.

## New in version 39: interactive lessons, a virtual NMR lab and a faster first visit

No Firebase changes. Service worker version is `bondline-v39-1`.

- **Faster landing page.** `index.html` now loads one small `loader.js` instead of 26 script tags. Returning users get the notebook scripts straight away; first-time visitors (most reel traffic) see the landing page first, and the 3.5 MB of app scripts load once the page is idle or when they open the app. **Add any new data file to the list in `loader.js`** (not to `index.html`).
- **Interactive lessons** at `/learn/`: scroll-driven lessons on spectroscopy, stereochemistry (a three.js chiral molecule you can try to superimpose on its mirror image, R/S, polarimetry, E/Z, diastereomers and meso), biochemistry (zwitterions, peptide bonds, folding, Michaelis–Menten, DNA) and SN1/SN2. Engine: `learn/learn.js` (each lesson's animations are in `learn/<slug>/scenes.js`); pages are generated from the lesson text by the tools scripts. Styles in `assets/learn.css`.
- **Virtual NMR spectrometer** at `/lab/nmr/` (`lab/nmr/lab.js`, three.js): pick a tube, lower it into the magnet, switch on, lock and shim (Z1/Z2 or Auto-shim), acquire ¹H or ¹³C with 1/8/64 scans, Fourier transform, click peaks for assignments and multiplet zooms. Mystery mode hides the names. 10 samples in `lab/nmr/data.js` (CDCl₃, 400 MHz, first-order splitting; H counts checked with RDKit). Deep link: `/lab/nmr/?s=ethanol`.
- **Molecule properties in the info panel:** for each molecule drawn, boiling point, melting point, density, water solubility, flash point, log P and H-bond donors/acceptors from PubChem (`mpFetch` in `app.js`), cached in `bondline.mprops` (300 structures).
- **Reaction guide:** 36 new reactions (266 in all) in `guide-data.js`, structures checked with RDKit, including a biochemistry set (triglycerides, hydrogenating fats, disulfide bridges, amino acid esters, ninhydrin, fermentation, transamination).
- **New guides:** `/guides/biochemistry/` and `/guides/amino-acids/` (all 20 with RDKit-drawn structures, codes, pKa/pI and Leitner-box flashcards saved in `bondline.aaflash`).
- **Course pages for search engines** at `/courses/` (A Level 9701, STPM 962, AP, IB, JEE, NEET, IChO): every unit's title, syllabus points and lesson list, with previews of the free units and deep links into the app (`/?course=cie&unit=pu-atom`). These are a snapshot: regenerate them when units change.
- **Short links for reels** in `_redirects` (`/ms`, `/nmr`, `/ir`, `/stereo`, `/bio`, `/aa`, `/sn`, `/newman`, `/whatif`, `/pro`, `/ig`), each adding UTM tags so the admin page shows which reel brought each visitor.
- **Tools menu** has Interactive lessons, Virtual NMR lab and Amino acid flashcards. **Sitemap** has all the new pages.
- **Fixed:** the update log listed versions out of order (v35 showed as “Latest”); it now sorts newest first.

## New in version 33

- **Full papers in exam format** (Pro): timed papers that copy each exam's structure, timing and marking, built from Bondline's own questions. Cambridge 9701 Papers 1 and 2, STPM 962/3 (Sections A, B and C), the full AP exam (Section I then Section II, each with its own clock), IB Papers 1A and 2 (SL and HL), the JEE Main chemistry section (20 MCQ + 5 integer answers, +4/−1 in both sections) and NEET chemistry (45 MCQ, +4/−1), plus an IChO-style problem set. Formats were checked against the official specifications in November 2026; the sources are listed in a comment at the top of the v32 section of `app.js`. Written sections are scaled to the real section marks (for example STPM Section B to 14 and Section C to 26). History is kept in `bondline.papers`.
- **Self-marking**: written answers are marked point by point. Mark schemes are split on their `[n]` and `(n point)` tokens; parts without tokens get a 0–n stepper. Works in full papers and on every unit's exam-style questions (`bondline.xpmarks`).
- **Predicted grade**: a weighted average of the last three papers for a course, turned into a rough grade for A Level, AP and IB, labelled as an estimate. STPM, JEE and NEET show the score only (no published boundaries or percentiles to map to).
- **Progress report** for parents and tutors: print or copy as text, last 7, 30 or 90 days.
- **Unit revision packs**: printable syllabus checklist, lessons, worked problem, exam questions and a 12-question quiz with an answer key.
- **Past paper finder** at `/past-papers/`: each exam's format and links to official sources only (no papers are hosted). Deep link `/?app&papers=<course>` opens the full papers window.
- **Bondle redrawn**: drawn icon set and hexagon tier badges instead of emoji, a ring timer, a round lineup on the intro. Extra time (60 s) is gone: everyone gets the same 30-second clock, also in the in-app Bondle. New Hard mode (one try per round, ★ on the share), answer time recorded per round as the tiebreak and in the share text, "Top N%" rank in the share when known, and a personal-best badge.
- JEE numerical-value tip corrected: NTA's 2026 rules give −1 for a wrong numerical answer.
## New in version 32: made for phones

No Firebase changes. Service worker version is `bondline-v32-1`.

- **Tab bar on phones** (screens 820px wide or less): Home, Notes, Practice, Tools and Account sit at the bottom of the screen (`wireV32` in `app.js`, styles at the end of `extras.css`). It replaces v31's floating account button, hides while the keyboard is open, and Tools/Account menus open upwards above it.
- **Dialogs as bottom sheets** on screens 560px wide or less (settings, predictor, glossary, trash and the rest; the command palette and study screens are unchanged).
- **Tables**: long table cells wrap on phones, and any table wider than the screen scrolls sideways instead of being cut off.
- **Touch**: small buttons get larger tap areas, and text boxes use at least 16px text so iPhone Safari no longer zooms in when you tap them.

## New in version 31: more questions, all of AP, exam-style questions, a 3D landing page and a calmer home

No Firebase changes. Deploy from GitHub as usual (the webhook change below needs the functions). Service worker version is `bondline-v31-1`.

- **About 550 new course questions** in `course-x1.js` to `course-x5.js` (loaded before `app.js`). Course units now have roughly 16–32 questions each. New questions are appended to each unit, so existing question ids and saved progress don’t change.
- **30% free.** The first 30% of every unit’s questions are free (`CO_FREE_SHARE` in `app.js`), in every unit, including Pro units, which now show a “Try N free questions” button. Units 1–3 keep their free lessons. Naming, spectra, stereochemistry and the drills stay fully free, as the pricing page promises. Daily practice for free users only uses free course questions.
- **All of AP Chemistry.** Seven new AP units (Unit 3 continued to Unit 9) with lessons, a 10-point free-response question, a 4-point one and 15–16 multiple-choice questions each.
- **Exam-style written questions** (`xp` in the data files), labelled in each exam’s own format: A Level Paper 2/4 structured, STPM Section B structured and Section C essay, IB Paper 2 and Paper 1B data-based, AP free response, JEE Main Section B numerical value, and IChO olympiad problems. Each part shows its marks and a mark scheme. Free users see the first one in units 1–3; the rest need Pro. NEET is all MCQs, so NEET gets statement-type MCQs instead.
- **Reactions in mock exams**: a new Progress area (`AREAS.rxn`) built from the reaction drill, used by mock exams, weak spots and daily practice.
- **Landing page: a scroll-driven 3D story** (`landing3d.js`, three.js loaded only when needed): a molecule assembles, SN2 plays in 3D, a C=O bond vibrates with its IR peak, and particles form the Bondline logo. Falls back to plain text with reduced motion or no WebGL. The landing numbers and FAQ now mention Pro honestly.
- **Home page**: softer background and a different calm accent colour for each card (streak, exam plan, Bondle, study time, tour); the cards sit two to a row on wide screens.
- **Account button on phones**: a floating button at the bottom right opens the account menu on every page.
- **Refunds minus the transaction fee.** The terms (version 2), pricing page and gift page now say refunds within 14 days are the amount paid minus the payment processing fee (full refunds for our mistakes, such as double charges). Because these refunds are partial, `stripe-webhook.mjs` now removes the pass when at least half of a payment is refunded (not only full refunds). To refund, use **Refund** in the Stripe dashboard and enter the amount minus the Stripe fee shown on the payment. For a monthly plan, also cancel the subscription.

## New in version 30: reaction drill, reaction map, achievements and study plans

No Firebase changes and no new settings. Upload the folder as usual. Service worker version is `bondline-v30-1`.

- **Reaction drill** (Practice → Drills → Reactions: reagents and products). Four kinds of question: name the reaction, choose the reagents, predict the product, or find the starting material. It uses every library reaction plus 10 common steps that aren't in the library yet (oxidation, hydrogenation, nitrile hydrolysis, SOCl₂ and so on): 51 in total. Substitution, elimination and addition are free; the other types need Pro.
- **Reaction map** (Tools → Reaction map, the button in the reaction library, or `?app&map=1`). Pick a functional group to see what makes it and what it turns into. Free.
- **Route finder (Pro)**: the map's second tab. Pick a starting group and a target to get every shortest route (up to four), with reagents for each step. `?app&map=route`.
- **Printable reaction packs (Pro)**: the map's third tab. A summary sheet, cut-out flashcards (eight a page, with the backs mirrored for long-edge double-sided printing), or both. `?app&map=print`.
- **Achievements**: 22 badges drawn as element tiles (account menu, Progress page, or `?app&ach=1`). They're saved with quiz progress, so they sync. The first time version 30 runs, badges already earned are recorded quietly, without a pop-up for each one. Free.
- **Exam study plan (Pro)**: account menu, Progress page, or `?app&plan=1`. The student sets an exam date, a course and a daily time. Bondline spreads the unfinished units over the days left, keeps the last week for mock exams and weak spots, and recalculates each day. Daily lessons, finished units and mock exams tick themselves off. A Home card shows the countdown.
- Reaction examples and groups are in `RX30` and `RX30X` in `app.js`. To add a reaction to the drill and map, add a row there.

## New in version 29: daily practice, more ways to pay, and Stripe

No Firebase rule changes. **Payments now use Stripe instead of Lemon Squeezy**: follow `STRIPE_INTEGRATION_TODO.md`. `netlify/functions/lemon-webhook.mjs` is gone; delete the old `LEMON_…` variables on Netlify.

- **Daily practice (the streak).** Home card, the Streak button on the rail, the account menu, or `bondline.site/?app&streak=1`. A lesson is six questions drawn from naming, spectra, stereochemistry and the courses: up to two that the student last got wrong, one not seen for a week, and the rest new. A wrong answer comes back once at the end of the lesson.
  - A lesson a day builds the streak. XP: 10 for a right answer, plus 2 for each answer in a run (up to +10), 5 for a retry, 15 for a perfect lesson. Levels are named Methane, Ethane, Propane and so on.
  - **Streak freezes** are used automatically for missed days. Everyone starts with one and earns one every seven days.
  - Sounds, vibration and confetti can be turned off with the speaker button; animations respect the device's reduced-motion setting.
  - "Add to my calendar" downloads a daily reminder. (The app can't send notifications while it is closed.)
  - The streak is stored with quiz progress, so it syncs between devices.
- **Streak perks in Pro** (`streak` in `pro-config.js`): the free plan has 3 lessons a day and holds 1 freeze; Pro has no lesson limit, and holds 3 freezes. Everyone can repair a lost streak (up to 3 missed days) once every 30 days, free.
- **Exam pass**: a third plan, US$9 for 60 days (`price.exam`, `examDays`).
- **Launch prices** (`sale` in `pro-config.js`): until 29 November 2026 every plan is half price (US$4 a month, US$19 semester, US$9 exam, US$3 a student) with the full price crossed out and the end date shown. After that the app, pricing page and checkout switch to US$8, US$38, US$18 and US$6 by themselves. Set the `_LATER` price IDs on Netlify first (see `STRIPE_INTEGRATION_TODO.md`).
- **Ask a parent**: in the Pro window, **Send a link** shares `bondline.site/gift/?for=<account>&n=<first name>`. The parent picks a semester pass or an exam pass and pays; Pro goes to the student's account. Parents can't buy the monthly plan, so nobody is left with a subscription they can't manage.
- **Checkout settings from Stripe Checkout Studio** are applied in `netlify/functions/stripe-checkout.mjs`: tax and promotion codes off, billing address collected when needed. See `STRIPE_INTEGRATION_TODO.md`.
- **Centre licences**: Classes → Bondline for teachers now has a seat picker with the total, **Buy a licence** (card) and **Pay by invoice** (email). A purchase sets that teacher's class pass: Pro for up to that many students in each of their classes. Buying again with more than 30 days left adds seats; otherwise it starts or extends a term. Because seats are counted per class, a centre with several classes pays for its biggest class, so set the price with that in mind, or have each teacher buy their own.
- The pricing page shows all three plans, the centre licence and the parent link. The terms, privacy and contact pages now name Stripe; please read those paragraphs before you go live.

## New in version 28: Bondle is a general science puzzle

No Firebase changes. Upload the folder as usual.

- **General science every day.** From Bondle #7 (14 November 2026) each day has six rounds, one each from physics, chemistry, biology, earth science, space and general science. The chemistry round comes from 39 everyday chemistry prompts (the list `GEN_CHEM` in `bondle-core.js`, or add `gen:1` to a prompt). The specialist organic prompts are still in Practice → **Chemistry only**. Bondle #1 to #6 are unchanged.
- **35 new prompts** in `bondle-science.js` (forces, volcanoes, astronauts, rockets, inventions, gemstones, body systems and more): 161 prompts and about 6,200 accepted answers in total. A prompt comes back after 12 days at the earliest. New prompts carry `n:1`; keep it on any prompt you add, so earlier days never change.
- **More answers accepted.** As well as spellings and typos, Bondle now accepts: the question's own words repeated ("the planet Mars", "kinetic energy", "digestive system"); part of a longer answer when it points to only one answer ("Fuji", "sulfuric", "Hubble"); initials ("ISS", "BEC"); words in another order; plurals inside a name; "&", "of" and "the"; number words and Roman numerals ("Saturn five", "iron 3"); "Mt" for "Mount"; and up to three typos in long names. A vague word ("acid") or a word that is a real answer to another question ("sodium" for sodium hydroxide, "ethene" for ethane) still doesn't count.
- **Wrong-answer list.** A prompt's `x:'a|b'` list blocks answers that must never count (for example "diesel" for a renewable fuel).
- The admin page → Bondle still shows answers people tried that weren't accepted. Add any good ones as `|alias` in the data files.

## New in version 27: teaching tools

Everything is in **Classes**.

- **My quizzes.** Teachers write their own questions (multiple choice, true or false, short answer, or a number with an allowed error and a unit), each with an optional structure drawn from a name or SMILES, $maths$, an explanation and a topic tag. They can mix in any of Bondline's 1,144 questions (naming, spectra, stereochemistry and every course unit, filtered by course), or **paste in** questions they already have (“A)” options, “*” or “Answer: B” for the right one, “Explanation:” and “Topic:” lines). Quizzes are saved in the new `quizzes` collection.
- **Set anything as class work.** New assignment types: one of my quizzes; a paper of Bondline's questions from chosen topics or course units (picked once, so every student gets the same questions); a drill (rounds of SN1/SN2/E1/E2, R/S or IR); a flashcard deck from the teacher's notes. Quizzes run in **Practice** (feedback after each question) or **Test** mode (marked when handed in), with an optional time limit, attempt limit, and a choice of when answers are shown.
- **Insights.** For each quiz: the share of students who got each question right on their first try, which options they chose, common wrong typed answers, time taken and how often students left the page. Across the class: the weakest topics, with one click to set a practice quiz on them. Results show attempts, time, late work and a ✓ for server-marked scores; click a student for every answer. Two CSV downloads: scores, and answers question by question.
- **Worksheets.** Print any quiz, or any assignment, with name/class/date boxes, optional working space and an answer key with explanations on a separate page. **Join slips** print the class code eight to a page.
- **Live quizzes.** The teacher's screen shows a 6-digit PIN; students join on their phones (`bondline.site/?live=PIN`), answer against the clock (500 to 1,000 points for a right answer, more for faster), and see a leaderboard after each question. The host can download the results. Games live in the new `live` collection and are deleted when the host closes them.
- **Co-teachers.** The class owner makes a teacher code (People tab). Another teacher types it in the Join box, or opens `bondline.site/?teach=CODE`. Co-teachers can set work, see every result and manage students; only the owner can delete the class.
- **Class notebooks.** Link a shared notebook to a class (Notebooks tab) and every student is added as a reader (or editor), including students who join later; co-teachers are added as editors. Shared notebooks now hold up to 320 people.
- **Class-only accounts.** Students without an email address, or under 13, can join a class or a live quiz with a first name and an initial. This uses Firebase **anonymous sign-in** (see step 2). The account lives on that device. The under-13 screen now offers this too.
- **Free Pro for teachers.** Teachers ask from Classes → Free Pro for teachers (`teachers` collection). The admin page has a new **Teachers** tab to approve a request (Pro for a year), decline it, give Pro to any user ID, and set **class passes**: a number of Pro seats per class for a teacher's students, for centres that pay. Students in those classes get Pro while they're enrolled.
- **Quizzes marked on the server.** For quizzes made only of a teacher's own questions, the teacher can tick **Mark on the server**. The answers are stored in `classes/{class}/keys/{assignment}`, which students can't read, and the new function `netlify/functions/grade-quiz.mjs` marks the answers and writes the result. Other results are still worked out in the student's browser, so treat those as practice records.
- Service worker version is `bondline-v27-1`.

### Uploading version 27 (four steps)

1. **Firestore rules (required).** Firebase console → Firestore Database → **Rules**, paste the new `firestore.rules`, press **Publish**. Without this, quizzes, live games, co-teachers and the teacher plan won't save. If Publish shows an error, nothing changes; send the message to Claude.
2. **Turn on anonymous sign-in** for class-only accounts: Firebase console → **Authentication → Sign-in method → Add new provider → Anonymous → Enable**. Until you do, students who try it see “Class-only accounts aren’t switched on for this site yet.” Everything else works.
3. **Upload the folder** to Netlify as usual.
4. **Optional: server marking.** The `grade-quiz` function runs only when the site is deployed from GitHub or the Netlify CLI (like the payments webhook), and uses the same three variables: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`. Until it's running, the “Mark on the server” box is greyed out with a note explaining why.

### Checking the rules in the Rules Playground
- `get` on `/classes/<a class id>` as a co-teacher (their uid in `teacherIds`) → **allowed**; as someone else → **denied**.
- `create` on `/classes/<id>/results/<assignment>_<uid>` for an assignment whose `opt.secure` is `true` → **denied** (only the server writes those).
- `get` on `/classes/<id>/keys/<assignment>` as a student → **denied**; as the teacher → **allowed**.
- `update` on `/teachers/<your uid>` setting `st` to `ok` as yourself → **denied**; as an admin → **allowed**.

### Things to know
- Class-only accounts store a first name and initial, never an email. A student who logs out or clears their browser can't get back in; the teacher can remove the old account and the student joins again. Under-13 use is the school's or teacher's responsibility (the join screen says so). This is a reasonable baseline, not legal advice; check COPPA or GDPR rules if you expect many young users.
- Insights use each student's **first** attempt. The results table shows the best.
- Live quizzes and server marking need the app version on each phone to match the host's; old versions are asked to reload.
- No Firestore indexes are needed: every new query uses a single field.

## New in version 26

- **Reaction guide:** the reaction library now opens on **All reactions (230)**, grouped by functional group (alkanes to sugars and amino acids). Each entry has the reagents, a drawn scheme, key points and, where one exists, a link to the full curly-arrow mechanism. The 41 mechanisms are under the **Mechanisms** tab. The data is in the new file `guide-data.js`; every structure and atom balance was checked with RDKit. `/?rx=<id>` opens an entry (ids start with `g-`).
- **Back button:** in the left menu, and at the top on phones. It returns to the previous section or note and closes an open dialog first. The browser or phone back gesture does the same. The Bondle page has a Back button too.
- **Fused and spiro rings** (naphthalene, steroids, indoles, epoxides on rings) now draw as regular rings everywhere structures are drawn from a name or SMILES.
- Service worker version is `bondline-v26-1`. No Firebase changes are needed.

## New in version 25

- **Study** (new item in the left menu, `?study=today|timer|tasks|schedule|exams|goals`): the planning and focus tools students use most, built into Bondline.
  - **Today:** focus minutes against your daily goal, your streak, this week's total, the next exam countdown, tasks due today, today's timetable, and a one-tap focus button.
  - **Focus timer:** Pomodoro (focus/short break/long break, all adjustable, optional auto-start), stopwatch and countdown. It keeps running across the app (a small timer pill appears in the corner) and through reloads, because it stores timestamps. It shows the time in the tab title, chimes, can send a notification when the tab is in the background, and can play rain, brown or white noise (generated in the browser, no audio files). Space starts and pauses it.
  - **Tasks:** due dates, priorities, subjects, subtasks, overdue/today/upcoming groups, and ▶ to start a focus session linked to a task. Focus time is added to each task. Course unit pages have an **Add to my study plan** link that creates a task with a subtask for each lesson, the exam-style question and the quiz.
  - **Timetable:** repeating weekly study blocks (a week grid on desktop, a day list on phones).
  - **Exam countdown**, plus **Goals and stats:** daily and weekly focus goals, current and best streak, a 16-week heatmap, time by subject, and custom counter goals.
  - The Home page gets a "Study today" card.
- Data is saved on the device (`bondline.study` in localStorage). When signed in, it syncs to the `_study` document in the user's existing notes collection (the same place as `_quiz`), so you need to **publish the updated `firestore.rules`** (it adds a rule for `_study`). Until you do, everything still works on the device; it just won't sync.
- Service worker version is `bondline-v25-1`.

## New in version 24

**Before you upload: Pro is now switched on.** `pro-config.js` has `enforce: true`, so units 4 onwards of every course, mock exams and the full weak-spot list need Pro. There are no checkout links in `pro-config.js` yet, so people see a **Notify me** waitlist button instead of a Buy button. Set the plans in `checkout` to `true` when you're ready to sell (see Turning on payments). To go back to "free while in preview", set `enforce: false`.

- **Four more courses:** AP Chemistry (6 units: CED Units 1–2 and the start of 3), IB Diploma Chemistry (18 units, SL and HL), JEE Main (20 units) and NEET UG (20 units). All seven courses now share one set of lessons (`PU_UNITS` plus the per-course maps in `PU_EXT` in `app.js`). A section or question tagged `only:'sjn'` appears only in the courses whose letters it lists: `a` Cambridge, `s` STPM, `p` AP, `i` IB, `j` JEE, `n` NEET (NEET reuses the JEE syllabus points).
- **New lessons and units:** photons and the photoelectric effect, Bohr model and quantum numbers, PES and Coulomb's law, electron affinity, formal charge and resonance, lattice energy and alloys, molecular orbital theory, sp³d/sp³d² and dipole moments, types of solid, reaction intermediates and hyperconjugation, conformations, the peroxide effect, alkynes, aromaticity, NCERT halogen, alcohol, ether, phenol, carbonyl, acid and amine chemistry, IHD. New units: *Purifying and analysing organic compounds*, *Biomolecules* and *Named reactions* (JEE and NEET). 110 new questions (302 in the shared lessons).
- **Drills** (new Practice tab, `?drill=mech`, `?drill=rs`, `?drill=ir`): SN1/SN2/E1/E2 decisions checked by the predictor; R/S on a random 3D model; tap-the-peak and match-the-spectrum IR. Best streaks are kept on the device.
- **7 new mechanisms** in the library (alcohol + HCl SN1, nitrile and amine formation, alcohol dehydration, phenol bromination, azo coupling, Cannizzaro), each with its own page under `/reactions/` (added to `sitemap.xml` and the reactions index).
- **Predictor:** Wurtz, Fittig, Wurtz–Fittig, Swarts, Finkelstein, AgCN/AgNO₂, Rosenmund, Stephen, Etard, Gattermann–Koch, Reimer–Tiemann, Kolbe, phenol + Zn, Cannizzaro, 2,4-DNP, semicarbazide, Fehling's, Lucas, Al₂O₃ and Cu dehydration/dehydrogenation, distil vs reflux oxidation, iodoform on alcohols, HVZ, decarboxylation, Kolbe electrolysis, Hofmann bromamide, carbylamine, Hinsberg, HNO₂ on aliphatic amines, bromine water on phenol/aniline.
- **Age check:** before signing in or creating an account, Bondline asks for month and year of birth (not stored). Under 13: no account, usage statistics off on that device, and the feedback form hides the email field. The privacy policy and terms say so. This is a reasonable baseline, not legal advice: if you expect many users in the US (COPPA) or EU (GDPR sets 13–16 by country), check with a lawyer.
- Nothing to change in Firebase. Service worker version is `bondline-v24-1`.

## New in version 23

- **Two new courses** in the Courses tab, next to IChO: **Cambridge International A Level Chemistry (9701)**, 22 units, and **STPM Chemistry (962)**, 21 units. The tab opens on an "All courses" page; switch courses with the IChO / A Level / STPM buttons at the top of the course list.
- **Shared lessons.** Both courses use the same 22 units (`PU_UNITS` in `app.js`): six on atomic structure, orbitals, ionisation energy, bonding, shapes and intermolecular forces, then all of the organic chemistry. A lesson or question tagged `only:'a'` shows in 9701 only, `only:'s'` in STPM only. Spectroscopy and chromatography are A Level only (STPM has none). Each unit shows its own syllabus points and references for each course. Physical and inorganic chemistry are left for a later version.
- **192 new questions**, each with an explanation, plus an exam-style question with worked answers in every unit. They appear in Progress as "A Level / STPM" and in mock exams. Units 1–3 of each course are free; the rest are Pro (free for everyone while Pro is in preview).
- **Links.** `bondline.site/?course=cie` and `?course=stpm` open a course; add `&unit=pu-oh` (for example) to open one unit. `?course=icho` and the old IChO links still work.
- Nothing to change in Firebase for this version. Upload the files as usual (the service worker version is now `bondline-v23-1`).

## New in version 22

- **Bondle**, the daily chemistry and science puzzle, on its own page at **bondline.site/bondle** (the Bondle button and Home card in the app open it). Each day has six rounds: four chemistry, two from physics, biology, earth science or space. Rarer answers score more: 💧 Tap Water 10, 🧪 Lab Grade 25, ⚗️ Analytical 50, 💎 Rare Earth 75, ⚛️ One in a Mole 100. 30 seconds (60 with Extra time) and two tries per round. Total = "bond strength" in kJ/mol, with streaks, sharing, "you beat X% of today's players" and every answer revealed afterwards. The page also has past puzzles (the last 7 days, not counted for streaks), practice rounds (Chemistry, Science or Mixed), stats, a how-to-play box, a "suggest an answer" form and an FAQ for search engines. No sign-up needed.
- **No daily uploads.** `bondle-data.js` (90 chemistry prompts) and `bondle-science.js` (35 science prompts), about 4,800 accepted answers, are picked from automatically by `bondle-core.js`: no prompt repeats within two weeks. Typos are forgiven only when what was typed isn't itself another real answer (so "ethene" never counts as "ethane"). To set a day by hand, use the admin page → Bondle.
- **Admin dashboard** at `bondline.site/admin`: visitors, page views, where people came from (including Instagram/TikTok links), countries, devices, the most used features, each signed-in user's activity, a live activity feed, feedback inbox, Bondle results (including answers people tried that weren't accepted), the announcement bar and the Pro waitlist.
- **Send feedback** from the account menu, Settings → Help, the bottom of Home, or after a Bondle.
- **"How did you find Bondline?"** An optional one-tap card shown once, from someone's second visit. Answers appear on the admin page.
- **Announcement bar** at the top of the app, set from the admin page without uploading.
- **Usage statistics** in Bondline's own Firestore (no cookies, no third parties). People can turn it off in Settings → Privacy. The privacy policy explains it.

### Uploading version 22 (three steps, about 10 minutes)

1. **Firestore rules.** Firebase console → Firestore Database → **Rules**, paste the new `firestore.rules`, press **Publish**. Without this, nothing is recorded and the admin page shows "Missing or insufficient permissions".
2. **Create the admin login.**
   - Firebase console → **Authentication → Users → Add user**. Email: `bondlinenotes@gmail.com` (or another address you own). Choose the password. If your password policy requires a number, the password must contain one.
   - Copy the new user's **User UID** from the list.
   - **Firestore Database → Start collection** → ID `admins` → Document ID: paste the UID → add a field `role` (string) = `owner` → Save.
   - Open `bondline.site/admin`, type `admin` as the username and your password. ("admin" maps to the email set at the top of `admin/admin.js`; change it there if you used a different email. You can also type the full email, or use Google sign-in if the admin account is a Google account.) If you sign in with an account that isn't listed, the page shows its UID so you can add it.
3. **Upload the folder** to Netlify as usual.

Opening the admin page marks that browser as yours, so your own visits aren't counted.

### Tracking your reels
Add a source to links in your bio or stories: `bondline.site/?utm_source=instagram&utm_campaign=nmr-reel` (or `bondline.site/bondle?utm_source=tiktok`). Overview → Campaigns and "Where visits come from" show them, and each user's row shows the link they first came from.

### Free-tier limits
Firestore's free plan allows 50,000 reads and 20,000 writes a day. Each page view is one write; each app session a few more. The admin Overview reads every page view in the chosen range, so with heavy traffic, prefer "Today" or "Last 7 days".

## New in version 21

- **Courses tab** (Practice → Courses), starting with **IChO: organic and biological chemistry**: 15 units following the International Chemistry Olympiad syllabus (2020 revision). Units 1–9 are the core topics (structure and bonding, isomerism, reactivity, substitution and elimination, alkenes and alkynes, aromatic chemistry, carbonyl chemistry, polymers and surfactants, biomolecules); units 10–15 are the advanced topics (heterocycles and SNAr, stereoselectivity and conformational analysis, spectroscopy, proteins and enzymes, carbohydrates and nucleic acids, advanced polymers and supramolecular chemistry).
- **Every unit has:** the IChO syllabus points as a checklist, lessons with structures and tables, links into the mechanisms, Stereo lessons, spectra lessons and 3D models, an olympiad-style problem with answers to reveal part by part, and a quiz. 144 questions in all; they count towards Progress and can be chosen as a section in mock exams.
- **Free and Pro:** units 1–3 are free for everyone. Units 4–15 are part of Pro: while `enforce` is `false` in `pro-config.js` everyone gets them; when you set it to `true`, people without Pro see the unit's syllabus points and a button to Pro.
- **Deep links:** `bondline.site/?course=icho` opens the course, and `?course=icho&unit=u7` opens a unit (u1–u15).

### Uploading version 21
Upload the folder as usual. No Firebase changes.

## New in version 20

- **16 new guides** at /guides/ (25 in all): how to study organic chemistry, functional groups, drawing structures, resonance, naming compounds, esters and amides, types of reactions, organic vs inorganic, chiral centres, enantiomers vs diastereomers, meso compounds, Fischer projections, Newman projections, chair conformations, ¹³C NMR and mass spectrometry. Each has a "Quick answers" section and structured data for Google, and links to related guides and practice.
- **Search metadata:** guides are grouped by topic on /guides/, the sitemap has real "last changed" dates, titles and descriptions fit what Google shows, and the footer links to popular guides from every page.
- **Smaller updates for users:** fonts, icons and the sign-in and 3D libraries are kept between versions. The maths, PDF and PowerPoint libraries download the first time they're used, instead of on every update.
- **Browser caching** for fonts, icons, libraries and the guides' stylesheet (in `_headers`).
- **Payments webhook:** ignores subscription events that arrive out of order, so a late, older event can't overwrite a newer status.
- Fixed: tables on guide pages no longer make the page scroll sideways on phones.

### Uploading version 20
Upload the folder as usual. No Firebase changes. If payments are set up, deploy through GitHub or the Netlify CLI so the updated webhook goes live.

### After uploading
In Google Search Console, open **Sitemaps** and resubmit `sitemap.xml`, then use **URL inspection → Request indexing** on /guides/ and two or three of the new guides.

## New in version 19

- **Stereochemistry** (Practice → Stereo): nine lessons covering chirality, R and S, E and Z, meso compounds and isomer relationships, Fischer projections, conformations, optical activity and stereochemistry in reactions.
- **Interactive models:** a 3D R/S step-through (rank the groups, turn the lowest priority to the back, trace 1 → 2 → 3), a mirror-image demo that tries to superimpose a molecule on its mirror image, a 3D meso compound with its mirror plane, a cyclohexane chair with an animated ring flip, a Newman projection of butane with its energy curve, an E/Z builder and an interactive Fischer projection. The 3D models use the same viewer as the orbitals pages.
- **211 stereochemistry questions,** which count towards Progress and appear in mock exams. Every R/S, E/Z, chirality and relationship answer was checked with two independent engines: Bondline's own CIP code and RDKit.
- **More content:** 44 naming questions (137 in all), 14 synthesis problems (27 in all) and 31 glossary terms.
- **Fix:** clicking an answer in Spectra or Progress no longer also answers an unfinished naming quiz in the background.

Upload as usual. No Firebase or Netlify changes are needed.

## New in version 18

- **Progress tab** (Practice → Progress): accuracy, a 14-day activity chart, and every naming and spectra topic ranked weakest first, with one-click retries.
- **Mock exams:** timed papers of mixed naming and spectra questions (10, 20 or 40 questions). You can skip and flag questions; it marks the paper at the end, with a topic breakdown and every answer explained. **Fix my weak spots** builds a session from questions you got wrong.
- **Bondline Pro:** mock exams, the full weak-spot ranking and weak-spot practice are Pro features. **The paywall is off**, so everything is free while Pro is in preview, and existing features are never locked.
- **New public pages:** `/pricing/`, `/about/`, `/contact/` and `/terms/` (terms of service and refund policy), plus a shared footer on every public page. The privacy policy has a new section on payments.

### Uploading version 18

1. Upload the folder to Netlify as usual. The app, the new pages and the waitlist all work straight away.
2. In Firebase → Firestore Database → **Rules**, paste the new `firestore.rules` and press **Publish**. It adds two collections: `entitlements` (Pro status, which only the server can write) and `waitlist`.

Until you set up payments (below), the Pro window shows **Notify me** buttons. Signed-in people who press one are saved in Firestore under `waitlist`, so you can see how many people want Pro before you charge anything.

### Turning on payments (when you're ready)

Payments use **Stripe** hosted Checkout. Every step (products, environment variables, the webhook, testing and going live) is in **[STRIPE_INTEGRATION_TODO.md](STRIPE_INTEGRATION_TODO.md)**.

To give someone Pro for free (a tester, a lecturer), add a document in Firestore at `entitlements/<their user ID>` with a number field `grantUntil` set to a date in milliseconds (for example `1830297600000` is 1 January 2028).

## New in version 17

- **Guided tour.** A walk-through that highlights the real buttons one at a time and waits for you to click them (or press *Do it for me*). It covers Home, a note, adding blocks, Present, Practice, Tools, Classes and the account menu, and works on phones. New visitors start it from the welcome screen or the *Next up* card on Home; anyone can replay it from the account menu or the command palette.
- **Simpler sidebar.** The icon bar now has four sections: **Home, Notes, Practice, Classes**. **Practice** holds Flashcards, Naming, Spectra, Synthesis and Orbitals as tabs along the top of the page (Bondline remembers the last tab). **Tools** opens a menu with the reaction predictor, reaction library, mechanism practice, glossary and quick reference. Trash, the guide, Settings and signing in are in one **account menu** at the bottom.
- **New Home page.** A greeting, one search box for notes (including the text inside them), reactions, lessons and tools, a **Next up** card that suggests one thing to study with progress bars for naming, spectra and synthesis, and your recent notes.
- **What's new.** An update log in the account menu. After an update, a red dot on the account button and a short message point to it.
- No Firebase or Search Console changes are needed for this version. Just upload the folder.

## New in version 16

- **Lecture mode.** Press the screen icon at the top of a note (or **Export → Present**) to show it full screen as slides. Each heading starts a slide. Curly arrows appear one at a time as you click, so you can talk through a mechanism. Keys: → / Space / clicker next, ← back, **B** black screen, **W** white screen, **L** laser pointer, **D** draw on the slide, **C** clear, **T** light/dark, **F** full screen, **Esc** exit. **Build** reveals points one at a time.
- **PowerPoint export.** **Export → PowerPoint slides (.pptx)** makes a deck from the note: headings become slide titles, text keeps bold, italics, subscripts and lists, drawings and images become pictures, and flashcards become a table. The note text goes in the speaker notes.
- **Synthesis problems** (new **Synthesis** icon on the left). 13 multi-step problems at three levels. Pick the reagents for each step; wrong choices explain what they'd make instead. **Add this route to a note** draws the whole route.
- **Classes** (new **Classes** icon). A lecturer makes a class and shares its code or invite link (`bondline.site/?class=CODE`). They set naming quizzes, spectra practice, mechanism practice or synthesis problems, and see each student's best score, with a class average and a CSV download. Students see the work set and their own scores only.
- **Study tips** on Home, after quizzes, after mechanism practice and in Synthesis and Classes.
- **Guides and reaction pages for search engines.** 9 guides at `/guides/` (SN1 vs SN2, naming alkenes, E/Z, R/S, NMR splitting, IR table, curly arrows, Markovnikov's rule, reagents cheat sheet) and a page for each of the 34 library reactions at `/reactions/`, with the mechanism drawn. The landing page links to them and `sitemap.xml` lists all 47 pages.
- **Links into the app:** `/?rx=sn2` opens a reaction, `/?practise=sn2` starts practising it, `/?synth` opens Synthesis, `/?class=CODE` opens Classes with the code filled in.

### Updating to version 16: one extra step in Firebase

Classes need **new Firestore security rules**. Without them, everything else works but classes can't be created or joined.

1. Upload the `bondline-app` folder to Netlify as usual.
2. Firebase console → **Firestore Database** → **Rules**. Replace everything with the contents of `firestore.rules` from this folder and press **Publish**. (If Publish shows an error, nothing changes; send the message to Claude.)
3. Check the rules in the **Rules Playground** (with **Authenticated** on):
   - `create` on `/classes/test1` with data `{"name":"Test","owner":"<your uid>","ownerName":"Me","code":"ABCD2345","memberIds":[],"at":1}` → **allowed** when the playground uid matches `owner`, **denied** otherwise.
   - `get` on `/classCodes/ABCD2345` → **allowed**; `list` on `/classCodes` → **denied**.

Things to know about classes:
- Scores are worked out in the student's browser, so a determined student could fake one. Treat them as practice records, not exam marks.
- Students' names and emails are stored in `classes/{class}/members/{student}`, readable only by the lecturer and that student.

### Google Search Console after this update

In Search Console → **Sitemaps**, submit `sitemap.xml` again so Google picks up the 45 new pages. Then use **URL inspection** → **Request indexing** for `https://bondline.site/guides/` and `https://bondline.site/reactions/`. Google will find the rest from those.

## New in version 15

- **Landing page.** First-time visitors (and search engines) now see an animated page about Bondline before the notebook opens: a self-drawing molecule, an S<sub>N</sub>2 mechanism that plays as you scroll, sideways-scrolling feature cards, and a FAQ. Returning users, the installed app, share links and invite links skip it and go straight to the notebook. To see it again, open `bondline.site/?about`, or use the **About** link at the bottom of ⚙ Settings.
- **Small animations around the app.** Pages fade in when you switch sections, dialogs and menus pop in, toasts slide up, and buttons respond when pressed. All animations switch off if the device is set to reduce motion.
- **Privacy policy** at `/privacy/`, linked from the landing page and ⚙ Settings.
- **Search engine set-up.** New page title and description, a social-media preview image (`og-image.png`), structured data, `robots.txt` and `sitemap.xml`.
- Fixed: opening a page other than the app (such as the privacy policy) no longer replaces the app's offline copy.

### Before you upload version 15

1. Upload the `bondline-app` folder to Netlify as usual. No Firebase changes are needed.

### Google Search Console (one-time, about 10 minutes)

1. Go to [search.google.com/search-console](https://search.google.com/search-console), choose **Add property → Domain**, and type `bondline.site`.
2. Google shows a **TXT record**. In Netlify, open **Domains → bondline.site → DNS settings → Add new record**, choose type **TXT**, leave the name blank (or `@`), paste the value, and save. Back in Search Console, press **Verify**. It can take a few minutes to an hour.
3. In Search Console, open **Sitemaps** and submit `sitemap.xml`.
4. Open **URL inspection**, enter `https://bondline.site/`, and press **Request indexing**. Do the same for `https://bondline.site/privacy/`.
5. Optional: in [Bing Webmaster Tools](https://www.bing.com/webmasters), choose **Import from Google Search Console**. This covers Bing, DuckDuckGo and Copilot too.

Check back after a week or two: **Pages** shows whether Google indexed the site, and **Performance** shows the searches people found it with.

### The old bondline.netlify.app address

The landing page tells search engines that `bondline.site` is the main address. `_redirects` contains a line that would send every visit to `bondline.netlify.app` on to `bondline.site`, but it is switched off: notes saved **without an account** on the old address live in that address's browser storage and would not appear on the new one. Once anyone still using the old address has signed in (or moved over), remove the `#` from that line.

## New in version 14

- **Spectra**: lessons on IR, ¹H NMR, ¹³C NMR and mass spectrometry, with drawn example spectra, and a practice mode with hundreds of questions built from about 40 compounds. Progress syncs with your account.
- **Orbitals**: diatomic MO diagrams with bond order and magnetism, Hückel π molecular orbitals for conjugated chains and aromatic rings, and 3D atomic, hybrid and molecular orbitals you can rotate.

## New in version 13

- A slim bar of icons down the left edge switches between Home, Notes, Cards and Naming, and opens the reaction predictor, glossary, trash, guide and settings. Hiding the sidebar (Ctrl+\) keeps this bar.
- Folders, Shared and Tags are now sections you can fold away. Bondline remembers which ones you keep open.
- Fixed: the sync status no longer overlaps the last note on short screens, tags wrap instead of being cut off, and the Home card no longer runs past the edge.
- Calmer look: one accent colour, quieter tags, simpler note list, and a Home page with a smaller greeting and a Study today strip.

## New in version 12

**Glossary**
- Over 300 built-in terms: solvents (DMSO, THF, DMF…), reagents (LiAlH₄, PCC, mCPBA, LDA…), abbreviations (Et, Ts, Boc…), concepts (nucleophile, enolate, Zaitsev's rule…) and named reactions (SN2, aldol, Diels–Alder…).
- Terms in your notes are highlighted. Hover over one (or tap it on a phone or tablet) to see a definition card, with a structure for solvents and reagents.
- Open the glossary from Home, the command palette (Ctrl K) or ⚙ Settings. Search it, filter by type, and **add your own terms**; they highlight in your notes too and sync with your account.
- ⚙ Settings → Glossary: highlight every mention, only the first in each note, or turn highlighting off.

**Reaction predictor**
- Open it from Home, the command palette, or **Predict reaction** at the bottom of a note. Type a starting material (name or SMILES, or pick a molecule from the selected drawing) and the reagents, e.g. `NaOEt, EtOH, heat` or `1. BH3·THF 2. H2O2, NaOH`.
- For alkyl halides it weighs **SN1, SN2, E1 and E2** (substrate, nucleophile/base, solvent, heat), shows which wins and why, and draws the major and minor products, including Zaitsev vs Hofmann alkenes.
- It also predicts additions to alkenes and alkynes (Markovnikov, anti-Markovnikov, syn/anti), carbocation rearrangements, oxidations and reductions, Grignard, Wittig, acetal, imine, enamine, aldol and Claisen reactions, acid derivative reactions, alcohol reactions, epoxide opening, aromatic substitution with directing effects, Sandmeyer reactions and more.
- **Add to note** inserts the reaction as an editable drawing; **Mechanism** opens the matching entry in the reaction library.

**Shared notebooks** (installed app, signed in)
- Press **+** next to **Shared** in the sidebar to make a notebook, then invite people **by email** (they see the invitation in their sidebar after signing in with that email) or with an **invite link**.
- Each person **can edit** or **can only view** (viewers can still comment). Only the owner can invite, remove people or delete the notebook.
- Changes appear live. Two people can edit different paragraphs or drawings of the same note at once; if both edit the same block, the last save wins.
- See who else is looking at a note; move notes in and out; viewers can **Copy to my notes**. Deleting a shared note keeps a copy in your Trash.
- Bondline doesn't send emails. Email invitations need a verified email address: Google accounts are verified automatically; email-and-password users can send themselves a verification email from the notebook's People window.

## New in version 11 (a calmer, roomier look)

- **Collapsible sidebar:** press the panel button next to the Bondline name (or `Ctrl` + `\`, `Cmd` + `\` on a Mac) to hide the sidebar and give your notes the whole screen. A small button at the top left brings it back. Bondline remembers your choice. On phones the sidebar stays a slide-out menu.
- **Clickable logo:** click the Bondline logo or name, at the top of the sidebar, to go straight to Home.
- **New Home page:** more white space and fewer things at once. A short greeting, four quick actions, one large "Continue" card, three recent notes, a Study section (flashcards and naming progress), your topics, and quieter links to the reaction library, mechanism practice and quick reference at the bottom. A brand-new account sees a "Start your first note" card and example notes instead.
- **New welcome screen:** first-time visitors see a single calm screen with two buttons (start a note, or open an example), a light/dark switch, and links to a 1-minute tour or to skip. People who have already used Bondline will not see it again. To preview it, open the app with `?welcome=1` on the end of the address, or press `Ctrl` + `K` and choose **Welcome page**.
- **Tidier sidebar:** more spacing, a shorter search box label, and no scrollbar on the topic chips.

## New in version 10

**Syncing**
- **Live sync:** a note you change on one device updates on your other open devices within a second or two, without reloading.
- **No lost edits:** if the same note was changed on two devices before they could sync (for example, one was offline), Bondline keeps the other device's version as the note and saves yours as a copy called "… (edited on this device)". A message tells you when this happens.
- **Clearer status** at the bottom of the sidebar: *Synced*, *Saving…*, *Offline · will sync later*, or *Saved* when you're not signed in. Hover over it for details.

**Chemistry**
- **Structure checks:** atoms that can't exist as drawn (a carbon with five bonds, Cl with two bonds, C²⁺, a triple bond in a small ring, atoms drawn on top of each other) get a dashed circle, and a "⚠ 1 problem" badge appears on the drawing. Click the badge for details. Turn checks off in ⚙ Settings → Drawing.
- **Resonance structures:** select a molecule or ion, then **More → Resonance structures**. Bondline draws every contributor, with the curly arrows linking them and the major contributors marked.
- **Reaction builder:** **Add reaction** at the bottom of a note. Type reactants and products as names, formulas or SMILES, choose the arrow, add reagents and conditions. Bondline checks that the atoms balance and can balance it for you, then adds it as an editable drawing.
- **Formula calculator:** **More → Formula calculator** (also a tab in Quick reference). Molar mass, % by mass, exact mass and degrees of unsaturation for formulas like CuSO₄·5H₂O or (NH₄)₂SO₄; mass ↔ moles; empirical and molecular formulae from % composition.
- **12 more reactions** in the library (34 in total): imine formation, acetals, Fischer esterification, Claisen condensation, Michael addition, bromination of benzene, Friedel–Crafts alkylation, epoxidation, acid-catalysed epoxide opening, LiAlH₄ reduction, aldol condensation and acyl chloride hydrolysis. Every step is checked with RDKit.

**PDFs**
- **Export PDF** now offers **Print or save as PDF**, which makes a PDF with real, selectable and searchable text and sharp vector drawings (choose "Save as PDF" as the printer), or **Download PDF (image)**, the old exact-look version.

**Tidier**
- The rarer chemistry tools sit in one **More ▾** menu in the drawing toolbar, the sidebar status is shorter, and zoom controls fade until you point at them.

## New in version 8 and 9

**Chemistry tools**
- **Predict spectra:** turn on CₓHᵧ for a drawing and press *Predict spectra* under a molecule: ¹H NMR signals (shift range, number of H, splitting), ¹³C NMR signals, main IR peaks and the molecular-ion pattern, including Cl/Br isotope peaks.
- **Reaction library (📖):** 22 core reactions with conditions and every mechanism step drawn with curly arrows. Add one to a note, then press 3D to watch it.
- **Mechanism practice (↷):** draw the curly arrows for each step and press Check. Bondline says which arrows are right, missing or extra.
- **Quick reference (▦):** periodic table, pKa table, functional groups and IR/NMR tables.

**Safety and convenience**
- **Trash:** deleted notes stay for 30 days (sidebar → Trash), with Undo straight after deleting.
- **History:** earlier versions of each note, saved on the device; preview and restore.
- **Images:** Add image, paste or drag pictures into a note. They're compressed and sync with the note.
- **Share:** read-only links to a note (signed-in users).
- **Command palette:** Ctrl+K (⌘K on a Mac) to jump to anything.

## New in version 7

- **Folders:** press **+** next to Folders in the sidebar. Folders can have subfolders. Drag a note onto a folder, or pick one from **▤** at the top of the note. Use **⋯** on a folder to rename or delete it.
- **Tags:** a note can now have several tags. Type in the Tags box and press Enter. Click a tag in the sidebar to filter.
- **Pin and sort:** ★ Pin keeps a note at the top; sort by Recent or A–Z. Search now also looks inside tags, flashcards and comments.
- **Flashcards:** a new **Cards** section, Flashcards blocks in notes, and **+ Card** to turn selected text into a card. Sides can hold text, $maths$ or a structure drawn from a name. Study sessions use spaced repetition (Again / Hard / Good / Easy).
- **Comments:** select text and press 💬 Comment (Ctrl+Alt+C), or 💬 on any block. Reply, resolve and delete in the Comments panel.

## New in version 6

- **Home page:** opens when you start Bondline. Pick up your last note, see recent notes, topics and naming progress, or start a note, whiteboard, quiz or the guide.
- **Guide:** a searchable how-to with every keyboard shortcut. Open it from Home, the sidebar ("Guide and shortcuts") or the ? card.
- **Document formatting:** click in text and the toolbar switches to text tools: headings, quotes, code, lists, alignment, text colour, highlighter and callout boxes (Key idea, Definition, Example, Watch out, Tip). Typing shortcuts work too: `#` heading, `-` list, `1.` numbered list, `>` quote, `---` divider.
- **Fonts:** Serif, Sans, Rounded, Handwriting, Classic and Typewriter.
- **Equations:** type LaTeX between `$…$` (or `$$…$$` for its own line), or press ∑x² / Ctrl+M for a live preview. `\ce{…}` writes chemical equations, e.g. `\ce{N2 + 3H2 <=> 2NH3}`. Works offline in the installed app.
- **Whiteboard and sketches:** add a Sketch to any note or start a New whiteboard. Pen (pressure-sensitive with a stylus), highlighter, shapes, arrows, eraser, full screen, and "Pen only" so fingers scroll on tablets.

## New in version 5

- **Appearance menu** at the bottom of the sidebar:
  - **Mode:** Light, Dark or Auto (follows your device).
  - **Colour scheme:** Copper Sulfate (blue and teal), Malachite (green and indigo), Potassium Flame (violet and amber) or Sodium Lamp (amber and blue). Each scheme has a main colour, a second colour (topic tags, R/S labels, quiz progress) and its own curly-arrow colour.
  - Your choice is remembered on each device.
- **Phones and tablets:** bigger buttons for fingers, easier tapping on atoms and bonds, and zoom controls (− 100% +) on the selected drawing. When zoomed in, tap ✋ to scroll around the drawing, and tap it again to keep drawing.
- **Accessibility:** screen readers announce what each drawing contains, and Windows high-contrast mode is supported.
- **Security:**
  - The new `_headers` file tells browsers to run only Bondline's own code and Google sign-in, and to refuse to load Bondline inside other websites.
  - New database rules check the shape and size of everything saved.
  - New passwords must be at least 8 characters.

## What's in this folder

| File | What it is |
|---|---|
| `index.html`, `app.js`, `boot.js` | The app itself |
| `landing.js` | Animations for the landing page |
| `guides/`, `reactions/`, `assets/site.css` | Public guide and reaction pages for search engines |
| `privacy/` | The privacy policy page |
| `robots.txt`, `sitemap.xml`, `og-image.png` | Help search engines and social media show Bondline |
| `_headers`, `_redirects` | Security settings and redirects that Netlify applies automatically |
| `firebase-config.js` | Your Firebase settings (already filled in) |
| `firestore.rules` | Database security rules to paste into Firebase |
| `manifest.webmanifest`, `sw.js` | Make the app installable and work offline |
| `icons/`, `fonts/`, `vendor/` | Icons, fonts, the PDF and PowerPoint tools, the 3D engine and the Firebase library |

## Updating from version 7 (do the steps in this order)

1. **Update the database rules first.** Firebase console → **Databases & Storage → Firestore → Rules**. Replace everything with the contents of `firestore.rules` from this folder and click **Publish**. Version 8 saves trash and share information and adds the rules for share links; with the old rules, deleting notes and sharing would fail.
2. **Upload the app.** Drag the whole `bondline-app` folder onto your Netlify site's **Deploys** page.
3. **Reload on every device.** Open the app online, close it fully and reopen it.

## Updating from version 6

1. **Update the database rules first.** Firebase console → **Databases & Storage → Firestore → Rules**. Replace everything with the contents of `firestore.rules` from this folder and click **Publish**. Version 7 saves folders, tags, pins and comments, and the old rules would block those saves.
2. **Upload the app.** Drag the whole `bondline-app` folder onto your Netlify site's **Deploys** page.
3. **Reload on every device.** Open the app online, close it fully and reopen it, so no device keeps editing with the old version.

## Updating from version 4

1. **Update the database rules (do this first).** In the Firebase console open **Databases & Storage → Firestore → Rules**. Replace everything with the contents of `firestore.rules` from this folder and click **Publish**.
2. **Upload the app.** On app.netlify.com open your Bondline site → **Deploys**, and drag the whole `bondline-app` folder onto the drop box.
3. **Reload.** Open the app online, close it fully and reopen it.

To check it worked, open the app, make a small change to a note, and look for the green "Saved to your account" status at the bottom of the sidebar.

## Recommended Firebase security settings (5 minutes)

All of these are in the Firebase console for your project.

1. **Password rules.** Authentication → **Settings** → **Password policy**. Turn on enforcement, set the minimum length to 8 and tick "Require numeric character".
2. **Email enumeration protection.** Authentication → **Settings** → **User actions**. Make sure **Email enumeration protection** is ticked, so nobody can use the sign-in box to find out which emails have accounts.
3. **Authorised domains.** Authentication → **Settings** → **Authorized domains**. Keep only `localhost`, `bondline-1b932.firebaseapp.com`, `bondline-1b932.web.app` and `bondline.netlify.app`. Delete anything else.
4. **Restrict the API key to your site.** Open **console.cloud.google.com**, choose the bondline-1b932 project, then **APIs & Services → Credentials**. Click the key named "Browser key (auto created by Firebase)".
   - Under **Application restrictions** choose **Websites** and add `https://bondline.netlify.app/*` and `https://bondline-1b932.firebaseapp.com/*`.
   - Click **Save**.

   The key is still public, as all Firebase web keys are, but other websites can no longer use it.
5. **Budget alert (optional).** In Google Cloud → **Billing → Budgets & alerts**, set a small budget such as $1 so you get an email if usage ever rises unexpectedly. The free Spark plan can't charge you, so this only matters if you ever upgrade.

## How accounts behave

- **First sign-in on a device:** notes and quiz progress already on that device are copied into the account.
- **Several devices:** sign in with the same account on each. Changes made elsewhere appear when you reopen the app or switch back to it.
- **Offline:** keep working. Changes upload when the connection returns.
- **Log out:** removes that account's notes from the device. If some changes haven't uploaded yet, Bondline asks you to reconnect first.
- **Forgot password:** use the link in the sign-in window to get a reset email.
- **iPhone or iPad home-screen app:** Google sign-in may open in a separate window. Email and password sign-in always works there.

## Updating the app later

If you change any files, edit the version near the top of `sw.js` (for example `bondline-v16` to `bondline-v17`) before uploading. Installed copies then pick up the update the next time they're opened.

## v43 (December 2026): UI and Christmas
- Home leads with a **Continue learning** card (current unit, mastery bar, Resume) and a **Retry missed questions** button. One primary action; the rest stays secondary.
- Lessons show a reading-progress bar and reading time.
- **Holly & Berry** colour scheme (`data-scheme="xmas"`, CSS in `extras.css`).
- `season.js`: festive touches (`html[data-season="xmas"]`), on automatically 1 Dec to 6 Jan, with Auto/On/Off in Appearance (`bondline.season`). Snow only in elements marked `data-snow` (landing hero, Bondle header) and the Home greeting. Never in lessons or quizzes. Respects reduced motion; pauses off-screen and in background tabs.

## v44 (December 2026): gift codes, cheat sheets, Bondline Supporter
- **Gift codes** (`/gifts/`, `assets/gifts.js`): `POST /api/checkout {plan: semester|exam, from: 'giftcode', to, frm}` needs no account. After paying, Stripe returns to `/gifts/?session=cs_…`; `netlify/functions/gift-code.mjs` checks the session with Stripe and shows the code. Codes (`BOND-XXXX-XXXX`) live in `giftCodes/{code}`, with `giftOrders/{payment}` pointing at them; both are server-only (no Firestore rules needed). `netlify/functions/redeem.mjs` redeems a code once and extends `passUntil`. Refunds or disputes void the code and remove the pass if used. In the app: account menu → Redeem a gift code, or `/?app&redeem=CODE` (short link `/redeem`).
- **Cheat sheets** (`sheets.js`, Tools → Printable cheat sheets, `/?app&sheets`): fourteen double-sided A4 sheets (28 pages since v46; `pages` array per sheet) printed through the app's print area. Unlocked by Pro, Supporter, or the one-off pack (`plan: 'sheets'` → `entitlements.sheets = 1`).
- **Bondline Supporter** (`plan: 'supporter'`, monthly subscription): the webhook writes `supUntil/supStatus/supId/supAt`, separate from Pro's `sub*` fields. Perks: heart on the account button, the Aurora and Gold Leaf schemes, cheat sheets.
- Shared server code: `netlify/shared/store.mjs`.
- **Netlify environment variables to add:** `STRIPE_PRICE_SHEETS` (one-off price, US$5), `STRIPE_PRICE_SUPPORTER` (recurring monthly price, US$3), `GIFT_SECRET` (any long random text). Gift codes reuse the semester and exam prices. In the Stripe webhook settings, keep `checkout.session.completed`, `customer.subscription.*`, `charge.refunded` and `charge.dispute.created` turned on.
