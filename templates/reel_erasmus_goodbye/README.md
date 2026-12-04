# Reel: Erasmus goodbye

Source of `posts/2026-12-04-erasmus-goodbye/reel.mp4`. A canvas film that is a pure function of time, rendered with the motion-reel pipeline (its `lib/motion.js` and render, sound-effect and mix scripts are not kept here).

- `film.js` holds the three scenes and the hit list, timed in beats (100 bpm).
- `audio/score.py` synthesizes the music bed and writes `beats.json`.
- `index.html` expects `fonts/Poppins-Bold.ttf`, `fonts/Poppins-Medium.ttf` and `fonts/DMSans.ttf`.
