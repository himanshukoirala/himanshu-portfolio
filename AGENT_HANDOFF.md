# Agent handoff — Himanshu Koirala portfolio

Updated 2026-12-02. This document records the verified state of the project for the incoming Hermes Agent.

## Project overview

This is a responsive personal portfolio for **Himanshu Koirala, Media Production Specialist**, based in Mumbai, India. It presents work and capabilities across pre-production, production and post-production, aiming at television and independent production, digital media, advertising, corporate media and international opportunities. Content integrity and privacy are core requirements: use supplied evidence, label uncertainty, and do not publish stale/private contact or resume data.

### Architecture and dependencies

- Static, client-rendered site using semantic HTML, CSS and vanilla JavaScript.
- No third-party runtime or build dependencies. `package.json` provides dev, build and test scripts; Node.js 18+ is documented (the environment used Node 26).
- Google Fonts are loaded remotely (DM Sans, Manrope, DM Mono); local/system sans-serif fallbacks exist. Consider whether to self-host if fully offline operation is needed.
- `content.js` holds data; `app.js` renders project cards, production stages, education and courses, and wires the project dialog and mobile navigation.
- `scripts/build.mjs` copies the static site and public assets into `dist/`.
- `scripts/dev-server.mjs` is a small Node HTTP development server. No environment variables or credentials are required. `PORT` optionally changes its default port 4173.
- Git is installed, but this folder is not a Git repository (`git status`/`git log` report “not a git repository”). There is no `.git` directory in the project root; do not assume a clean checkout or discard any work.

## Current folder structure

```text
Website/
├── index.html                 Main document, metadata, sections, contact/status copy
├── styles.css                 Responsive visual system, layout, dialog, reduced motion
├── app.js                     Rendering, modal, video markup, mobile menu
├── content.js                 Project, skills, education and course data
├── package.json               dev/build/test scripts; no dependencies
├── README.md                  Short user setup, inventory and approval notes
├── AGENT_HANDOFF.md           This handoff
├── PROJECT_INVENTORY.md       Source media review and curation map
├── public/assets/             Curated optimized image and project clips
├── scripts/build.mjs          Static build to dist/
├── scripts/dev-server.mjs     Local development server
├── tests/dev-server.test.mjs   Node built-in HTTP smoke tests
└── dist/                      Most recent successful static build
```

## Work completed

- Built dark cinematic hero with supplied portrait, positioning, work/contact navigation and a deliberately explicit showreel placeholder.
- Added selected-work cards and accessible native `<dialog>` case studies. Project content is data-driven.
- Added pre-production, production and post-production capability groups, software/equipment list, about section, Conestoga education, separate Lectera online-course list, and contact availability section.
- Added responsive mobile navigation, keyboard focus styles, skip link, reduced-motion handling, metadata, lazy loading for the secondary portrait, and `preload="none"` video sources inside the case study dialog.
- Curated and copied an optimized 1600×1600 JPEG headshot (330,918 bytes) and two supplied Ontario Skateboarding MP4 exports (577,896 and 2,418,474 bytes). Source files were preserved.
- Added `README.md` with run/build/deployment guidance, asset inventory and confirmation list.
- No original project source files existed in the Website directory at initial inspection; the app was created from scratch. No files were intentionally deleted.

### Case study evidence/limits

- **Ontario Skateboarding:** supplied intro/outro exports and project archive support a portfolio entry. Brief reports filming/editing-related field placement work; exact year, venue, organisation, role split, final deliverables and publication permissions remain unconfirmed. UI visibly marks year/credit uncertainty. Do not infer a client or organisation from filenames.
- **Voices of Kitchener:** supplied planning/research pack dated 2025 describes the documentary concept and credits Himanshu as producer and narrator; its crew section also lists editor. The final film and actual screen credits/completion are not verified. Page says this is planning material and labels final delivery/credit pending.
- Rogers Media and Social Media Manager / Conestoga Connected entries are not presented as verified portfolio case studies. The brief explicitly says not to assume the SMM role and Conestoga Connected are the same and says Rogers engagement details are unverified.

## Current progress

The latest production build completed successfully. Site behavior was visually reviewed at desktop and mobile sizes before this handoff. During takeover, the existing dev server was found to serve root-level project documentation such as `README.md`, `AGENT_HANDOFF.md` and `package.json` over HTTP. It now serves only the site entry files plus files under `public/assets/`; documentation paths return 404. The server remains loopback-only (`127.0.0.1`).

A built-in Node test suite now exercises the homepage and public image route and verifies project documentation is not served. `npm test` currently passes both tests. The tests start and stop their own dev-server process; no server is intentionally left running. Browser/layout checks from the prior development session remain as previously recorded, but no fresh browser audit was run during this takeover.

