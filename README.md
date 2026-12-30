# The Lanterns at Sea, the website

Plain HTML and CSS. There is nothing to build: Cloudflare serves these files as they are.

| To change | Edit |
|---|---|
| Email address and social pages | `public/links.js` |
| Words | `public/index.html`, `public/about.html`, `public/contact.html` |
| Colors and layout | `public/style.css` |
| Pictures | `public/images/` (`share.jpg` is the preview shown when the site is linked elsewhere) |

The bar at the top and the footer are repeated in all three pages, so change them in each.

## Where it lives

Cloudflare (a Worker named `thelanternsatsea-github-io`) publishes the `public/` folder of the `main` branch at https://giantyear.dev, a minute or so after each push.
Everything outside `public/` stays private. `wrangler.jsonc` says which folder that is. Its `name` has to match the Worker's name at Cloudflare.
The domain is registered at NameCheap and uses Cloudflare's nameservers, so its DNS records are edited at Cloudflare.
The file `CNAME` only holds the domain on GitHub Pages until the move is done. Delete it afterwards.

## Credits

Fonts: Pirata One and Alegreya, both under the SIL Open Font License (see `public/fonts/`). Social icons: Simple Icons.
All other pictures and words: copyright 2026-2027 Giant Year Games. All rights reserved.
