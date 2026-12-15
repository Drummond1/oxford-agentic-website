#!/usr/bin/env node
/**
 * Stale forward-tense cohort dates in rendered copy.
 *
 * Everything the event template derives from the collection self-heals: a
 * cohort's status, its meta description, its hero band, the footer's "Upcoming"
 * list and `llms.txt` all read `effectiveStatus`, which computes "past" from
 * `endDate`. What does not self-heal is a date typed into prose - a guide's
 * closing paragraph, a `home.ts` answer, an FAQ answer in event frontmatter.
 * Those keep claiming a day is still to come for as long as nobody notices.
 *
 * This is not hypothetical and it is not new. Measured on 5 November 2026, an
 * answer engine holding this site named the Second Brain cohort's *passed*
 * 21 October date as "the next listed in-person date". The event template's own
 * comment writes the next instance down by name: the two on-sale summaries
 * "become wrong the morning after each day runs, on 19 and 26 November". So the
 * failure has a date on it, and until now it had no detector - the same shape as
 * backlog 66 and 77, where the defect was fixed and the thing that would have
 * caught it was not.
 *
 * Hard fail, on the reasoning the title-length check already uses: a wrong date
 * on the page that takes the booking is worse than a blocked deploy, and the fix
 * is always available - put the sentence in the past tense. A false positive
 * costs one skipped cycle, which is the cheaper side of that trade.
 *
 * A second check rides the same page walk and is warn-only: a long-month date
 * with no four-digit year near it. Its evidence, its window and why it must
 * never fail are documented where it is implemented, below.
 *
 * A third check rides it too, also warn-only, and it is the same scan pointed
 * one cohort into the future: how many windows become false the moment the next
 * day on sale passes, and which source files type that date rather than deriving
 * it. The hard gate above fires on the morning it is already too late; this one
 * says how far away that morning is and what it will cost.
 *
 * A fourth check, warn-only, reads a passed event page for sentences that are
 * still selling the day. Every check above reasons about a DATE, so none of them
 * can see a booking promise with no date in it - and on 28 November 2026 that
 * blind spot was live on two passed pages while this file was green. Its
 * evidence, its phrase list and why it must never fail are documented where it
 * is implemented, below.
 *
 * A fifth check, warn-only, runs that same phrase list over a programme page
 * when no day of its line is on sale. The fourth one reads `/events/<slug>/` and
 * nothing wider, because it judges a sentence against the day the page sells -
 * and a programme page sells whichever day is next, so it has no day to be
 * judged against. That is where this defect survived longest: the Second Brain
 * programme page told a reader where the places left were for the five weeks
 * after its only cohort passed, and no check could have seen it. The question a
 * programme page needs is not "has this day gone" but "is any day of this line
 * on sale", which the event collection answers.
 *
 * Pass `--now=2026-11-20` to prove it fires. That is the flag's only purpose.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const EVENTS = path.resolve('src/content/events');
const PROGRAMMES = path.resolve('src/content/programmes');

const nowArg = process.argv.find((a) => a.startsWith('--now='));
const now = nowArg ? new Date(nowArg.slice('--now='.length)) : new Date();
if (Number.isNaN(now.getTime())) {
  console.error(`✗ dates: --now is not a date I can read`);
  process.exit(1);
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** One frontmatter scalar, unquoted. Enough for the four keys read here. */
function field(src, key) {
  return src.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)["']?\\s*$`, 'm'))?.[1]?.trim();
}

/*
 * Only the long-month forms, "19 November" and "19 November 2026", because they
 * are what prose uses. The abbreviated "19 Nov 2026" is the footer's and the
 * cards', both derived from the collection, so including it would only add ways
 * to be wrong about surfaces that cannot go stale.
 */
const LONG = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London',
});

const cohorts = [];
for (const name of (await readdir(EVENTS)).filter((f) => f.endsWith('.md'))) {
  const src = await readFile(path.join(EVENTS, name), 'utf8');
  const endDate = field(src, 'endDate');
  const startDate = field(src, 'startDate');
  if (!endDate || !startDate) {
    console.error(`✗ dates: ${name} has no startDate/endDate to read`);
    process.exit(1);
  }
  const full = LONG.format(new Date(startDate));            // 21 October 2026
  const short = full.replace(/ \d{4}$/, '');                 // 21 October
  cohorts.push({
    file: name,
    // The URL this day is published at, for the sixth check below, which reasons
    // about link targets rather than about dates and therefore needs the slug
    // rather than the filename. Derived here so the two agree by construction:
    // `bySlug` below is keyed the same way.
    slug: name.replace(/\.md$/, ''),
    cohort: field(src, 'cohort'),
    programme: field(src, 'programme'),
    // The forecast names one day and prints it alone, so it uses the full title:
    // two programmes each have a "Cohort 1", and "Cohort 1 passes on 26 November"
    // does not say which. The hard gate prints the page beside the cohort and is
    // left as it was.
    title: field(src, 'title'),
    full,
    short,
    endDate: new Date(endDate),
  });
}

const pastCohorts = cohorts.filter((c) => c.endDate < now);

