# Which country sees what

Decided 24 Dec 2026, after Max noticed our English content was reaching the wrong countries ("Ok you decide what to do with this information"). Applies to Instagram and TikTok.

Changed 25 Dec 2026: the US and Canada are target markets next to the UK and Ireland. Max: "Make sure we also create content for other markets. US and Canada for instance. If we post anything we should also target them as audience". This replaces the 24 Dec rule "UK and Ireland only". Later the same day Max added: "I also would like something in Germany and in Spain. but this can not land on our insta and tiktok page". So German and Spanish cities join the rotation in our English posts, and German and Spanish versions run only as ads that stay off our pages.

## What we measured (24 Dec 2026)

| | Who saw it |
|---|---|
| TikTok Promote, 23-24 Dec, EUR 5.99 | 99% Latin America (Peru 50%, Argentina 19%, Colombia 14%, Mexico 12%, Chile 4%); Spain under 1% |
| TikTok unpaid, the 21 Dec video (312 views, the only one with country data) | Germany 79%, Austria 7%, Switzerland 3%, UK 2% |
| Instagram ads, 13-24 Dec, EUR 52.54, one ad set for UK, Ireland, Spain and Germany | about 95% of spend went to Spain |

Paid delivery drifts to the cheapest country it is allowed to use. Unpaid TikTok uses, among other signals, the region a video was posted from and the author's language setting ([TikTok](https://www.tiktok.com/transparency/recommendation-system/?lang=en)).

## Rules

1. **English ads run in the US, Canada, the UK and Ireland.** Two ad sets with half the budget each: US + Canada, and UK + Ireland. Under about EUR 10 in total the budget is too small to split, so use one ad set with all four and report the split. Never add other countries. These rules give no permission to spend: every spend still needs Max's yes.
2. **TikTok Promote always uses a Custom audience** with the US, Canada, the UK and Ireland picked by hand. Never Automatic.
3. **Name cities from the target markets in unpaid posts.** Where a video names home cities, at least one friend lives in one of our markets (US, Canada, UK, Ireland, Germany, Spain), and that city is on screen, in the caption and in one hashtag. Of every four videos in a row on a channel, at least two have a friend in the US or Canada (New York, Chicago, Austin, Toronto, Vancouver...), at least one has a friend in the UK or Ireland, and at least one has a friend in Germany or Spain (Berlin, Munich, Madrid, Barcelona...). One video can cover several (New York, London and Berlin, or Madrid and Berlin). The other friends and the destination still vary around the world. Do not force a city into a video that names none; put it in the caption instead.
4. **Write hooks that work on both sides of the Atlantic.**
   - Say "trip", "bachelor party" and "bachelorette", not "holiday", "stag" or "hen".
   - Write dates as words ("April 23 to 25"), never 23/4.
   - "Erasmus" means little in North America. Keep Erasmus videos for Europe, and use "study abroad" when the group is American or Canadian.
   - Good North American angles: college friends who moved to different cities, hometown friends, and long weekends. 2027 dates: MLK Day (US) Mon January 18, Presidents' Day (US) and Family Day (most of Canada) Mon February 15, Victoria Day (Canada) Mon May 24, Memorial Day (US) Mon May 31.
   - Every route named on screen is direct and checked. No prices, and never say the app is out already.
5. **One account per app, in English.** German and Spanish cities appear in English posts. No separate German or Spanish accounts until the app speaks those languages. Duolingo works the same way round: its English global account also covers the UK, and Germany got its own account with a local agency behind it ([W&V](https://www.wuv.de/Themen/Social-Media/Duolingo-Deutschland-wird-auf-Tiktok-zur-viralen-Sensation)). Local accounts need local people and a local product.
6. **German and Spanish versions are ads only, never posts.** Each runs in one country in its own ad set, and always says that the app is in English.
   - Instagram: upload the video as an ad (Windsor `create_ad_video` with `video_url`, then `create_ad`). It is shown to the chosen country and does not appear on our grid. Never use "boost post" for these, because that needs a public post.
   - TikTok: Promote needs a public video on our page, so never use it for these. TikTok Ads Manager has an "Only show as ad" option, but the guides describe it for business accounts and ours is personal. Not tested yet, so German and Spanish start on Instagram.
7. **Every results check splits by country**, paid and unpaid apart. Paid: TikTok `report_integrated_get`, `report_type` AUDIENCE, `data_level` AUCTION_ADVERTISER, dimensions `advertiser_id` + `country_code`; Meta through Windsor `facebook` with the `country` field. Unpaid TikTok: Windsor `tiktok_organic`, `video_audience_countries_country` and `_percentage` (often empty under a few hundred views).

## Posting time

| Madrid | London | New York, Toronto | Los Angeles, Vancouver |
|---|---|---|---|
| 19:00 (now) | 18:00 | 13:00 | 10:00 |
| 21:00 | 20:00 | 15:00 | 12:00 |
| 23:00 | 22:00 | 17:00 | 14:00 |

**Keep 19:00 for now.** It is early evening in the UK and lunchtime on the US East Coast. Published studies disagree on the best hour, and so far our unpaid viewers are mostly in Europe, so a later slot would give up a good hour there without proof that North America is watching. Ads are not affected: they run all day in each country.

**When to test 23:00:** once the US and Canada are at least a quarter of unpaid viewers on videos with country data. Then post four videos with North American friends at 23:00 and compare unpaid views and watch time with four at 19:00. The weekly review checks this.

**What we cannot control:** nobody can choose the countries for an unpaid post. City names, wording and hashtags only help. Only paid posts can be aimed.

## Spanish and German caption test (January 2027)

**Question:** do captions in people's own language make an English-only app more interesting, enough to be worth the extra work?

- **Video:** the one with the best unpaid watch time among those live from 26 Dec to 10 Jan. No Christmas or New Year video, and no video whose joke depends on English wordplay. Picked on Mon 11 Jan.
- **Versions:** the same film and music. Only the on-screen words, any spoken line and the caption change. Spanish is the Spanish of Spain; German is informal ("ihr"). Written fresh, not translated word for word. Both end with "App auf Englisch" / "App en inglés" on screen and in the caption.
- **Set-up:** four Instagram ad sets, one country each: Spain in Spanish, Spain in English, Germany in German, Germany in English. Same ages (20-35), placements, days and budget, so language is the only difference. Never mixed countries.
- **Budget to ask for:** EUR 20 in total, EUR 5 per ad set, over four days (proposed 13 to 16 Jan). Nothing runs before Max says yes.
- **Read:** cost per website click first, then the share watched to the end. Sign-ups are reported, but at this size they will be too few to decide on.
- **Decision:** a language wins if its cost per click is at least 30% lower than English in the same country and its watch-through is not worse. A winner gets localised captions on the best video each month. No clear winner means we stay in English. Separate Spanish or German accounts are considered only after the app supports the language.
