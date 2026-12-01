# Rimal progress site

A one-page website showing what's been built in Rimal (called Barycenter until version 0.7) and what's next, plus Serai, the app and website blocker for Android and Windows (scroll right at the top, or open the page with `#serai` at the end of the address). Its drawing switches between the phone and the Windows window.

- `index.html` – the page itself (look and animation). You normally never touch it.
- `progress.js` – the progress board and version numbers. **This is the only file to edit.**
- `rimal-icon*.svg/png`, `serai-*.svg/png` – the two logos.

## Updating the board

Open `progress.js` on GitHub, click the pencil icon, and:

- Move a milestone to another column by changing its `status` to `"done"`, `"in-progress"` or `"planned"`.
- Mark a single feature as built by putting `✓ ` in front of it.
- Change `updated:` to today's date, `currentVersion:` to the newest released version, `testingVersion:` to the build being tested (or `""` when nothing is), `seraiVersion:` to Serai's newest Android version, `seraiWindowsVersion:` to Serai for Windows' newest version, and `seraiWindowsTesting:` to `true` while that version is still being tested (`false` once it's released).
- Swedish: put the Swedish text after ` | ` on the same line, like `"✓ Tables you can tab through | Tabeller där Tab hoppar mellan cellerna"`.

The English / Svenska switch sits in the top-right corner, next to the desert picker (the app's six colour schemes, by day or night; Moonlit Dunes is the default, as in the apps). To send someone the Swedish version directly, use `https://dobinn10.github.io/?lang=sv`.

Click **Commit changes**. The site updates by itself within a minute or two.

This repository is public. Only list features here, never personal notes or the apps' source code.
