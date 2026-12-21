import { getCollection, type CollectionEntry } from 'astro:content';
import config from '../../site.config';

export { config };

export type EventEntry = CollectionEntry<'events'>;
export type ProgrammeEntry = CollectionEntry<'programmes'>;

/** Absolute URL for a site-relative path. Trailing slashes are enforced. */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return `${config.brand.domain}${withSlash}`;
}

export const paths = {
  home: () => '/',
  events: () => '/events/',
  event: (slug: string) => `/events/${slug}/`,
  programmes: () => '/bootcamps/',
  programme: (slug: string) => `/bootcamps/${slug}/`,
  team: () => '/team/',
  teamMember: (slug: string) => `/team/${slug}/`,
  testimonials: () => '/testimonials/',
  guides: () => '/guides/',
  guide: (slug: string) => `/guides/${slug}/`,
  about: () => '/about/',
};

/**
 * Programmes with their own register-interest page, by id.
 *
 * A programme between cohorts has nothing to book, so the pages that would
 * carry a booking form offer the notify route instead — the footer's mailto,
 * repeated in the band so it answers the line above it rather than reading as
 * site furniture. Where a programme has a real form of its own that reasoning
 * stops holding: the band would then ask the same visitor for the same thing
 * twice, the second time by the weaker route, immediately under the button.
 *
 * So this is the one place that decides, and both the programme page and the
 * past event page read it: where there is a page, it is the band's single next
 * step; where there is not, the notify form still is. Keep the path in step
 * with the page itself and with `applications`/`interest` in `site.config.ts`.
 */
const interestPages: Record<string, string> = {
  'second-brain-bootcamp': '/second-brain-interest/',
};

/** The register-interest page for a programme, if it has one. */
export function interestPath(programmeId: string): string | undefined {
  return interestPages[programmeId];
}

/* ------------------------------------------------------------------ *
 * Events
 * ------------------------------------------------------------------ */

/**
 * A live event's status is derived, not trusted. Frontmatter can say
 * `upcoming` for an event whose date has passed — the site must not.
 */
export function effectiveStatus(event: EventEntry, now = new Date()): EventEntry['data']['status'] {
  if (event.data.status === 'cancelled') return 'cancelled';
  if (event.data.endDate < now) return 'past';
  return event.data.status === 'past' ? 'upcoming' : event.data.status;
}

export function isUpcoming(event: EventEntry, now = new Date()): boolean {
  const status = effectiveStatus(event, now);
  return status === 'upcoming' || status === 'soldout';
}

export async function getEvents(): Promise<EventEntry[]> {
  const all = await getCollection('events', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.startDate.getTime() - b.data.startDate.getTime());
}

/** Upcoming first (soonest first), then past (most recent first) — PRD §6. */
export async function getEventsForIndex(now = new Date()) {
  const all = await getEvents();
  const upcoming = all.filter((e) => isUpcoming(e, now));
  const past = config.features.pastEvents
    ? all.filter((e) => !isUpcoming(e, now)).reverse()
    : [];
  return { upcoming, past };
}

/**
 * The upcoming cohorts the homepage shows: every one of them, soonest first.
 *
 * This was capped at three until 14 December 2026, when Drummond asked for every
 * current bootcamp to be on the homepage (backlog 104). With four on sale the cap
 * dropped the last one from the cards and from the structured data.
 *
 * Shared because the homepage now publishes the same set twice: once as the
 * "Next in Oxford" cards in `HomeSections.astro`, and once as the
 * `EducationEvent` nodes in its JSON-LD. Structured data has to describe what
 * the page actually shows, so the two cannot be allowed to drift.
 */
export async function getHomeUpcoming(now = new Date()) {
  const { upcoming } = await getEventsForIndex(now);
  return upcoming;
}

/** The single soonest upcoming event — powers the header CTA. */
export async function getNextEvent(now = new Date()): Promise<EventEntry | undefined> {
  const { upcoming } = await getEventsForIndex(now);
  return upcoming[0];
}

/**
 * For a past event page: the next run of the SAME programme, so the page still
 * converts. Falls back to the events index — PRD §6.
 *
 * Same-programme only, for the reason getPredecessorEvent gives below. The
 * middle rung of PRD §6's chain, "any upcoming event", was written when there
 * was one programme and cost nothing while there was, because `find` always
 * matched. With three it hands the reader a different bootcamp under the
 * sentence "The next cohort runs the same format", labelled with that other
 * programme's cohort number. It would have fired for the first time on 21
 * October 2026, on the past Second Brain Bootcamp page, offering the Agentic
 * Bootcamp's Cohort 3 as the Second Brain Bootcamp's next cohort.
 */
