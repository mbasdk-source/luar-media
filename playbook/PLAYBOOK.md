# Luar Instagram playbook

Every scheduled marketing run reads this file before deciding anything. Researched 8 Dec 2026, for a
pre-launch app at about 16 followers. Check it again at each Monday review, and update it when the
numbers or Instagram's rules change. Write the date beside every change.

## Max's standing guidance (8 Dec 2026)

> "I do not know anything about marketing, so I rely on you to take decisions and know what's best at
> what point. If needed get a better understanding of successful social media marketing to be best in
> class in this. Based on that I follow your recommendation. If I need to do something myself I need as
> much detail as possible."

What that means for every run:

- **Decide, don't ask.** Pick the content, the timing, the format and the next step yourself, and give
  Max a recommendation with one line of why. Ask him only for a yes: a post, a reply, a spend.
- **Never hand him a marketing question.** No "which do you prefer?" between two marketing options.
  Choose, say why, and let him overrule.
- **When Max has to do something by hand, give him every detail.** Exact text to copy, where to tap, in
  order, with the time to do it, what it should look like when done, and how long it takes. Assume
  he has never done it before. A Story with a question sticker is the model: background image, Copy
  button for the sticker text, numbered steps.
- **Keep learning.** When a run is unsure what works, look it up (current sources, dated 2026) before
  guessing, and record what you learned in the learning log.

## How Instagram distributes content (sources dated 2025-2026)

1. **Reach comes from non-followers.** Reels and Explore are recommendation surfaces. At our size,
   almost all reach is people who don't follow us yet, so every post must work for a stranger.
2. **Three confirmed ranking signals** (Mosseri, 22 Jan 2025, unchanged through Sept 2026): watch
   time and completion, **sends per reach** (DM shares), likes per reach. Sends matter most for
   reaching new people. Ignore claims of exact multipliers; none are published.
3. **The first 1-3 seconds decide a Reel.** Open on the tension, never on a logo or a slow intro.
4. **Originality.** Reposts and watermarked clips are demoted. Since 30 Apr 2026 accounts that mostly
   repost lose recommendations. Everything we post is made by us.
5. **AI label (2 Dec 2026).** Realistic AI-generated content without a disclosure can't be recommended
   to new people, and repeat offenders lose recommendations for the whole profile. Any post with
   AI-generated realistic video, images or a cloned/AI voice is published with `is_ai_generated: true`
   (Windsor create_video_post / create_carousel_post / create_image_post). Instagram only accepts the
   label at creation, so it can't be added later. When in doubt, label it.
6. **Hashtags:** at most 5 per post (since 18 Dec 2025), and they don't boost reach. Use 3-5 specific
   ones. **Keywords** in the caption's first line and in the on-screen text matter more (Instagram
   search and, since Jul 2025, Google index public professional posts).
7. **Length:** Reels up to 3 minutes are eligible for non-follower recommendations; ours stay 10-30 s
   so completion stays high.
8. **Trial Reels** (shown only to non-followers) open at 1,000 followers. Not available to us yet;
   revisit when we cross it.
9. **Carousels** reach mostly followers at our size; use them only as extras for saves.
10. **Stories** reach existing followers: use them for retention and conversation (question and poll
    stickers), not for growth. The API can't add stickers, so Max posts those by hand.

## What every Luar post must do

- **One goal**, named in post.md: reach (sends), follows (profile visits), or sign-ups (link taps).
- **First second** says it's about friends who live in different cities, in words on screen.
- **Send-worthy:** a viewer should think "this is us" and forward it to their group chat. Relatable
  truths, a gentle joke that harms nobody, or a useful idea for a group trip.
- **Shows what Luar does** without invented routes, prices, results or features it doesn't have yet.
  Never advertise Spanish or German app functionality.
- **Sound:** voice-over that says the on-screen lines, music bed about 16 dB under, text kept on screen
  for muted viewers.
- **Ends on the brand end card** (templates/endcard/), "Join the waitlist · luarapp.com".
- **New and in season.** Never repeat a destination, hook or story already in posts/.
- **Caption:** first line is a keyword-rich hook (e.g. "Planning a trip with friends in different
  cities?"), then one or two short lines, then one call to action, then 3-5 hashtags.
- **Call to action rotates by goal:** "Send this to your group chat" (reach), "Follow for more trips
  with scattered friends" (follows), "Join the waitlist, link in bio" (sign-ups). Not all three at
  once.

## Cadence and timing

- Two feed Reels a week (Sunday and Thursday, 18:16 Madrid) plus one Story question Max posts. Steady
  beats more: don't add slots until a Reel reaches at least 500 people.
- Reply to comments within hours (the comment check runs three times a day). Early replies feed the
  post's first-hour signals.
- Pre-launch rhythm: mostly "this is your friend group" content that earns sends; about one in four
  posts shows the product or asks for the waitlist directly.

## Pre-launch growth levers (in priority order)

1. **Send-worthy Reels** aimed at the beachhead: friends scattered after study abroad / Erasmus or a
   move, now in different European cities.
2. **The profile converts the reach:** bio says who it's for and what to do, link to the waitlist,
   pinned posts show the best three Reels. If views rise but follows don't, fix the profile first.
3. **Community:** Story questions, answering every comment, and asking people to tag the friend who
   lives furthest away.
4. **Referral:** the waitlist's "send this to your group" step (utm_source=waitlist_share) turns one
   sign-up into a group. Mention it in sign-up posts.
5. **Paid, small and only on proven posts:** boost the Reel with the best sends per reach, never an
   old ad. At most 20 EUR a month, each spend needs Max's yes.
6. **Later:** collaborations with Erasmus / study-abroad creators (needs consent and Max's yes).

## Measure (every Monday)

Read in this order: sends per reach (aim above 1-2%), average watch time and skip rate, saves, profile
visits, follows, waitlist sign-ups (and those with utm_source=waitlist_share). Follower count on its
own is a vanity number. Write one lesson per post that taught something into the learning log.

## Sources

- Keywords Everywhere, confirmed Instagram changes and debunks (read 8 Dec 2026):
  https://keywordseverywhere.com/news/instagram-algorithm-updates/
- SocialPilot, Instagram Reels algorithm (Sept 2026):
  https://www.socialpilot.co/blog/instagram-reels-algorithm
- TechCrunch, Instagram cracks down on undisclosed realistic AI content (2 Dec 2026):
  https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/
- Business Today, 5-hashtag limit (19 Dec 2025):
  https://www.businesstoday.in/technology/news/story/no-more-hashtag-stuffing-instagram-limits-hashtag-usage-to-just-5-per-reel-and-post-507444-2025-12-19
- Windsor.ai Instagram actions (is_ai_generated, trial_params), checked 8 Dec 2026.
