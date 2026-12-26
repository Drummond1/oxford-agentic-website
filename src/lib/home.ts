import config from '../../site.config';

/**
 * The date the homepage's own copy last changed, and the `lastmod` the sitemap
 * publishes for `/`.
 *
 * Read by `homepageLastmod()` in `astro.config.mjs`. It lives here, beside the
 * copy it timestamps, rather than in the config - a date recorded in the file
 * you are already editing is one you can see while you edit it.
 *
 * It covers the homepage's own three sources: this file, `src/pages/index.astro`
 * and `src/components/HomeSections.astro`. Those three have no `updatedDate`
 * because they are code, not content, and CI clones at depth 1 so git cannot
 * supply a per-file date either. Recorded by hand, exactly as `updatedDate` is
 * on the 40 content files.
 *
 * **Bump it in the same commit whenever you change the copy in one of those
 * three.** The copy is what it dates, so this constant is not itself copy: moving
 * it, or rewriting this comment, is not a reason to move the date. If you forget
 * a real copy change, the homepage's lastmod understates, which is the safe
 * direction: a crawler is told less recently than the truth, never more.
 *
 * Deliberately NOT covering the components the homepage shares with every other
 * page (Hero, EventCard, Faq, the layout): a change to those moves 63 pages, and
 * claiming it moved only this one would be the same lie in the other direction.
 *
 * Moved here from `astro.config.mjs` on 8 November 2026, and the move is the
 * whole point of it. `scripts/indexnow-ping.mjs` maps each of the three sources
 * above to `/` alone, but while the date sat in the config, the contract above
 * dragged `astro.config.mjs` into every homepage-copy commit - and that file is
 * whole-site by default, because it also holds the sitemap filter and the
 * lastmod derivations. So the two files cancelled out and all 55 sitemap URLs
 * were submitted for a change that moved one page. Measured that day: 55 URLs
 * for a commit whose blast radius was 5 of 198 files in `dist`. Keep this
 * constant out of the config, and a homepage-copy commit hints at `/` and
 * nothing else.
 */
export const homepageCopyLastmod = '2026-12-15T12:00:00Z';

/**
 * The homepage headline, set verbatim by the message house of 13 August 2026.
 *
 * It lives here for the reason the FAQ below does: two things need it at once.
 * The <Hero> on every homepage variant renders it, and `src/pages/og/[key].png.ts`
 * paints it into the 1200x630 card that LinkedIn, X, WhatsApp and Slack show when
 * anyone shares the site. Until 17 November 2026 those were two separate string
 * literals, so when the message house replaced the positioning in August the hero
 * moved and the card did not: the card kept rendering the superseded
 * "Build agents. In a day. In Oxford." for three months. Nothing caught it,
 * because the stale copy was a build-time string that renders into a PNG - no
 * grep of `dist`, no HTML scan and no link or schema check can see inside it, and
 * the 25 August sweep that declared that headline "gone everywhere" was reading
 * rendered prose.
 *
 * One copy, imported twice, is what stops that happening again. Change it here
 * and both surfaces move together.
 */
export const homeHeadline = 'Build impactful agentic AI workflows';

/**
 * The homepage FAQ, shared by every homepage variant.
 *
 * It lives here rather than in a page because two things need it at once: the
 * <Faq> accordion in the markup, and the FAQPage node in the JSON-LD graph. A
 * copy in each page would eventually answer the same question two ways, and
 * the version crawlers read is the one nobody proofreads.
 *
 * Questions are phrased the way a person would actually ask them — PRD §13.
 */
export const homeFaqs = [
  {
    q: `What is ${config.brand.name}?`,
    a: `Hands-on AI training in Oxford for business leaders - four one-day bootcamps, each in a small room. You leave with something you built, and nobody needs to arrive able to code. Nothing is hand-waved either.`,
  },
  // Audience line widened 26 Dec 2026. The three groups named here were
  // "senior public-sector staff" alone, while the Agentic programme page's own
  // `whoFor` has published "Consultants and senior public-sector, NHS and
  // university staff" since launch, and all five Agentic cohort pages carry
  // "Consultants, and senior NHS, university and public-sector staff". So two of
  // the three groups were missing from the one page answer engines actually
  // reach. Asked that night whether a hands-on agentic AI day suits a university
  // researcher or research manager, an engine answered "the best match for your
  // criteria is the Oxford Agentic bootcamp", cited this homepage and nothing
  // else of ours, and then qualified it - "it is pitched at business leaders
  // rather than research staff, so check the fit before booking" - and closed by
  // sending the buyer to a university staff development unit. No new fact: the
  // words are the programme page's, and nothing else on this page moves.
  {
    q: 'Who are the bootcamps for?',
    a: 'Senior people who already use AI daily and are still doing the work by hand. Founders, directors, consultants, operations leaders, and senior public-sector, NHS and university staff. Engineers are welcome too.',
  },
  {
    q: 'Who is it not for?',
    a: 'Anyone after an overview of AI - this is a build day, not a briefing. You need a real task from your own work, and a laptop you can install software on.',
  },
  {
    q: 'Do I need to be technical?',
    a: 'No. Nothing on the day needs code, and someone is on hand. We also cover where workflows break and how you would notice.',
  },
  {
    q: 'What do I need to bring?',
    a: 'A laptop you can install software on - work laptops often block this, so it is worth checking first. Each bootcamp page says what else to bring.',
  },
  {
    q: 'Where in Oxford are the events held?',
    a: 'In Oxford colleges and museums, and at Oxford North. The Oxford Agentic Bootcamp is at Jesus College on 28 January 2027. The consultants and small business owners day (20 January 2027) and the Coding Bootcamp (4 March 2027) are at Oxford North. Each event page confirms its venue.',
  },
  {
    q: 'Which organisations is Oxford Agentic affiliated to?',
    a: 'Oxford Agentic currently operates as an independent organisation.',
  },
  {
    q: 'Is one day really enough?',
    a: 'For one thing done properly, yes. There is no tour of the field - you build one workflow and leave with the pattern to build the next.',
  },
  {
    q: 'Can I bring my team?',
    a: 'Yes - and if two of you come, bring the same task. Email hello@oxfordagentic.com and we will arrange it.',
  },
  {
    q: 'What if I book but cannot make the date?',
    a: 'Tickets are not refundable, but your place moves to a future date at no charge - just let us know.',
  },
  {
    q: 'How much does it cost?',
    a: 'The price is on each upcoming event’s booking page, with any early-bird rate. To pay by invoice, email hello@oxfordagentic.com.',
  },
];
