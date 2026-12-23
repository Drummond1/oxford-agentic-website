import fs from 'node:fs';
import path from 'node:path';

/**
 * Truthful modification dates for every page this site publishes, in one place.
 *
 * This whole derivation lived in `astro.config.mjs` until 23 December 2026,
 * where it fed the sitemap's `lastmod` and nothing else. It moved here so the
 * eight composed and hub pages - the ones no single content entry backs - can
 * publish `WebPage.dateModified` from the SAME source as their sitemap entry
 * rather than from a second set of dates kept beside it. Backlog 219, and the
 * item's own warning is the reason for the move: a cycle that instead hardcoded
 * eight dates into eight templates would have created exactly the drift the
 * item exists to avoid.
 *
 * The 53 pages backed by a content entry do not read this: they pass their own
 * `updatedDate`, which is the same date this file would derive for them, read
 * by the collection parser rather than by the regex below. Only
 * `/`, `/about/`, `/privacy/`, `/bootcamps/`, `/events/`, `/guides/`, `/team/`
 * and `/testimonials/` import `lastmodFor` - see the comment on it.
 *
 * Nothing about the derivations themselves changed in the move. Every argument
 * below - why a passed event contributes its `endDate`, why consent gates a
 * testimonial, why each of these understates rather than overstates - is the
 * argument it carried in the config, and should be read before any of these
 * dates is relied on in a second place.
 */

/** The frontmatter fields these derivations read, per content file. */
type ContentRecord = {
  slug?: string;
  updated?: string;
  endDate?: string;
  status?: string;
  draft: boolean;
  consent: boolean;
  isHost: boolean;
};

/**
 * The date the homepage's own copy last changed. It lives in `src/lib/home.ts`,
 * beside that copy, and NOT in this file or in `astro.config.mjs`: the contract
 * that it be bumped in the same commit as a homepage-copy edit would otherwise
 * drag a whole-site file into every such commit, and `scripts/indexnow-ping.mjs`
 * maps BOTH of those to the whole site. Measured on 8 Nov 2026 before the move
 * out of the config: 55 sitemap URLs submitted for a commit that moved one page.
 * See the comment on the constant.
 *
 * The reason still holds here, and is now the stronger of the two: this module
 * is imported by the config AND by eight pages, so it is whole-site by shape
 * rather than by rule.
 */
import { homepageCopyLastmod } from './home';
/**
 * The same thing for `/about/`, in its own module for the same reason and with
 * the reason written out there. See `aboutLastmod()` below.
 */
import { aboutCopyLastmod } from './about';
/**
 * The same thing for `/privacy/`, in its own module for the same reason. It
 * was the last of this sitemap's 61 URLs carrying no `lastmod` at all, and
 * unlike the two above it is also the page that changes least - so the date it
 * declares is a reason not to recrawl rather than a reason to. The page
 * renders the same constant as its own visible "Last updated" line, so the
 * two cannot disagree. See `src/lib/privacy.ts`.
 */
import { privacyCopyLastmod } from './privacy';

/** Frontmatter fields this file needs, read without pulling in a parser. */
function readRecords(dir: string): ContentRecord[] {
  const abs = path.resolve(dir);
  if (!fs.existsSync(abs)) return [];

  return fs
    .readdirSync(abs)
    // The same exclusion as `MARKDOWN` in `src/content.config.ts`: a local
    // duplicate such as "adam-martin 2.md" is not in the collection, so it must
    // not supply a date here either. In CI those files do not exist, so this
    // only ever protects local verification — the reason it is there at all is
    // that this checkout has carried three of them before now.
    .filter((f) => f.endsWith('.md') && !/ [0-9]\.md$/.test(f))
    .map((file) => {
      const raw = fs.readFileSync(path.join(abs, file), 'utf8');
      const field = (name) =>
        raw.match(new RegExp(`^${name}:\\s*"?([^"\\n]+)"?\\s*$`, 'm'))?.[1]?.trim();
      return {
        slug: field('slug'),
        updated: field('updatedDate'),
        endDate: field('endDate'),
        status: field('status'),
        draft: field('draft') === 'true',
        // Only the `testimonials` collection reads this. An unconsented quote is
        // not rendered anywhere (PRD §21), so it must not supply a `lastmod`
        // either - editing a quote nobody can see moves no page.
        consent: field('consentGiven') === 'true',
        // Only `aboutLastmod` reads this. `/about/` publishes the host's
        // `Person` node, so that one team file moves that page and the other
        // six do not.
        isHost: field('isHost') === 'true',
      };
    });
}

