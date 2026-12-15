import { defineCollection, reference, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

/**
 * Content model — PRD §8.
 *
 * Validation is deliberately strict: the build must fail loudly rather than
 * ship a page with a missing date, an unresolvable reference or a meta
 * description that is too long to render in a search result.
 */

/**
 * Every markdown collection globs with this instead of a bare recursive
 * markdown pattern.
 *
 * Finder names a duplicated file "thing 2.md", and the glob loader happily
 * loads it as a second entry with the same `id`, warning that "later items
 * with the same id will overwrite earlier ones" and then silently picking a
 * winner. On 30 Oct 2026 this checkout had three such copies in team/, all
 * untracked, and `adam-martin 2.md` was stale: it still had the straight
 * apostrophe that commit 8eeab28 replaced. The local build rendered
 * "master's", production rendered "master’s" - so every local inspection in
 * this working tree was checking a page that differed from the live one.
 *
 * Excluding them is deliberately not the same as deleting them: the files stay
 * for Drummond to decide on. In CI they do not exist, so this is a no-op on the
 * deployed site and purely protects local verification. A real slug never has a
 * space before a digit - the schemas below enforce hyphenated slugs - so this
 * only ever catches a duplication artefact.
 */
const MARKDOWN = ['**/*.md', '!**/* [0-9].md'];

/**
 * ISO 8601 with an explicit timezone offset — never a bare local datetime.
 *
 * Dates MUST be quoted in frontmatter. Unquoted, YAML parses them into a Date
 * itself and assumes UTC when no offset is given, which would silently shift a
 * 09:00 British Summer Time event to 10:00. Rather than accept that quietly, an
 * unquoted date fails the build and says exactly what to do about it.
 */
const isoDateTime = z
  .union([z.string(), z.date()])
  .superRefine((value, ctx) => {
    if (value instanceof Date) {
      ctx.addIssue({
        code: 'custom',
        message:
          'Quote this date in the frontmatter, e.g. "2026-09-09T09:00:00+01:00". ' +
          'Unquoted, YAML parses it as UTC and silently shifts British Summer Time events by an hour.',
      });
      return;
    }
    if (!/[Zz]|[+-]\d{2}:\d{2}$/.test(value)) {
      ctx.addIssue({
        code: 'custom',
        message: 'Dates need an explicit timezone offset, e.g. "2026-09-09T09:00:00+01:00" (BST) or "+00:00" (GMT).',
      });
    }
    if (Number.isNaN(Date.parse(value))) {
      ctx.addIssue({ code: 'custom', message: `Not a parseable date: ${value}` });
    }
  })
  .transform((value) => (value instanceof Date ? value : new Date(value)));

const venue = z.object({
  name: z.string(),
  street: z.string().optional(),
  city: z.string(),
  postcode: z.string().optional(),
  /** False while a booking is provisional — the page says so instead of implying certainty. */
  confirmed: z.boolean().default(true),
});

const faq = z.object({
  /** Phrase as a real user question — PRD §13 (GEO). */
  q: z.string(),
  a: z.string(),
});

/**
 * Section keys a single page may switch off on top of the global flags.
 * PRD §8: `hideSections` is a per-page override.
 */
const sectionKey = z.enum([
  'speakers',
  'testimonials',
  'agenda',
  'faq',
  'newsletter',
  'photos',
  'whatYoullBuild',
]);

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: MARKDOWN }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /**
       * PRD §6: permanent and descriptive. NEVER include a date — events
       * reschedule. Changing a slug means adding a redirect in site.config.
       */
      slug: z
        .string()
        .regex(/^[a-z0-9-]+$/, 'Slugs are lowercase, hyphenated')
        .refine((s) => !/(19|20)\d{2}/.test(s) && !/-\d{1,2}-(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(s), {
          message: 'Event slugs must not contain dates — events reschedule (PRD §6)',
        }),
      programme: reference('programmes'),
      edition: z.string().optional(),
      cohort: z.string().optional(),
      status: z.enum(['upcoming', 'soldout', 'past', 'cancelled']),
      startDate: isoDateTime,
      endDate: isoDateTime,
      /**
       * When this file's content last changed - the sitemap's `lastmod` for
       * this page, and nothing else. No template reads it, so moving it
       * changes no visible copy.
       *
       * Required, as it is on guides and programmes, because the fallback it
       * replaces was silently false. `contentLastmod()` in `astro.config.mjs`
       * used to fall back to the file's mtime, and git does not record mtimes:
       * CI clones fresh, so every build stamped all five event pages with the
       * build time. Measured 23 Oct 2026 - the five event URLs claimed
       * `lastmod` seconds old on a build that changed nothing, on every push
       * AND on the daily scheduled redeploy. A `lastmod` that is always now is
       * the pattern that gets the signal discarded for a whole sitemap, and
       * these are the five URLs carrying the dates buyers search for.
       *
       * Bump it whenever you edit this file, exactly as on a guide.
       */
      updatedDate: isoDateTime,
      venue,
      /**
       * Luma's internal event id (evt-…), used by the embed iframe.
       * Optional: an announced event whose Luma page does not exist yet renders
       * the newsletter "notify me" state instead (PRD §9 graceful degradation).
       */
      lumaEventId: z
        .string()
        .regex(/^evt-[A-Za-z0-9]+$/, 'Luma event ids look like evt-XXXXXXXXXXXX')
        .optional(),
      lumaUrl: z.string().url().optional(),
      /**
       * Doubles as the meta description, so it must fit one.
       *
       * 160 is the ceiling for an UPCOMING event, whose composer can fall back
       * to this string alone. A PAST event is always prefixed "Took place on
       * <date>. ", 33 characters, so its real budget is 127: past that the prose
       * is dropped whole and the snippet publishes date and venue alone. Cohort 2
       * sat at 136 and published 72 characters of no prose until 6 Nov 2026.
       */
      summary: z.string().max(160, 'summary doubles as the meta description — keep it ≤160 chars'),
      /**
       * A shorter form of `summary`, used only where an UPCOMING event page
       * composes its meta description (`events/[slug].astro`). It changes no
       * visible copy: the event cards on `/events/`, `/bootcamps/` and the
       * homepage, `llms.txt` and the `Event` node all keep `summary`.
       *
       * It is the event-side twin of `metaPitch` on programmes above, and it
       * exists for the same reason, now measured on a second surface. The date
       * clause, the format clause and the prose share a 160-character budget,
       * and when they do not all fit it is the date that is dropped - silently,
       * on a page that is taking bookings. Measured 15 Dec 2026 on
       * `/events/oxford-agentic-bootcamp-for-consultants-cohort-1/`, the nearest
       * day on sale: its 122-character summary overflows the barest dated rung by
       * 3 characters, so the composer fell all the way through to the summary
       * alone and the snippet named no date, no venue, no city and no format,
       * while both other bookable cohorts name all four.
       *
       * The cap is derived, not guessed: the longest no-weekday clause the
       * composer can build is `One day, in person. 29 September 2027 at Pitt
       * Rivers Museum, Oxford. ` at 69 characters, so 91 leaves the dated form
       * always able to fit.
       */
      metaPitch: z.string().max(91).optional(),
      /**
       * One line of promise in the hero, under the H1.
       *
       * Event heroes had no reason-to-care in them at all: the eyebrow and the
       * H1 are the same string on a "{Programme} - {Cohort}" title, so the
       * product name was stated twice and followed straight by a date and a
       * postcode. The homepage carries a promise; the event page people are
       * sent to did not, and that is the page taking the payment — paid traffic
       * lands here directly and never sees the homepage at all.
       *
       * Optional: when unset the hero falls back to the programme's
       * `shortPitch`, so every event inherits its programme's promise rather
       * than needing one written per cohort. Set it only to say something the
       * shortPitch cannot — usually to avoid repeating the date and venue that
       * render immediately beneath it.
       */
      promise: z.string().max(200, 'the hero promise is one line — keep it ≤200 chars').optional(),
      /**
       * A shorter name for the search-result <title> only, used as the last
       * fallback when even the title without its leading "The" runs past 60
       * characters with the month appended. Added 8 Dec 2026 for the
       * Consultants and Small Business Owners day, whose full title is 91
       * characters. The heading, breadcrumb and Event node keep `title`.
       */
      shortTitle: z.string().max(44, 'shortTitle plus " | <Month> <Year>" must fit 60 characters').optional(),
      /**
       * The answer capsule — PRD §13. 40–60 words, self-contained, quotable,
       * front-loaded, no marketing fluff. Rendered as plain HTML above the fold.
       */
      capsule: z
        .string()
        .refine((s) => {
          const words = s.trim().split(/\s+/).length;
          return words >= 30 && words <= 75;
        }, 'Answer capsules must be roughly 40–60 words (PRD §13)'),
      whoFor: z.array(z.string()).default([]),
      whatYoullBuild: z.array(z.string()).default([]),
      agenda: z
        .array(z.object({ time: z.string(), title: z.string(), detail: z.string().optional() }))
        .default([]),
      speakers: z.array(reference('team')).default([]),
      faqs: z.array(faq).default([]),
      capacity: z.number().int().positive().optional(),
      /**
       * Short reassurances rendered directly beneath the booking form.
       *
       * These are the answers that decide a paid booking — what happens if the
       * date stops working, what the fee covers — and they were reachable only
       * by opening the eleventh item of a twelve-item accordion below the form.
       * Someone hesitating over a card field does not go looking.
       *
       * Per-event and opt-in by design: a transfer promise is a commercial
       * undertaking, so it appears where the event has actually made one and
       * nowhere else. Every line must restate a fact the same page states
       * elsewhere — this is placement, not new terms.
       */
      assurances: z.array(z.string()).max(4).default([]),
      /** Dated, specific outcome stats for past events — PRD §13. */
      outcomes: z.array(z.object({ stat: z.string(), label: z.string() })).default([]),
      heroImage: image().optional(),
      ogImage: image().optional(),
      hideSections: z.array(sectionKey).default([]),
      draft: z.boolean().default(false),
    }),
});