export async function getSuccessorEvent(event: EventEntry, now = new Date()) {
  const { upcoming } = await getEventsForIndex(now);
  return upcoming.find((e) => e.data.programme.id === event.data.programme.id);
}

/**
 * For an UPCOMING event page: the most recent completed run of the same
 * programme that has something to show. The mirror of getSuccessorEvent, and
 * it exists for one reason — everything proving the day is real (attendee
 * counts, photographs) belongs to the run that has already happened, and lived
 * only on that run's page, which nobody deciding whether to book the next one
 * has any reason to open.
 *
 * Same-programme only, and never a fallback to some other programme: a Second
 * Brain buyer is not reassured by an agentic bootcamp having gone well.
 *
 * "That has something to show" was added 30 Nov 2026, because without it this
 * helper returned the newest past run and the proof band then went dark unless
 * that particular run had been written up. It had been dark on every upcoming
 * Agentic page since 17:00 on 16 September 2026 — the moment Cohort 2 passed
 * with no `outcomes` and took the predecessor slot off Cohort 1, whose three
 * stats, capsule and four consent-cleared photographs are the evidence the
 * band was built to carry. Cohort 3 passed on 19 November in the same state.
 * So the page taking the next booking showed nothing, while the material sat
 * two clicks away, which is the exact failure the band was built to end. (The
 * date of that day is deliberately not typed here: `check-dates.mjs` forecasts
 * the files that type it, and a code comment in that list is a false lead.)
 *
 * Evidence means the run's own `outcomes` or a consent-cleared photograph of
 * it: the two things the band renders. Consent is filtered inside getPhotos
 * before anything else, so a held-back frame cannot make a run count as
 * evidenced. The heading names the run and its own date, so skipping a
 * later, unwritten-up cohort claims nothing about which ran last.
 *
 * If no past run is evidenced the newest is returned unchanged, which keeps
 * today's behaviour — and a dark band — for the Second Brain and Coding lines,
 * whose single past cohorts each have no `outcomes` and no cleared photograph.
 */
export async function getPredecessorEvent(event: EventEntry, now = new Date()) {
  const { past } = await getEventsForIndex(now);
  const candidates = past.filter(
    (e) => e.data.programme.id === event.data.programme.id && e.data.status !== 'cancelled',
  );
  for (const candidate of candidates) {
    if (candidate.data.outcomes.length > 0) return candidate;
    if ((await getPhotos('event', candidate.id)).length > 0) return candidate;
  }
  return candidates[0];
}

export async function getEventsForProgramme(programmeId: string, now = new Date()) {
  const all = await getEvents();
  const mine = all.filter((e) => e.data.programme.id === programmeId);
  return {
    upcoming: mine.filter((e) => isUpcoming(e, now)),
    past: config.features.pastEvents ? mine.filter((e) => !isUpcoming(e, now)).reverse() : [],
  };
}