function toDate(value: string | undefined): Date | null {
  if (!value) return null;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? null : new Date(ms);
}

/**
 * The dates that move a page showing programme cards with each one's next cohort.
 *
 * Shared by `/` and `/bootcamps/`, which both render exactly that: a card per
 * programme, carrying the next cohort's date. Extracted on 3 Nov 2026 rather
 * than copied, because the awkward half below is easy to get subtly wrong and
 * two copies of it would drift.
 *
 * The hard part, found on 24 Oct: these pages change **without a commit behind
 * them**. A cohort whose `endDate` passes drops out of `isUpcoming` on the next
 * build — the daily 03:17 cron — and the page visibly loses a card, or prints a
 * different next date. So the obvious derivation, the newest `updatedDate`
 * among the cohorts listed, moves BACKWARDS on exactly that change: today it
 * would read Cohort 3's 18 Oct, and after 19 November it would fall to the
 * Coding cohort's earlier 18 Oct. A lastmod that goes backwards on a page that
 * just changed is worse than none.
 *
 * So a passed event contributes the moment it passed, `endDate`, rather than
 * the date of a file edit nobody made. That is both true — the card left the
 * page then — and monotonic: `endDate` only ever joins the set, so the maximum
 * cannot fall. Cohort 3 passing on 19 November moves this to 19 November.
 *
 * An event's `updatedDate` counts only while it is upcoming, because that is
 * the only time its card is on these pages: Cohort 2's past-tense rewrite on
 * 24 October changed its own page and neither of these. The one case this
 * understates is a future cohort being cancelled, which takes a card off the
 * page on a date no input here carries. Understating is the safe direction.
 */
function programmeCardDates(events: ContentRecord[], programmes: ContentRecord[], now: Date): Date[] {
  const dates = [];

  for (const p of programmes) {
    const d = toDate(p.updated);
    if (d) dates.push(d);
  }

  for (const e of events) {
    if (e.draft) continue;
    const end = toDate(e.endDate);
    if (!end) continue;
    if (e.status !== 'cancelled' && end >= now) {
      const d = toDate(e.updated);
      if (d) dates.push(d);
    } else if (end < now) {
      dates.push(end);
    }
  }

  return dates;
}

const newest = (dates: Date[]) => new Date(Math.max(...dates.map((d) => d.getTime())));

/**
 * `lastmod` for `/`, the first composed page to earn one.
 *
 * It is the page every engine probe lands on, everything an engine knows about
 * the November cohorts it reads off that page, and its cached copy has been
 * measured days stale. It was also 1 of the 15 URLs in this sitemap with no
 * lastmod at all, because no single content file backs it.
 */
function homepageLastmod(events: ContentRecord[], programmes: ContentRecord[], now = new Date()): Date {
  return newest([
    new Date(homepageCopyLastmod),
    // "What we run" renders a card per programme, so every programme edit moves it.
    ...programmeCardDates(events, programmes, now),
  ]);
}

/**
 * `lastmod` for `/about/`, the second composed page to earn one and the last of
 * backlog 63's three bare URLs with a live argument behind it.
 *
 * It was 1 of the 2 URLs in this 58-entry sitemap still carrying no `lastmod`
 * at all, and the narrower case
 * for giving it one is that it is the entity page - PRD §7.4, the canonical
 * document describing who the brand is, and with `/` the only page publishing
 * the host's `Person` node. The measured constraint on this domain is crawl
 * budget (Search Console, 24 Aug: 23 indexed, 16 not), and `lastmod` is the one
 * sitemap field Google says it acts on. On 24 November this page changed - a
 * prose link to `/guides/` - and said nothing.
 *
 * Two terms, the same composition as `homepageLastmod`: a hand-recorded
 * constant for the page's own copy, plus the dates of what it renders out of a
 * collection.
 *
 *  - `aboutCopyLastmod` - `src/pages/about.astro`, recorded by hand in
 *    `src/lib/about.ts` because no file in a collection backs this page.
 *  - The host's team `updatedDate`. The "Who runs it" band is off (Drummond, 9
 *    Oct 2026) but `personSchema` is not: this page publishes the host's name,
 *    role, bio and links as a `Person` node, so an edit to that one team file
 *    changes this page's rendered output. Only the host's - the other six team
 *    files move `/team/` and their own profile, not this page.
 *
 * It understates, which is the house stance for every lastmod here and the safe
 * direction. Two inputs are deliberately uncovered. The shared templates (Base,
 * Hero, the header and footer) move 58 pages, so claiming they moved only this
 * one would be the same untruth in the other direction. The venue photo band
 * reads `src/content/photos/photos.json`, a manifest with no date field of any
 * kind, so there is nothing truthful to take from it - noted rather than
 * guessed at, because a photo added there would move this page silently.
 */
