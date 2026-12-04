# Keerthana & Sathish — wedding e-invitation

A static page (HTML, CSS, JavaScript). No build step.

- Scratch card that reveals the dates, followed by a rose petal shower and a live countdown
- Reception (27 Jan 2027) and Marriage (28 Jan 2027) cards with map and calendar links
- Swipeable photo gallery with full-screen viewer
- Interactive guest dress code: guests from the bride's or groom's side browse outfit photos and pick colours

## Edit the details

Everything is in [`js/config.js`](js/config.js): family names, venues, map links, photo captions and dress colours.
Gallery photos go in [`photos/`](photos/); dress code photos are in [`photos/outfits/`](photos/outfits/) ([credits](photos/outfits/CREDITS.md)). The names are also written in `index.html` (title and sharing text).

## Recolouring the dress code photos

The page shows a pre-made copy of each outfit photo for each swatch (`photos/outfits/dyed/`).
After changing a photo or colour in `js/config.js`, regenerate them. The steps are at the top of
[`tools/recolour.py`](tools/recolour.py). Without a matching copy, the original photo is shown.

## Preview

Open `index.html` in a browser, or run:

```
npm install
npm start
```

then visit http://localhost:3000.

## Publish

Import this repository into Vercel, Netlify or GitHub Pages. Use "Other" / no framework, with no build command.
