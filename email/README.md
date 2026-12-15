# Luar emails (Brevo)

Two emails, sent through Brevo by the n8n workflow "Luar waitlist welcome (Airtable)".
Both use the existing Luar mark and wordmark from the app's email kit (`luarapp.app/email/luar-mark-v2.png`)
and the same colours, fonts and drawings. No new logo was drawn.

| File | What it is | Brevo type |
|---|---|---|
| `welcome-brevo.html` | Welcome, sent once to each new waitlist sign-up | Transactional template |
| `newsletter-issue-01-brevo.html` | The Luar Postcard No. 1 (approved 10 Dec, v2) | Campaign |
| `newsletter-template-brevo.html` | Blank issue: copy it for each new issue, fill the `[ ]` slots | Campaign |
| `assets/` | Images the emails load | Upload to Brevo's image library, or serve from this repo |

## Welcome email

- **Subject:** You're on the Luar list ✈️
- **Preview text:** Here's what happens next, and one quick question.
- **Sender name:** Luar
- **From / reply-to:** a mailbox on an authenticated domain that someone reads (replies are the point of the ask).
- **Personalisation:** `{{ params.FIRSTNAME | default : "there" }}`. n8n must pass `params: { FIRSTNAME: <first word of Name> }`. Empty names fall back to "there".
- Setup in Brevo: Transactional → Templates → New → "Paste your code", paste `welcome-brevo.html`, set subject and sender, activate, note the template ID for n8n.

## Newsletter (The Luar Postcard)

- **Subject (No. 1):** Your group chat called.  **Preview:** It wants a trip.
- Rules (approved by Max, 10 Dec): about 70 words, one GIF, one sticker, blue only on the button, no launch dates, English only, at most once a month.
- **Only send to people who confirmed newsletter consent** (double opt-in on the site) and have not unsubscribed. Joining the waitlist is not consent to the newsletter.
- Footer uses Brevo's `{{ unsubscribe }}` and `{{ mirror }}` tags. Replace `[COMPANY LEGAL NAME, POSTAL ADDRESS]` before the first send (required in Germany and Spain).
- Image URLs for the GIF and sticker point at this repo's `main` branch (`raw.githubusercontent.com/.../email/assets/`). They work once this folder is on `main`. Uploading them to Brevo's image library and swapping the URLs is the more robust option.
- To make a new issue: copy `newsletter-template-brevo.html`, replace every `[ ]` slot, keep the footer as is.

## Previews

Mobile renders are in the project files folder `email/` (`welcome-brevo-mobile.png`, `newsletter-issue-01-brevo-mobile.png`).

## n8n + Brevo setup (built 15 Dec 2026, both workflows OFF)

**Kill switch is ON (15 Dec, Max's ask).** Nothing can reach Brevo, even if a workflow is activated or credentials are added:
- Welcome workflow: "Send welcome via Brevo", "Mark welcome Sent" and "Mark welcome Failed" are disabled.
- Newsletter sync: "Add to Brevo newsletter list" and "Tick In Brevo List" are disabled.
The Airtable write-back nodes are disabled too, because a disabled n8n node passes items straight through and would otherwise mark contacts Sent without sending.

**To switch on later:** finish the one-time setup below, then in each workflow select the disabled nodes, press D (or right-click → Activate) to re-enable them, save, and toggle the workflow Active.

Workflows in n8n (luarapp.app.n8n.cloud), both inactive:
- **Luar waitlist welcome (Airtable)** `G0V6PdFxvH5dKFkk`: every 5 min, new Contacts with empty "Welcome Email" get the Brevo welcome template, then Sent/Failed is written back.
- **Luar newsletter list sync (Airtable to Brevo)** `u9Bo15pnTYXhKwhz`: hourly, Contacts with "Newsletter" = Confirmed and "In Brevo List" unticked are added to the Brevo newsletter list, then ticked.
- Issues are sent from Brevo's campaign editor to that list (free plan: 300 emails a day). Brevo handles unsubscribes itself and never re-adds an unsubscribed contact.

Airtable Contacts got two fields for this: **Newsletter** (Confirmed / Unsubscribed) and **In Brevo List** (checkbox).
Only mark Newsletter = Confirmed for people who confirmed by double opt-in on the site.

### One-time setup (free)
1. Brevo: create the free account; Senders, Domains → add and authenticate `luarapp.app` (DNS records); add the sender (name "Luar", a mailbox someone reads).
2. Brevo: Transactional → Templates → paste `welcome-brevo.html` → note the template ID. Contacts → Lists → create "Luar Postcard" → note the list ID.
3. Brevo: SMTP & API → create an API key.
4. n8n: Credentials → add **Brevo** (API key) and **Airtable** (personal access token for the "Waitlist & Marketing Hub" base). Pick them on every node of both workflows.
5. n8n: in the welcome workflow set the template ID (node "Send welcome via Brevo"); in the sync set the list ID (node "Add to Brevo newsletter list").

### Before switching on
- Welcome: the app already sends its own thank-you to every sign-up. Switch that off first (luarapp change) or people get two. Move the Created cut-off date in "Find unwelcomed contacts" to the switch-on moment.
- Newsletter: nothing fills "Newsletter" automatically yet. Consent lives in the app's database (`waitlist.news_confirmed_at`); the site's Airtable sync needs to carry it (luarapp change), or set it by hand.
