# Yashraj Rathod: Portfolio

Personal portfolio: a static site (HTML, CSS, JavaScript) with a Three.js starfield, GSAP scroll animations and one Vercel serverless function for the contact form.

## Edit content

All text, links, projects and skills are in **`js/content.js`**. You don't need to touch any other file to change content.

| What | Where |
|---|---|
| Resume | Replace `assets/Yashraj_Rathod_Resume.pdf` (keep the same name, or change `resume` in content.js) |
| Photo | Add e.g. `assets/photo.jpg` and set `photo: "assets/photo.jpg"` in content.js. Empty = initials "YR" |
| Handle under photo | `handle` in content.js |
| Certifications | Add entries to `certifications` in content.js. The section and nav link appear automatically |
| Skill icons | SVGs in `assets/icons/` (from [devicon](https://devicon.dev), MIT). Use the file name without `.svg` |

## Run locally

```bash
python3 -m http.server 8000      # then open http://localhost:8000
```

The contact form needs the Vercel function, so locally it shows the "email me directly" fallback. That's expected.

## Deploy on Vercel

1. Push this folder to a new GitHub repo, e.g. `Rathodyashraj/portfolio`.
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repo, and keep every setting at its default (Framework: Other, no build command).
3. Contact form email:
   - Make a free account at [resend.com](https://resend.com) **with yashrajrathod491@gmail.com** and create an API key.
   - In Vercel → Project → Settings → Environment Variables, add `RESEND_API_KEY` = your key. Then redeploy.
   - Without your own domain, Resend can only deliver to the email you signed up with, which is all this form needs.
4. Pick your address: Vercel → Project → Settings → Domains, e.g. `yashraj-rathod.vercel.app`.
   If you choose a different address, replace `yashraj-rathod.vercel.app` in `index.html`, `robots.txt` and `sitemap.xml`.

## Change the starfield

`js/starfield.js` is a bundled build of `src/starfield.js` (Three.js included, so there's no CDN dependency). After editing the source:

```bash
npm i three esbuild
npx esbuild src/starfield.js --bundle --minify --format=esm --outfile=js/starfield.js
```

## What's included

- Loader, typed hero word, floating icons, star background with mouse parallax
- Floating pill navigation with active-section highlight and a scroll progress bar
- Experience timeline that fills on scroll, project cards with terminal previews, filterable skills
- Profile cards, contact form (validation, spam trap, rate limit, email fallback), resume viewer modal
- Custom cursor on desktop; works on phones; respects "reduce motion"; keyboard accessible
- SEO meta, Open Graph image, JSON-LD, favicon, robots.txt, sitemap.xml, 404 page
