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
 * Current value: commit 49aced1, 24 Nov 2026 08:10:36 UTC, which added the
 * prose link to `/guides/`. Deliberately not today's date - adding a sitemap
 * field changes nothing a reader sees, and the `team` and `testimonials`
 * precedents both recorded the prior content-change date.
 */
export const aboutCopyLastmod = '2026-12-15T12:00:00Z';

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
   * tone of voice"). Five paragraphs became four. The three gaps stay - the
   * first day, the second brain and the coding day - because this is the one
   * page that says why the organisation exists, and `llms-full.txt` reads it.
   * "No coding" stays paired with what replaces it, per the message house.
   */
  'Oxford has plenty of people who understand AI. What it lacked was a day where you actually build something.',
  'Most senior people have read widely and still never chained three AI steps together on a task they own.',
  'So the format is narrow - one day, one real task each, a small room. You leave with something running, and the pattern to build the next one.',
  'Two more days followed: one to build a second brain of your own context, and one to build and ship software with coding agents doing the typing. None of them expects you to arrive able to code.',
];

/**
 * The independence statement.
 *
 * It was on the homepage FAQ, the privacy page and `llms.txt`, but not on the
 * one page whose job is saying what this organisation is - a third-party event
 * directory had taken the trouble to state it about us before we stated it
 * ourselves. The first sentence matches the homepage FAQ verbatim so the two
 * cannot drift. Added to the page 11 Oct 2026.
 */
export const aboutIndependence =
  `${config.brand.name} is independent - no affiliation with the University of Oxford, its colleges, or any other institution. We hire the city’s rooms because they are good rooms.`;

/** The setting, which the venue band carries above its photographs. */
export const aboutSetting = 'Most days run in Oxford colleges - a working day, somewhere worth travelling to.';

/**
 * The hero subline on /about/. It used to be `brand.longDescription`, a
 * 90-word paragraph listing every bootcamp, which the story below then said
 * again. The long version stays in the config for the footer and llms.txt.
 * Added 15 Dec 2026.
 */
export const aboutSubline = 'One-day, hands-on AI bootcamps in Oxford for business leaders. Small rooms, your own work.';
