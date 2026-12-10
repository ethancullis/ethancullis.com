# ethancullis.com

Personal site for Ethan Cullis. Plain HTML and CSS, no build step, deployed as a Cloudflare Worker with static assets.

## Structure

```
public/          everything that gets served
  index.html     the site
  404.html       not-found page
  favicon.svg
  robots.txt
  sitemap.xml
wrangler.jsonc   Cloudflare config (custom domains: ethancullis.com, www)
```

## Before going live

Search `index.html` for `TODO` and fill in:
- Instagram handle (2 spots)
- LinkedIn URL
- Email (currently hello@ethancullis.com; set up Cloudflare Email Routing to forward it to your inbox)

## Deploy from GitHub

1. Push this folder to a GitHub repo (for example `ethancullis/ethancullis.com`).
2. Cloudflare dashboard > Workers & Pages > Create > Import a repository > pick the repo.
3. Leave the build command empty. Deploy command: `npx wrangler deploy`.
4. Cloudflare reads `wrangler.jsonc` and attaches ethancullis.com and www.ethancullis.com automatically.
   If either hostname already has a DNS record pointing somewhere else, delete it first.

Every push to `main` redeploys.

## Local preview

`npx wrangler dev` then open http://localhost:8787, or just open `public/index.html` in a browser.
