
# Deno Analytics — Portfolio Website

A professional, responsive (Bootstrap 5) portfolio for Deno Analytics with:
- Green / dark-green / black theme
- Animated SVG logo + ETL pipeline
- Pages: Home, Services, About, Careers, Contact
- Forms wired for Formspree (replace `yourkey` with your endpoint)
- SEO: meta tags, canonical links, robots.txt, sitemap.xml, JSON-LD

## Run locally
Just open `index.html` in your browser. Internet is needed for Bootstrap CDN.

## Configure forms
1. Create a Formspree form → copy endpoint (e.g., `/f/abcd1234`).
2. Replace the `action` URL in `contact.html` and `careers.html`.
3. Optionally set `_next` hidden input to redirect to `thanks.html`.

## Deploy
Upload the folder to Netlify, GitHub Pages, or any static host.
