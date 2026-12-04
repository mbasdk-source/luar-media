# Reel: Erasmus goodbye

Source of the picture track `posts/2026-12-04-erasmus-goodbye/picture.mp4`. A canvas film that is a pure function of time, rendered with the motion-reel pipeline (its `lib/motion.js` and render scripts are not kept here).

- `film.js` holds the three scenes. Cue times are in seconds, set against the voice-over.
- `audio/vo_words.json` holds the voice-over's word timings from ElevenLabs.
- `beats.json` is a plain 0.6 s grid; there is no music in this cut.
- `index.html` expects `fonts/Poppins-Bold.ttf`, `fonts/Poppins-Medium.ttf` and `fonts/DMSans.ttf`.
