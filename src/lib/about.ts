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
   * The opening gap, and the h1 above it states the same thing: the city is
   * thick with people who understand AI, and understanding is not building.
   */
  'Oxford has no shortage of people who understand AI - courses, diplomas, reading groups, panels. What was missing was a day where you actually build the thing.',
  'Senior people arrive having read widely, and have still never chained three AI steps together on a task they own. Nobody ever sat them down for a day and got them through the first one.',
  'So the format is narrow: one day, one real task each, a small room. Everyone leaves with something running, and the pattern to build the next one.',
  'Behind that sits a second gap: most AI tools know nothing about you. That has its own day - building the store of your own context those tools draw on.',
  /*
   * The third line - the Agentic Coding Bootcamp, on sale since 25 Sept 2026 -
   * was missing from the origin story, which still described exactly two gaps
   * and two days. Backlog 14 names this page as one of the surfaces that
   * silently keeps describing the old product when a line launches, and it was
   * the one still unswept for this line. Every clause is drawn from the coding
   * programme file's own capsule, description and FAQs. Added 17 Oct 2026.
   */
  'And a third: plenty of people have never built and shipped something of their own. That has its own day too, with coding agents doing the typing. None of the days expects you to arrive able to code.',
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
  `${config.brand.name} is independent - no affiliation with the University of Oxford, its colleges, or any other institution. We hire the city’s rooms because they are good rooms. The name is about the city, not a university credential.`;

/** The setting, which the venue band carries above its photographs. */
export const aboutSetting =
  'Most of the events run in Oxford colleges - a working day, but somewhere worth travelling to.';
