# Reel: What is Luar (ad cut, 10 Dec 2026)

Animated version of the 10 Dec "what is Luar" Story slides (stories/2026-12-10-what-is-luar, PR #6), made to work as an organic Reel and as the paid ad.

- `build.js`: writes `film.html` (needs `npm i d3-geo topojson-client world-atlas` and `tile.png`, the end card tile). The picture is a pure function of time, `setT(t)`, 0 to 17.9 s.
- `render.js`: `node render.js` writes frames to `f/`; `node render.js stills` writes check stills.
- `assemble.sh`: picture + brand end card + music bed + `vo.mp3` into `reel.mp4`, 24.1 s, about -14.7 LUFS. The slogan line is moved to land on the end card's slogan.
- `vo_raw_1x.mp3` is the ElevenLabs take; `vo.mp3` is it at 1.1x. Word timings in `cues.json`.
