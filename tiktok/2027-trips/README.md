# TikTok: 4 trips your group should take in 2027 (20 Dec 2026)

First TikTok-native video (Max: "a new video for TikTok, the story around what Luar will do in 2027"). 14.3 s, 9:16, no brand end card.

- 0-2.7 s: dark hook screen, "4 trips your group should take in 2027", the four trip emojis bounce. Hook is said, shown and visible at once.
- 2.7-9.3 s: world map, "your group" (A S L M) in Europe; a dotted route goes out to each trip and a card pops in: 1/4 Cherry blossoms in Tokyo, 2/4 The bachelor party in Lisbon, 3/4 The marathon in New York, 4/4 The birthday weekend in Marrakech.
- 9.3-12.9 s: "Plan your group trip with Luar." and "Launching early 2027".
- 12.9-14.3 s: dark screen "Which one is your group doing?" with the four emojis. It hands back to the dark hook screen, so the video loops, and asks for a comment.

Voice-over: ElevenLabs Maeve (eleven_v4, 20 Dec, 129 credits), pauses tightened to 0.14 s and sped to 1.12x (`vo_tt.mp3`; raw take `vo_raw.mp3`). Music bed templates/audio/bed-warm-piano-96bpm.mp3 about 16 dB under. -13.5 LUFS.
Checks: no prices, flight claims or features Luar doesn't have; "Launching early 2027" as Max words it. Fictional group. Checked by stills (I can't watch video).
Build: `npm i d3-geo topojson-client world-atlas`, `node build_tt.js`, `node render_tt.js` (frames) or `node render_tt.js stills`, then ffmpeg (see the thread notes; same assembly as reel_2027_trips minus the end card).
