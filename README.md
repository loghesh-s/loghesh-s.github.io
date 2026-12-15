# Loghesh S · Portfolio

**Live site:** https://loghesh-s.github.io

Portfolio of Loghesh S, Technical Support & Implementation Engineer (SaaS integrations, APIs and SSO). It is built with [Astro](https://astro.build), a static site generator that ships almost no JavaScript, and hosted free on GitHub Pages.

## Update the content (no coding needed)

All of the site's text is in **`src/data/profile.ts`**: intro, about, expertise, experience, case notes, education and contact details.

**On github.com:** open `src/data/profile.ts`, click the pencil icon, edit, then click **Commit changes**. The site rebuilds and goes live in about a minute (watch progress in the **Actions** tab).

**On your computer:** edit the file, then run:

```bash
git add .
git commit -m "Update skills"
git push
```

Common edits in `profile.ts`:

| To | Change |
| --- | --- |
| Show the phone number | `showPhone: true` (it is hidden now) |
| Change the photo | Replace `public/loghesh-360` and `public/loghesh-720` (`.jpg` and `.webp`, 4:5 portrait crops) with new files of the same names |
| Group experience points | Each point in `experience` has an `area`; points with the same area are shown together under that heading |
| Edit a case note's example | Each entry in `cases` has a `trace`: the example `lines` and the margin `notes` (`line` is the line number a note points at) |
| Add a resume download button | Put the PDF in `public/`, then set `resume: '/Loghesh_S_Resume.pdf'` |
| Turn on the contact form | Get a free access key at [web3forms.com](https://web3forms.com) (enter your email and the key arrives by email), then paste it into `contact.web3formsKey`. Until then, the form opens the visitor's email app with the message filled in. |

Keep everything true and checkable against the resume. The case notes describe a general approach, and their examples are generic. Don't add customer names, internal data or results that can't be backed up.

## Run it locally

You need [Node.js](https://nodejs.org) 22.23 or newer (the 24 LTS release works).

```bash
npm install       # once
npm run dev       # http://localhost:4321, updates as you edit
npm run build     # production build into dist/
npm run preview   # serve the production build
```

You don't need to run anything locally to publish: GitHub builds the site on every push. If you do run `npm install` inside a OneDrive folder, OneDrive will also try to sync the thousands of files in `node_modules`. For regular local work, clone the repo into a folder outside OneDrive (for example `C:\dev`).

## Earlier version

The first design (dark navy, November 2026) is kept on the `v1` branch of this repository. It isn't published; to look at it locally, run `git checkout v1`, then `npm install` and `npm run dev`.

## How it is deployed

Every push to `main` runs `.github/workflows/deploy.yml`, which installs, builds and publishes the site to GitHub Pages. The repository's **Settings → Pages → Source** is set to **GitHub Actions**.

To use a custom domain later, add it under Settings → Pages, add a `public/CNAME` file containing the domain, and update `site` in `astro.config.mjs`.

## Project structure

```text
src/
  data/profile.ts          all text on the site
  components/              one file per section (Hero, About, Expertise, Experience, CaseNotes, ...)
  layouts/Base.astro       <head>: SEO tags, structured data, fonts
  styles/global.css        colours, type sizes and spacing (design tokens)
  scripts/site.ts          menu, reading-progress line, current-section highlight,
                           entrance motion, time-in-role counters
  lib/render-image.ts      draws the link-preview image and icons at build time
  pages/
    index.astro            the page
    404.astro              "page not found"
    og.png.ts              link-preview image for LinkedIn, WhatsApp, Slack
    favicon.svg.ts         browser tab icon
    apple-touch-icon.png.ts
    llms.txt.ts            plain-text profile for AI assistants
    robots.txt.ts
public/                    files served as they are (portrait, resume PDF)
.github/workflows/         the GitHub Pages deploy
```

## What's built in

- **Design:** warm paper, charcoal ink and one signal-orange accent. Newsreader for headings, IBM Plex Sans for reading, IBM Plex Mono for technical details. Colours, type sizes and spacing are set once in `src/styles/global.css`.
- **Accessibility:** keyboard navigation (the case notes are tabs that work with arrow keys), visible focus, a skip link, labelled figure and form, reduced-motion support, and colour contrast that passes WCAG AA (checked with axe).
- **SEO:** title and description, Open Graph and Twitter cards, canonical URL, JSON-LD `Person` data, sitemap and robots.txt.
- **`/llms.txt`:** a plain-text summary for AI assistants, generated from `profile.ts`. It helps when recruiters use ChatGPT or Perplexity to look up candidates.
- **Works without JavaScript:** every case note is shown in turn, the menu stays visible, and the form falls back to email.
- **Fast:** self-hosted fonts, one small portrait (about 10–36 KB, WebP), and a few kilobytes of script.
