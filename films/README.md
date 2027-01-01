# films/

Short vertical videos (1080x1920, 30 fps) drawn in code. Each film has its own look, music and opening, on purpose: never two alike in a row.

| Film | Length | Look | Sound | For |
|---|---|---|---|---|
| departures | 12 s | Airport split-flap board, snow to Marrakech sunset | Airport voice, orchestral | Christmas, 24 Dec |
| pause | 10.2 s loop | 70s game show reel | Funk, no voice | 26 Dec |
| boss | 12 s | Pixel-art video game | Chiptune, no voice | 27 Dec |
| receipt | 11.2 s | Till receipt printing | Bossa nova, no voice | 28 Dec |
| belt | 10 s loop | Baggage carousel, arrivals doors open on Istanbul | Surf rock, voice | 29 Dec |
| stickers | 10.9 s loop | 90s sticker album, four animal friends | Boom bap, voice | 30 Dec |
| fridge | 9 s loop | Fridge magnets and a 2027 calendar | Piano house, voice | 1 Jan |
| snowglobe | 9.6 s loop | Two snow globes on a shelf clink and become one | Music box and garage beat, voice | 3 Jan, "Where should friends meet?" Part 1 |
| plates | 10.8 s loop | Circus poster, an octopus spinning four plates (one per friend) | Electro swing, voice | 4 Jan, "POV: you plan every group trip" |
| foosball | 10.7 s loop | Foosball table from above, six wooden friends on four city rods, lucha masks | Cumbia (written in code, `foosball/music.py`, no credits), voice | 5 Jan, "Bachelor party in 2027?" |
| pizza | 10.2 s loop | Half-and-half pizza on blue tiles that flip into a mural of Naples | Tarantella (`pizza/music.py`) and a free Kokoro voice (`pizza/voice.py`), no credits | 6 Jan, "Where should friends meet?" Part 2 |
| countdown | 11.5 s | Full-colour number countdown, fireworks | Voice, brass and samba | New Year's Eve |

Build one from this folder: `./lib/build.sh <film> tt` or `ig` (the follow line shows @luarapp on TikTok, @luarapp.app on Instagram; frames, sound effects, mix). Stills only: `node lib/render.js <film> stills 0 2 5`.
The `departures` files were lowered by 2.4 dB after the mix, to about -14 LUFS.
Shared code is in `lib/` (canvas helpers, city posters, sound effects). Music and voices come from ElevenLabs. Label posts as AI-generated.
Every film ends on what Luar does ("finds the weekend you're all free") plus a follow line (Max, 23 Dec).

## The account name from the first second

People watch about 3.6 s, so a follow line at 8 s is missed. `mark(..., HANDLE)` in a film shows @luarapp from frame 0.
The older cream films get it with `./lib/handle.sh in.mp4 out.mp4 <logo-beat-start> <end-line-start>`; results are in `handle/`.
