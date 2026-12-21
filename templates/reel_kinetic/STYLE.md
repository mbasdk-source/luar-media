# Luar house video style: "kinetic" (Max, 20 Dec 2026)

Max approved the TikTok "The trip they never took" (tiktok/never-took-fun/) and said: **"I like it. Keep this style for all future content we create."** This is the standard for every new Reel and TikTok.

## The rules
1. **One idea, one line hook.** Frame 0 already shows the whole hook line, big and readable in under a second (Outfit 800, ~130 px, left-aligned, max ~9 words). One problem or one promise, nothing else on the first picture except small stickers.
2. **Words punch with the voice.** Each word bounces (small scale pop) the moment the voice says it; unspoken words sit at ~30% so the line is still readable. One key word sits in a pastel highlight box (peach #F9DCCB or blue #D6E8F2).
3. **Playful props, not decoration.** Pick 1-2: chat-bubble stickers popping in around the line (short, real-sounding group-chat lines with emoji), a rubber stamp slamming with a small screen shake + thud (NEVER BOOKED / BOOKED ✓, or similar), postcards of real places dropping onto a pile on the half-beat.
4. **Fast turn.** A ~0.25 s whip/flash into the answer line. The answer pops in word by word ("Luar makes 2027 the year you take it.").
5. **Short logo beat, no long end card.** ~2 s: the moon tile, "luar", one line, "Launching early 2027 · luarapp.app". Small tile+"luar" mark top-left the rest of the time. Then hard cut back to frame 0 so it loops. (Replaces the 6.2 s end card on new videos; the tile is the brand tile from templates/endcard, static, no new flip.)
6. **Length 8-10 s.** Never over 15 s.
7. **Sound:** AI voice says every on-screen line (Maeve kOvUpYLYS0rKGldsKcD1, eleven_v4; word timings come back from generate_speech), upbeat bed audio/bed-upbeat-120bpm.mp3 at -11 dB, ~-14 LUFS. Label AI content (aiGenerated true / TikTok AI toggle).
8. **Luar look:** cream #FAF8F4, ink #3F3931, pastels #F9DCCB #D6E8F2 #F6E7B8 #E2EBD9, Outfit + Instrument Sans, Noto Color Emoji for emoji. No dark screens.
9. **Keep TikTok/IG UI clear:** key text between y 300 and 1500 (of 1920), nothing important on the right edge below y 900.
10. Still applies: real places and routes only, no AI-generated people, mix occasions and continents, no Spanish/German feature claims.

## How to make one
See README.md: write the two lines, generate the VO, copy the word timings into config.json (hook, answer, sticker/card/stamp times), `node build.js config.json && node render.js config.json && ./assemble.sh f vo.mp3 out.mp4 <end> "<stamp1> <stamp2>"`. Check stills (`node render.js stills config.json`) before the full render.

## First second (21 Dec 2026, after video 1: 102 views, most left in 2 s)
- Frame 0 is a punchline or a POV line, not a question that needs the video to make sense: "POV: your group finally booked the trip.", "Christmas dinner: 'We should do a trip next year.'"
- Never open on a map, a logo or an empty screen. No AI-generated people, ever.
- Keep the hook to 6-9 words, hookSize 115-140, whole line readable at frame 0.
- Series "Where should friends meet?" (tiktok/meet-*-kinetic): PART n sticker, two friends' cities, a meeting city with direct flights from BOTH (check by web search before building), logo line "Comment two cities. Part n+1 is yours."
