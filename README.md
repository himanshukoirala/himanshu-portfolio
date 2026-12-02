# Himanshu Koirala — Portfolio

A responsive, static portfolio for a media production specialist. The project uses plain HTML, CSS and JavaScript with no runtime dependencies. Project, education and course content is stored in `content.js` so it can be updated independently of the page layout.

## Run locally

Requires Node.js 18 or later.

```sh
npm run dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Build

```sh
npm run build
```

The self-contained static site is written to `dist/`. Deploy that folder to any static host, such as GitHub Pages, Netlify, Vercel or an existing web server. No server-side form or application service is required.

## Tests

Run `npm test` to execute the Node.js built-in HTTP smoke tests for the development server. No dependency installation is needed.

## Content and assets

- `content.js` holds the project case studies, production stages, Conestoga College education and Lectera course list.
- `public/assets/himanshu-headshot.jpg` is a resized, compressed web copy of the supplied professional headshot.
- The two Ontario Skateboarding intro/outro videos are small supplied exports and load only when a case study is opened and the viewer presses play (`preload="none"`).
- The showreel is intentionally a placeholder; no showreel file was supplied.
- The media resume found in the source folders contains an old Canadian home address and contact details. It is not included as a public download. A current, approved resume can be added once supplied.
- Contact email, phone and social links are omitted until Himanshu confirms which details are current and approved for publication. The contact section says this directly; it does not simulate a working form.

## Source inventory and approval notes

The adjacent `../All Projects/` archive was inventoried in `PROJECT_INVENTORY.md`. It contains additional candidate skateboarding, interview, studio/BTS and planning material; source originals remain untouched, and only approved/mapped media should be copied into the site.

| Source material | Portfolio use | Status / note |
| --- | --- | --- |
| `naya jindagi ke surwat/Professional Headshot.jpg` | About and hero portrait | Resized to 1600 × 1600 JPEG; source kept in place |
| `naya jindagi ke surwat/Into & Outro/…/Ontario Skateboarding Intro .mp4` | Ontario Skateboarding case study | Supplied short export; exact year, venue, placement details and final credit need confirmation |
| `naya jindagi ke surwat/Into & Outro/…/Ontario Skateboarding outro.mp4` | Ontario Skateboarding case study | Supplied short export; exact editing credit and publication permission need confirmation |
| `Documents & School/Voices of Kitchener.docx` | Project description and documented roles | Planning/research pack credits Himanshu as producer and narrator and lists editor in crew; final film, actual screen credits and completion status need confirmation |
| `naya jindagi ke surwat/SMM Certificates/*.pdf` | Course titles in text | Nine PDFs are present. Certificate images, IDs, QR codes and signatures are not shown |
| `Resumes & Job Search/Himanshu_Koirala_Media_Resume_Updated.docx` | Reference only | Not published: contains old Canadian contact/address details and needs role/date reconciliation |
| Raw skate, documentary, commercial and camera footage in sibling folders | Inventory reference only | Not copied into the site. Large/unlabelled files need project mapping and rights/credit review before use |

## Before publishing

Confirm the current contact channels and public resume; confirm project year, placement, precise credits, final exports and permission to publish the skate footage; confirm whether the documentary reached a final film and its release status; review the certificate titles against the certificates. The brief also flags the Social Media Manager and Conestoga Connected role dates/employer relationship for confirmation, so neither role is presented as a verified case study here. Rogers Media engagement details remain unpublished.
