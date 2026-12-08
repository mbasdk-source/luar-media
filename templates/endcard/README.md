# Luar end card (the brand's animated logo)

The end card every Reel finishes on, rebuilt to the brand guidelines (Dropbox `/Luar/Marketing/02 Brand kit/Luar brand guidelines.md`, section 3) and the app's `LuarMark` flip:
the tile sits blank for 1.0 s, one leaf falls over the hinge (0.6 s, lands at 1.36 s with the bounce keyframes 0, -180, -169, -180, -176, -180), then `luar` (1.31 s), "Your friends live everywhere." (1.9 s), "Meet somewhere." (2.15 s) and "Join the waitlist · luarapp.com" (2.7 s), holding to 6.2 s.

- `luar-endcard-1080x1920.mp4`: the rendered card, 9:16, 30 fps, 6.2 s, no sound.
- `card.html` + `render.js`: the source. `node render.js` writes frames to `f/`, then `ffmpeg -framerate 30 -i f/%04d.png -c:v libx264 -pix_fmt yuv420p out.mp4`.

Rule (Max, 8 Dec 2026): use this card as the last shot of every video. Do not invent a different logo animation, cut the one-second hold or add a second flip.

## Sound (Max, 8 Dec 2026)
Every Reel carries a voice-over that says the on-screen lines, over a quiet music bed, with the text kept on screen for people watching muted. The reusable bed is `templates/audio/bed-warm-piano-96bpm.mp3` (ElevenLabs music, instrumental, 16 s); mix it about 16 dB under the voice and normalise to -14 LUFS. Land the slogan line of the voice-over on the end card's slogan (1.9 s into the card).
