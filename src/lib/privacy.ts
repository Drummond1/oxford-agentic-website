/**
 * The date the Privacy and cookies page last changed, and the `lastmod` the
 * sitemap publishes for `/privacy/`.
 *
 * Read by `astro.config.mjs` and rendered by `src/pages/privacy.astro` as the
 * page's own visible "Last updated" line, so there is one value rather than
 * two. Same mechanism and the same contract as `aboutCopyLastmod` in
 * `src/lib/about.ts` and `homepageCopyLastmod` in `src/lib/home.ts`, for the
 * same reason: `/privacy/` is a composed page with no content file of its own,
 * so nothing can derive its date, and `astro.config.mjs` cannot import a
 * `.astro` file.
 *
 * Why a module of its own: `src/lib/about.ts` already wrote the rule down -
 * `SINGLE_PAGE_SOURCES` in `scripts/indexnow-ping.mjs` maps one file to one
 * URL and cannot express one module serving two pages, so a second page wants
 * a second module rather than a second constant in the first.
 *
 * Why this URL was the last bare one in the sitemap, and why it is now not.
 * On 18 December 2026 it was the only one of 61 sitemap URLs carrying no
 * `lastmod` at all - the other 60 declare their freshness and this one said
 * nothing, so a crawler had no answer for the page linked from every footer on
 * the site. The measured constraint on this domain is crawl budget (Search
 * Console, 24 Aug: 23 indexed, 16 not), and the useful thing a lastmod does
 * for the site's least-changing page is the opposite of what it does for the
 * homepage: a truthful old date says "nothing here since September, do not
 * come back", which is a cheaper answer than silence.
 *
 * **Bump it in the same commit whenever the page's copy changes**, and only
 * then. The value below is what the page has published to readers since the
 * consent banner went in. The one-word edit of 15 December 2026
 * ("cohorts" to "dates", commit 3ebd0f4) changed nothing about what the site
 * collects or sets, and did not move the date the page shows, so it does not
 * move this one either - the house stance on every lastmod here is to
 * understate. Adding this field changes nothing a reader sees, which is why it
 * is not dated today: the `/about/`, `/team/` and `/testimonials/` precedents
 * all recorded the prior content-change date instead.
 */
export const privacyCopyLastmod = '2026-09-29T12:00:00Z';
