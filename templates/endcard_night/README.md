# End card over footage (night colours)

The brand end card (templates/endcard/card.html) with a transparent ground and the brand's dark-ground text colours, for Reels whose footage should keep moving behind the logo (Max, 9 Dec 2026). Timings, the one-second blank hold and the single flip are unchanged.
`node render.js` writes 186 transparent PNG frames to `o/`; overlay them on 6.2 s of footage with ffmpeg (`overlay`), crossfading from the Reel's last shot.
