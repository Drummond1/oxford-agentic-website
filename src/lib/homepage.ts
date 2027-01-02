import {
  formatDate,
  getFacilitatorsByEvent,
  getHomeUpcoming,
  lumaBookingUrl,
  paths,
  venueLine,
  type EventEntry,
} from './site';

/**
 * Everything the homepage says about the days on sale, and its five questions.
 *
 * The dates, venues, hosts and booking links all come from the events
 * collection, so a day leaves the page on the first build after it has run.
 * Only the short audience labels are written here.
 *
 * Copy changes here need `homepageCopyLastmod` in `src/lib/home.ts` bumped in
 * the same commit.
 */

/** Who each bootcamp is for, in the fewest words that tell them apart. */
const AUDIENCE: Record<string, { who: string; title: string; answer: string }> = {
  'oxford-agentic-bootcamp': {
    who: 'Your own work',
    title: 'The Oxford Agentic Bootcamp',
    answer: 'For a job in your own work',
  },
  'agentic-bootcamp-for-consultants': {
    who: 'Consultants and owners',
    title: 'For Consultants and Small Business Owners',
    answer: 'If you advise clients or run a small business',
  },
  'agentic-coding-bootcamp': {
    who: 'Building software',
    title: 'The Oxford Agentic Coding Bootcamp',
    answer: 'If you want to build software with AI',
  },
  'second-brain-bootcamp': {
    who: 'Organising what you know',
    title: 'The Oxford Second Brain Bootcamp',
    answer: 'If you want AI to draw on your own notes',
  },
};

export const FLAGSHIP = 'oxford-agentic-bootcamp';

/**
 * Where an event's file and its Luma page list different hosts, the homepage
 * follows Luma. Delete the line once the two agree.
 */
const NOT_ON_LUMA: Record<string, string[]> = {
  'oxford-agentic-bootcamp-cohort-5': ['jonathan-waddingham'],
};

/** One line per host. Anyone not listed here shows their role and company. */
export const hostLines: Record<string, string> = {
  'drummond-gilbert':
    'Founder, Oxford Agentic. Teaches AI in Management at Saïd Business School and runs Oxford’s Practical AI meetup.',
  'nicolai-thomson':
    'Founder, Jenesys AI, which builds AI for accounting practices. Leads the technical side of the day.',
  'emine-gokce-phillips':
    'Co-founder and CEO, Novaria. Runs the AI Centre for Business and helps organisations put AI to use.',
};

export interface HomeDay {
  id: string;
  slug: string;
  programme: string;
  who: string;
  title: string;
  answer: string;
  /** "Thu 28 January" */
  date: string;
  /** "28 January" */
  short: string;
  num: string;
  month: string;
  weekday: string;
  year: string;
  place: string;
  hosts: string;
  hostSlugs: string[];
  /** Luma when booking is open there, otherwise the event page. */
  bookUrl: string;
  pageUrl: string;
  soldOut: boolean;
  iso: string;
  start: Date;
}

const firstName = (name: string) => name.replace(/^(Dr|Prof)\.?\s+/, '').split(' ')[0];

const list = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

function toDay(event: EventEntry, hosts: Array<{ name: string; slug: string }>): HomeDay {
  const { data } = event;
  const part = (opts: Intl.DateTimeFormatOptions) =>
    formatDate(data.startDate, { weekday: undefined, day: undefined, month: undefined, year: undefined, ...opts });
  const num = part({ day: 'numeric' });
  const month = part({ month: 'long' });
  const audience = AUDIENCE[data.programme.id];
  const shown = hosts.filter((h) => !NOT_ON_LUMA[event.id]?.includes(h.slug));
  return {
    id: event.id,
    slug: data.slug,
    programme: data.programme.id,
    who: audience?.who ?? data.title,
    title: audience?.title ?? data.title,
    answer: audience?.answer ?? '',
    date: `${part({ weekday: 'short' })} ${num} ${month}`,
    short: `${num} ${month}`,
    num,
    month,
    weekday: part({ weekday: 'long' }),
    year: part({ year: 'numeric' }),
    place: data.venue.name.includes('Oxford') ? data.venue.name : venueLine(data.venue),
    hosts: list(shown.map((h) => firstName(h.name))),
    hostSlugs: shown.map((h) => h.slug),
    bookUrl: data.lumaUrl ? lumaBookingUrl(data.lumaUrl) : `${paths.event(data.slug)}#register`,
    pageUrl: paths.event(data.slug),
    soldOut: data.status === 'soldout',
    iso: data.startDate.toISOString().slice(0, 10),
    start: data.startDate,
  };
}

export async function getHomeDays() {
  const upcoming = await getHomeUpcoming();
  const facilitators = await getFacilitatorsByEvent(upcoming);
  const days = upcoming.map((event) => toDay(event, facilitators.get(event.id) ?? []));
  // One choice per bootcamp, its next day with places, and the flagship first: the page is written for that reader.
  const open = days.filter((day) => !day.soldOut);
  const next = open.filter((day, i) => open.findIndex((d) => d.programme === day.programme) === i);
  const choices = [...next.filter((d) => d.programme === FLAGSHIP), ...next.filter((d) => d.programme !== FLAGSHIP)].slice(0, 3);
  return { days, choices, picked: choices[0] as HomeDay | undefined };
}

/**
 * The six questions on `/`, cut from thirteen in the January 2027 redesign.
 * `homeFaqs` in `home.ts` still holds all thirteen, for the llms files. The
 * page and its FAQPage schema both read this list.
 */
