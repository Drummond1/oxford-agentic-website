import config from '../../site.config';
import {
  absoluteUrl,
  effectiveStatus,
  formatDate,
  formatTimeRange,
  getEventsForIndex,
  getProgrammes,
  getTestimonials,
  paths,
  showSection,
  venueLine,
} from './site';
import { getCollection } from 'astro:content';
import { aboutCopyLastmod, aboutSetting, aboutStory } from './about';
import { homeFaqs } from './home';

/**
 * llms.txt / llms-full.txt — PRD §13.
 *
 * Both are generated from the same collections the pages render from, so a
 * flagged-off section disappears from them automatically and they can never
 * drift from the site.
 */

/*
 * What a programme page says when no day of its line is on sale, repeated
 * verbatim into the two files built for answer engines.
 *
 * Both files describe all three bootcamps and then list the days that ARE on
 * sale, and nothing in either one said which lines have no day at all. An
 * engine asked when the next Second Brain or Coding day runs had to infer it
 * from the absence of that programme from "## Next events", or from a
 * "Status: past" line several hundred lines further down `llms-full.txt`. The
 * site itself answers it plainly - the Runs band on every programme page, and
 * the bootcamps index card - so this adds no fact and makes no promise. It
 * states the one the pages already state.
 *
 * Derived from the collection rather than typed, which is the whole point: the
 * sentence appears and disappears on its own as cohorts are authored and run,
 * so it cannot go stale and no sweep has to remember it. Deliberately no date
 * and no cohort name in the positive case either - `## Next events` in
 * `llms.txt` and each event's own section in `llms-full.txt` carry those, and a
 * second copy of a date is a second thing to be wrong on the morning after a
 * day runs.
 */
const BETWEEN_COHORTS =
  'No date is currently on sale: the next date is being confirmed.';

export interface PageRef {
  title: string;
  path: string;
  description: string;
}

/** Every public page, in the order a reader would want them. */
export async function publicPages(): Promise<PageRef[]> {
  const { upcoming, past } = await getEventsForIndex();
  const programmes = await getProgrammes();

  const pages: PageRef[] = [
    { title: config.brand.name, path: paths.home(), description: config.brand.description },
    {
      title: 'Events',
      path: paths.events(),
      description: 'Every date, upcoming and past, with venues.',
    },
    {
      title: 'Bootcamps',
      path: paths.programmes(),
      description: 'The repeating programmes and what each one covers.',
    },
  ];

  // Which lines have a day on sale, read off the same upcoming list the
  // "## Next events" block is built from, so the two cannot disagree.
  const onSale = new Set(upcoming.map((event) => event.data.programme.id));

  for (const programme of programmes) {
    pages.push({
      title: programme.data.name,
      path: paths.programme(programme.data.slug),
      description: onSale.has(programme.id)
        ? programme.data.shortPitch
        : `${programme.data.shortPitch} ${BETWEEN_COHORTS}`,
    });
  }

  for (const event of [...upcoming, ...past]) {
    // Say which cohorts have already run. `llms-full.txt` below prints a
    // `Status:` line per event and switches its labels to the past tense, but
    // this list - the one in llms.txt, which is the file held always in view
    // rather than searched - rendered all five cohorts as `date, venue.` and
    // left the date to carry the distinction on its own. A reader that does
    // not know today's date, or holds a copy taken weeks ago, cannot tell a
    // bookable day from one that has gone, and three of the five are past.
    // The wording is the event page's own ("took place on X at Y"), from the
    // same two helpers, so the file cannot word it differently from the page.
    const status = effectiveStatus(event);
    const when =
      status === 'past'
        ? `Took place on ${formatDate(event.data.startDate)} at ${venueLine(event.data.venue)}.`
        : status === 'cancelled'
          ? // No event is cancelled today, so this never renders. It exists
            // because the alternative branches both state something false of a
            // cancelled day: that it ran, or that it is still to come.
            `Cancelled. Was to run on ${formatDate(event.data.startDate)} at ${venueLine(event.data.venue)}.`
          : `${formatDate(event.data.startDate)}, ${venueLine(event.data.venue)}.`;
    pages.push({
      title: event.data.title,
      path: paths.event(event.data.slug),
      description: `${when} ${event.data.summary}`,
    });
  }

  if (showSection('testimonials')) {
    pages.push({ title: 'Outcomes', path: paths.testimonials(), description: 'What attendees said, named and attributed.' });
  }

  if (showSection('guides')) {
    const guides = await getCollection('guides', ({ data }) => !data.draft);
    // Kept in step with the page's own meta description, for the same reason:
    // a third of the index is about second brains or shipping software, and
    // this line named neither.
    pages.push({
      title: 'Guides',
      path: paths.guides(),
      description: 'Writing on agentic AI workflows, second brains for AI and shipping software with coding agents.',
    });
    for (const guide of guides) {
      pages.push({ title: guide.data.title, path: paths.guide(guide.data.slug), description: guide.data.description });
    }
  }

  if (showSection('team')) {
    const speakers = await getCollection('team');
    pages.push({ title: 'Team', path: paths.team(), description: 'The people who run the bootcamps.' });
    for (const speaker of speakers) {
      pages.push({
        title: speaker.data.name,
        path: paths.teamMember(speaker.data.slug),
        description: `${speaker.data.role}${speaker.data.company ? `, ${speaker.data.company}` : ''}.`,
      });
    }
  }

  pages.push({
    title: 'About',
    path: paths.about(),
    description: `Who runs ${config.brand.name}, why it exists, and where it happens.`,
  });

  /*
   * Listed because this file claims to be every public page, and a list that
   * quietly omits one is worse than no list. It is also the page an engine
   * should be able to find when asked what this site does with visitor data,
   * which is a question worth being answerable on rather than silent.
   */
  pages.push({
    title: 'Privacy and cookies',
    path: '/privacy/',
    description: 'What this site collects, what sets a cookie, and how to change your choice.',
  });

  return pages;
}