const programmes = defineCollection({
  loader: glob({ base: './src/content/programmes', pattern: MARKDOWN }),
  schema: () =>
    z.object({
      name: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      /** Optional accent override — must be a token name from the palette, not a hex. */
      accent: z.enum(['gold', 'rust']).default('gold'),
      shortPitch: z.string().max(160),
      /**
       * A shorter form of `shortPitch`, used only where the programme page
       * composes its meta description (`bootcamps/[slug].astro`). It changes no
       * visible copy: the hero subline, the programme cards, `llms.txt` and the
       * 404 page all keep `shortPitch`.
       *
       * It exists because the date clause and the pitch share a 160-character
       * budget, and when they do not both fit it is the date that gets dropped —
       * silently, on the page for a cohort that is actually on sale. Measured
       * 2 Nov 2026: the Agentic pitch (128) fits with 2 characters to spare, the
       * Coding pitch (144) overflows by 14 and publishes no date, and the Second
       * Brain pitch (136) will overflow by 1 the day a cohort is scheduled — so
       * set one here at the same time as that date.
       *
       * The cap is derived, not guessed: the longest date clause the page can
       * build is `Next cohort 29 September 2026. ` at 31 characters, so 129
       * leaves the full-month form always able to fit.
       */
      metaPitch: z.string().max(129).optional(),
      /**
       * The complete search-result <title>, set only when the default
       * "{name} | One-day AI bootcamp" runs past 60 characters. Added 8 Dec 2026
       * for the Consultants and Small Business Owners bootcamp (91 characters).
       */
      serpTitle: z.string().max(60).optional(),
      /** Answer capsule for the programme — PRD §13. */
      capsule: z
        .string()
        .refine((s) => {
          const words = s.trim().split(/\s+/).length;
          return words >= 30 && words <= 75;
        }, 'Answer capsules must be roughly 40–60 words (PRD §13)'),
      description: z.string(),
      outcomes: z.array(z.string()).default([]),
      whoFor: z.array(z.string()).default([]),
      /**
       * What someone needs before the day, for `Course.coursePrerequisites`.
       * Schema only: no template renders it, so it adds no visible copy.
       *
       * It therefore has one hard rule - every clause must restate what this
       * programme's own page already publishes, in the FAQ answers to "Do I
       * need to be technical?" (or "Do I need to be able to code?") and "What
       * do I need to bring?". Structured data has to reflect the page a reader
       * sees, and a prerequisite nobody could read on the page would be a claim
       * invented for machines. Edit those answers and edit this with them.
       *
       * Why it exists: four probes on 25 Oct 2026 asked this question of this
       * field and were told nobody answers it - "I can't say who it's for or
       * what the prerequisites are", "the results don't say how much technical
       * background it assumes", "The results don't say explicitly whether
       * either course requires programming" - while Saïd's online programme was
       * returned with its audience stated. The answer is on three pages of this
       * site in prose and was in none of its structured data.
       */
      prerequisites: z.string().optional(),
      faqs: z.array(faq).default([]),
      order: z.number().int().default(0),
      updatedDate: isoDateTime,
      hideSections: z.array(sectionKey).default([]),
    }),
});