function aboutLastmod(team: ContentRecord[]): Date {
  const host = team.find((m) => m.isHost);
  const hostDate = host ? toDate(host.updated) : null;
  return newest([new Date(aboutCopyLastmod), ...(hostDate ? [hostDate] : [])]);
}

/**
 * `lastmod` for the five listing hubs. Three added 3 Nov 2026, `/team/` later
 * the same day, `/testimonials/` on 25 Nov 2026.
 *
 * The first three were 3 of the 14 URLs left with no lastmod at all, and they
 * are the three worst to leave silent: `/events/` is the dated list an engine is asked
 * for by name, `/guides/` is the only route into 32 of the site's 55 indexable
 * pages, and `/bootcamps/` carries the `CollectionPage` and the only cards that
 * print each programme's next date. The measured constraint on this domain is
 * crawl budget (Search Console, 24 Aug: 23 indexed, 16 not), and `lastmod` is
 * the one sitemap field Google says it acts on — but only where it is
 * verifiably accurate, which is why each of these is derived from the files the
 * page actually lists rather than stamped with the build date.
 *
 * Each is the newest date among what that page renders, and each is monotonic:
 *
 *  - `/guides/` lists every guide, so it is the newest guide `updatedDate`.
 *  - `/bootcamps/` renders the same programme cards as `/`, so it takes the
 *    same set, minus the homepage's own copy date.
 *  - `/events/` lists every cohort, past as well as upcoming, so every event's
 *    `updatedDate` counts — unlike on the two pages above, a past-tense rewrite
 *    does change this page. A passed cohort also moves between the two bands,
 *    on a date no file edit carries, so `endDate` joins the set the same way.
 *  - `/testimonials/` prints a card per consented quote, so it is the newest
 *    `updatedDate` among them. Same shape as `/team/` and with the same one
 *    time-independent property: nothing drops off this page on a date. The one
 *    extra term is consent - `getTestimonials()` returns only quotes where
 *    `consentGiven` is true, so an unconsented file must not count, and the
 *    `consent` flag in `readRecords` is there for this and nothing else.
 *  - `/team/` prints a card per person carrying their name, role and the
 *    opening of their bio, so it is the newest `updatedDate` among the seven.
 *    It is the simplest of the four and the only one with no time-based term:
 *    nobody drops off this page on a date, so unlike `/events/` and
 *    `/bootcamps/` this set cannot change on a build with no commit behind it,
 *    which is the whole of the trap those two had to be written around. The one
 *    way it can still fall is someone **leaving** the team, since deleting the
 *    newest file lowers the maximum — but that is a commit, so whoever makes it
 *    can bump another date in it, and `/guides/` has carried the same property
 *    since it was added.
 *
 * All five understate rather than overstate: the standfirsts and headings live
 * in templates, and a template edit moves 55 pages, so claiming it moved only
 * these would be the same lie in the other direction (same stance as
 * `homepageCopyLastmod`). `/about/` took the other mechanism on 25 Nov 2026 - a
 * hand-recorded constant, because no collection backs it - and `/privacy/` took
 * the same one on 18 Dec 2026, which closed backlog 139 and left this sitemap
 * with no bare URL at all. That paragraph said `/privacy/` was "the one bare URL
 * in this sitemap" until this file was written, which it had not been for five
 * days: the two signals it worried about setting against each other are now one
 * value, because `privacy.astro` renders `privacyCopyLastmod` as its own visible
 * "Last updated" line. See `src/lib/privacy.ts`.
 */