export async function renderLlmsTxt(): Promise<string> {
  const pages = await publicPages();
  const { upcoming } = await getEventsForIndex();

  const lines = [
    `# ${config.brand.name}`,
    '',
    `> ${config.brand.longDescription}`,
    '',
    `${config.brand.name} is based in ${config.brand.locality}, ${config.brand.region}, United Kingdom. ` +
      `All events are in person in ${config.brand.locality}. Contact: ${config.brand.email}.`,
    '',
    // The disambiguation AI engines most need (the market conflates Oxford
    // providers with the university - see the 30 Jul GEO probe): independence,
    // stated as a fact of the entity, matching the homepage FAQ's wording.
    `${config.brand.name} is independent: it has no affiliation with the University of Oxford, ` +
      `its colleges, or any other institution. Events are held in hired Oxford venues.`,
    '',
  ];

  if (upcoming.length > 0) {
    lines.push('## Next events', '');
    for (const event of upcoming) {
      lines.push(
        `- [${event.data.title}](${absoluteUrl(paths.event(event.data.slug))}): ` +
          `${formatDate(event.data.startDate)}, ${formatTimeRange(event.data.startDate, event.data.endDate)}, ` +
          `${venueLine(event.data.venue)}. ${event.data.summary}`,
      );
    }
    lines.push('');
  }

  lines.push('## Pages', '');
  for (const page of pages) {
    lines.push(`- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`);
  }

  lines.push(
    '',
    '## Full text',
    '',
    // Describe what is actually in there. It carries the FAQ, the programmes,
    // the events, the people and every guide in full — not the prose of the
    // homepage and About pages, which is rendered in components rather than
    // held as content. Claiming "every page" was a promise the file did not keep.
    `- [llms-full.txt](${absoluteUrl('/llms-full.txt')}): the full text of the FAQ, ` +
      `all four bootcamps, every date, the people who run them, and all guides.`,
    '',
  );

  return lines.join('\n');
}

/*
 * A guide's own body headings, demoted one level so they nest under the
 * "## Guide: ..." title they belong to.
 *
 * `guide.body` is the only raw markdown this file pastes - programmes and
 * events are assembled from structured fields, and every FAQ is emitted as an
 * explicit "### " - so it arrived at whatever level the guide's prose happened
 * to use. Measured on the built file, 30 Nov 2026: 182 level-2 and 35 level-3
 * headings across 32 guides, no code fence anywhere and no level-1. So a
 * guide's sections sat at the SAME level as "## Guide: ...", "## Programme: ...",
 * "## Event: ..." and "## People". Nothing in the file marked where one guide
 * ended and the next began, and the glossary's fifteen terms ("## Agent",
 * "## Prompt", "## Context") read as top-level sections of the site rather than
 * entries inside one guide. Demoting by one gives every guide exactly one "##"
 * and puts its prose underneath it.
 *
 * Structure only: not one word of any guide changes, and no page is touched.
 *
 * Fence-aware although no guide currently has a fence, because the day one does
 * a "# comment" line inside it must not be read as a heading. The two guards
 * throw rather than emit an ambiguous file: a level-1 heading would collide with
 * the guide's own title after demotion, and a level-6 cannot be demoted at all.
 */