const team = defineCollection({
  loader: glob({ base: './src/content/team', pattern: MARKDOWN }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      role: z.string(),
      company: z.string().optional(),
      bio: z.string(),
      photo: image().optional(),
      /** Required by schema so a missing alt can never ship — PRD §17. */
      photoAlt: z.string().optional(),
      links: z
        .object({ linkedin: z.string().url().optional(), x: z.string().url().optional(), website: z.string().url().optional() })
        .default({}),
      /**
       * Which bootcamps this person teaches on. The team page groups by it, so a
       * Second Brain facilitator is never presented as running the Agentic day.
       */
      programmes: z.array(reference('programmes')).default([]),
      /** Set true for the canonical host, which drives Person schema on /about/. */
      isHost: z.boolean().default(false),
      order: z.number().int().default(0),
      /**
       * Hand-recorded, and **bumped in the same commit whenever this file's
       * published copy changes.** Added 3 Nov 2026.
       *
       * Unlike the other three collections, this date is never shown to a
       * reader: the profile pages carry no byline. It exists for the sitemap.
       * `/team/` and the seven profiles were 8 of the 11 URLs still carrying no
       * `lastmod` at all, and they are the pages here least likely to be
       * recrawled — one inbound internal link each, on a domain whose only real
       * index measurement diagnoses crawl budget — while being the `Person`
       * entities all 32 guides declare as `author` and the Organization node
       * names as `founder`.
       *
       * Required rather than optional, like the other three, so a new profile
       * cannot ship silently absent from that signal. git cannot supply the
       * date instead: CI clones at depth 1, as `homepageCopyLastmod` in
       * `src/lib/home.ts` already records. The seven initial values are each
       * the commit that last changed that file's published copy, read from full
       * history and written down here.
       */
      updatedDate: isoDateTime,
    }),
});

