# 01 · The 2024 site's forms, rendered

<img src="../../../assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** `wilson-lawn-ai-assist` › [`versions/`](../../README.md) › [`01-gohighlevel/`](../README.md) › `forms/` · public (travels to the public twin) · a copy, not a build

## <img src="../../../assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

- **What:** the forms of the GoHighLevel site as a browser draws them, kept beside the plain capture in `../pages/`. The plain capture keeps what the server sends; this folder keeps what the browser's JavaScript adds after the page loads.
- **When:** 2026-11-16, 18:52 to 18:59 UTC.
- **How:** Firecrawl `scrape`. Each page was loaded in Firecrawl's browser and left 5 seconds to draw (`waitFor` 5000 ms, `maxAge` 0 for a fresh load). Each scrape kept markdown, `rawHtml` and a screenshot. [`browser-collector.js`](./browser-collector.js) then listed every form, field and button, including inside the chat widget's shadow roots. The only clicks were the chat widget's own launcher and its two chat options. **Nothing was typed into any field and no form was sent.**
- **Found:** two forms, not three. The consultation page has **one** form: the newsletter wording is the heading beside it, not a second form. The home page has no contact form. Its "CONTACT US" menu item links to the consultation page. What the home page's JavaScript draws is GoHighLevel's **chat widget**, which offers two ways to reach the business.

## <img src="../../../assets/icons/file-text.svg" width="24" height="24" alt=""> What each form asks

### 1. The consultation form (consultation page, `Ov2TqKmggMorOdCs46Ab`)

Beside the heading "Join The Yielding High Quality Outcomes" ("Stay up-to-date with our newest events, seasonal specials, promotions, and health news."). It is GoHighLevel form-builder element `form-ef-59j_EbP`. There are no field labels; each field shows only its placeholder.

| Field (`name`) | Type | Placeholder | Required |
|---|---|---|---|
| `first_name` | text | First Name | no |
| `last_name` | text | Last Name | no |
| `email` | email | Email\* (with an envelope icon) | **yes** |
| `phone` | tel | Phone\* (a country picker set to United States +1: the US, UK, Canada and Australia first, then 244 countries) | **yes** |
| `edkIyMcxUmssOrrpsAnc` (a custom field) | textarea | Additional Comments | no |

- **Button:** "Claim Your Free Consultation Call" (submit).
- **Added by JavaScript:** a Cloudflare Turnstile bot check (a hidden `cf-turnstile-response` field and its "Verifying..." messages) and the phone country list. The five fields and the button are already in the server's HTML (`../pages/Ov2TqKmggMorOdCs46Ab.html`). "Required" is the form's own `data-required` flag.
- **Where it sends:** the form has no `action`; GoHighLevel's script posts it. The endpoint and the page shown afterwards were not tested (unverified). The thank-you page reads "Someone will be calling you in 2 minutes".
- Below the button sits the template leftover named in [`../README.md`](../README.md) ("Chase HighLevel Sandbox", a broken picture and its caption).

Record: [`consultation-form.json`](./consultation-form.json) · page: [`Ov2TqKmggMorOdCs46Ab.rendered.html`](./Ov2TqKmggMorOdCs46Ab.rendered.html), [`.rendered.md`](./Ov2TqKmggMorOdCs46Ab.rendered.md) · picture: [`assets/consultation-page-full.jpg`](./assets/consultation-page-full.jpg)

### 2. The chat widget (home page; also on the thank-you page)

The home page's custom-code block loads `widgets.leadconnectorhq.com/loader.js` (chat widget id `687cedffafd5321df2f86a5c`). It draws a bubble in the bottom-right corner: "Hi there, have a question? Text us here." The rendered thank-you page shows the same bubble. The consultation page has none. The avatar is GoHighLevel's stock picture (`defaultAvatar.png`), not a person from the business.

- **Opened:** "Have a question?" · "Choose a chat option to get started." Two buttons: **Chat via SMS/Email** and **Chat via Live Chat**.
- **Chat via SMS/Email:** "Enter your question below and a representative will get right back to you."

  | Field (`name`) | Type | Placeholder | Required in the HTML |
  |---|---|---|---|
  | `name` | text | Name | not marked |
  | `phone` | tel | Phone (country picker, United States +1) | not marked |
  | consent | checkbox, **ticked when drawn** | "By submitting you agree to receive SMS or e-mails for the provided channel. Rates may be applied." | `aria-required="true"` |

  Button: "Send". Two hidden fields, `website` and `company`, sit off-screen as a trap for bots. No message box was drawn at this step. Any checks the widget runs before sending live in its script and were not tested (unverified).
- **Chat via Live Chat:** the same greeting with a timestamp, then a message box ("Type a message") with buttons to attach files, record a voice note, and send. The widget asks for no name or contact details before the first message, as drawn.

Record: [`chat-widget.json`](./chat-widget.json) (each step, in order) · page: [`4eNJavgKGMm6OpZoVw7k.rendered.html`](./4eNJavgKGMm6OpZoVw7k.rendered.html), [`.rendered.md`](./4eNJavgKGMm6OpZoVw7k.rendered.md) · pictures: [`assets/home-chat-1-choose-option.jpg`](./assets/home-chat-1-choose-option.jpg), [`assets/home-chat-2-sms-email-form.jpg`](./assets/home-chat-2-sms-email-form.jpg), [`assets/home-chat-3-live-chat.jpg`](./assets/home-chat-3-live-chat.jpg)

## <img src="../../../assets/icons/layers.svg" width="24" height="24" alt=""> What is here

| File | What it is |
|---|---|
| `<id>.rendered.html` | Firecrawl's `rawHtml`: the page after its JavaScript ran (the home page's ends with the chat widget open) |
| `<id>.rendered.md` | Firecrawl's markdown of the same page |
| `consultation-form.json`, `chat-widget.json` | what `browser-collector.js` returned: every field and button with its attributes, and each form's HTML as drawn (style blocks left out) |
| `scrapes.json` | one record per scrape: URL, status, Firecrawl scrape id, what was kept |
| `assets/*.jpg` | the screenshots, saved as JPEG (82%) to stay under the house limit of 2 MB a picture |
| `browser-collector.js` | the collector, to run the pass again |

The thank-you page (`2jTYIxzxthn0cjcBAGil`) has no form; its rendered copy is here for the cross-check in [`../CAPTURE.md`](../CAPTURE.md).

## <img src="../../../assets/icons/triangle-alert.svg" width="24" height="24" alt=""> Kept out of this copy

- **The family member's testimonial card**, as in `../pages/`. In the home page's rendered HTML and markdown, the name, the quote and the picture's file name are replaced by the same words the public lane uses ("Team member", "Words kept out of this copy", "removed-from-this-copy"). The page exactly as rendered is in `versions/held-back-private/forms-2026-11-16/`, which never travels.
- **Nothing else.** Rendered, the footer shows its email address in plain text; the plain capture showed `[email protected]`. The same address was already in plain text in the page state of `../pages/*.html`, so nothing new travels. It is not the address `../README.md` names as the business's real email, and the link behind it is `mailto:Mail`. Both are for Jeff to fix or leave behind.

<sub>Cost: 26 Firecrawl credits. The four scrapes with browser actions were charged 6 each, although each reported 1; the plain scrape of the thank-you page cost 1; the map and the crawl found nothing and cost 1 and 0 (see `../CAPTURE.md`). Every file here was read by the public-lane tripwire (`scripts/scan-public-lane.sh`) before it was committed.</sub>
