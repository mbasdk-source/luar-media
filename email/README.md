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