/*
 * Slug to cohort, for the booking-promise check at the foot of the page walk.
 * An event page is served at `/events/<slug>/` and authored at
 * `src/content/events/<slug>.md`, so the URL is enough to find the day a page
 * sells and therefore whether that day has gone. This is the whole reason that
 * check can be exact where a phrase list alone could not be: the same sentence
 * is true on a page that still sells and false on one that does not, so the
 * page's own cohort decides, not the words.
 */
const bySlug = new Map(cohorts.map((c) => [c.file.replace(/\.md$/, ''), c]));

/*
 * When the forecast's day stops being true, to the hour. A cohort's sentences go
 * wrong at its `endDate`, not at midnight: the gate fires from 17:00 on the day
 * itself, which is the point of printing the time rather than the date.
 */
const BOUNDARY = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London',
});

/**
 * Source files that type `date` as a literal, which is where the fix has to go.
 * Reported as candidates and not as defects: the Agentic programme page names
 * three dates in a sentence about the venue they share, which stays true as each
 * one passes, so a file on this list may have nothing wrong with it.
 */
async function sourcesNaming(date) {
  const found = [];
  const stack = [path.resolve('src')];
  while (stack.length > 0) {
    for (const entry of await readdir(stack.pop(), { withFileTypes: true })) {
      const full = path.join(entry.parentPath ?? entry.path, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (/\.(md|mdx|astro|ts|tsx|json)$/.test(entry.name)) {
        if ((await readFile(full, 'utf8')).includes(date)) found.push(path.relative(process.cwd(), full));
      }
    }
  }
  return found.sort();
}

/*
 * The next cohort still to come, earliest first, for the forecast at the foot of
 * this file. One cohort and not all of them: the day that passes next is the one
 * whose sentences are about to be wrong, and a list covering every future date
 * would print the same pages three times over and be read by nobody.
 */
const nextCohort = cohorts
  .filter((c) => c.endDate >= now)
  .sort((a, b) => a.endDate - b.endDate)[0];

/*
 * A window around the date is flagged when it claims the date in the future,
 * says nothing to mark the day as gone, and is about one of ours. The last
 * condition is what keeps the guard off other people's dates: a guide names the
 * Oxford online programme's own 16 September and 11 November start dates, and
 * 16 September is also Cohort 2's, so date-matching alone reads a true sentence
 * about somebody else's course as a stale claim about ours.
 *
 * The window is the clause the date sits in - bounded by the nearest sentence
 * end, and capped at 90 characters either side. A sentence is the natural unit
 * and was the first attempt, but a key-facts table and a "who it is for" list
 * carry no full stop between their rows, so whole panels collapsed into one
 * 600-character "sentence" and any forward-tense word anywhere in the panel
 * attached itself to a date rows away. The cap is what makes the match local.
 */
/*
 * `is on` and `are on` were literal, so any word between the verb and its
 * preposition slipped the list. Measured on the built site on 16 November 2026,
 * one hand-authored sentence does exactly that - the Coding programme page's
 * "Where in Oxford is it held?" answer, "Cohort 1 is there on Thursday
 * 26 November 2026" - and it was the only one of 32 tense-blind date windows
 * that is neither a derived card (which self-heals) nor deliberately
 * tense-neutral prose. On 27 November that sentence is false, the card beside
 * it has already gone, and the old pattern returned nothing: `is there on`
 * matched neither `is on` nor anything else in either list, so the answer read
 * as a day still on offer to every human and to no check. This was backlog 102,
 * recorded on 15 November when the instance that exposed it was rewritten away
 * for other reasons; the instance above is a second, independent one.
 *
 * So one optional word is allowed between the verb and `on`, which also covers
 * "is held on" and "is also on" without enumerating adverbs, and `not` is
 * excluded because "is not on 16 September" denies a date rather than claiming
 * it.
 *
 * `at` is deliberately NOT accepted next to `is`/`are`, and that is measured
 * rather than argued. Accepting it fails this build today, on a true sentence:
 * the Agentic programme page's "Cohorts 2, 3 and 4 are all at Worcester College
 * on Walton Street - 16 September, 19 November and 3 December 2026", which the
 * 15 November cycle wrote in that shape precisely so it would stay true as each
 * date passes. A venue fact survives its dates; a scheduling claim does not, and
 * `at` is how the first one is written. Later horizons add two and then three
 * copies of that same false positive and no real finding at any of them. Since this gate is
 * a hard fail, a pattern that blocks deploys on correct copy is worse than one
 * blind spot, so the widening stops at `on`.
 *
 * Measured before shipping, by running both patterns over all 58 indexable
 * pages at seven horizons (16 and 20 and 27 November, 4 December, 29 January,
 * 5 February and 1 March): finding sets identical today and on 20 November
 * (0 and 6), and from 27 November onwards exactly one finding added - the
 * sentence above - with none lost at any horizon.
 */
const FORWARD =
  /\b(runs?|takes|takes? place|will|next|upcoming|book|opens?|starts?|begins?)\b|\b(?:is|are)(?:\s+(?!not\b)\w+)?\s+on\b/i;
const PAST = /\b(ran|took place|has run|have run|had run|was|were|passed|closed|previous|previously|earlier|last year|already)\b/i;
/*
 * `OURS` is the gate that keeps this guard off other people's dates, and it was
 * two nouns: `cohort` and `bootcamp`. A window that claims one of our passed
 * days as still on offer without using either word slipped it entirely.
 *
 * Measured on the built site on 27 November 2026, there is exactly one such
 * window and it is on the page a buyer asking when the next day runs would land
 * on. `/guides/when-ai-executive-cohorts-run/` publishes: "The days still on
 * sale are a fourth agentic day on 3 December, and the first of the 2027 dates,
 * which is on 28 January at Jesus College". The tense reads `forward`
 * correctly - the window's own "which is on 28 January" matches `FORWARD` - and
 * the clause is capped at the full stop after the preceding "ran on
 * 26 November", so the governing-tense rule works too. It was `OURS` that
 * returned false: the clause says "agentic day", not "cohort" or "bootcamp".
 * So on 4 December that sentence would have published a day that has gone as a
 * day still on sale, and the build would have stayed green.
 *
 * `agentic day` is added and nothing wider, and the width is measured rather
 * than argued. Running the whole guard over all 58 indexable pages at six
 * horizons (20, 27 and 28 November, 4 December, 29 January, 1 March):
 *   - as it stands:        0, 0, 0, 9, 10, 10
 *   - with `agentic day`:  0, 0, 0, 10, 12, 12   (+1 and +2, every one a true
 *                          finding, all of them this guide's two clauses)
 *   - with bare `agentic`: 0, 0, 0, 11, 14, 14   REJECTED. The extra findings
 *                          are the booking bar and the footer - "Book your
 *                          place Thu 3 December Book Oxford Agentic" - which
 *                          are derived from `effectiveStatus` and self-heal on
 *                          the first build after the day. Worse, the brand name
 *                          "Oxford Agentic" is in the header and footer of
 *                          every page, so bare `agentic` makes `OURS` true
 *                          almost everywhere and retires the gate rather than
 *                          widening it.
 * No horizon loses a finding, and the build is green today under the chosen
 * width, which is the only version of this that may ship: this gate is a hard
 * fail, so a pattern that blocks a deploy on correct copy is worse than the
 * blind spot it closes. Same standard as the `at`-next-to-`is` decision above.
 *
 * The general shape is wider than this fix and is recorded as backlog 148: any
 * window naming one of our days in a noun this list does not hold is invisible
 * to the guard. Three nouns is not a solution to that, and the brand name is
 * measurably not one either.
 */
const OURS = /\b(cohort|bootcamp|agentic days?)\b/i;
const WINDOW = 90;

/*
 * Which tense applies to THIS date, when the window holds both.
 *
 * The first version of this rule tested `PAST` against the whole window and
 * skipped on a hit, which reads as "something here says the day has gone". That
 * is true of a window describing one day, and false of a window describing
 * several - and the site has a page whose whole subject is several. Measured on
 * the built site on 15 November 2026, `/guides/when-ai-executive-cohorts-run/`
 * publishes, in one sentence:
 *
 *   "in 2026 the Oxford Agentic Bootcamp ran on 16 September and runs again on
 *    19 November, the Coding Bootcamp takes its first cohort a week after that
 *    on 26 November, all three at Worcester College, and the Second Brain
 *    Bootcamp ran on 21 October at the Pitt Rivers Museum."
 *
 * Every clause is true today. On 20 November the "runs again on 19 November"
 * clause is false, and on 27 November so is the 26 November one - and the old
 * rule stayed silent on both, because `ran` (which governs 16 September, a
 * different cohort) sat inside the same window and exempted them. Eleven other
 * instances failed correctly at --now=2026-11-20 and this page was not among
 * them. So the guard's blind spot was exactly the page a buyer asking when the
 * next cohort runs would land on.
 *
 * The fix is to ask which tense word GOVERNS the date rather than which ones
 * are near it, and in prose of this shape the governing verb precedes its date:
 * "ran on 16 September", "runs again on 19 November", "takes its first cohort
 * ... on 26 November", "Took place on 16 September 2026". So the nearest tense
 * word before the date wins, and a past verb further back no longer speaks for
 * a date it does not govern.
 *
 * Where no tense word precedes the date inside the window, the old
 * whole-window reading stands. That is not laziness: it is what catches the
 * derived listings, where the marker is a bare "Upcoming" heading rows above a
 * date, and dropping it would lose instances that fail correctly today.
 */
function governingTense(before, window) {
  const pastAt = lastIndexOfMatch(before, PAST);
  const forwardAt = lastIndexOfMatch(before, FORWARD);
  if (pastAt === -1 && forwardAt === -1) {
    return PAST.test(window) ? 'past' : FORWARD.test(window) ? 'forward' : 'none';
  }
  return pastAt > forwardAt ? 'past' : 'forward';
}

/*
 * Every window on this page that claims `cohort`'s date as a day still to come.
 *
 * Lifted out of the page walk unchanged so the forecast below runs the identical
 * rule rather than an approximation of it. A second implementation of the window,
 * the `OURS` gate and the governing-tense test would be a second thing to keep
 * true, and the whole value of the forecast is that it predicts what the hard
 * gate will actually do.
 */
function forwardWindows(text, cohort) {
  const found = [];
  let from = 0;
  for (;;) {
    const at = text.indexOf(cohort.short, from);
    if (at === -1) break;
    from = at + cohort.short.length;

    // 15 Dec 2026: event titles end in their date ("The Oxford Agentic
    // Bootcamp - 21 July 2026") instead of a cohort number. Where the date is
    // the tail of that name it is a label, not a claim about when the day is,
    // and the nearest tense word before it is the header's "Next Bootcamp".
    if (/Bootcamp(?: for Consultants and Small Business Owners)? - $/.test(text.slice(Math.max(0, at - 120), at))) continue;

    const before = text.slice(Math.max(0, at - WINDOW), at);
    const after = text.slice(from, from + WINDOW);
    const window = `${before.slice(before.lastIndexOf('. ') + 1)}${cohort.short}${
      after.includes('. ') ? after.slice(0, after.indexOf('. ') + 1) : after
    }`;

    if (!OURS.test(window)) continue;
    // `before` is the window's own left half, so the governing verb is looked
    // for inside the same 90 characters the rest of the rule reasons about.
    if (governingTense(window.slice(0, window.indexOf(cohort.short)), window) !== 'forward') continue;
    found.push(window.trim());
  }
  return found;
}

/** Where the last match of `re` starts in `text`, or -1. */
function lastIndexOfMatch(text, re) {
  const global = new RegExp(re.source, `${re.flags.replace('g', '')}g`);
  let at = -1;
  for (const match of text.matchAll(global)) at = match.index;
  return at;
}

/*
 * The warn-only check: a long-month date in rendered copy with no four-digit
 * year anywhere near it.
 *
 * The evidence is an answer engine's own words about a third-party listing of
 * us, read on 11 November 2026: "It's also past, and the listing doesn't give a
 * year." That is a retrieval engine saying out loud that a year-less date is one
 * it will not place. The sweep it prompted found eleven of our own booking
 * sentences written that way, every one a guide closer, and they were fixed that
 * evening by a one-off script rather than by anything in this build - so the
 * next closer somebody typed would have been bare again.
 *
 * Why 400 characters, and why either side: it is the window that sweep measured
 * with, and the one that separated the eleven defective instances from the ten
 * sound ones. The ten are sound because their year is genuinely nearby rather
 * than in the same clause - three event pages carry it in a key-facts panel a
 * few hundred characters away, and a guide names the Oxford online programme's
 * dates inside a clause that already says "for 2026".
 *
 * Warn, never fail, which is the opposite of the check above. A hard fail would
 * block every deploy on those ten correct instances, and tightening the window
 * until they passed would start missing the real ones. A bare date reads a
 * little worse to one kind of reader; it is not a wrong fact on a booking page.
 */
const MONTHS =
  'January|February|March|April|May|June|July|August|September|October|November|December';
const LONG_DATE = new RegExp(`\\b(\\d{1,2}) (${MONTHS})\\b(?: (\\d{4}))?`, 'g');
const YEAR_NEARBY = /\b(19|20)\d{2}\b/;
const YEAR_CONTEXT = 400;

/*
 * The second warn-only check: a passed event page still selling the day.
 *
 * Every check above reasons about a date, and that is exactly why this one has
 * to exist. Measured on 28 November 2026, this file was green over 58 indexable
 * pages while `/events/oxford-agentic-coding-bootcamp-cohort-1/` - run on
 * 26 November, Luma embed already dropped, banner already reading "This event
 * has run" - answered its first and only open-by-default question with
 * "Registration is open - you can book on this page", and that page and
 * `/events/oxford-agentic-bootcamp-cohort-3/` both answered the procurement
 * question with "Pricing and the booking form are on this page". No form, no
 * price - this site publishes none anywhere, by decision - and no date in any of
 * the three sentences, so no date scan could ever have reached them. They were
 * found by hand and fixed by hand in the 09:00 cycle; this is the detector that
 * cycle earned and deliberately did not build in the same commit (backlog 153).
 *
 * Warn, never fail, and the reason is the measurement that makes the check
 * precise rather than noisy: the invoice sentence is still live on
 * `/events/oxford-agentic-bootcamp-cohort-4/` and `/cohort-5/`, where it is
 * TRUE - both days are on sale and both pages carry the form it names. A hard
 * gate would therefore need a per-page exemption to stay green today, and an
 * exemption list is a thing to keep true. The page's own cohort already decides
 * correctly without one, so the only question left is fail or warn, and a
 * warning that names the source file is the whole value.
 *
 * It has a date on it. Cohort 4 runs on 3 December 2026 and its file carries the
 * invoice sentence, so the same defect lands on its page at 17:00 that day
 * unless the backlog 152 sweep takes the sentence with it. From that moment this
 * check stops being a regression test and starts being the thing that catches it.
 *
 * The phrase list is backlog 153's, with one widening: `is` beside `are`, so the
 * singular form of the sentence we actually shipped twice is not a blind spot.
 * Kept short on purpose. Measured over the built site at four horizons, the list
 * returns 0 findings today, 1 on 4 December (Cohort 4) and 2 from 29 January
 * (Cohort 5), with no other page matching at any horizon - and running it over a
 * rebuild of the tree as it stood before the 09:00 fix returns exactly the three
 * sentences that cycle found by hand, on the two pages it found them on.
 */
/*
 * Widened on 28 November 2026 (20:00 cycle) by the three instances the four
 * phrases above could not see, all of them live on passed pages while this check
 * was green. The phrases all ask whether a page says the form is HERE; these three
 * say where the PRICE and the PLACES are, and they point at "the booking page":
 *
 *   - `/events/oxford-agentic-bootcamp-cohort-3/` (ran 19 November), twice:
 *     "Pricing is on the booking page, so the numbers are easy to attach" and
 *     "The exact number of places left is on the booking page" - the second one
 *     telling a reader there are places left on a day that has gone.
 *   - `/events/oxford-agentic-coding-bootcamp-cohort-1/` (ran 26 November):
 *     "Pricing is on this page", the last survivor of a shape whose own reason
 *     the 09:00 cycle retired nine hours earlier, on the page it retired it on.
 *
 * The two patterns key on the determiner, and that is what makes them precise
 * rather than noisy. "The booking page" and "this page" on a page whose day has
 * gone mean a page that no longer exists; the replacement clauses shipped in this
 * commit say "each event's booking page" and "its booking page", which stay true
 * on a passed page and match neither pattern. So the check does not fire on the
 * fix, and no exemption had to be written to keep it quiet.
 *
 * Measured over the built site at three horizons, exactly as the first four were.
 * Against the build of the tree as it stood before this commit: 3 findings on 2
 * pages, which are the three sentences above, each quoted whole and each naming
 * the content file it is typed in. After the fix: 0 today. Both sentences are
 * still live and TRUE on `/cohort-4/` and `/cohort-5/`, the two days on sale, so
 * the horizons move with them. Totals for the whole list of six, with the share
 * these two patterns add in brackets: 3 on 4 December (+2), all on Cohort 4,
 * which is the backlog 152 sweep and the reason this widening could not wait for
 * it; 6 from 29 January (+4), Cohorts 4 and 5. No other page matches at any
 * horizon, and every finding at every horizon is a true one.
 */
const BOOKING_PROMISES = [
  /book on this page/i,
  /booking form (?:is|are) on this page/i,
  /registration is open/i,
  /form below/i,
  /pricing is on (?:this|the booking) page/i,
  /places left (?:is|are) on (?:this|the booking) page/i,
];

/**
 * The phrase list over one page's rendered text, as whole sentences.
 *
 * Deduped by the sentence the phrase sits in, not by the phrase, and measured
 * rather than tidied: "Registration is open - you can book on this page" matches
 * two entries in the list, and reporting one sentence twice under two headings
 * reads as two defects. The sentence is also the better quote - a fixed-width
 * window cuts mid-word and starts mid-clause - and it is the unit someone
 * actually rewrites. `matchAll`, so a phrase repeated further down the same page
 * is still seen.
 *
 * Lifted out of the passed-page walk on 29 November 2026 rather than copied, so
 * that the two surfaces this list is run over cannot drift apart. The judgement
 * about WHICH pages to run it over stays with each caller, because that is the
 * part that differs: see both call sites below.
 */
function bookingPromises(text) {
  const seen = new Set();
  const found = [];
  for (const promise of BOOKING_PROMISES) {
    for (const match of text.matchAll(new RegExp(promise.source, `${promise.flags.replace('g', '')}g`))) {
      const at = match.index;
      const before = text.slice(0, at);
      const start = before.lastIndexOf('. ');
      const end = text.indexOf('. ', at + match[0].length);
      const sentence = text
        .slice(start === -1 ? 0 : start + 2, end === -1 ? text.length : end + 1)
        .trim();
      if (seen.has(sentence)) continue;
      seen.add(sentence);
      found.push(sentence);
    }
  }
  return found;
}

/*
 * The programme lines, and how many days of each are still on sale.
 *
 * Read from `src/content/programmes/`, not inferred from the event files,
 * because a line with no cohort authored at all is exactly the state this is
 * here to cover: a programme page that sells nothing is invisible to an events
 * walk, and it is the page most likely to be telling a reader where the places
 * are. The count comes off the same event collection the page's own Runs band
 * reads, keyed on each event's `programme` field.
 */
const programmes = new Set(
  (await readdir(PROGRAMMES)).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')),
);
const upcomingByProgramme = (slug) =>
  cohorts.filter((c) => c.programme === slug && c.endDate >= now).length;

/*
 * The sixth check, warn-only: a page whose LAST link to one of our own days is a
 * day that has gone, while a day of that same line is on sale and the page never
 * links it.
 *
 * This is backlog 190, and it is the one fault in this family that reasons about
 * a LINK TARGET rather than about a date, which is why every check above is
 * blind to it. On 9 December 2026 four ranking guides closed with "Cohort 4 ran
 * on 3 December 2026 at Worcester College, and the events page carries the dates
 * currently on sale." Every word of that is true, past-tense and green on every
 * gate here. The defect is where each half POINTS: the only dated, named, linked
 * day is one that ran six days earlier, and the day a reader can actually book
 * is behind a hub link with no date on it. A guide gets one conversion sentence,
 * and those four spent theirs on a passed page.
 *
 * The rule backlog 190 proposed - "is this page's last link to one of our own
 * days a day that has gone" - was measured before this was written and is not
 * shippable on its own: over the built site on 10 December 2026 it returns NINE
 * findings and every one is correct copy. `/events/`, the three programme pages
 * and the Cohort 5 page all end on a passed day because they list our days in
 * order; the two Coding guides and the two Second Brain guides end on one
 * because their line has no next date, which is the convention the 9 December
 * 20:00 commit settled - name the day on sale where there is one, point at the
 * line's own page where there is not. A check that warns on nine good pages
 * every build is how a warning stops being read.
 *
 * So two more conditions, and between them they take the nine to zero:
 *
 *  - a day of the SAME LINE as the passed one must be on sale. The line comes
 *    off the event file the link points at, so no page needs to declare which
 *    programme it is about. This spares the Coding and Second Brain pages, and
 *    it is also what keeps the check quiet on the morning a cohort passes with
 *    no replacement announced: there is nowhere to point, so there is nothing
 *    to say. The hard gate above owns that morning.
 *  - the page must not link that on-sale day ANYWHERE inside `<main>`. This
 *    spares every listing and history band: `/events/`, the programme pages'
 *    "Previous cohorts" rows and `when-ai-executive-cohorts-run`, which links
 *    six of our days deliberately because the sequence is its whole subject.
 *    A page that names the bookable day somewhere has not lost the reader.
 *
 * And one exception: the on-sale day's own page, which cannot link itself and
 * links its predecessors for context.
 *
 * `<main>` and not the whole document, because the header CTA and the footer
 * link the next cohort on every page, which would make condition three true
 * everywhere and retire the check. The same reason bare `agentic` was rejected
 * from `OURS` above.
 *
 * Warn and never fail, like the three warn-only checks it joins: every sentence
 * it lists is true, and the fix is a routing judgement rather than a correction.
 * Measured both ways before shipping - 0 findings on the tree as it stands, and
 * exactly 4, the four guides above, on a rebuild of the tree as it stood before
 * commit 8c0cdb3.
 */
const routing = [];
let routingRead = 0;

const errors = [];
const warnings = [];
const forecast = [];
const selling = [];
const between = [];
let betweenCohortsRead = 0;
let forecastLine = '';
let sellingLine = '';
let passedPagesRead = 0;
let pagesRead = 0;
let datesSeen = 0;
let datesWithYear = 0;
let datesWithYearNearby = 0;

for (const file of await walk(DIST)) {
  const html = await readFile(file, 'utf8');
  const page = `/${path.relative(DIST, file).replace(/index\.html$/, '')}`;
  if (html.includes('http-equiv="refresh"')) continue;
  // noindex pages are the lead-gen and voice pages, which STATE.md reserves to
  // Drummond. Flagging copy the loop is told not to touch would only be noise.
  if (html.includes('name="robots" content="noindex')) continue;
  pagesRead += 1;

  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/\s+/g, ' ');

  for (const cohort of pastCohorts) {
    for (const window of forwardWindows(text, cohort)) {
      errors.push(
        `${page}: names ${cohort.cohort ?? cohort.file}'s passed ${cohort.full} as still to come — "${window}"`,
      );
    }
  }

  if (nextCohort) {
    const count = forwardWindows(text, nextCohort).length;
    if (count > 0) forecast.push({ page, count });
  }

  // The sixth check, documented where `routing` is declared above. Read off the
  // raw `<main>` markup rather than `text`, because this one is about hrefs.
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
  const ourDays = main
    ? [...main.matchAll(/href="\/events\/([a-z0-9-]+)\/"/g)].map((m) => m[1]).filter((s) => bySlug.has(s))
    : [];
  if (ourDays.length > 0) {
    routingRead += 1;
    const last = bySlug.get(ourDays[ourDays.length - 1]);
    if (last.endDate < now) {
      const onSale = cohorts
        .filter((c) => c.programme === last.programme && c.endDate >= now)
        .sort((a, b) => a.endDate - b.endDate)[0];
      if (onSale && !ourDays.includes(onSale.slug) && page !== `/events/${onSale.slug}/`) {
        routing.push({ page, last, onSale });
      }
    }
  }

  // A booking promise is only wrong on a page whose own day has gone, so the
  // page's cohort is read first and the phrases only after it. `/events/<slug>/`
  // and nothing wider: a programme page sells whichever cohort is next rather
  // than one fixed day, so it has no endDate of its own to judge against.
  const pageCohort = bySlug.get(page.match(/^\/events\/([^/]+)\/$/)?.[1]);
  if (pageCohort && pageCohort.endDate < now) {
    passedPagesRead += 1;
    for (const quote of bookingPromises(text)) {
      selling.push({ page, file: `src/content/events/${pageCohort.file}`, quote });
    }
  }

  /*
   * The same phrase list over a programme page with no day of its line on sale.
   *
   * This is backlog 154, and the defect that earned it ran for five weeks in
   * public with no check able to see it: `/bootcamps/second-brain-bootcamp/`
   * said "the exact number of places left is on the booking page" from
   * 21 October, when its only cohort passed, until the 28 November 20:00 sweep.
   * The walk above could not reach it, for the reason written at its head - a
   * programme page has no `endDate`, because it sells whichever day is next
   * rather than one fixed day - so there was nothing for that check to judge
   * the sentence against.
   *
   * The test a programme page needs is therefore a different question, and
   * naming it is most of the work: not "has this day gone" but "is any day of
   * this line on sale". `upcomingByProgramme` answers it off the event
   * collection, which is the same source the page's own Runs band reads, so the
   * check and the page cannot disagree.
   *
   * Warn-only, and the strictness is where the risk sits rather than the
   * leniency: a line between cohorts is the NORMAL state here, not an edge case
   * - both Second Brain and Coding are between cohorts as this is written - so a
   * check that fired on the mere absence of a date would fire on two of three
   * programme pages every time. It does not, because the phrases are keyed on
   * the determiner: "the booking page" and "this page" presuppose a booking page
   * that exists, while the clauses now live on all three programme pages say
   * "each event's booking page" and "its booking page" and match nothing in the
   * list. Measured, not argued - over the built site today the two programme
   * pages between cohorts return 0 findings, and over a rebuild of the tree as
   * it stood before the 28 November 20:00 commit the same check returns exactly
   * 1, which is the Second Brain sentence above, naming the file it is typed in.
   */
  const programmeSlug = page.match(/^\/bootcamps\/([^/]+)\/$/)?.[1];
  if (programmeSlug && programmes.has(programmeSlug) && upcomingByProgramme(programmeSlug) === 0) {
    betweenCohortsRead += 1;
    for (const quote of bookingPromises(text)) {
      between.push({ page, file: `src/content/programmes/${programmeSlug}.md`, quote });
    }
  }

  for (const match of text.matchAll(LONG_DATE)) {
    datesSeen += 1;
    if (match[3]) {
      datesWithYear += 1;
      continue;
    }
    const at = match.index;
    const around = text.slice(Math.max(0, at - YEAR_CONTEXT), at + match[0].length + YEAR_CONTEXT);
    if (YEAR_NEARBY.test(around)) {
      datesWithYearNearby += 1;
      continue;
    }
    warnings.push(
      `${page}: "${match[0]}" carries no year within ${YEAR_CONTEXT} characters — "${text
        .slice(Math.max(0, at - 60), at + match[0].length + 60)
        .trim()}"`,
    );
  }
}