export function homepageFaqs(days: HomeDay[]) {
  const choices = days.filter((day, i) => day.answer && days.findIndex((d) => d.programme === day.programme) === i);
  const faqs = [
    {
      q: 'Will I finish on the day?',
      a: 'Some people finish on the day. Others finish in the week after, because by then they know how. Part of the day is working out what to leave alone. Not every task is worth automating.',
    },
    {
      q: 'What if I’ve barely used AI?',
      a: 'You’ll be fine. You describe what you want in plain English, start with a rough version and improve it twice, with someone to ask at each step.',
    },
    {
      q: 'Is my work data safe?',
      a: 'Bring work you’d be happy to describe to an outside supplier. Leave out passwords and personal data. We’ll talk you through which tools suit more sensitive work.',
    },
    {
      q: 'Do I need a paid AI plan?',
      a: 'It helps to have ChatGPT Plus or Claude Pro, but it isn’t essential.',
    },
    {
      q: 'How much does it cost?',
      a: 'The price is on each day’s booking page, with any early-bird rate.',
    },
  ];
  if (choices.length > 1) {
    faqs.push({
      q: 'Which day should I pick?',
      a: choices.map((d) => `${d.answer}, ${d.short} ${d.year}.`).join(' '),
    });
  }
  return faqs;
}

/** The note a reader can send to whoever signs it off. */
export const managerNote =
  'A day out to build an agentic workflow on a task we already do by hand every week, with expert help in the room, and come back knowing how to build the next one.';

/**
 * Five jobs for the "What would you hand over?" demo.
 *
 * Each is a kind of workflow someone has built at the core bootcamp. The
 * requests and results are made up, and the page says so. Keep them free of
 * names, and of any figure that reads as a result we are claiming.
 */
export const homeJobs = [
  {
    name: 'Client calls',
    icon: 'M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5',
    ask: 'Read the transcript of my last client call. Tell me what I promised, what they are struggling with, and how I could have run it better.',
    steps: ['Reads the whole transcript', 'Pulls out promises and worries', 'Checks each one against what was said', 'Stops and waits for you'],
    title: 'After the call',
    rows: [
      ['You promised', 'A revised quote by Friday'],
      ['They are struggling with', 'Two systems that disagree about stock'],
      ['Next time', 'Ask about budget before you show options'],
    ],
    done: 'Your follow-up is ready to send.',
  },
  {
    name: 'Weekly report',
    icon: 'M4 20h16M7 17v-5M12 17V6M17 17v-8',
    ask: 'Every Monday, pull last week’s numbers, update the dashboard and write me three lines on what changed.',
    steps: ['Collects the numbers', 'Updates the dashboard', 'Checks the totals against the source', 'Stops and waits for you'],
    title: 'Monday’s report',
    rows: [
      ['Up', 'Enquiries, 42 from 35'],
      ['Slow', 'Quotes now take four days to go out'],
      ['Check this', 'One total doesn’t match the sheet'],
    ],
    done: 'It goes to the team at nine.',
  },
  {
    name: 'Blog posts',
    icon: 'M5 19l1-4L16 5l3 3L9 18zM13 8l3 3',
    ask: 'Here is this month’s theme. Give me ten ideas. I’ll pick three, then you draft those in my voice.',
    steps: ['Reads your past posts', 'Suggests ten ideas and waits', 'Drafts the three you picked', 'Checks them against your style notes'],
    title: 'Three drafts',
    rows: [
      ['Draft one', 'What our busiest week taught us'],
      ['Draft two', 'The question every new client asks'],
      ['Draft three', 'Why we stopped sending long proposals'],
    ],
    done: 'Saved for you to publish.',
  },
  {
    name: 'Ad spend',
    icon: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M15.5 15.5L20 20',
    ask: 'Go through last month’s search terms. Show me the ones that cost money and never brought an enquiry.',
    steps: ['Reads every search term', 'Matches clicks to enquiries', 'Double-checks anything it wants to cut', 'Stops and waits for you'],
    title: 'Terms to stop paying for',
    rows: [
      ['Cut', '“free templates”, 61 clicks, no enquiries'],
      ['Cut', '“jobs near me”, 38 clicks, no enquiries'],
      ['Keep', '“bookkeeper Oxford”, nine enquiries'],
    ],
    done: 'Two terms paused.',
  },
  {
    name: 'Interviews',
    icon: 'M8 11a3 3 0 1 0 0-6a3 3 0 1 0 0 6M3 19c0-3 2-5 5-5s5 2 5 5M16 11a2.5 2.5 0 1 0 0-5M16 14c3 0 5 2 5 5',
    ask: 'Read these twelve interviews. What do people need most, and who said it?',
    steps: ['Reads all twelve', 'Groups what people said', 'Finds the quote behind each point', 'Stops and waits for you'],
    title: 'What people need',
    rows: [
      ['Nine of twelve said', 'A reply the same day'],
      ['Five of twelve said', 'One person to call'],
      ['Look again', 'Two people said the opposite'],
    ],
    done: 'Added to your research notes.',
  },
];

/** The shape of the day, from the published 28 January agenda. */
export const homeHours = [
  { at: '09:35', what: 'Watch one built', how: 'Live, from a blank screen.' },
  { at: '10:15', what: 'Build one', how: 'Your own task, a rough first go.' },
  { at: '12:15', what: 'Build two', how: 'Add a step that checks the work.' },
  { at: '13:00', what: 'Lunch', how: 'Included, with everyone.' },
  { at: '14:15', what: 'Build three', how: 'The real thing, with help beside you.' },
  { at: '15:30', what: 'Show and tell', how: 'See what everyone else made.' },
];