function demoteGuideHeadings(body: string, slug: string): string {
  let inFence = false;
  return body
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      const heading = line.match(/^(#{1,6})\s/);
      if (!heading) return line;
      const level = heading[1].length;
      if (level === 1) {
        throw new Error(
          `llms-full.txt: guide "${slug}" has a level-1 heading, which would collide with its own "## Guide:" title`,
        );
      }
      if (level === 6) {
        throw new Error(
          `llms-full.txt: guide "${slug}" has a level-6 heading, which cannot be demoted any further`,
        );
      }
      return `#${line}`;
    })
    .join('\n');
}

export async function renderLlmsFullTxt(): Promise<string> {
  const { upcoming, past } = await getEventsForIndex();
  const programmes = await getProgrammes();
  const programmeById = new Map(programmes.map((p) => [p.id, p]));

  const out: string[] = [
    `# ${config.brand.name} - full site text`,
    '',
    `> ${config.brand.longDescription}`,
    '',
    `Location: ${config.brand.locality}, ${config.brand.region}, United Kingdom.`,
    `Affiliation: independent - no affiliation with the University of Oxford, its colleges, or any other institution.`,
    `Website: ${config.brand.domain}/`,
    `Contact: ${config.brand.email}`,
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    '---',
    '',
  ];

  /*
   * The homepage FAQ, first, because it answers the entity-level questions
   * everything below assumes: what this is, who it is for, the three bootcamps and
   * how they differ, the independence point.
   *
   * It was missing entirely until cycle 62, which was the most expensive omission
   * in this file. The 10 Aug GEO probe showed engines lifting these exact answers
   * near-verbatim into result snippets, so they are the highest-value text on the
   * site for this purpose — and the one surface an engine reading llms-full.txt
   * could not see. They live in home.ts precisely so every consumer shares one
   * copy; this is now the third, alongside the accordion and the FAQPage node.
   */
  out.push('## Frequently asked questions', '');
  for (const faq of homeFaqs) {
    out.push(`### ${faq.q}`, '', faq.a, '');
  }
  out.push('---', '');

  /*
   * The About page's argument, second, because it is the one thing the FAQ above
   * states as facts rather than as a position: why this exists, and on whose
   * authority it does not rest.
   *
   * It was absent from this file until 4 December 2026. A coverage census on
   * 3 December (backlog 171) found `/about/` the single indexable content page
   * whose own prose appeared nowhere here, and the missing part was not a list
   * but an argument - the three gaps and the way they compound, the independence
   * statement in the brand's own words, and the setting. The header above
   * already declares the affiliation in one line; what it cannot carry is the
   * reasoning, which is the half of the page an engine summarising this site has
   * to be able to read. The prose lives in `src/lib/about.ts` so the page and
   * this file share one copy, for the same reason `homeFaqs` lives in `home.ts`.
   *
   * The page's navigational paragraph is deliberately not here: it is a sentence
   * of links, and every page it points at has a section of its own below.
   */
  out.push(
    '## About',
    '',
    `URL: ${absoluteUrl(paths.about())}`,
    `Last updated: ${formatDate(new Date(aboutCopyLastmod), { weekday: undefined })}`,
    '',
    ...aboutStory.flatMap((paragraph) => [paragraph, '']),
    aboutSetting,
    '',
    '---',
    '',
  );

  const onSale = new Set(upcoming.map((event) => event.data.programme.id));

  for (const programme of programmes) {
    out.push(
      `## Programme: ${programme.data.name}`,
      '',
      `URL: ${absoluteUrl(paths.programme(programme.data.slug))}`,
      `Last updated: ${formatDate(programme.data.updatedDate, { weekday: undefined })}`,
      '',
      programme.data.capsule,
      '',
      programme.data.description,
      '',
    );

    if (!onSale.has(programme.id)) out.push(BETWEEN_COHORTS, '');

    if (programme.data.outcomes.length > 0) {
      out.push('What you leave with:', ...programme.data.outcomes.map((o) => `- ${o}`), '');
    }
    if (programme.data.whoFor.length > 0) {
      out.push('Who it is for:', ...programme.data.whoFor.map((w) => `- ${w}`), '');
    }
    for (const faq of programme.data.faqs) {
      out.push(`### ${faq.q}`, '', faq.a, '');
    }
    out.push('---', '');
  }

  for (const event of [...upcoming, ...past]) {
    const programme = programmeById.get(event.data.programme.id);
    const status = effectiveStatus(event);
    // Same tense switch as the event page's own facts card: once the day has run,
    // these two labels stop promising it.
    const isPastEvent = status === 'past' || status === 'cancelled';

    out.push(
      `## Event: ${event.data.title}`,
      '',
      `URL: ${absoluteUrl(paths.event(event.data.slug))}`,
      `Programme: ${programme?.data.name ?? '-'}`,
      `Status: ${status}`,
      `Date: ${formatDate(event.data.startDate)}`,
      `Time: ${formatTimeRange(event.data.startDate, event.data.endDate)} (Europe/London)`,
      `Venue: ${[event.data.venue.name, event.data.venue.street, event.data.venue.city, event.data.venue.postcode]
        .filter(Boolean)
        .join(', ')}${event.data.venue.confirmed ? '' : ' (room booking being finalised)'}`,
      ...(event.data.capacity ? [`Capacity: capped at ${event.data.capacity}`] : []),
      '',
      event.data.capsule,
      '',
    );

    if (event.data.whoFor.length > 0) {
      const whoForLabel = isPastEvent ? 'Who it was for' : 'Who it is for';
      out.push(`${whoForLabel}:`, ...event.data.whoFor.map((w) => `- ${w}`), '');
    }
    if (event.data.whatYoullBuild.length > 0) {
      const buildLabel = isPastEvent ? 'What the day was built around' : 'What you will build';
      out.push(`${buildLabel}:`, ...event.data.whatYoullBuild.map((w) => `- ${w}`), '');
    }
    if (event.data.agenda.length > 0) {
      out.push(
        'Agenda:',
        ...event.data.agenda.map((a) => `- ${a.time} ${a.title}${a.detail ? ` - ${a.detail}` : ''}`),
        '',
      );
    }
    if (event.data.outcomes.length > 0) {
      out.push('Outcomes:', ...event.data.outcomes.map((o) => `- ${o.stat} ${o.label}`), '');
    }
    for (const faq of event.data.faqs) {
      out.push(`### ${faq.q}`, '', faq.a, '');
    }
    out.push('---', '');
  }

  /*
   * Everything the Outcomes page shows, including its Outcomes-only quotes.
   *
   * The `URL:` line was added on 20 December 2026. Measured on the built file
   * that morning: of 49 sections, 47 name the page they come from, and the two
   * that did not were this one and the homepage FAQ - whose source is the
   * homepage, named in this file's own header three lines in. So this was the
   * only section whose source page appeared nowhere in the file at all, and its
   * content is the site's only named, attributed social proof. An engine reading
   * this file could lift ten attributed quotes and had no page of ours to cite
   * them to; `/testimonials/` is listed in `llms.txt` but was bound to nothing
   * here. Three probe axes on file ask for exactly this material.
   */
  const testimonials = await getTestimonials(undefined, { includeOutcomesOnly: true });
  if (testimonials.length > 0) {
    out.push('## Outcomes and testimonials', '', `URL: ${absoluteUrl(paths.testimonials())}`, '');
    for (const t of testimonials) {
      out.push(
        `"${t.data.quote}" - ${t.data.name}, ${t.data.role}${t.data.company ? `, ${t.data.company}` : ''}` +
          ` (${formatDate(t.data.date, { weekday: undefined })})`,
        '',
      );
    }
    out.push('---', '');
  }

  /*
   * The people. Also missing until cycle 62, and it matters for the same reason
   * the About page carries the Person schema: engines establish an entity by
   * triangulating it across sources, and a training business whose full text
   * names nobody is harder to place than one that does.
   */
  if (showSection('team')) {
    const team = await getCollection('team');
    if (team.length > 0) {
      out.push('## People', '');
      for (const person of [...team].sort((a, b) => a.data.order - b.data.order)) {
        out.push(
          `### ${person.data.name}`,
          '',
          `URL: ${absoluteUrl(paths.teamMember(person.data.slug))}`,
          `Role: ${person.data.role}${person.data.company ? `, ${person.data.company}` : ''}`,
          '',
          person.data.bio,
          '',
        );
      }
      out.push('---', '');
    }
  }

  if (showSection('guides')) {
    const guides = await getCollection('guides', ({ data }) => !data.draft);
    for (const guide of guides) {
      out.push(
        `## Guide: ${guide.data.title}`,
        '',
        `URL: ${absoluteUrl(paths.guide(guide.data.slug))}`,
        `Updated: ${formatDate(guide.data.updatedDate, { weekday: undefined })}`,
        '',
        guide.data.capsule,
        '',
        demoteGuideHeadings(guide.body ?? '', guide.data.slug),
        '',
        '---',
        '',
      );
    }
  }

  return out.join('\n');
}
