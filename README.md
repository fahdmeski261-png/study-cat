# Study Cat

A Chrome extension. While your study timer runs, a black cat closes Instagram.

## Install
1. On GitHub, click **Code**, then **Download ZIP**. Unzip the file.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the unzipped folder (the one with `manifest.json`).
5. Click the puzzle piece next to the address bar and pin **Study Cat**.

## Use
1. Click the Study Cat icon.
2. Choose **25 min** or **50 min**.
3. Study! If you open Instagram, the cat closes the tab.

- **Cat on**: untick it to turn the cat off. The icon shows "OFF".
- **Stop timer**: ends the study time early.
- **Times caught**: how many times the cat appeared.

When the timer is not running, Instagram works normally.

## Files
| File | Job |
|---|---|
| `manifest.json` | Name, permissions, and which files Chrome runs |
| `popup.html`, `popup.js` | The small window: on/off, timer, count |
| `content.js` | Runs on Instagram: pauses videos, shows the drawn cat, then the real cat |
| `background.js` | Plays sounds, counts, closes the tab, sets the badge |
| `offscreen.html`, `offscreen.js` | Hidden page that plays the sounds |
| `meme.mp3`, `clap.mp3`, `clap.webm` | Sounds and video |

## Privacy
No tracking and no network requests. The timer, the on/off choice and the count
are saved only in your browser.

Permissions: `storage` (save those three things) and `offscreen` (play sound).

## Credits
The real cat video comes from a green screen clip. The original has the maker's
name on it, only partly readable: "@IGREENSCR...".