function listingLastmods(
  guides: ContentRecord[],
  events: ContentRecord[],
  programmes: ContentRecord[],
  team: ContentRecord[],
  testimonials: ContentRecord[],
  now = new Date(),
): Map<string, Date> {
  const map = new Map<string, Date>();

  const guideDates = guides.filter((g) => !g.draft).map((g) => toDate(g.updated)).filter(Boolean);
  if (guideDates.length > 0) map.set('/guides/', newest(guideDates));

  const programmeDates = programmeCardDates(events, programmes, now);
  if (programmeDates.length > 0) map.set('/bootcamps/', newest(programmeDates));

  const eventDates = [];
  for (const e of events) {
    if (e.draft) continue;
    const updated = toDate(e.updated);
    if (updated) eventDates.push(updated);
    const end = toDate(e.endDate);
    if (end && end < now) eventDates.push(end);
  }
  if (eventDates.length > 0) map.set('/events/', newest(eventDates));

  const teamDates = team.map((m) => toDate(m.updated)).filter(Boolean);
  if (teamDates.length > 0) map.set('/team/', newest(teamDates));

  const quoteDates = testimonials.filter((t) => t.consent).map((t) => toDate(t.updated)).filter(Boolean);
  if (quoteDates.length > 0) map.set('/testimonials/', newest(quoteDates));

  return map;
}

/**
 * Truthful `lastmod` for the sitemap.
 *
 * Built from each content file's own `updatedDate`. Pages with no content file
 * behind them get no lastmod at all — stamping every URL with the build date
 * would tell crawlers the whole site changed on every deploy, which is both
 * false and a wasted signal. The homepage is the one exception, below.
 *
 * A file with no readable `updatedDate` is skipped for the same reason, rather
 * than falling back to its mtime as this did until 23 Oct 2026. git does not
 * record mtimes, so in CI — which clones fresh on every run — the mtime IS the
 * build time. All five event files had no `updatedDate`, so the fallback gave
 * those five URLs a `lastmod` seconds old on every push and on the daily
 * scheduled redeploy, with nothing changed. All three collections now require
 * the field, so the skip is a guard rather than a path: a missing lastmod is
 * merely absent, a build-time one is untrue.
 */
export function contentLastmod(): Map<string, Date> {
  const map = new Map<string, Date>();
  const events = readRecords('src/content/events');
  const programmes = readRecords('src/content/programmes');
  const guides = readRecords('src/content/guides');
  const team = readRecords('src/content/team');
  // Read for `listingLastmods` only. It is deliberately NOT in `collections`
  // below: these files build no page of their own, so there is no per-file URL
  // to key a date to.
  const testimonials = readRecords('src/content/testimonials');
  const collections = [
    [guides, '/guides'],
    [programmes, '/bootcamps'],
    [events, '/events'],
    // The `team` collection gained `updatedDate` on 3 Nov 2026 for exactly
    // this. These eight URLs are flag-gated, so when `features.team` is off
    // they are not in the sitemap and these entries are simply never read.
    [team, '/team'],
  ];

  for (const [records, urlPrefix] of collections) {
    for (const record of records) {
      if (!record.slug) continue;
      const updated = toDate(record.updated);
      if (!updated) continue;
      map.set(`${urlPrefix}/${record.slug}/`, updated);
    }
  }

  map.set('/', homepageLastmod(events, programmes));
  map.set('/about/', aboutLastmod(team));
  // No second term: nothing this page renders comes from a collection, so its
  // own copy date is the whole of its lastmod.
  map.set('/privacy/', new Date(privacyCopyLastmod));
  for (const [url, date] of listingLastmods(guides, events, programmes, team, testimonials)) map.set(url, date);

  return map;
}


/**
 * The map, built once per module instantiation.
 *
 * `astro.config.mjs` and the page build are separate module graphs, so this is
 * computed in each - which is cheap (a regex over ~60 small files) and
 * deterministic, because every input is a committed date. The one
 * time-dependent term, a cohort passing at `endDate`, cannot differ across the
 * seconds of a single build.
 */
const lastmodByPath = contentLastmod();

/**
 * The derived date for one of the eight pages no content entry backs.
 *
 * Used by those pages to pass `modifiedTime` into `Base.astro`, which publishes
 * it as `WebPage.dateModified` - the same value, to the second, as that page's
 * sitemap `lastmod`, because both now read this map. Returns `undefined` for a
 * path with no derivation, and `BaseHead.astro` omits the property entirely in
 * that case rather than inventing one.
 */
export function lastmodFor(pagePath: string): Date | undefined {
  return lastmodByPath.get(pagePath);
}