/*
 * Printed BEFORE the hard gate, and that ordering is the point rather than a
 * detail. The gate `process.exit(1)`s, so anything below it is invisible on a
 * red build - and the one morning this check matters most is a morning the gate
 * is already red. On 3 December 2026 Cohort 4 passes: ten dated windows go false
 * and the invoice sentence goes false in the same instant, in the same file. A
 * sweeper who sees only the dates fixes them, rebuilds, and meets this warning
 * on the second pass; printing it here puts both lists in one build log and
 * makes it one pass. It still cannot stop a build - it only ever writes to
 * stdout - so warn-only is unaffected by moving it up.
 */
if (selling.length > 0) {
  console.log(
    `\n! ${selling.length} booking promise(s) on ${
      new Set(selling.map((x) => x.page)).size
    } passed event page(s) — not blocking:\n`,
  );
  for (const x of selling) {
    console.log(`  ${x.page}`);
    console.log(`    "${x.quote}"`);
    console.log(`    typed in ${x.file}`);
  }
  console.log('\n  The day has run, so the page has no booking form and no price on it.');
  console.log("  Replace the clause with the programme page's own answer, which names no page.\n");
}

// Printed with the block above, for the same reason it is printed above the hard
// gate: both lists are the same sweep seen from two surfaces, and a sweeper
// should meet them in one build log rather than on a second pass.
if (between.length > 0) {
  console.log(
    `\n! ${between.length} booking promise(s) on ${
      new Set(between.map((x) => x.page)).size
    } programme page(s) with no day on sale — not blocking:\n`,
  );
  for (const x of between) {
    console.log(`  ${x.page}`);
    console.log(`    "${x.quote}"`);
    console.log(`    typed in ${x.file}`);
  }
  console.log('\n  No cohort of this line is on sale, so "the booking page" points at nothing.');
  console.log('  Say "each event\'s booking page" or "its booking page", which stay true between cohorts.\n');
}

