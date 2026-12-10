# Reel: Your group chat's 2026 in review (10 Dec 2026)

- `film.html`: the picture, a pure function of time (`setT(t)`), 0 to 15.3 s. Fonts load from Google Fonts (Outfit, Instrument Sans, Geist Mono).
- `render.js`: `node render.js` writes frames to `f/`; `node render.js stills` writes check stills.
- `assemble.sh`: picture + brand end card (`../endcard`) + music bed (`../audio`) into `reel.mp4`, 21.5 s. If `vo.mp3` is present it lays the voice-over on (timings in `cues.json`), with the slogan line moved to 17.2 s so it lands on the end card's slogan.
