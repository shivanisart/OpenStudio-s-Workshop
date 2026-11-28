# HVA Studios: workshop pages (demo site)

Three linked pages, plain HTML, CSS and JavaScript. No build step.

- `index.html` (Attend): browse all workshops, and manage your own bookings
- `workshop.html`: one workshop, with booking box
- `hold.html` (Conduct a workshop): the member holding a workshop. Lists your workshops with an Edit button
- `style.css`, `app.js`: shared. Prices, limits and the list of workshop types are at the top of `app.js`.

## Put it on GitHub
1. On github.com create a new repository (for example `hva-studios`), public.
2. Upload every file from this folder (Add file > Upload files), then Commit.
3. Settings > Pages > Build from branch `main`, folder `/ (root)`, Save.
4. After a minute your site is at `https://YOUR-NAME.github.io/hva-studios/`.

## What works and what does not
Works: all links between the pages; the holder form (title, image, up to 20 participants, three lists of up to 15 words, ticket price, promotion codes, live preview); edits show on the visitor pages straight away; visitors' places count down; promotion codes change the price.
Not connected: WooCommerce payment. Workshops are saved in the visitor's own browser, so people only see what they created themselves. Sharing between real users needs the WordPress plugin version.