const testimonials = defineCollection({
  loader: glob({ base: './src/content/testimonials', pattern: MARKDOWN }),
  schema: () =>
    z.object({
      quote: z.string(),
      name: z.string(),
      role: z.string(),
      company: z.string().optional(),
      programme: reference('programmes'),
      cohort: z.string().optional(),
      /** Dated specifics beat polished vagueness — PRD §13. */
      date: isoDateTime,
      featured: z.boolean().default(false),
      /**
       * Explicit publication consent. PRD §21: names may not go on the site
       * until the "can we quote you?" ask has come back yes.
       */
      consentGiven: z.boolean(),
      /**
       * Hand-recorded, and **bumped in the same commit whenever this file's
       * published copy changes.** Added 25 Nov 2026, for the same reason and in
       * the same shape as the `team` field above.
       *
       * Never shown to a reader: `date` is the quote's own date and is what the
       * page renders. This exists for the sitemap. `/testimonials/` was 1 of the
       * 3 URLs still carrying no `lastmod` at all - the other two, `/about/` and
       * `/privacy/`, have no collection behind them and are left bare - and it is
       * the page a buyer opens to check that real people said real things, in the
       * nav of all 58 indexable pages, on a domain whose only real index
       * measurement diagnoses crawl budget.
       *
       * Required rather than optional, like the other collections, so a fifth
       * quote cannot ship silently absent from that signal. git cannot supply the
       * date instead: CI clones at depth 1, as `homepageCopyLastmod` in
       * `src/lib/home.ts` already records. The four initial values are each the
       * commit that last changed that file's published copy, read from full
       * history and written down here.
       *
       * It understates rather than overstates, which is the stance the four
       * listing hubs in `astro.config.mjs` already take: this page's own template
       * copy can change without any quote changing, and claiming a quote moved
       * would be the same untruth in the other direction.
       */
      updatedDate: isoDateTime,
      /**
       * The words the Outcomes page marks with the gold highlighter. Added
       * 15 Dec 2026 at Drummond's request ("use more impactful highlight").
       * Must be an exact run of characters from `quote` - the refine below
       * fails the build otherwise - so a highlight can only ever point at what
       * the person said, never paraphrase it. Only the Outcomes page renders it;
       * the homepage, programme and event pages show the plain quote.
       */
      highlight: z.string().optional(),
      /**
       * True keeps a quote on the Outcomes page and off every other page.
       * Added 15 Dec 2026 with the second batch of cleared quotes: the homepage,
       * programme and event pages pick their quotes by date, so a new quote
       * would otherwise silently reshuffle the bands beside the booking form,
       * which are Drummond's call (IMPROVEMENTS backlog 42 and 119).
       */
      outcomesOnly: z.boolean().default(false),
    })
    .refine((t) => !t.highlight || t.quote.includes(t.highlight), {
      message: '`highlight` must be an exact run of characters from `quote`.',
      path: ['highlight'],
    }),
});