export async function getProgrammes(): Promise<ProgrammeEntry[]> {
  const all = await getCollection('programmes');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/**
 * Testimonials are filtered by consent BEFORE anything else. PRD §21: names may
 * not appear until the "can we quote you?" ask comes back yes.
 */
/**
 * Consent-cleared quotes, newest first. Quotes marked `outcomesOnly` are left
 * out unless the caller asks for them - only the Outcomes page does - so adding
 * one never moves the bands on the homepage, programme or event pages.
 */
export async function getTestimonials(programmeId?: string, { includeOutcomesOnly = false } = {}) {
  if (!config.features.testimonials) return [];
  const all = await getCollection(
    'testimonials',
    ({ data }) => data.consentGiven && (includeOutcomesOnly || !data.outcomesOnly),
  );
  const filtered = programmeId ? all.filter((t) => t.data.programme.id === programmeId) : all;
  return filtered.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * The same quotes, in the same order, except that one person's two quotes are
 * never shown next to each other.
 *
 * Ten cleared quotes come from seven people, and two of the pairs share a
 * date: a sort by date alone therefore puts both of Fei Gan's one after the
 * other, and the Outcomes grid printed her name, role and company twice in a
 * row - side by side at 1280px, stacked at 375px. On the one page whose whole
 * job is evidence, that reads as a card rendered twice rather than as two
 * things one person said.
 *
 * So each quote is placed in date order unless the two placed before it carry
 * the same name, in which case the next different name goes first and the
 * deferred quote follows it. Two, not one, because the grid is two columns
 * wide: the card below a card is as adjacent as the card beside it, and only a
 * gap of two clears both. The rule never reorders anything else - with every
 * name distinct, which is the normal case, this returns its input untouched -
 * and where it cannot be satisfied the date order wins rather than the rule.
 *
 * `shownBefore` is for a page that has already printed a quote above the list,
 * so the first card is measured against the lead quote rather than against
 * nothing.
 */
export function spreadByPerson<T extends { data: { name: string } }>(
  quotes: T[],
  shownBefore: string[] = [],
): T[] {
  const remaining = [...quotes];
  const placed: T[] = [];
  const recent = (count: number) =>
    [...shownBefore, ...placed.map((q) => q.data.name)].slice(-count);

  while (remaining.length > 0) {
    const near = recent(2);
    let index = remaining.findIndex((q) => !near.includes(q.data.name));
    if (index === -1) {
      const last = recent(1);
      index = remaining.findIndex((q) => !last.includes(q.data.name));
    }
    placed.push(...remaining.splice(index === -1 ? 0 : index, 1));
  }

  return placed;
}

/** A facilitator of one cohort, as the schema layer needs them: name and profile slug. */
export type Facilitator = { name: string; slug: string };

/**
 * The people an event's `speakers` names, resolved against the team collection.
 *
 * Lifted out of `src/pages/events/[slug].astro` on 18 Nov 2026, unchanged, so a
 * second page could use it without a second copy of it. The event page had the
 * only copy, which is why the `Course` node that the homepage and the three
 * programme pages publish said nothing about who teaches: resolving `speakers`
 * was four lines of one template rather than something the site could ask for.
 *
 * Order follows the event file, which follows the order the page's own
 * "Who runs it?" answer reads in. A reference to a profile that no longer
 * exists is dropped rather than guessed at.
 */
export async function getFacilitators(event: EventEntry): Promise<Facilitator[]> {
  const bySlug = new Map((await getCollection('team')).map((member) => [member.id, member]));
  return event.data.speakers.flatMap((ref) => {
    const member = bySlug.get(ref.id);
    return member ? [{ name: member.data.name, slug: member.data.slug }] : [];
  });
}

/**
 * The same, for a set of events, keyed by event id.
 *
 * `courseSchema` needs one list per cohort rather than one list, and both of its
 * call sites must pass the identical map: the homepage and the programme page
 * emit that `Course` node under one `@id`, so a facilitator list on one of them
 * and not the other would be two descriptions of one course that disagree.
 */
export async function getFacilitatorsByEvent(events: EventEntry[]): Promise<Map<string, Facilitator[]>> {
  const pairs = await Promise.all(
    events.map(async (event) => [event.id, await getFacilitators(event)] as const),
  );
  return new Map(pairs);
}

/**
 * Photos are consent-gated the same way testimonials are (PRD §21): anything
 * showing an identifiable attendee stays out of the build until cleared.
 */
export async function getPhotos(tag?: string, eventId?: string) {
  const all = await getCollection('photos', ({ data }) => data.consentCleared);
  return all
    .filter((p) => (tag ? p.data.tags.includes(tag as never) : true))
    .filter((p) => (eventId ? p.data.event?.id === eventId : true))
    .sort((a, b) => a.data.order - b.data.order);
}

/* ------------------------------------------------------------------ *
 * Section visibility — PRD §11
 * ------------------------------------------------------------------ */

export type SectionKey = keyof typeof config.features | 'agenda' | 'faq' | 'photos' | 'whatYoullBuild';

/**
 * A section renders only if the global flag allows it, the page has not
 * overridden it, and it actually has content. "No empty shells" is the rule.
 */
export function showSection(key: SectionKey, opts: { hidden?: readonly string[]; hasContent?: boolean } = {}): boolean {
  const { hidden = [], hasContent = true } = opts;
  if (hidden.includes(key)) return false;
  if (key in config.features && !config.features[key as keyof typeof config.features]) return false;
  return hasContent;
}

/**
 * Assigns dark/cream backgrounds by POSITION among the sections that actually
 * rendered, so removing one never produces two touching same-colour bands.
 * Gold divider bands are neutral: they reset the alternation.
 */
export function createRhythm(startWith: 'dark' | 'cream' = 'cream') {
  let index = 0;
  return {
    next(): 'dark' | 'cream' {
      const isEven = index % 2 === 0;
      index += 1;
      return isEven ? startWith : startWith === 'dark' ? 'cream' : 'dark';
    },
    /** A gold band sits outside the alternation and restarts it. */
    resetAfterGold(nextIs: 'dark' | 'cream' = 'dark') {
      startWith = nextIs;
      index = 0;
    },
  };
}

/* ------------------------------------------------------------------ *
 * Navigation — recomputed from flags, never hardcoded (PRD §6, §11)
 * ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  /*
   * The section this item stands for, when that is not simply its `href`.
   * The header decides which item is the current one by prefix, so an item
   * pointing at one page inside a section would otherwise only light up on
   * that page. Set it to the section root and every page beneath it counts.
   */
  section?: string;
}

/**
 * The nav differs by placement. The header is the booking path and leads with
 * people: Guides sits there only while `guidesInHeaderNav` is on, and Team
 * takes its slot otherwise. The footer is the full site map — Guides is always
 * listed there while the section exists, so nothing becomes unreachable when
 * it leaves the header.
 */
export async function getNav(placement: 'header' | 'footer' = 'header'): Promise<NavItem[]> {
  const programmes = await getProgrammes();
  const items: NavItem[] = [{ label: 'Events', href: paths.events() }];

  if (programmes.length > 0) {
    items.push({
      label: 'Bootcamps',
      /*
       * Header goes straight to the flagship programme, because the header is
       * the booking path and with two programmes an index is a click in the
       * way. The footer is the full site map, so it points at the index.
       *
       * That difference is the only thing linking /bootcamps/ anywhere. Before
       * this it had three inbound pages - About and the two programme pages -
       * while sitting in the sitemap carrying CollectionPage schema, and Google
       * had discovered it without ever crawling it (Search Console, 24 Aug).
       * The footer runs on every page, so this takes it from three to all.
       *
       * `programmes[0]` deciding the header destination by sort order is left
       * alone on purpose: where "Bootcamps" lands in the header is a funnel
       * decision rather than a cleanup, and it belongs to Drummond.
       */
      href: placement === 'footer' ? paths.programmes() : paths.programme(programmes[0].data.slug),
      /*
       * Because the header's `href` is one programme rather than the index,
       * the "you are here" mark followed that one page and nothing else: on
       * /bootcamps/, /bootcamps/second-brain-bootcamp/ and
       * /bootcamps/agentic-coding-bootcamp/ no header item was marked at all,
       * while every event page marks Events and every profile marks Team.
       * The section is the index, whatever the item points at.
       */
      section: paths.programmes(),
      children: programmes.map((p) => ({ label: p.data.name, href: paths.programme(p.data.slug) })),
    });
  }

  if (config.features.testimonials) items.push({ label: 'Outcomes', href: paths.testimonials() });

  const guidesHere = placement === 'footer' || config.features.guidesInHeaderNav;
  if (config.features.guides && guidesHere) items.push({ label: 'Guides', href: paths.guides() });
  if (config.features.team && placement === 'header') items.push({ label: 'Team', href: paths.team() });

  items.push({ label: 'About', href: paths.about() });

  return items;
}

/* ------------------------------------------------------------------ *
 * Formatting
 * ------------------------------------------------------------------ */

const LONDON = 'Europe/London';

export function formatDate(date: Date, opts: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: LONDON,
    ...opts,
  }).format(date);
}

