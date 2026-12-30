# Keerthana & Sathish — wedding e-invitation

A static page (HTML, CSS, JavaScript). No build step.

- A closed carved-wood door with an "Open the Invitation" button; the doors swing open slowly onto a temple welcome scene with drifting golden particles (quote and invitation, no names yet)
- "Our Families" section with the groom's and bride's names, parents and place
- Scratch card that reveals the dates, followed by a rose petal shower and a live countdown
- Reception (27 Jan 2027) and Marriage (28 Jan 2027) cards with map and calendar links
- Swipeable photo gallery with full-screen viewer
- Guest dress code: pick Reception or Marriage and Women or Men to see outfit ideas in the colour theme

## Edit the details

Everything is in [`js/config.js`](js/config.js): names, parents and places (shown under the names; empty ones are hidden), the welcome quote and invitation, venues, map links, photo captions and the dress code.
The welcome scene is `photos/temple.jpg` with its stone frame cut out as `photos/temple-frame.webp` (so the temple can zoom while the pillars stay still).
The door is `photos/gate.jpg`, with its two leaves cut out as `photos/door-l.jpg` and `photos/door-r.jpg`; replace all three to change the door.
Gallery photos go in [`photos/`](photos/); dress code photos are in [`photos/dress/`](photos/dress/), named `<reception|marriage>-<women|men>-<colour 1-4>.jpg` (one picture with all three outfits), with matching fabric circles in [`photos/swatches/`](photos/swatches/); the colour names, outfit names and notes are in `js/config.js`. The names are also written in `index.html` (title and sharing text).

## Preview

Open `index.html` in a browser, or run:

```
npm install
npm start
```

then visit http://localhost:3000.

## Publish

Import this repository into Vercel, Netlify or GitHub Pages. Use "Other" / no framework, with no build command.
