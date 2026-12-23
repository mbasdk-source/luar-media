# films/

Short vertical videos (1080x1920, 30 fps) drawn in code. Each film has its own look, music and opening, on purpose: never two alike in a row.

| Film | Length | Look | Sound | For |
|---|---|---|---|---|
| departures | 10.6 s | Airport split-flap board, snow to Marrakech sunset | Airport voice, orchestral | Christmas, 24 Dec |
| pause | 10.2 s loop | 70s game show reel | Funk, no voice | 26 Dec |
| boss | 11.2 s | Pixel-art video game | Chiptune, no voice | 27 Dec |
| receipt | 10 s | Till receipt printing | Bossa nova, no voice | 28 Dec |
| countdown | 11 s | Full-colour number countdown, fireworks | Voice, brass and samba | New Year's Eve |

Build one from this folder: `./lib/build.sh <film>` (frames, sound effects, mix). Stills only: `node lib/render.js <film> stills 0 2 5`.
`departures.mp4` was lowered by 2.4 dB after the mix, to about -14 LUFS.
Shared code is in `lib/` (canvas helpers, city posters, sound effects). Music and voices come from ElevenLabs. Label posts as AI-generated.
