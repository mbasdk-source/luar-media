# Reel: 47 messages to find one weekend (20 Dec 2026)

Explainer Reel under 15 s: four friends in Lisbon, Amsterdam, Vienna and Copenhagen, the group chat piling up, then Luar's real step: everyone marks the days they're free on one shared calendar and the weekend that works for all of them lights up.

- `build.js`: writes `film.html` (needs `npm i d3-geo topojson-client world-atlas`). The picture is a pure function of time, `setT(t)`, 0 to 9.6 s. Free days per friend are in `free`; only Sat 20 + Sun 21 work for all four.
- `render.js`: `node render.js` writes frames to `f/`; `node render.js stills` writes check stills.
- `assemble.sh`: picture + brand end card (cut at 4.5 s, after the CTA; the 1 s hold and flip are untouched) + music bed + `vo.mp3` into `reel.mp4`, 14.1 s, about -13.6 LUFS.
- `vo_raw_1x.mp3` is the ElevenLabs take; `vo.mp3` is it at 1.1x. Word timings in `cues.json`.
- `tile.png` is unused here (kept for the shared map template).