export function formatShortDate(date: Date): string {
  return formatDate(date, { weekday: undefined, month: 'short' });
}

export function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: LONDON }).format(date);
}

/**
 * The day's hours, on a 24-hour clock, zero-padded at both ends.
 *
 * `hour: 'numeric'` gave "9:00–17:00", which is the only place on the site that
 * wrote a morning hour without its leading zero. Everything else that states
 * these same hours pads them: every agenda row on every event page ("09:00
 * Registration and coffee"), the "What time does the day start and finish?"
 * answer on the Agentic, Coding and Second Brain programme pages, the Coding and
 * Second Brain event pages' own "When and where is it?" answers, and every
 * `startDate` in the content files. A range is also internally inconsistent when
 * only one end is padded: "17:00" is 24-hour notation, so "9:00" alongside it is
 * the odd one out rather than a second convention. The Agentic programme file
 * says as much where its hours answer was written: "09:00 to 17:00 is what every
 * event file publishes".
 *
 * This is presentation only. It is derived from `startDate`/`endDate`, so no
 * published fact moves with it.
 */
export function formatTimeRange(start: Date, end: Date): string {
  const fmt = (d: Date) =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: LONDON }).format(d);
  return `${fmt(start)}–${fmt(end)}`;
}

export function venueLine(venue: EventEntry['data']['venue']): string {
  return [venue.name, venue.city].filter(Boolean).join(', ');
}