// Printed with the two blocks above, and above the hard gate for the same
// reason: the morning a cohort passes is the morning a sweeper puts these
// sentences into the past tense, and putting the forward half right is the
// second half of that same edit. On 9 December it was done as two commits six
// hours apart because nothing printed this list.
if (routing.length > 0) {
  console.log(
    `\n! ${routing.length} page(s) end on a day that has gone while a day of that line is on sale — not blocking:\n`,
  );
  for (const x of routing) {
    console.log(`  ${x.page}`);
    console.log(`    last links /events/${x.last.slug}/ — ${x.last.full}, which has run`);
    console.log(`    never links /events/${x.onSale.slug}/ — ${x.onSale.full}, which is on sale`);
  }
  console.log('\n  The sentence is true; the link is pointed at a day nobody can book.');
  console.log('  Name the day on sale, with its date and venue, the way the other closers do.\n');
}

if (errors.length > 0) {
  console.error(`\n✗ ${errors.length} stale forward-tense date(s):\n`);
  for (const error of errors) console.error(`  ${error}`);
  console.error('\n  Each one is a date that has passed, written as a day still on offer.');
  console.error('  Put the sentence in the past tense, or point it at the next cohort.\n');
  process.exit(1);
}

// Printed after the hard gate above and before the pass line: visible in every
// build log, never able to stop one.
if (warnings.length > 0) {
  console.log(`\n! ${warnings.length} year-less date warning(s) — not blocking:\n`);
  for (const warning of warnings) console.log(`  ${warning}`);
  console.log('');
}

