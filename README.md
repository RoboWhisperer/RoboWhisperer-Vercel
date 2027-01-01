# RoboWhisperer website

Static site: plain HTML, CSS and JavaScript. No server, database or environment variables.

- `site/` is the finished website. Deploy this folder.
- `source/` is what generates it. You only need it to change the site.

## Deploy

No build step is needed. Upload the contents of `site/` to any static host.

- **Vercel (command line):** `cd site && vercel deploy --prod`
- **Vercel or Netlify (from Git):** set the root/base directory to `site`, leave the build command empty, and publish that same folder.
- **Netlify Drop / Cloudflare Pages upload:** upload the `site` folder.
- **Nginx, Apache, cPanel:** copy the contents of `site/` into the web root.

## Preview locally

    python3 -m http.server 8000 --directory site

Open http://localhost:8000.

## Edit and rebuild

Needs Node.js and pnpm.

    cd source
    pnpm install
    pnpm build

This overwrites the files in `site/`, so make edits in `source/`:

- Text and links: `portfolio.html`. The hero tagline and footer text are set in `eclipse.js`.
- Styles: `public/style.css` and `public/eclipse/*.css`
- Animation: `public/art.js`, `public/eclipse/motion.js` and `public/eclipse/end.js`

The build also writes unused design drafts into `source/public/`. Ignore them.

## External links to know about

- The status link points to `https://robowhisperer.is-a.dev/status`, a page on the old site that is not in this project. If you move that domain here, change the link in `source/portfolio.html` to `https://robowhisperer.instatus.com` and rebuild.
- The status popup is loaded from Instatus (`api.dashboard.instatus.com`).
