# 01 · The 2024 site in stills: screenshots, printouts and a GIF

<img src="../../../assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** `wilson-lawn-ai-assist` › [`versions/`](../../README.md) › [`01-gohighlevel/`](../README.md) › `stills/` · public (travels to the public twin) · a copy, not a build

## <img src="../../../assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

- **What:** how the GoHighLevel site *looked* on 2026-11-16 (evening, US Eastern), so the new combined site can be compared with it after the live one is gone. `../pages/` keeps the words and HTML; `../forms/` keeps the forms; this folder keeps the look.
- **Asked by** Christopher, Nov 16: "did you get screenshots or maybe PDF web page printouts to later compare to?"
- **Every page** has a full-page desktop screenshot (PNG) and a printed PDF. The home page also has a mobile-width screenshot and a short GIF of its hero slider, the one thing stills lose.
- **Left out on purpose:** the third testimonial card (a family member under 18) was taken out of the page in the browser *before* each capture of the home page, so no picture, PDF or GIF here holds it. See *Kept out*.

## <img src="../../../assets/icons/file-text.svg" width="24" height="24" alt=""> The captures

Times are UTC, 2026-11-17 (the evening of Nov 16 in Pennsylvania). URLs are `https://sites.leadconnectorhq.com/preview/<id>`.

| Page | id | File | Size | Pixels / pages | Captured | Tool |
|---|---|---|---|---|---|---|
| Home, desktop | `4eNJavgKGMm6OpZoVw7k` | [`assets/home-desktop-1920-part1of3.png`](./assets/home-desktop-1920-part1of3.png) | 1.6 MB | 1920 × 3434 | 01:32 | Firecrawl scrape, full-page screenshot action |
| | | [`assets/home-desktop-1920-part2of3.png`](./assets/home-desktop-1920-part2of3.png) | 1.7 MB | 1920 × 3434 | 01:32 | (same screenshot) |
| | | [`assets/home-desktop-1920-part3of3.png`](./assets/home-desktop-1920-part3of3.png) | 730 KB | 1920 × 3434 | 01:32 | (same screenshot) |
| Home, mobile | `4eNJavgKGMm6OpZoVw7k` | [`assets/home-mobile-360.png`](./assets/home-mobile-360.png) | 1.6 MB | 360 × 16478 | 01:34 | Firecrawl scrape (`mobile: true`), full-page screenshot action; pngquant 65-80 |
| Home, hero slider | `4eNJavgKGMm6OpZoVw7k` | [`assets/home-hero-slider.gif`](./assets/home-hero-slider.gif) | 1.4 MB | 800 × 450, 60 frames, ~10 s, loops | 01:35 | headless Chrome (`print-pdf.mjs`), frames joined with Pillow |
| Home, printout | `4eNJavgKGMm6OpZoVw7k` | [`pdf/home.pdf`](./pdf/home.pdf) | 3.3 MB | 7 pages, Letter | 01:38 | headless Chrome `Page.printToPDF` (`print-pdf.mjs`) |
| Free consultation | `Ov2TqKmggMorOdCs46Ab` | [`assets/consultation-desktop-1920.png`](./assets/consultation-desktop-1920.png) | 1.2 MB | 1920 × 1864 | 01:34 | Firecrawl scrape, `screenshot` format, full page |
| Free consultation, printout | `Ov2TqKmggMorOdCs46Ab` | [`pdf/consultation.pdf`](./pdf/consultation.pdf) | 377 KB | 2 pages (the second is blank) | 01:39 | headless Chrome `Page.printToPDF` |
| Thank you | `2jTYIxzxthn0cjcBAGil` | [`assets/thank-you-desktop-1920.png`](./assets/thank-you-desktop-1920.png) | 628 KB | 1920 × 1579 | 01:34 | Firecrawl scrape, `screenshot` format, full page |
| Thank you, printout | `2jTYIxzxthn0cjcBAGil` | [`pdf/thank-you.pdf`](./pdf/thank-you.pdf) | 365 KB | 1 page | 01:39 | headless Chrome `Page.printToPDF` |

Total: 10 captures, 12.6 MB (13,236,507 bytes).

**How.** Each page was loaded fresh (`maxAge` 0), given 4 to 7 seconds to draw, then scrolled top to bottom so lazy pictures and on-scroll animations settled, then captured from the top. Nothing was typed, clicked or sent: no form, no chat widget. The chat bubble ("Hi there, have a question? Text us here.") shows in the corner because the page draws it by itself.

**Why the home desktop screenshot is in three parts.** Whole, it is 1920 × 10302 and 4.1 MB, already a 256-colour palette that pngquant could not shrink. Cut into three equal bands (no overlap, no pixels changed) each part stays under the house limit of 2 MB a picture. Stacked in order they are the whole page.

**Why the PDFs come from Chrome, not Firecrawl.** Firecrawl's MCP tool lists a `generatePDF` action, but its API refused it ("Invalid input"), so the printouts were made on this machine with Google Chrome run headless (a throwaway profile, a mock keychain, no window). [`print-pdf.mjs`](./print-pdf.mjs) is the script. It prints with backgrounds, Letter paper, scale 0.6, and asks GoHighLevel's image service for JPEG at 800 px instead of WebP at 1200 px: Chrome embeds WebP in a PDF uncompressed, which made the home printout 37 MB. The pictures in the PDFs are therefore lighter than on the site; the originals are in `../assets/ghl/`. The text in each PDF is real text, so it can be searched and the public-lane scanner can read it.

**What a printout shows differently.** Print layout is not screen layout: the fixed header repeats, sections break across pages, and the chat bubble lands on several pages. Use the screenshots to compare the look, and the PDFs to read or annotate.

## <img src="../../../assets/icons/triangle-alert.svg" width="24" height="24" alt=""> Kept out, and what is missing

- **The third testimonial card** (element `col-IE5LOAQBrE`: a family member under 18, named and pictured). Before every home-page capture a script removed that one column from the page in the browser, and checked again just before the screenshot or the print that it was gone (it is drawn again on scroll, so it was removed twice). Pixels cannot be searched, so each picture was also looked at: the testimonials show two cards, the owner and the manager. The PDFs' text was checked against the lane's reword list (`.github/public-reword.txt`): no match. Nothing was blurred and no unchanged copy was made; the unchanged rendering that already exists is in `versions/held-back-private/`, which never travels.
- **Animation beyond the hero.** The GIF holds the top of the home page for about ten seconds: the hero slider moving through its photos. The entrance animations further down (fade-ins as sections scroll into view) are not recorded; the stills show each section after it has appeared.
- **Mobile width for the other two pages.** Asked for the home page only.
- **The chat widget opened.** Already kept as pictures in [`../forms/assets/`](../forms/README.md).

<sub>Cost: Firecrawl credits 970 before, 966 after these captures (four scrapes, each reporting 1 credit; the account ledger can settle later, and on Nov 16 it charged 6 for a scrape with browser actions). Headless Chrome cost nothing. Every file here was read by the public-lane tripwire (`scripts/scan-public-lane.sh`) before it was committed.</sub>