/*
 * The warn-only forecast: the same scan, pointed at the next day on sale.
 *
 * The hard gate above is a smoke alarm. It is correct, it is deliberately a hard
 * fail, and it goes off on the first build after a cohort runs - by which time the
 * site has already published a day that has gone, every push is blocked for every
 * session until the sweep is done, and the sweep is being done in a hurry. The
 * cost is known rather than argued: measured on 28 November 2026, `--now=2026-12-04`
 * returns ten findings over ten pages, eight of them hand-typed, five days before
 * the day that produces them.
 *
 * So this prints the same ten findings five days early, and the one thing the
 * rendered scan cannot tell you: which source files type the date rather than
 * deriving it from the collection. A page whose date comes off `effectiveStatus`
 * heals itself on the next build; a sentence someone typed into a guide closer or
 * an FAQ answer does not, and those are the files a cycle has to open.
 *
 * Warn and never fail, for the reason the year-less check never fails: every
 * window it lists is TRUE today. Failing on a correct sentence because it will be
 * wrong next week would block deploys on copy that is right, which is the trade
 * this file has already refused twice (`at` next to `is`, and bare `agentic`).
 *
 * One cost this forecast did not name until 29 November 2026, and it is the only
 * one that reaches a reader. The gate above is a build step, and `deploy.yml`'s
 * deploy job `needs: build`, so a red gate skips the publish entirely. The 03:17
 * scheduled rebuild is the only thing that moves a passed cohort out of the
 * Upcoming band, drops its Luma embed and marks its own page as run, because
 * `effectiveStatus()` derives all three from `endDate` at build time. The morning
 * after a cohort passes is therefore the morning that rebuild fails: measured
 * with `--now=2026-12-04`, this file exits 1. The typed sentences stay live,
 * which no rebuild was ever going to fix, and the derived surfaces stay stale
 * too, which one would have fixed in seconds. That is the 15-23 September 2026
 * failure the cron was added to prevent, re-created by the guard that fires on
 * the same morning. Whether the cron should be exempt from the gate is a question
 * about a deploy safety check rather than about copy, so it is backlog 156 and
 * Drummond's call rather than this file's.
 */
