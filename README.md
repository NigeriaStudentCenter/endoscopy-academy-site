# Endoscopy Academy (release 1.0 pilot)

A static web app with no build step. Run `node serve.mjs` and open http://localhost:4391. Signing in locally needs the private test server on port 4392. When a script or data file changes, raise the `?v=` number in `index.html`.

- `data/` course text, questions, cases, JAG map, procedures, equipment, manuals and film links
- `js/simdata.js` the 53 simulations, `js/sims.js` the engines that run them, `js/rooms.js` hazard rooms
- `js/anim.js` 16 animations, `js/three-scenes.js` 3D models (generic, not any maker's product)
- `js/account.js` sign-in, saved progress, exams, assessor and manager pages. The rules, exam answers and staff records are on a private server, not in this folder
- `js/team.js` learner dashboard, training given by senior nurses, department report, reminders, marked tests and manager answers
- `js/ai.js` tutor, examiner and inspector pages. The AI rules and the main safety checks are on the server
- `data/questions1.js` practice questions only. Never add exam questions to this public folder
- `hospitals/` landing page for hospitals, `guide/` how-to guides, `films/` the guide films, with `pages.css` and `js/pages.js`. The film scripts and recorder are in the private server folder (`films/`), which also writes `guide/index.html`
- `make/check.mjs` content checks: run `node make/check.mjs` after every edit
- `make/narrate.py` records the 24 guide films (scripts are in `data/assess.js`)

Not clinically approved. See the Status and Approval pages in the app.

## Maker films
`data/films.js` lists the makers' own films. `js/films.js` plays them through YouTube's official player (youtube-nocookie.com). No film is copied or stored here, because each belongs to its maker. They need a web address (http or https), so they play from `node serve.mjs` or a website, but not inside a Claude artifact, which blocks other sites' video. If a maker removes a film, the card says so.
