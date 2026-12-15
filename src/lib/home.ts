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
export const homepageCopyLastmod = '2026-12-14T16:30:00Z';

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
    /*
     * This answer used to be `config.brand.description` verbatim. That string is
     * the canonical entity description reused off-site (PRD §13) and still
     * describes the agentic day alone — so once the Second Brain Bootcamp
     * launched, the single most quoted answer on the site described half the
     * business. The entity string is Drummond's to change, because it must move
     * in step with Luma and LinkedIn; this answer is site copy, and being
     * complete matters more here than being identical.
     *
     * It happened a second time with the Coding Bootcamp (launched 25 Sept
     * 2026, swept here 15 Oct): this answer still said "two one-day bootcamps"
     * three weeks later. Five answers below name the product line explicitly -
     * this one, who the bootcamps are for, what to bring, the venues, and what
     * you leave with. When a fourth line launches, change all five in the same
     * commit.
     */
    q: `What is ${config.brand.name}?`,
    a: `${config.brand.name} runs in-person, hands-on AI training in Oxford for business leaders, across four one-day bootcamps. The Oxford Agentic Bootcamp is where you build and run a working agentic AI workflow on a real task from your own work. The Oxford Second Brain Bootcamp is where you build the structured store of your own context that AI tools draw on. The Oxford Agentic Coding Bootcamp is a practical, hands-on day where you build a website with coding agents in guided sessions, and come away with a real understanding of how software gets built. The Oxford Agentic Bootcamp for Consultants and Small Business Owners is where people who run their own practice or a small team build the AI skills and workflows that take regular work off their plate. All four are hands-on, and none of them expects you to arrive able to code. Nothing is hand-waved either.`,
  },
  {
    q: 'Who are the bootcamps for?',
    a: 'Senior people who already use AI daily and have hit the ceiling: good output from a chat window, and still doing the work by hand tomorrow. Founders, directors and C-suite in Oxford and London; senior NHS, university and public-sector staff; consultants and independent operators; product and operations leaders. Engineers and people who build AI for a living are welcome too, and several came to the first bootcamp. The Oxford Agentic Bootcamp is for building working AI workflows; the Oxford Second Brain Bootcamp is for building the store of your own context those tools draw on; the Oxford Agentic Coding Bootcamp is for building a website in guided sessions and understanding how software gets built; the Oxford Agentic Bootcamp for Consultants and Small Business Owners is for people who run their own practice or a small team.',
  },
  {
    /*
     * "No coding required" is never left as the only framing. On its own it
     * reads to a senior technical buyer as "not serious", and engineers do come:
     * the pairing is what lets one of them forward this page to their COO.
     */
    q: 'Do I need to be technical?',
    a: 'No, and that is not the only thing worth saying about it. Nothing on the day requires code, everything is facilitated in the room, and the group is kept small so nobody spends the day stuck on setup. Nothing is hand-waved either: part of the day goes on where these workflows break, how you would notice, and what you constrain so a bad run cannot do damage. Engineers are welcome, and some of the room usually builds AI for a living.',
  },
  {
    q: 'Who is it not for?',
    a: 'People who want a conceptual overview of AI - this is a build day, not a briefing. Anyone who cannot bring a real task from their own work, because the whole day runs against one and without it you get a demonstration instead of an outcome. Anyone expecting a vendor or platform pitch, because no tool is being sold. And anyone who cannot install software on their own laptop: corporate and government devices often block tool sign-ups, so it is worth checking before you book rather than at 09:30 on the day.',
  },
  {
    /*
     * Two of this cycle's four GEO probes (8 Nov 2026) found the field unable to
     * answer the pre-arrival question. "What should I bring to a one day hands-on
     * AI bootcamp to get value from it" returned Eventbrite, Meetup,
     * happeningnext and a row of course microsites, and the engine closed "I
     * didn't find a clear answer on whether you need AI tool accounts
     * beforehand, so check with your organizer". "Do I need to prepare anything
     * before an agentic AI build day or can I turn up cold" returned vendor docs
     * and course marketing with no institutional publisher in it, and closed "I
     * couldn't find the specific event you're attending, so check its joining
     * email or event page for prerequisites".
     *
     * All three programme pages answer it - "What do I need to bring?" on the
     * Agentic and Second Brain pages, "What should I bring?" on the Coding page -
     * and each one is already in that page's FAQPage node. The gap is not the
     * answer; it is that the homepage never carries it, and the homepage is the
     * page engines are measured as actually holding (backlog 40). So this is the
     * same answer on the surface that gets retrieved.
     *
     * Every clause restates published copy: "one real task from your own work
     * that currently costs you meaningful time" and "a paid plan such as ChatGPT
     * Plus or Claude Pro, but it is not essential" are the Agentic page's; "your
     * own documents, notes and examples" is the Second Brain page's "the
     * documents, notes and examples that carry how you work and what you know";
     * "an idea you want to see running" is the Coding page's own routing answer;
     * "matters more than any preparation" is both bring answers'; "everything is
     * facilitated in the room" is the technicality answer above; and the laptop
     * line is already in "Who is it not for?" directly above. No price, date,
     * venue, capacity, name or new commercial term.
     */
    q: 'What do I need to bring, and do I need to prepare?',
    a: 'A laptop, and the raw material the day builds on: at the Oxford Agentic Bootcamp one real task from your own work that currently costs you meaningful time; at the Oxford Second Brain Bootcamp your own documents, notes and examples; at the Oxford Agentic Coding Bootcamp, just a laptop you can install software on; at the bootcamp for consultants and small business owners, your real business. Bringing something genuine matters more than any preparation, and everything is facilitated in the room. The one thing worth checking before you book is whether you can install software on your laptop, since corporate and government devices often block new tool sign-ups. At the Agentic Bootcamp you will get the most from the day with a paid plan such as ChatGPT Plus or Claude Pro, but it is not essential.',
  },
  {
    /*
     * Two colleges since 15 November 2026. Cohorts 4 and 5 went on sale that
     * evening and Cohort 5 is at Jesus College on Turl Street, so an answer that
     * put every Agentic cohort on Walton Street had become wrong for the only
     * 2027 date on the site. Its room was provisional until 8 Dec 2026, when
     * Drummond had the "being finalised" qualifier removed.
     * The venue is stated as a fact about each cohort rather than with a forward
     * verb, so the sentence survives the morning after each day runs.
     */
    q: 'Where in Oxford are the events held?',
    a: "In Oxford colleges and museums, and at Oxford North on Thomas White Street. The first Oxford Agentic Bootcamp ran at St Anne’s College on 21 July 2026, in a seminar room laid out cabaret-style for small-group work. The Agentic Bootcamp’s September, November and December 2026 days and the Coding Bootcamp’s 26 November 2026 day were at Worcester College on Walton Street, in central Oxford; the Agentic Bootcamp moves to Jesus College on Turl Street for 28 January 2027. Oxford North has the bootcamp for consultants and small business owners on 20 January 2027 and the Coding Bootcamp on 4 March 2027; the Second Brain Bootcamp’s 21 October 2026 day was at the Pitt Rivers Museum on South Parks Road. Each event page confirms its own venue and date.",
  },
  {
    q: 'Which organisations is Oxford Agentic affiliated to?',
    a: 'Oxford Agentic currently operates as an independent organisation.',
  },
  {
    q: 'What will I actually leave with?',
    a: 'Something running, built during the day from your own material. At the Oxford Agentic Bootcamp that is a working agentic AI workflow against a real task from your own work, plus the pattern behind it - scout, drafter, reviewer - so you can build the next one yourself. At the Oxford Second Brain Bootcamp it is a populated second brain your AI tools can draw on, with the architecture and maintenance routine to keep it useful. At the Oxford Agentic Coding Bootcamp it is a website you build in guided sessions, and a real understanding of how software gets built. At the bootcamp for consultants and small business owners it is a connected stack, six working skills and two workflows, set up in your own accounts.',
  },
  {
    /*
     * The format objection, and the one the comparison set makes unavoidable: a
     * buyer looking at this is also looking at three-week online programmes and
     * multi-day courses, and will reasonably ask what a single day can do that
     * those cannot. Nothing on the site answered it (cycle 58 — checked all 41
     * FAQs). The answer is not "we fit more in"; it is that the scope is
     * deliberately narrower, so naming what the day leaves out is the argument
     * rather than an admission.
     */
    q: 'Is one day really enough?',
    a: 'It is enough for one thing done properly, which is what the day is scoped to. It is not a survey of the field: no tour of the AI landscape, no model comparisons, no governance policy. You bring one real task, you build against it in facilitated cycles with someone on hand when you get stuck, and you leave with it running plus the pattern underneath it, which is the part that transfers to the next task. The alternative is not a better day. It is a longer course you attend and then never apply.',
  },
  {
    q: 'Can I bring my team?',
    a: 'Yes. Teams get more out of it than individuals do, and if two of you come, bring the same task. Email hello@oxfordagentic.com and we will arrange it.',
  },
  {
    /*
     * Mentioned once, near the end, as an upside. Deliberately not sold as a
     * reason to book, and deliberately not called a community, a network or an
     * alumni network — those words promise infrastructure. Describe what
     * actually happens instead.
     */
    q: 'What happens after the day?',
    a: 'You leave with the group. Everyone in the room has built the same thing, they stay in touch afterwards, and you hear first when the next one is on - reunions and build sessions, editions for particular functions, and the free meetups. Some are paid and some are free. It is an upside rather than a reason to come.',
  },
  {
    q: 'What if I book but cannot make the date?',
    a: 'Tickets are not refundable, but your place transfers to a future date at no charge. A date that no longer works should not mean a lost seat - just let us know and we will move you.',
  },
  {
    q: 'How much does it cost?',
    a: 'Pricing is shown on the booking page for each event, along with any early-bird rate. Open the event you are interested in and the booking form sits on that page. If your organisation would rather pay by invoice, email hello@oxfordagentic.com and we will arrange it.',
  },
];
