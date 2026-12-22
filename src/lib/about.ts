import config from '../../site.config';

/**
 * The date the About page's own copy last changed, and part of the `lastmod`
 * the sitemap publishes for `/about/`.
 *
 * Read by `aboutLastmod()` in `astro.config.mjs`. Same mechanism and the same
 * contract as `homepageCopyLastmod` in `src/lib/home.ts`, for the same reason:
 * `/about/` is a composed page with no content file of its own, so nothing can
 * derive its date, and `astro.config.mjs` cannot import a `.astro` file.
 *
 * It covers the About page's copy wherever that copy lives, which since
 * 4 December 2026 is two files: the prose below and the page shell in
 * `src/pages/about.astro`. **Bump it in the same commit whenever you change
 * the copy in either.** The copy is what it dates, so this constant is not
 * itself copy: moving it, or rewriting this comment, is not a reason to move
 * the date - and neither was lifting the prose into this file, which changed
 * no word a reader sees.
 *
 * Why a module of its own rather than a line in the config, or a shared
 * `page-lastmods.ts` holding `/privacy/`'s too. `scripts/indexnow-ping.mjs`
 * maps `src/pages/about.astro` to `/about/` and this file to `/about/`, so a
 * commit touching both hints at that one URL and nothing else. In the config
 * the contract above would drag a whole-site file into every About-copy commit
 * and submit all 58 - the 8 November measurement on the homepage, where the two
 * files cancelled out. `SINGLE_PAGE_SOURCES` maps one file to one URL and
 * cannot express one module serving two pages, so a second page wants a second
 * module, not a second constant here.
 *
 * Current value: 22 Dec 2026, the cycle that named the consultants day in the
 * origin story. A reader sees that change, so unlike the earlier bump for a
 * sitemap field this one is the day the copy itself moved.
 */
export const aboutCopyLastmod = '2026-12-22T09:00:00Z';

/**
 * The About page's prose, held here so the page and `llms-full.txt` share one
 * copy of it.
 *
 * Why it moved out of the page. A coverage census of `llms-full.txt` against
 * the sitemap on 3 December 2026 found `/about/` the single indexable content
 * page whose own prose appeared nowhere in the file built for answer engines
 * (backlog 171). Six other absent URLs were absent only as URLs - their content
 * is carried by `## People`, `## Outcomes and testimonials` and a section per
 * guide, event and programme - and `/privacy/` is correctly out. `/about/` was
 * the exception, and what was missing was not a list but an argument: the three
 * gaps and the way they compound, the independence statement in the brand's own
 * words, and the setting. The facts were not missing; the positioning was.
 *
 * The alternative was a second copy of these paragraphs inside `src/lib/llms.ts`,
 * which this repo rejects on drift grounds every time. So the prose lives here,
 * in the module that already dates it and already maps to `/about/` alone in
 * `scripts/indexnow-ping.mjs`, and both surfaces read it.
 *
 * Plain strings, not markup, because the two consumers render differently: the
 * page wraps each in a `<p>`, the full-text file emits each as a paragraph. Any
 * paragraph that needs a link therefore stays in the page template - which is
 * why the navigational paragraph naming the bootcamps, the events page and the
 * guides is not here. It is also the one paragraph an engine loses nothing by:
 * every page it points at has a section of its own in `llms-full.txt`.
 */
export const aboutStory = [
  /*
   * Cut on 15 Dec 2026 at Drummond's request ("reduce unnecessary text, use my
   * tone of voice"). Five paragraphs became four. The gaps stay - the first
   * day, the second brain, the coding day and, since 22 Dec 2026, the
   * consultants day - because this is the one page that says why the
   * organisation exists, and `llms-full.txt` reads it. "No coding" stays
   * paired with what replaces it, per the message house.
   *
   * The consultants line went on sale on 14 Dec 2026 and this paragraph still
   * counted "two more days" eight days later, on the page whose own footer
   * lists that day and whose sibling `/bootcamps/` calls them four. That is
   * backlog 14 exactly - the About origin story is one of the surfaces that
   * keeps describing the old product when a line launches, and it was last
   * swept for the Coding Bootcamp on 17 Oct 2026. Every clause of the new one
   * comes from that programme's own file: "consultants and small business
   * owners" is its name and its `whoFor`, and "the systems that run your week"
   * is its `description` and `shortPitch`. No new fact, and no count that
   * claims a day has run: the verb is deliberately not "followed", because the
   * consultants day is still upcoming. Its date is deliberately not typed
   * here - `check-dates.mjs` forecasts the files that type it, and a code
   * comment in that list is a false lead.
   */
  'Oxford has plenty of people who understand AI. What it lacked was a day where you actually build something.',
  'Most senior people have read widely and still never chained three AI steps together on a task they own.',
  'So the format is narrow - one day, one real task each, a small room. You leave with something running, and the pattern to build the next one.',
  'Three more days came out of that: one to build a second brain of your own context, one to build and ship software with coding agents doing the typing, and one for consultants and small business owners, built around the systems that run your week. None of them expects you to arrive able to code.',
];

/*
 * The independence statement was removed from the page on 15 Dec 2026 at
 * Drummond's request. It still stands in llms.txt, llms-full.txt's site
 * summary and `Organization.disambiguatingDescription` in the config.
 */

/** The setting, which the venue band carries above its photographs. */
export const aboutSetting = 'Most days run in Oxford colleges - a working day, somewhere worth travelling to.';

/**
 * The hero subline on /about/. It used to be `brand.longDescription`, a
 * 90-word paragraph listing every bootcamp, which the story below then said
 * again. The long version stays in the config for the footer and llms.txt.
 * Added 15 Dec 2026.
 */
export const aboutSubline = 'One-day, hands-on AI bootcamps in Oxford for business leaders. Small rooms, your own work.';
