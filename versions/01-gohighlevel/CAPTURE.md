# GoHighLevel capture — Wilson's Lawn Maintenance

Captured 2026-11-04T16:52:33Z by `scripts/capture-ghl.sh` from <https://app.gohighlevel.com/v2/preview/4eNJavgKGMm6OpZoVw7k> (a plain HTTPS fetch; the preview is server-rendered).
Pages are discovered by following `/preview/<id>` links from the first page. Nothing else is followed.

## Pages

| id | title | visible words | bytes | sha256 |
|----|-------|---------------|-------|--------|
| `2jTYIxzxthn0cjcBAGil` |  | 69 | 177353 | `3f8938c624f7c45c259c028a98dbdc5b61927967c2c3c68fda26fd44cc574c78` |
| `4eNJavgKGMm6OpZoVw7k` | Wilson's Lawn Maintenance | 1036 | 624704 | `c13627ad7ec50fde83f60daf154c3b5c710894e7f6db6affb366da6b5ddff368` |
| `Ov2TqKmggMorOdCs46Ab` |  | 78 | 176967 | `e0630e7e56b15eee7aaed6654deb57979d76742f328afe54e685cc18c9f64717` |

Each page is kept three ways: `pages/<id>.html` as served, `pages/<id>.txt` as visible text, `pages/<id>.meta` as the record.

## Pictures

30 pictures referenced (`images.txt`).
Downloaded into `assets/ghl/`.

## Reading it

A low visible-word count on a page means GoHighLevel served a JavaScript shell rather than the page: fall back to a browser capture.
The public-lane tripwire (`scripts/scan-public-lane.sh`) reads every file here before any of it may travel to the public twin.

## Cross-check, 2026-11-16 (Firecrawl, and a fresh plain fetch)

Added by hand, not by `capture-ghl.sh`, which rewrites this file on a re-run: carry this section over if it does.

**The crawl could not run, by the site's own rule.** `https://sites.leadconnectorhq.com/robots.txt` says `User-agent: *` / `Disallow: /` (only `facebookexternalhit` and `AITrainingBot` are allowed), and every page sends `robots: noindex`. Firecrawl's map and crawl honour both: the map returned 0 URLs (1 credit), and the crawl (start at the home page, limit 3, paths `^/preview/`, sitemap skipped) returned 0 pages (0 credits). It was not forced. A single named page can still be scraped, which is how [`forms/`](./forms/README.md) was captured.

The cross-check was done three other ways instead:

1. **A fresh plain fetch** (`capture-ghl.sh` into a scratch folder, 2026-11-16T18:47:52Z) found the same three pages, with the same visible words (1036 / 78 / 69). Each page's visible-text sha256 is identical to the committed `pages/<id>.txt`, after the lane's reword for the home page. Only the HTML grew (home 624,704 → 628,796 bytes, consultation 176,967 → 177,827, thank-you 177,353 → 178,211). The growth is in GoHighLevel's page state; no visible word changed.
2. **Links in the rendered pages.** Every `/preview/<id>` link in the JavaScript-rendered home, consultation and thank-you pages points to the same three ids. The link-follower missed nothing.
3. **Rendered text against served text**, using `capture-ghl.sh`'s own text extraction on Firecrawl's `rawHtml`:

| id | served words | rendered words | rendered visible-text sha256 | served line not in rendered | added by JavaScript |
|----|----|----|----|----|----|
| `4eNJavgKGMm6OpZoVw7k` | 1040 | 1056 | `fc0972a2bc5f67f03383ec73e9dba0dd370c080bc5a3f5d263345fdd2402b327` | `[email protected]` (decoded to the footer address) | the footer address; the chat widget ("Have a question?", "Choose a chat option to get started.", two options) |
| `Ov2TqKmggMorOdCs46Ab` | 78 | 682 | `8850c3bba9ae6b22204de955aa928de5f7046d73113f6916fbff6eb83651b36c` | `[email protected]` | the footer address; Cloudflare Turnstile's messages; the phone field's country list |
| `2jTYIxzxthn0cjcBAGil` | 69 | 76 | `5452f54e76f1fdbffaf6208e15dc1212d910354833594d4e3d251130788a4991` | `[email protected]` | the footer address; the chat bubble ("Hi there, have a question? Text us here.") |

(Served words are counted on the committed `.txt`, so the home page's 1040 differs from the 1036 recorded above: the held-back card's words were replaced by the lane's stand-ins, which changes the count.) Nothing a visitor reads is missing from the plain capture except what JavaScript draws. That is now kept in [`forms/`](./forms/README.md).