/**
 * ISO 8601 duration between two dates, for schema.org duration fields
 * (`courseWorkload` and friends). Derived from the real published times, so it
 * can never disagree with the agenda on the page.
 */
export function isoDuration(start: Date, end: Date): string {
  const minutes = Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `PT${hours > 0 ? `${hours}H` : ''}${rest > 0 || hours === 0 ? `${rest}M` : ''}`;
}

/**
 * London's UTC offset at a given instant, as schema.org wants it written:
 * `+01:00` through British Summer Time, `+00:00` the rest of the year.
 *
 * `longOffset` spells it `GMT+01:00` in summer and a bare `GMT` at zero, which
 * is why the replace has a fallback rather than a trailing `:00`.
 */
export function londonOffset(date: Date): string {
  const name = new Intl.DateTimeFormat('en-GB', { timeZone: LONDON, timeZoneName: 'longOffset' })
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')?.value;
  return name?.replace('GMT', '') || '+00:00';
}

/**
 * An instant as ISO 8601 in London local time with the offset spelled out -
 * `2026-07-21T09:00:00+01:00`, not the `2026-07-21T08:00:00.000Z` that
 * `toISOString()` returns for the same moment.
 *
 * Both name the same instant, so this is fidelity rather than validity: a
 * consumer that converts gets the right answer either way, and one that prints
 * the hour it is handed does not. `src/content.config.ts` refuses an event date
 * without an explicit offset, in as many words, so that "a 09:00 British Summer
 * Time event" cannot be silently shifted - and the schema layer then threw that
 * offset away, publishing an 08:00 start on three cohorts whose page, agenda and
 * own first `subEvent` all say 09:00. Parent and child nodes now agree, and the
 * published string is the one the frontmatter was authored in.
 *
 * Mechanism: shift the instant by its own offset and read the UTC fields of the
 * result, which are London's wall-clock fields. No localised string is parsed.
 */
export function londonIso(date: Date): string {
  const offset = londonOffset(date);
  const sign = offset.startsWith('-') ? -1 : 1;
  const [hours, minutes] = offset.slice(1).split(':').map(Number);
  const shifted = new Date(date.getTime() + sign * (hours * 60 + minutes) * 60_000);
  return `${shifted.toISOString().slice(0, 19)}${offset}`;
}

/* ------------------------------------------------------------------ *
 * Luma — PRD §9
 * ------------------------------------------------------------------ */

/**
 * The booking URL for an event, passed through untouched.
 *
 * This function used to stamp `utm_source=oxfordagentic&utm_medium=website`
 * on every outbound Luma link. That was actively destroying attribution, so
 * the tagging was removed on 6 Sept 2026. Do not put it back.
 *
 * Why: oxfordagentic.com and luma.com are one funnel, and Google Analytics
 * cross-domain measurement is configured for both (plus lu.ma). A visitor who
 * arrives from a Google ad carries a click id, and cross-domain measurement is
 * what carries it across to Luma so the ticket sale can be credited to the ad
 * that paid for it. A UTM on the link overrides campaign attribution: GA4 ends
 * the ad session and opens a fresh one sourced to "oxfordagentic / website",
 * and the click id is gone. Every paid registration was therefore landing in
 * Direct or Unassigned, and the Google Ads conversion action sat on "Awaiting
 * conversions" while the ads spent.
 *
 * UTMs are for INBOUND links from channels we do not own — LinkedIn, lemlist,
 * newsletters, ad final URLs. They are never right on an internal hop between
 * two domains that share one measurement setup. The site-to-Luma step is
 * already visible in GA4 as a path within the session, and the
 * `luma_outbound_click` analytics event still counts these clicks.
 *
 * Query parameters that belong to Luma itself — `coupon=` above all — are
 * preserved, because they arrive on `lumaUrl` in the event's markdown and
 * carry real meaning at checkout. Google Analytics appends its own `_gl`
 * parameter at click time; nothing here may interfere with that.
 */
export function lumaBookingUrl(url: string): string {
  return url;
}

export function lumaEmbedSrc(lumaEventId: string): string {
  return `https://luma.com/embed/event/${lumaEventId}/simple`;
}
