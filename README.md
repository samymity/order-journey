# Course Player app

## Put it online (one time)
Android installs web apps only from a real https link. Any free static host works:
- **Netlify Drop** (easiest): on a computer, go to app.netlify.com/drop and drag this whole folder onto the page. You get a link.
- **Vercel**: drag the folder into vercel.com/new, or run `npx vercel` in this folder.
- **GitHub Pages**: put these files at the top of your repo (index.html in the root), push, then go to Settings > Pages, pick "Deploy from a branch", branch `main`, folder `/ (root)`. Your link is https://YOUR-NAME.github.io/REPO-NAME/

## Install on Android
1. Open the app's link in Chrome on your phone.
2. Tap the ⋮ menu, then **Install app** (or **Add to Home screen**).
3. It now opens from your home screen like a normal app, full screen, and works offline.

## Add or change lessons
1. Edit `courses.js` only (the notes at the top of that file explain each field).
2. Upload the folder again to the same host (on Netlify Drop, open your site > Deploys and drag the folder in).
3. Open the app while online: it picks up the new lessons automatically. If you don't see them, close the app fully and open it again.

## Files
- `index.html`: layout and animations. You don't need to touch it.
- `courses.js`: all course content.
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: what makes it installable and offline.
