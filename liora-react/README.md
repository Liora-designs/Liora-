# LIORA website (React + Vite)

## Run it
1. Install Node.js (nodejs.org, version 18 or newer).
2. In this folder run:
   - `npm install`
   - `npm run dev`   (opens a live preview, usually http://localhost:5173)
   - `npm run build` (creates the `dist` folder: this is the website to upload)

## Put it online
Upload everything inside `dist` to GitHub Pages, Netlify, Vercel or any static host.
(The site uses `#` links like `#careers`, so it works on any host with no extra setup.)

## Where to change things (all in `src/data`)
| File | What it controls |
|---|---|
| `site.js` | Phone, email, address, social links, office hours, page headings |
| `content.js` | Services, reviews, team, FAQ, home-page quiz |
| `pricing.js` | All pricing plans (INR), GST rate, estimator prices |
| `jobs.js` | Job openings, deadlines, open/closed/hidden status, application questions |

## Forms (applications, project enquiries, reviews)
Forms send to your inbox through FormSubmit (free, no account). The FIRST submission
makes FormSubmit email you an activation link: click it once (check spam) and every
later submission arrives in your inbox. To use another service, change `ENDPOINT` in
`src/lib/submit.js`. If sending fails, visitors see a "send by email instead" option.

## Structure
- `src/pages/` one file per page (Home, Services, Reviews, Pricing, About, Careers)
- `src/components/` shared parts (navigation, footer, hero banners, application form)
- `src/lib/scenes.js` the animated backgrounds (one per page)
- `src/base.css`, `src/features.css` the design