The source archive `../All Projects/` has now been inventoried: 56 files across 7 subfolders (14 MP4, 4 MOV, 24 JPG, 4 CR2 and 10 PDF). Exact duplicate media pairs and candidate project groupings are recorded in `PROJECT_INVENTORY.md`. Original source files were left untouched. New media has not yet been copied into the public site; several files need project/role mapping and participant-release confirmation first.


## Outstanding work, ordered

### Critical

1. Before public release, obtain Himanshu’s current approved email/phone/social links and current approved resume. The current contact section is an explicit pending notice and has no functioning direct contact link or form; do not invent contact details or fake submission success.
2. Confirm rights and approval to publish the portrait and skate clips; confirm exact Ontario Skateboarding role, placement, date, venue/organisation and deliverable credits.
3. Confirm whether *Voices of Kitchener* reached a final film, its actual credits and publication status. Keep planning pack distinct from completed output until then.

### High

4. Ask for a real showreel; the current designed placeholder must remain clearly a placeholder until supplied.
5. Review exact Lectera certificate titles against the certificate PDFs. Nine PDFs were located in the source folder, covering the course list in the brief; PDFs are not copied or exposed in the website.
6. Add approved resume download and confirmed contact links once received.

### Medium

7. Review project language/visuals with Himanshu, including the custom typographic project cards (they are graphic treatments, not photos or representations of actual footage).
8. Check the finished deployment URL, hosting base path, SEO/social preview behavior and performance on target devices. Google Fonts currently require network access.
9. Consider proxy/poster images for the two videos only if approved project stills become available.

### Low

10. Add further independently verified projects from the larger source archive, with concise verified role and stage-by-stage contributions.
11. Keep expanding the built-in smoke tests; optional automated accessibility/performance checks, Lighthouse reporting and cross-browser checks have not been run.

## Technical instructions

From the `Website` project root:

```sh
npm run dev
# open http://127.0.0.1:4173

npm run build
# output is dist/

npm test
# Node built-in HTTP smoke tests
```

Deploy the contents of `dist/` to a static host (GitHub Pages, Netlify, Vercel or a web server). There is no server-side contact endpoint. `PORT` is the only optional environment variable, for the local server port. `npm install` is unnecessary because there are no npm dependencies.

To add content, edit `content.js`; project object keys and stage values are consumed by `app.js`. Put approved media in `public/assets/` and update source paths in `content.js`; rerun `npm run build` to refresh `dist/`. Keep heavy videos out of the initial homepage load and preserve `preload="none"` unless there is a measured reason to change it.

## Testing and actual results

- `npm run build` — passed during takeover; generated `dist/` with HTML, CSS, JavaScript and all three curated assets.
- `npm test` — passed: 2 Node built-in HTTP smoke tests covering the homepage/image asset and ensuring `README.md`, `AGENT_HANDOFF.md` and `package.json` return 404.
- `node --check app.js`, `content.js`, `scripts/build.mjs`, `scripts/dev-server.mjs`, `tests/dev-server.test.mjs` — passed during takeover.
- Earlier browser review: desktop hero at 1280×720; mobile at 390×844. Mobile nav and project dialog worked; intro MP4 played to completion; both videos were configured with controls and lazy loading. Anchor targets resolved and no browser errors were reported in that earlier review.
- No fresh browser review, accessibility audit, Lighthouse report, deployment, or cross-browser matrix has been run in this takeover. The current test suite is smoke coverage, not a complete unit/integration suite.

## Development guidelines to preserve

- Portfolio title: **Media Production Specialist**. Present the whole lifecycle; do not position him only as a DOP, cameraman, editor or social media manager.
- Use supplied real media only as real work. Do not add stock/generated images as work, or invent projects, clients, dates, credits, metrics, equipment models, employers, awards or qualifications.
- Keep uncertain information unpublished or plainly labelled pending confirmation.
- Never publish the old Canadian residential address, old contact details, DOB, immigration/personal documents, student IDs, certificate numbers/QR codes/signatures.
- Keep Lectera training separate from formal Conestoga education; do not describe courses as degrees or licences. Do not call Conestoga a university.
- Do not link the older media resume publicly: it includes old Canadian address/contact details and has date/employer inconsistencies relative to the brief. Do not equate the SMM entry with Conestoga Connected without confirmation. Do not characterize Rogers Media as employment, internship or placement absent verified details.
- Keep the project data separate from layout; maintain responsive/accessibility behavior, keyboard access, reduced motion, video lazy loading and real contact behavior. The current contact notice is an intentional incomplete state pending approved details.
- Preserve existing files and user changes. Do not reset, delete, commit or push. This project folder is not a Git repository; use filesystem inspection and preserve all current work.

## Unverified information

Git diff/uncommitted status and commit history are unavailable because this folder has no `.git` directory. No current approved resume/contact channels, showreel, exact Ontario Skateboarding credits/year/permissions, final *Voices of Kitchener* film/credits, Rogers engagement details, or confirmed relationship between the SMM role and Conestoga Connected were verified. The site should remain a review build until those items are resolved.
