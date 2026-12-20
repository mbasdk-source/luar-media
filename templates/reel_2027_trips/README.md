# Reel: Where's your group going in 2027? (27 Dec 2026)

Aspirational Reel under 15 s, about next year's trips rather than the group-chat problem (Max, 19 Dec 2026). Four friends in Dublin, Paris, Munich and Barcelona; four trips they could take in 2027, each drawn as dotted routes meeting in one place: the bachelor party (Budapest), the weekend away (Porto), the marathon trip (Valencia), the Erasmus reunion (Bologna). Then "Plan them together. Launching early 2027." and the brand end card.

- `build.js`: writes `film.html` (needs `npm i d3-geo topojson-client world-atlas`). The picture is a pure function of time, `setT(t)`, 0 to 10.25 s. Trips and emoji are in `T`; friends in `F`.
- `render.js`: `node render.js` writes frames to `f/`; `node render.js stills` writes check stills.
- `assemble.sh`: picture + brand end card (cut at 4.5 s, after the CTA) + music bed + `vo.mp3` into `reel.mp4`, 14.77 s, about -14.4 LUFS. "Join the waitlist" lands on the card's waitlist line.
- `vo_raw_1x.mp3` is the ElevenLabs take; `vo.mp3` is it at 1.1x. Word timings in `cues.json`.
- To make a variant (other occasions or cities), edit `F`/`T` in build.js, re-record the VO and update the cue times `O` and `C`.

## Version B (19 Dec 2026): a hook screen before the map

Max liked A and asked for an even stronger hook, possibly a separate screen before the map. Current advice (2026 roundups, directional only) agrees on: a pattern interrupt in the first frame, big on-screen text in the top half for silent viewers, and a specific curiosity gap ("4 trips…" promises a payoff and makes people watch to the 4th). So B opens on a dark full screen, a strong contrast to cream feeds: "**4 trips** your group should take in" over a giant yellow **2027**, with four numbered circles 1–4 in the friends' colours. At 2.5 s a circle wipe closes onto the map, and the trip cards are numbered 1/4 to 4/4.

- `node build.js b` writes `film_b.html`; `node render.js b` renders `f_b/`; `assemble_b.sh` writes `reel_b.mp4` (14.7 s, -14.4 LUFS).
- `vo_b_raw_1x.mp3` is the ElevenLabs take (98 credits). `vo_b.mp3` is that take with the pauses tightened to 0.2 s (silencedetect at -40 dB) and sped to 1.12x. Lines start at 0, 2.82, 3.84, 4.87, 6.0, 7.41, 8.38 and 10.29 s.
- B breaks the playbook's "map on frame 0" rule on purpose: Max asked for a screen before the map. The map is in by 2.9 s.

### 20 Dec rework (Max's feedback)
Max sent B back: "Plan them together" could read as planning all four trips at once. The closing line is now "Plan your group trip with Luar." on screen and in the voice-over (new one-take ElevenLabs generation ZCdYJVdRnUX7MGX9hDdR, 104 credits, pauses tightened, 1.16x). Cues: 0, 2.75, 3.78, 4.83, 5.98, 7.35, 8.9; picture 10.58 s; the end card is cut at 4.2 s (1.5 s after its waitlist line) to stay under 15 s: 14.77 s, -14.3 LUFS. Version A still says "Plan them together" and is not for publishing.
