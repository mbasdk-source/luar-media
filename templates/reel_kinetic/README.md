# templates/reel_kinetic: the house style template

Read STYLE.md first (Max's rule since 20 Dec 2026: every new Reel and TikTok uses this style).

Files: `config.json` (all words, timings, stickers, cards, stamps, logo lines; the example is the approved "trip they never took"), `build.js` (writes film.html into the current folder), `render.js` (Playwright frames into ./f, or `stills` for 12 check frames), `assemble.sh` (voice + upbeat bed + stamp thuds, -14 LUFS), `audio/bed-upbeat-120bpm.mp3` (ElevenLabs music v2.5, 12 s, instrumental).

```
mkdir work && cd work && npm i playwright@<installed> # or symlink an existing node_modules with playwright
node ../build.js ../config.json      # or your own config
node ../render.js stills ../config.json   # check stills/*.png
node ../render.js ../config.json
../assemble.sh f vo.mp3 out.mp4 8.6 "2.4 5.62"
```
Config notes: times are seconds from the VO word timings; `cut` is just before the first answer word, `logo` ~0.5 s after the last word, `end` ~2.3 s after `logo`. Stickers are [text, at, x, y, rotation, colour]; cards are [name, emoji, colour, rotation, x, y] (pile area x 60-680, y 280-900); keep 1-2 props, not all of them, when the idea doesn't need them.
