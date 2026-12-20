# A Little Memory

A personal Yalda gift: a simulated Windows XP desktop with one folder ("For You ❤️"), one text file containing a Persian letter, and a guitar recording played in an XP-style media player.

## Features
- XP desktop, taskbar, Start menu, live clock; a single desktop folder
- Explorer and Notepad windows: open/close, minimize, maximize, drag (desktop), Esc to close
- Persian RTL letter (edit it in the marked section at the top of `script.js`)
- Media player: play, pause, progress, time, volume. No autoplay
- Responsive: windows fill the screen on phones

## Technologies
HTML5, CSS3, vanilla JavaScript. No backend, no external requests.

## Local setup
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Handwritten font
The letter uses the Persian handwriting font at `assets/fonts/handwritten-font.ttf`. To change it, replace that file (keep the name).

## Deploy to GitHub Pages
1. Create a GitHub repository and upload all files from this folder (keep `index.html` at the root).
2. Settings → Pages → Source: "Deploy from a branch", choose `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.
