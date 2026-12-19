# Reel: Where's your group going in 2027? (27 Dec 2026)

Aspirational Reel under 15 s, about next year's trips rather than the group-chat problem (Max, 19 Dec 2026). Four friends in Dublin, Paris, Munich and Barcelona; four trips they could take in 2027, each drawn as dotted routes meeting in one place: the bachelor party (Budapest), the weekend away (Porto), the marathon trip (Valencia), the Erasmus reunion (Bologna). Then "Plan them together. Launching early 2027." and the brand end card.

- `build.js`: writes `film.html` (needs `npm i d3-geo topojson-client world-atlas`). The picture is a pure function of time, `setT(t)`, 0 to 10.25 s. Trips and emoji are in `T`; friends in `F`.
- `render.js`: `node render.js` writes frames to `f/`; `node render.js stills` writes check stills.
- `assemble.sh`: picture + brand end card (cut at 4.5 s, after the CTA) + music bed + `vo.mp3` into `reel.mp4`, 14.77 s, about -14.4 LUFS. "Join the waitlist" lands on the card's waitlist line.
- `vo_raw_1x.mp3` is the ElevenLabs take; `vo.mp3` is it at 1.1x. Word timings in `cues.json`.
- To make a variant (other occasions or cities), edit `F`/`T` in build.js, re-record the VO and update the cue times `O` and `C`.