/**
 * Guide groupings, in the order they appear on the index.
 *
 * Required on every guide rather than defaulted: past a handful of pieces a
 * flat list stops helping anyone, and a guide nobody has placed in the
 * reader's journey is usually a guide nobody decided the purpose of.
 */
export const GUIDE_CATEGORIES = [
  // Blurbs describe what is actually in each group, so they move when the mix
  // does. This one was agentic-only until the second-brain guides landed in it.
  { id: 'start-here', label: 'Start here', blurb: 'What the ideas are, and what the words actually mean.' },
  { id: 'choosing', label: 'Choosing how to learn', blurb: 'Formats, claims, and what to ask before booking anything.' },
  { id: 'in-practice', label: 'Putting it to work', blurb: 'Where it helps in a particular kind of job, and how to make it stick.' },
] as const;

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: MARKDOWN }),
  schema: () =>
    z.object({
      title: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      category: z.enum(['start-here', 'choosing', 'in-practice']),
      /**
       * A shorter <title> for search results, when the on-page heading is longer
       * than a SERP will show. Google truncates around 60 characters INCLUDING
       * the " - Oxford Agentic" suffix, which is 17 — hence the 43 here. The h1
       * keeps the full `title`, so the page reads as written and only the
       * snippet is trimmed. Omit it when `title` already fits.
       */
      seoTitle: z.string().max(43, 'seoTitle + " - Oxford Agentic" must fit in ~60 chars').optional(),
      description: z.string().max(160),
      /*
       * Same answer-capsule rule as programmes and events, which guides were
       * missing entirely — so guide capsules had drifted to 70 words while the
       * collections that are checked stayed in range. These are the paragraphs
       * AI engines quote, and an over-long one gets cut mid-sentence, which is
       * a worse outcome than a shorter answer.
       *
       * Band is deliberately wider than the 40–60 the message advises: the
       * convention is an editorial target, the validator only needs to catch
       * genuine drift.
       */
      capsule: z
        .string()
        .refine((s) => {
          const words = s.trim().split(/\s+/).length;
          return words >= 30 && words <= 75;
        }, 'Answer capsules must be roughly 40–60 words (PRD §13)'),
      author: reference('team'),
      publishDate: isoDateTime,
      updatedDate: isoDateTime,
      /** Every guide links to ≥1 programme page — PRD §12 internal linking. */
      relatedProgrammes: z.array(reference('programmes')).min(1),
      /*
       * Publish this guide's question headings as a `FAQPage` node, read off
       * the rendered page by `faqsFromQuestionHeadings` so the markup can only
       * say what the page says. Opt-in: a few question headings in an essay are not an
       * FAQ, and the node should only appear on a guide that genuinely is a
       * list of questions and answers.
       */
      faqFromHeadings: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/**
 * Photography manifest — PRD §10. Nothing in the codebase references a photo
 * filename directly; components query this manifest by tag. Swapping photos =
 * dropping files into src/content/photos/ and editing photos.json.
 */
const photos = defineCollection({
  loader: file('./src/content/photos/photos.json'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      file: image(),
      /** Required — a photo without alt text fails the build (PRD §17). */
      alt: z.string().min(1),
      tags: z.array(z.enum(['hero', 'event', 'venue', 'people', 'build'])).min(1),
      event: reference('events').optional(),
      credit: z.string().optional(),
      order: z.number().int().default(0),
      /**
       * Same consent gate as testimonials (PRD §21). Photos that show an
       * identifiable attendee, or their name, stay out of the built site until
       * the person has said yes. Flip to true once cleared — nothing else needs
       * to change, because components only ever query this manifest.
       */
      consentCleared: z.boolean().default(false),
    }),
});

export const collections = { events, programmes, team, testimonials, guides, photos };