if (nextCohort) {
  const windows = forecast.reduce((total, f) => total + f.count, 0);
  const typed = await sourcesNaming(nextCohort.short);
  // The pages and the files only when there is something to open. The count line
  // below prints either way, so a quiet forecast reads as "ran and found none"
  // rather than as a check that might not have run at all.
  if (windows > 0) {
    console.log(
      `\n! ${windows} window(s) on ${forecast.length} page(s) become false when ${
        nextCohort.title ?? nextCohort.cohort ?? nextCohort.file
      } passes at ${BOUNDARY.format(nextCohort.endDate)} on ${nextCohort.full} — not blocking:\n`,
    );
    for (const f of forecast) console.log(`  ${f.page}${f.count > 1 ? ` (${f.count})` : ''}`);
    if (typed.length > 0) {
      console.log(`\n  ${typed.length} source file(s) type "${nextCohort.short}" — a typed date is where a fix goes:`);
      for (const file of typed) console.log(`    ${file}`);
    }
    console.log('\n  Derived cards and summaries heal on the first build after the day.');
    console.log('  Typed prose does not: put it in the past tense, or point it at the next day on sale.\n');
    console.log('  Sweep it the same morning, because until it lands nothing publishes at all.');
    console.log('  The gate above fails the build, the deploy job needs the build, and the 03:17');
    console.log('  rebuild is what would otherwise have moved this day out of the Upcoming band');
    console.log('  and dropped its booking embed. So production goes on selling a day that has');
    console.log('  gone, and the derived surfaces stay stale alongside the typed ones.\n');
  }
  forecastLine = `✓ dates: ${windows} window(s) on ${forecast.length} page(s) go stale when ${
    nextCohort.title ?? nextCohort.cohort ?? nextCohort.file
  } passes at ${BOUNDARY.format(nextCohort.endDate)} on ${nextCohort.full} — ${
    typed.length
  } source file(s) type that date`;
}

sellingLine = `✓ dates: ${passedPagesRead} passed event page(s) carry ${selling.length} booking promise(s) — ${BOOKING_PROMISES.length} phrase(s) checked`;

console.log(
  `✓ dates: ${pagesRead} indexable pages carry no passed cohort date written as upcoming (${pastCohorts.length} past cohort(s) checked)`,
);
console.log(
  `✓ dates: ${datesSeen} long-month date(s) in rendered copy — ${datesWithYear} carry a year, ${datesWithYearNearby} carry one within ${YEAR_CONTEXT} characters, ${warnings.length} carry none`,
);
if (forecastLine) console.log(forecastLine);
console.log(sellingLine);
console.log(
  `✓ dates: ${betweenCohortsRead} programme page(s) with no day on sale carry ${between.length} booking promise(s) — ${BOOKING_PROMISES.length} phrase(s) checked`,
);
console.log(
  `✓ dates: ${routingRead} page(s) link one of our days in <main> — ${routing.length} end on a day that has gone while that line has one on sale`,
);
